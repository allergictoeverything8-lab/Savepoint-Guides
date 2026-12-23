// Test the actual game-specific data used for recipes, imports and pack targets.
import assert from "node:assert/strict";
import { createServer } from "vite";

const vite = await createServer({
  configFile: false,
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
const load = (path) => vite.ssrLoadModule("/src/" + path + ".ts");
try {
  const { getCardLimit, checkDeckLimits, limitGroup, cardKey } = await load("tools/limits");
  const { rankedShop, cardTypes } = await load("tools/limits-pool");
  const { rankedCaps } = await load("tools/limits-data");
  const { cardAcquisitions, packUnlocks } = await load("data/yugioh-card-acquisition");
  const { deckRecipes } = await load("data/yugioh-deck-recipes");

  const byKey = new Map();
  const caps = [0, 0, 0, 0];
  assert.equal(rankedShop.size, 10027);
  assert.equal(rankedCaps.size, 228);
  for (const [name, pack] of rankedShop) {
    const key = cardKey(name);
    assert.ok(key && !byKey.has(key), "Duplicate shop entry " + name);
    byKey.set(key, pack);
    assert.ok(Object.hasOwn(packUnlocks, pack), "Unknown pack " + pack);
    const cap = getCardLimit(name);
    assert.ok(Number.isInteger(cap), "Unknown ranked limit " + name);
    caps[cap]++;
  }
  assert.deepEqual(caps, [107, 103, 18, 9799]);
  for (const [name, source] of Object.entries(cardAcquisitions)) {
    assert.equal(byKey.get(cardKey(name)), source.pack, "Pack conflict for " + name);
  }

  assert.equal(getCardLimit("Pot of Greed"), 0);
  assert.equal(getCardLimit("Maxx “C”"), 0);
  assert.equal(getCardLimit("Souleating Oviraptor"), 1);
  assert.equal(getCardLimit("SPYRAL GEAR - Drone"), 1);
  assert.equal(getCardLimit("Ash Blossom & Joyous Spring"), 2);
  assert.equal(getCardLimit("Fossil Dig"), 2);
  assert.equal(getCardLimit("Dark Magician"), 3);
  assert.equal(getCardLimit("Blue-Eyes White Dragon"), 3);
  assert.equal(getCardLimit("Unknown card"), null);
  assert.equal(getCardLimit("constructor"), null);
  assert.notEqual(cardKey("Raimei"), cardKey("Rai–Mei"));
  assert.notEqual(limitGroup("Harpie Queen"), limitGroup("Harpie Lady"));
  assert.notEqual(limitGroup("Super Polymerization"), limitGroup("Polymerization"));

  const card = (name, count = 1) => ({name, count});
  const { violations, unknown } = checkDeckLimits([
    card("Umi"), card("A Legendary Ocean"), card("Lemuria, the Forgotten City"),
    card("Pacifis, the Phantasm City"), card("Harpie Lady"), card("Cyber Harpie Lady"),
    card("Harpie Lady 1"), card("Harpie Lady 2"), card("Harpie Lady 3"),
    card("Polymerization", 2), card("Fusion Substitute", 2),
    card("Monster Reborn"), card("MONSTER REBORN"), card("Unknown card", 4),
    card("Pot of Greed", 0), card("Rai-Mei", 3), card("Raimei", 3),
  ]);
  assert.deepEqual(violations.map(v => [v.name, v.count, v.limit, v.members.length]), [
    ["Umi", 4, 3, 4], ["Harpie Lady", 5, 3, 5], ["Polymerization", 4, 3, 2],
    ["Monster Reborn", 2, 1, 1], ["Unknown card", 4, 3, 1],
  ]);
  assert.deepEqual(unknown, ["Unknown card"]);
  const overrides = { [limitGroup("A Legendary Ocean")]: 0 };
  assert.equal(getCardLimit("Umi", overrides), 0);
  assert.equal(getCardLimit("Umi", {umi: 4}), 3);
  assert.equal(getCardLimit("Umi", Object.create(overrides)), 3);
  assert.equal(checkDeckLimits([card("Pacifis, the Phantasm City")], overrides).violations.length, 1);

  assert.equal(getCardLimit("Spirit Elimination"), null);
  assert.equal(getCardLimit("Red-Eyes Dark Dragoon"), null);
  assert.equal(getCardLimit("Accesscode Talker"), null);
  assert.equal(cardTypes.size, rankedShop.size);
  for (const [title, recipe] of Object.entries(deckRecipes)) {
    const result = checkDeckLimits([...recipe.main, ...recipe.extra]);
    assert.deepEqual(result.unknown, [], title);
    assert.deepEqual(result.violations, [], title);
    for (const c of recipe.main) assert.notEqual(cardTypes.get(c.name), "extra", title + " / " + c.name);
    for (const c of recipe.extra) assert.equal(cardTypes.get(c.name), "extra", title + " / " + c.name);
  }
  console.log(`Checked ${rankedShop.size} Link Evolution cards and ${rankedCaps.size} restrictions. All ${Object.keys(deckRecipes).length} recipes pass ranked limits.`);
  await (await import("./check-openings.mjs")).checkOpenings(load);
} finally {
  await vite.close();
}
