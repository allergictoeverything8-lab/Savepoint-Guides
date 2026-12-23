import assert from "node:assert/strict";
export async function checkOpenings(load) {
  const { builds, currentTitle } = await load("data/yugioh-deck-recipes");
  const { opening, choose, rivals, matchup, sharkExtender, draw } = await load("tools/openings");
  const { cardTypes } = await load("tools/limits-pool");
  const { catalog, cleanCollection, parseList, recipes, listText, summarize, initialCollection } = await load("tools/collection-model");
  assert.equal(builds.length,127);
  assert.equal(new Set(builds.map(b => b.name)).size, builds.length);
  const close = (value, expected, tol=1e-10) => assert.ok(Math.abs(value-expected) < tol, value+" vs "+expected);
  const test = { main:{a:3,b:2,c:2,x:33}, routes:[["a"],["b","c"]] };
  for (const n of [5,6]) {
    const total=choose(40,n);
    assert.equal(opening(test,n).good, total - 2*choose(35,n)+choose(33,n));
    assert.equal(opening({main:test.main,routes:[["a"],["a","b"]]},n).good,total-choose(37,n));
    close(opening({main:test.main,routes:[["a"]]},n,["a"]).answered, (total-choose(37,n)-3*choose(37,n-1))/total);
    close(opening({main:{a:40},routes:[["a"]]},n,["a"],true).answered,1);
    close(opening({main:{a:39,b:1},routes:[["a"]]},n,["b"],true).answered,5/40);
    close(rivals[0].pressure(n),1-choose(37,n)/total);
    close(sharkExtender(n), n===5?0.5419:0.6353,0.00006);
    close(rivals[1].pressure(n), n===5?0.9600:0.9806,0.00006);
    close(rivals[2].pressure(n), n===5?0.3199:0.3852,0.00006);
  }
  const alias="Gate Guardian Three-Piece Ritual";
  assert.equal(cleanCollection({target:alias}).target,currentTitle(alias));
  assert.equal(cleanCollection({counts:{"Red-Eyes B. Dragon":2}}).counts["Red-Eyes Black Dragon"],2);
  assert.equal(summarize([{name:"Linkuriboh",count:1,zone:"main"}],initialCollection).misplaced.length,1);
  for(const opponent of rivals) {
    assert.equal(Object.values(opponent.main).reduce((s,n)=>s+n,0),40);
    for (const key of Object.keys(opponent.main)) assert.ok(cardTypes.has(key) && cardTypes.get(key)!=="extra",key);
    for (const key of Object.keys(opponent.extra)) assert.equal(cardTypes.get(key),"extra",key);
  }
  const { finishes } = await load("tools/shark-finishes");
  assert.deepEqual(finishes.map(f=>f.damage),[9000,8000,10300,8200]);
  for (const result of finishes) {
    assert.equal(result.total,choose(40,6));
    assert.ok(result.wins > 0 && result.wins < result.total);
    console.log(result.title, result.wins, "turn-two finishes on the set Marksman board", (result.rate*100).toFixed(2)+"%");
  }
  const data = [];
  for (const d of builds) {
    assert.ok(d.plan.every(step=>step.length>70),d.name);
    assert.ok(d.routes.length && d.routes.every(r=>r.length>0 && new Set(r).size===r.length && r.every(n=>d.main[n])),d.name);
    const first=opening(d,5), second=opening(d,6);
    assert.equal(first.total,658008);
    assert.equal(second.total,3838380);
    assert.ok(first.access>0 && first.access<=second.access && second.access<=1,d.name);
    const sample = draw(d.main,6);
    assert.ok(sample.length===6 && sample.every(n=>sample.filter(v=>v===n).length<=d.main[n]));
    const list = recipes.get(d.name);
    const parsed=parseList(listText(list),"custom",catalog);
    assert.deepEqual(parsed.unlisted,[],d.name);
    assert.deepEqual(parsed.errors,[],d.name);
    assert.deepEqual(parsed.cards,list,d.name);
    for (const r of rivals) for (const order of [true,false]) {
      const trial=matchup(d,r,order);
      assert.ok(trial.threat>0 && trial.threat<1 && trial.exposed>=-1e-12 && trial.exposed<=trial.access,d.name);
      assert.ok(trial.answered>=0 && trial.answered<=trial.access+1e-12);
      data.push({deck:d.name,opponent:r.name,first:order,start:trial.access,answer:trial.answered,threat:trial.threat,exposed:trial.exposed});
    }
  }
  const { openingReport } = await load("tools/export-openings");
  const report = openingReport();
  assert.equal(report.split("\r\n").length,data.length+1);
  assert.ok(!report.includes("NaN"));
  if (process.env.DECK_AUDIT) console.log(JSON.stringify(data));
  console.log("Checked",data.length,"opening matchups across",builds.length,"Link Evolution recipes.");
}
