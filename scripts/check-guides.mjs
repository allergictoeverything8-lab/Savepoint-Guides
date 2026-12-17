// Check the same exported content that the app renders, including derived chapters.
import assert from "node:assert/strict";
import { createServer } from "vite";

const vite = await createServer({
  configFile: false,
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
const data = (file) => vite.ssrLoadModule("/src/data/" + file + ".ts");

try {
  const { games, getGame } = await data("games");
  const { getGuideItemIds } = await vite.ssrLoadModule("/src/guide-utils.ts");
  const paths = new Set();
  let links = 0;
  let checkpoints = 0;
  for (const game of games.filter((game) => game.guide)) {
    const { id, guide } = game;
    assert.equal(guide.gameId, id);
    const items = getGuideItemIds(guide);
    assert.ok(items.length, id + " has no visible checkpoints");
    assert.equal(items.length, new Set(items).size, id + " repeats a progress ID");
    checkpoints += items.length;
    for (const section of guide.sections) {
      const path = "/game/" + id + "/" + section.id;
      assert.ok(!paths.has(path), "Duplicate chapter " + path);
      paths.add(path);
    }
  }
  for (const game of games.filter((game) => game.guide)) {
    for (const section of game.guide.sections) {
      for (const block of section.blocks) {
        if (block.type === "links") {
          for (const { url } of block.items) {
            if (url.startsWith("/")) {
              assert.ok(paths.has(url), "Unknown chapter " + url);
              links++;
            } else {
              assert.equal(new URL(url).protocol, "https:", url);
            }
          }
        }
        if (block.type === "table") {
          for (const row of block.rows) {
            assert.equal(row.length, block.columns.length, section.id + " / " + block.title);
          }
        }
        if (block.type === "itinerary") {
          for (const stage of block.stages) {
            const destination = stage.detour.optionalSection?.id;
            if (!destination) continue;
            assert.ok(paths.has("/game/" + game.id + "/" + destination), stage.story);
            links++;
          }
        }
      }
    }
  }

  const dd2 = getGame("dragons-dogma-2").guide;
  const chapter = (id) => dd2.sections.find((section) => section.id === id);
  assert.equal(dd2.sections[0].id, "start-here");
  const stages = chapter("dd2-integrated-route").blocks.find((block) => block.type === "itinerary").stages;
  assert.equal(stages.length, 8);
  const exchange = stages.filter((stage) =>
    stage.sideQuests.some((quest) => quest.name === "A Noble Exchange"));
  assert.equal(exchange.length, 1);
  assert.match(exchange[0].story, /Nation of the Lambent Flame/);
  assert.ok(!stages.some((stage) => stage.timed?.includes("Disa’s Plot")));
  assert.doesNotMatch(JSON.stringify(dd2), /High Anodyne|purple-necklace\/arrow-ready/i);
  assert.match(JSON.stringify(chapter("dd2-optional-dark-arisen")), /three Heatstones to Ryatt/i);
  const greaves = stages.filter((stage) => stage.treasures.some((t) => t.name.includes("Vanguarder")));
  assert.equal(greaves.length, 1);
  assert.match(greaves[0].story, /Unmoored/);
  console.log(`Checked ${paths.size} chapters, ${links} internal links and ${checkpoints} progress IDs.`);
  await checkDecks();
} finally {
  await vite.close();
}

// Recipe structure, selected card prerequisites and source consistency.
// Actual in-game legality and combo performance require separate verification.
async function checkDecks() {
  const { deckRecipes } = await data("yugioh-deck-recipes");
  const { ygoDeckBuilds } = await data("yugioh-deck-appendix");
  const { packUnlocks, cardAcquisitions } = await data("yugioh-card-acquisition");
  const { getCardDuelAcquisition } = await data("yugioh-duel-sources");
  const { yuGiOhLinkEvolutionGuide: guide } = await data("yugioh-legacy-link-evolution");

  const key = (name) => name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const total = (cards) => cards.reduce((sum, card) => sum + card.count, 0);
  const index = guide.sections.find((section) => section.id === "ygo-scenarios");
  const scenarios = index.blocks.flatMap((table) => table.rows.map((row) => key(row[1])));
  assert.equal(scenarios.length, 183, "Campaign index is incomplete");
  assert.equal(Object.keys(packUnlocks).length, 33, "Pack index is incomplete");
  for (const unlock of Object.values(packUnlocks)) {
    assert.ok(scenarios.includes(key(unlock)), "Unknown scenario " + unlock);
  }

  assert.deepEqual(ygoDeckBuilds.map((build) => build.name).sort(), Object.keys(deckRecipes).sort());
  const seen = new Set();
  for (const { name, core } of ygoDeckBuilds) {
    const { main, extra } = deckRecipes[name];
    assert.equal(total(main), 40, name);
    assert.ok(total(extra) <= 15, name);
    const names = new Set();
    for (const card of [...main, ...extra]) {
      const id = key(card.name);
      const where = name + " / " + card.name;
      assert.ok(!names.has(id), "Duplicate spelling " + where);
      names.add(id);
      seen.add(card.name);
      assert.equal(extra.includes(card), card.kind === "extra", where);
      assert.ok(Number.isInteger(card.count) && card.count > 0 && card.count <= 3, where);
      const source = cardAcquisitions[card.name];
      assert.ok(source?.pack && source.packUnlock, "Missing pack " + where);
      assert.equal(packUnlocks[source.pack], source.packUnlock, where);
    }
    // Printed cards whose names are *always* treated as another card's name.
    // Cards renamed only while on the field or in the GY do not belong here.
    for (const group of [
      ["Harpie Lady", "Harpie Lady 1", "Harpie Lady 2", "Harpie Lady 3", "Cyber Harpie Lady"],
      ["Umi", "A Legendary Ocean", "Lemuria, the Forgotten City", "Pacifis, the Phantasm City"],
      ["Polymerization", "Fusion Substitute"],
    ]) {
      const equivalent = new Set(group.map(key));
      const count = total(main.filter((card) => equivalent.has(key(card.name))));
      assert.ok(count <= 3, name + " exceeds the combined limit for " + group[0]);
    }
    for (const card of core) assert.ok(names.has(key(card)), name + " missing " + card);
    for (const [support, target] of [
      ["Magician Navigation", "Dark Magician"],
      ["Black Magic Ritual", "Magician of Black Chaos"],
      ["Dark Magician Knight", "Knight's Title"],
      ["Knight's Title", "Dark Magician Knight"],
      ["Harpie Lady Sisters", "Elegant Egotist"],
      ["Dark Burning Attack", "Dark Magician Girl"],
      ["Hymn of Light", "Saffira, Queen of Dragons"],
    ]) {
      if (names.has(key(support))) {
        assert.ok(names.has(key(target)), name + " / " + support + " needs " + target);
      }
    }
    for (const card of ["Power Bond", "Polymerization", "The Eye of Timaeus", "Magicalized Fusion"]) {
      if (names.has(key(card))) assert.ok(extra.length, name + " needs a Fusion target for " + card);
    }
  }
  // The second Challenge dataset lists both Seeker and Marcel, but the first
  // only names Seeker. The UI has one badge for the entire group.
  assert.equal(getCardDuelAcquisition("Exodia the Forbidden One").challengeVerified, false);
  assert.equal(getCardDuelAcquisition("Dark Room of Nightmare").challengeVerified, true);

  console.log(`Passed structural checks for ${ygoDeckBuilds.length} recipes, ${seen.size} card names, ${Object.keys(packUnlocks).length} packs and ${scenarios.length} scenarios.`);
}
