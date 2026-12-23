// Exercise route recommendations and saved data without making network requests.
import assert from "node:assert/strict";
import { createServer } from "vite";
const store = new Map([
  ["savepoint-progress-v1", JSON.stringify({ "dragons-dogma-2:before": true })],
  ["savepoint-last-chapter-v1", "/game/dragons-dogma-2/start-here"],
]);
Object.defineProperty(globalThis, "localStorage", {
  value: {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, v) => store.set(key, v),
  },
});
const server = await createServer({
  configFile: false,
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
const load = (path) => server.ssrLoadModule("/src/" + path + ".ts");
try {
  const { games } = await load("data/games");
  const { dd, plan, route, open, timelineWindows } = await load("tools/planning");
  const { evidence } = await load("tools/evidence");
  const { buildDatabase } = await load("tools/database-index");
  const { equipment, vocations, replaceGear, recommendedWeapon } = await load("tools/equipment-data");
  const { atlasStops } = await load("tools/atlas-data");
  const { catalog, parseList, summarize, suggestSwaps, initialCollection, recipes, listText } =
    await load("tools/collection-model");
  const { snapshot, readSlot, saveSlot, mergeArchives, validateArchive, applyArchive, unpack } =
    await load("saved-state");
  const { syncOnce, decodeCopy, encodeCopy } = await load("sync");
  const profile = { stage: 0, goal: "power", vocation: "Fighter", equipped: [], owned: [], dlc: false };
  let stagesChecked = 0,
    finds = 0,
    questCount = 0,
    entries = 0;
  const unique = (items) => assert.equal(items.length, new Set(items).size);
  unique(evidence.map((f) => f.id));
  for (const f of evidence) {
    const game = games.find((g) => g.id === f.gameId);
    assert.ok(route(game).stages[f.stage]);
    assert.ok(f.sources.length && f.checked && f.version);
    assert.ok(f.status !== "disputed" || f.sources.length >= 2);
    assert.ok(!f.section || game.guide.sections.some((s) => s.id === f.section), f.id);
    for (const source of f.sources) assert.equal(new URL(source.url).protocol, "https:");
  }
  for (const game of games) {
    const { stages, section } = route(game);
    const db = buildDatabase(game.id, true).entries;
    entries += db.length;
    assert.ok(stages.length && db.length);
    unique(db.map((row) => row.id));
    const allBlocks = game.guide.sections.flatMap((s) => s.blocks);
    const quests = new Map(allBlocks.filter((b) => b.type === "quest").map((b) => [b.id, b.title]));
    if (timelineWindows[game.id]) {
      const timeline = section.blocks.find(
        (b) => b.type === "table" && b.title.startsWith("Missable timeline"),
      );
      assert.equal(timeline.rows.length, timelineWindows[game.id].length);
      for (const i of timelineWindows[game.id].flat()) assert.ok(stages[i]);
    }
    assert.ok(!buildDatabase(game.id, false).entries.some((e) => e.dlc));
    for (const row of db) {
      assert.ok(!row.section || game.guide.sections.some((s) => s.id === row.section), row.title);
      if (row.fact?.quest) assert.ok(row.activity, row.fact.quest);
    }
    stages.forEach((s, stage) => {
      stagesChecked++;
      const p = { ...profile, stage, dlc: true };
      const r = plan(game, p, {}, {});
      const activities = [...r.sensitive, ...r.optional].filter((t) => t.quest && t.stage === stage);
      for (const q of activities) {
        assert.equal(quests.get(q.id.split("/quest/")[1]), q.title, q.id);
        questCount++;
      }
      assert.equal(activities.length, s.sideQuests?.length ?? 0);
      if (r.checks.some((t) => t.quest)) {
        const active = r.checks.find((t) => t.quest);
        assert.equal(plan(game, p, { [active.id]: "active" }, {}).next.id, active.id);
      }
      for (const goal of ["power", "completion", "story", "loot"]) {
        const first = plan(game, { ...p, goal }, {}, {}).next;
        assert.ok(first && open(first));
        assert.notEqual(plan(game, { ...p, goal }, { [first.id]: "done" }, {}).next?.id, first.id);
      }
      for (const t of r.finds) {
        finds++;
        assert.ok(t.pin, t.title);
        assert.equal(plan(game, p, {}, { [t.pin]: true }).finds.find((x) => x.pin === t.pin).status, "done");
      }
    });
  }
  const { leonidaRoutes } = await load("tools/leonida-data");
  const leonidaStops = leonidaRoutes.flatMap((r) => r.stops);
  const gta = games.find((g) => g.id === "gta-vi");
  unique(leonidaStops.map((s) => s.key));
  for (const stop of leonidaStops) {
    const section = gta.guide.sections.find((s) => s.id === stop.section);
    assert.ok(
      section.blocks.some((b) => b.type === "quest" && b.id === stop.key && b.title === stop.quest.name),
    );
    assert.equal(new URL(stop.url).protocol, "https:");
  }
  console.log("Checked", leonidaStops.length, "GTA VI route stops across", leonidaRoutes.length, "chapters.");
  assert.equal(finds, 24);
  unique(atlasStops.map((s) => s.id));
  unique(equipment.map((s) => s.id));
  for (const v of vocations)
    for (let i = 0; i < 8; i++) {
      const weapon = recommendedWeapon(v, i, [], []);
      if (!weapon) continue;
      assert.ok(weapon.stage <= i && weapon.forVocations.includes(v));
      assert.equal(recommendedWeapon(v, i, replaceGear([], weapon), []), undefined);
    }
  assert.equal(catalog.length, 10027);
  let alternatives = 0;
  for (const [title, cards] of recipes) {
    const checked = summarize(cards, initialCollection);
    if (checked.limits.violations.length) {
      const fixed = suggestSwaps(title, initialCollection);
      assert.ok(fixed, title);
      const result = summarize(fixed.cards, initialCollection);
      assert.ok(result.sizeOK && !result.limits.violations.length && !result.limits.unknown.length);
      alternatives++;
    }
    const result = parseList(listText(cards), "custom", catalog);
    assert.ok(!result.errors.length && !result.unlisted.length);
    assert.ok(summarize(result.cards, initialCollection).sizeOK);
  }
  console.log("Passed", alternatives, "optional ranked count revisions.");
  const banned = summarize([{ name: "Pot of Greed", count: 1, zone: "main" }], initialCollection);
  assert.ok(banned.limits.violations.length && !banned.priorities.length);
  console.log(
    "Checked",
    stagesChecked,
    "stages,",
    questCount,
    "quest links,",
    entries,
    "database entries,",
    evidence.length,
    "sourced claims,",
    equipment.length,
    "gear items,",
    atlasStops.length,
    "map objectives and",
    recipes.size,
    "deck imports.",
  );

  assert.equal(readSlot("progress")[dd + ":before"], true);
  assert.equal(readSlot("reading"), "/game/dragons-dogma-2/start-here");
  const old = snapshot();
  saveSlot("tasks", { one: "active", two: "done" });
  saveSlot("profiles", { [dd]: { ...profile, stage: 4 } });
  saveSlot("progress", {});
  applyArchive(old);
  assert.equal(readSlot("progress"), undefined);
  const original = snapshot();
  const remote = {
    format: "savepoint/2",
    fields: { '["atlas","beetle"]': [5, true], '["tasks","two"]': [4, "active"] },
  };
  const combine = mergeArchives(original, remote);
  assert.deepEqual(mergeArchives(remote, original), combine);
  assert.equal(unpack(combine).tasks.two, "done");
  const bad = { format: "savepoint/2", fields: { '["atlas","__proto__"]': [2, true] } };
  assert.throws(() => applyArchive(bad));
  assert.throws(() =>
    validateArchive({ format: "savepoint/2", fields: { '["collection","counts","test"]': [2, 9] } }),
  );
  assert.deepEqual(snapshot(), original);
  let calls = 0;
  const kv = new Map([["savepoint-guides-v2-phone", JSON.stringify(remote)]]);
  const mock = {
    auth: { isSignedIn: () => true, getUser: async () => ({ uuid: "test" }) },
    kv: {
      list: async () => Array.from(kv, ([key, value]) => ({ key, value })),
      set: async (k, v, c) => {
        assert.ok(c.disableSharing);
        kv.set(k, v);
        calls++;
        return true;
      },
    },
  };
  const run = () => syncOnce(mock, "test", "mac", () => true);
  await assert.rejects(() => syncOnce(mock, "other", "mac", () => true));
  await syncOnce(mock, "test", "mac", () => false);
  assert.equal(calls, 0);
  await run();
  assert.equal(readSlot("atlas").beetle, true);
  await run();
  assert.equal(calls, 1);
  assert.deepEqual(await decodeCopy(kv.get("savepoint-guides-v2-mac")), combine);
  kv.set("savepoint-guides-v2-phone", bad);
  await assert.rejects(run);
  assert.equal(calls, 1);
  saveSlot("collection", { ...initialCollection, counts: Object.fromEntries(catalog.map((n) => [n, 3])) });
  assert.deepEqual(await decodeCopy(await encodeCopy(snapshot())), snapshot());
  console.log(
    "Passed migration, validation, deletion, simulated cross-device sync and full collection backup.",
  );
} finally {
  await server.close();
}
