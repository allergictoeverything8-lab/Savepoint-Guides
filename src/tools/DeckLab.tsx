import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download, Shuffle } from "lucide-react";
import { builds, currentTitle, type DeckSpec } from "../data/yugioh-deck-recipes";
import { draw, matchup, opening, pct, rivals, sharkExtender, type Counts, type Rival } from "./openings";
import { cleanCollection } from "./collection-model";
import { useSavedState } from "../saved-state";
import { limitSources } from "./limits";
import corrections from "./ranked-corrections.json";
import { finishes } from "./shark-finishes";
import { downloadReport } from "./export-openings";
import DuelLog from "./DuelLog";
import "./deck-lab.css";

const lists = builds.slice().sort((a,b) => a.name.localeCompare(b.name));
const count = (cards: Counts) => Object.values(cards).reduce((sum,n) => sum + n, 0);
const changes = (name: string) => Object.hasOwn(corrections,name) ? corrections[name as keyof typeof corrections] : [];
const collection = (deck: string) => "/tools/yugioh-legacy-link-evolution/collection?" + new URLSearchParams({deck});
const full = (n:number) => n.toLocaleString("en-US");

function CardList({main,extra}: {main:Counts; extra:Counts}) {
  return <div className="lab-lists">
    {([["Main",main],["Extra",extra]] as const).map(([zone,cards]) => <div key={zone}>
      <h3>{zone} · {count(cards)}</h3>
      {Object.entries(cards).map(([card,n])=><div key={card}><b>{n}×</b> {card}</div>)}
    </div>)}
  </div>;
}

function Meter({label,value,sub}: {label:string;value:number;sub:string}) {
  return <div className="lab-meter">
    <span>{label}</span>
    <strong>{pct(value)}</strong>
    <div><i style={{width:pct(value)}}/></div>
    <small>{sub}</small>
  </div>;
}

function HandTest({deck}: {deck:DeckSpec}) {
  const [hand, setHand] = useState(() => draw(deck.main,6));
  const hit = (n:number) => deck.routes.find(row=>row.every(name=>hand.slice(0,n).includes(name)));
  const five=hit(5), start=five ?? hit(6);
  return <div className="lab-sample">
    <div className="sp-row sp-between">
      <h3>Deal a practice hand</h3>
      <button className="sp-btn" onClick={()=>setHand(draw(deck.main,6))}><Shuffle size={16}/>Deal again</button>
    </div>
    <div aria-live="polite">
      <div className="lab-hand">{hand.map((name,i)=>
        <div key={i} className={start?.includes(name) ? "lab-hit" : ""}>
          <small>{i===5 ? "Second · draw" : "0"+(i+1)}</small>{name}
        </div>)}</div>
      <p>{start ? <><strong>{five?"In the first five":"After the draw"}</strong> · {start.join(" + ")}</> :
        "No listed opening in these six cards. Look for a defensive play or a way to draw into the engine."}</p>
    </div>
  </div>;
}

function MatchTest({deck, rival}: {deck:DeckSpec; rival:Rival}) {
  const a=matchup(deck,rival,true), b=matchup(deck,rival,false);
  const ai=!!rival.sources;
  return <section className="sp-panel">
    <p className="eyebrow">{ai?"Duelist Challenge":"2020 ranked build"} · {rival.name}</p>
    <h2>{rival.title}</h2>
    <p>This tests opening hands only. Record completed duels below for win rates.</p>
    <p>Tested threat · <strong>{rival.threat}</strong></p>
    <table className="lab-grid">
      <thead><tr><th scope="col">Opening event</th><th scope="col">You first</th><th scope="col">You second</th></tr></thead>
      <tbody>{([
         ["They draw the threat",a.threat,b.threat],
         ["You draw a start + an answer",a.answered,b.answered],
         ["You start, they have it, no listed answer",a.exposed,b.exposed],
      ] as const).map(([label,x,y])=><tr key={label}><th scope="row">{label}</th><td>{pct(x)}</td><td>{pct(y)}</td></tr>)}</tbody>
    </table>
    <p>{rival.tip}</p>
    {rival.name==="Shark" && <p>Shark also sees Abyssteus or Abyssmegalo with enough WATER discards in <strong>{pct(sharkExtender(5))}</strong> of five-card hands and <strong>{pct(sharkExtender(6))}</strong> after a sixth card.</p>}
    {rival.name==="Shark" && <details><summary>Four turn-two finishes against a set Marksman</summary>
      <p>Both players start at 8,000 LP. Shark sets only Atlantean Marksman and passes. You go second with six cards. Assume no interruption. Each percentage counts hands that win immediately by the specified line, across all 3,838,380 possible hands.</p>
      <p>This is one favorable board. Other finishes and later turns are excluded. The calculation makes no assumption about how often Shark plays this way.</p>
      {finishes.map(f=><div className="lab-bench" key={f.title}>
        <h3>{f.title} · {pct(f.rate)}</h3>
        <small>{full(f.wins)} hands · {full(f.damage)} damage</small>
        <p>{f.play}</p>
      </div>)}
    </details>}
    <details><summary>Answers and timing</summary>
      <p><strong>Going first</strong> · {a.answers.join(", ") || "No listed direct answer"}</p>
      <p><strong>Going second</strong> · {b.answers.join(", ") || "No listed direct answer"}</p>
      <p>Both decks shuffle independently. Each side sees its first Main Phase hand, five for the first player and six for the second. The last row multiplies their threat chance by your chance of a start without a spare answer.</p>
      <p>{rival.early ? "A response to their first turn must be in your original five, even if going second. The sixth card can complete your own start." :
        "This compares cards held by each side’s first Main Phase. It assumes time to set traps and an opportunity to respond. A card drawn later cannot stop an earlier play."}</p>
      <p>These are selected interactions. Costs, field conditions, additional counters and the opponent’s actual decisions can change the result. Zero means no match in this specific test.</p>
    </details>
    <details><summary>Inspect the opposing list · {count(rival.main)} Main / {count(rival.extra)} Extra</summary>
      {ai && <p>Offline AI decks can use cards and counts that multiplayer forbids. These cards stay on the opponent’s side of the test.</p>}
      <CardList main={rival.main} extra={rival.extra}/>
      {rival.sources?.map((url)=><a key={url} href={url} className="sp-link" target="_blank" rel="noreferrer">Challenge list · {new URL(url).hostname} ↗</a>)}
    </details>
    <DuelLog deck={deck.name} opponent={rival.name} modern={!ai} />
  </section>;
}

function Compare({select,selected}: {select:(name:string)=>void;selected:string}) {
  const [query,setQuery] = useState("");
  const [sort,setSort] = useState("az");
  const [fixed,setFixed] = useState(false);
  const rows = useMemo(()=>lists.map(d=>({d,a:opening(d,5).access,b:opening(d,6).access})),[]);
  const visible = rows.filter(({d})=> (!fixed || changes(d.name).length) &&
    [d.name,d.archetype,d.era,d.style].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  if(sort!=="az") visible.sort((x,y)=> sort==="a"?y.a-x.a:sort==="b"?y.b-x.b: x.a-y.a);
  return <section className="sp-panel" id="compare-decks">
    <div className="sp-row sp-between">
      <h2>Compare all {builds.length} builds</h2>
      <button type="button" className="sp-btn" onClick={downloadReport}><Download size={16}/>Export all matchups · CSV</button>
    </div>
    <p>Each deck has its own definition of a start. High access can mean a useful search or setup play, even in a deck with a fragile finish.</p>
    <div className="sp-controls">
      <label className="sp-picker">Search decks<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, era or style"/></label>
      <label className="sp-picker">Order<select value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="az">Deck name</option><option value="a">Best access · five</option>
        <option value="b">Best access · six</option><option value="weak">Lowest access · five</option>
      </select></label>
    </div>
    <label className="sp-check"><input type="checkbox" checked={fixed} onChange={e=>setFixed(e.target.checked)}/>Only builds with prior ranked violations ({Object.keys(corrections).length})</label>
    <div className="lab-scroll">
      <table className="lab-grid"><thead><tr><th scope="col">Deck · {visible.length}</th><th scope="col">5 cards</th><th scope="col">6 cards</th></tr></thead>
        <tbody>{visible.map(({d,a,b})=><tr key={d.name} className={selected===d.name?"lab-current":""}>
          <th scope="row"><button className="sp-link" onClick={()=>select(d.name)}>{d.name}</button><small>{d.prefer} · {d.style}</small></th>
          <td>{pct(a)}</td><td>{pct(b)}</td>
        </tr>)}</tbody>
      </table>
      {!visible.length && <p>No builds match those filters.</p>}
    </div>
  </section>;
}

export default function DeckLab() {
  const [params,setParams] = useSearchParams();
  const [stored] = useSavedState<unknown>("collection", {});
  const chosen = currentTitle(params.get("deck") ?? cleanCollection(stored).target);
  const deck = lists.find(d=>d.name===chosen) ?? builds.find(d=>d.name==="Evolzar Lost World Dinosaurs")!;
  const rival = rivals.find(r=>r.name===params.get("vs")) ?? rivals[0];
  const select = (name:string) => setParams({deck:name,vs:rival.name});
  const x=opening(deck,5), y=opening(deck,6);
  const cuts=changes(deck.name);
  return <div className="deck-lab">
    <div className="sp-controls" id="lab-pick">
      <label className="sp-picker">Your build<select value={deck.name} onChange={e=>select(e.target.value)}>
        {lists.map(d=><option key={d.name}>{d.name}</option>)}
      </select></label>
      <label className="sp-picker">Opponent<select value={rival.name} onChange={e=>setParams({deck:deck.name,vs:e.target.value})}>
        {[true,false].map(ai=><optgroup key={String(ai)} label={ai?"Duelist Challenges":"Late-game 2020 builds"}>
          {rivals.filter(r=>!!r.sources===ai).map(r=><option value={r.name} key={r.name}>{r.name}</option>)}
        </optgroup>)}
      </select></label>
      <button className="sp-btn" onClick={()=>document.getElementById("compare-decks")?.scrollIntoView({block:"start"})}>Compare {builds.length} decks</button>
    </div>
    <section className="sp-panel lab-hero">
      <div className="sp-row sp-between">
        <span className="lab-ok"><CheckCircle2 size={16}/> March 2020 · Ranked checks passed</span>
        <small>{count(deck.main)} Main · {count(deck.extra)} Extra · 0 Side</small>
      </div>
      <h2>{deck.name}</h2>
      <p>{deck.style} · {deck.era} · <strong>Prefer going {deck.prefer.toLowerCase()}</strong></p>
      <div className="lab-pair">
        <Meter label="First · five cards" value={x.access} sub={full(x.good)+" of "+full(x.total)+" hands"}/>
        <Meter label="Second · after drawing" value={y.access} sub={full(y.good)+" of "+full(y.total)+" hands"}/>
      </div>
      <p>These odds measure <strong>opening access</strong>. A hand qualifies when it contains every card in at least one listed pattern. A complete combo or a win can still depend on costs, available targets and opposing plays.</p>
      <details><summary>What counts as a start? · {deck.routes.length} patterns</summary>
        <p>One line is enough. Each hand counts once, even if several lines match. The calculation stops before searches and extra draws. Conditional plays assume the required board or targets exist.</p>
        <ul>{deck.routes.map((r,i)=><li key={i}>{r.join(" + ")}</li>)}</ul>
      </details>
      <details><summary>Full deck and ranked checks{cuts.length?" · "+cuts.length+" prior violations fixed":""}</summary>
        <p>Checked against the 10,027-card pool, including deck placement, shared names and 228 copy restrictions. Personal overrides in Collection do not change these tests.</p>
        {cuts.map(([n,was,max])=><div key={n}>{n} · {was} → {deck.main[n] ?? deck.extra[n] ?? 0} (limit {max})</div>)}
        <CardList main={deck.main} extra={deck.extra}/>
        {limitSources.slice(0,3).map(s=><a className="sp-link" key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>)}
      </details>
      <Link className="sp-link" to={collection(deck.name)}>Check missing cards and packs <ArrowRight size={16}/></Link>
    </section>
    <section className="sp-panel">
      <h2>How to play</h2>
      <div className="lab-lines">
        <div><h3>Primary line</h3><p>{deck.plan[0]}</p></div>
        <div><h3>Follow-up and limits</h3><p>{deck.plan[1]}</p></div>
      </div>
      <HandTest key={deck.name} deck={deck}/>
    </section>
    <MatchTest deck={deck} rival={rival}/>
    <Compare selected={deck.name} select={(name)=>{
      select(name);
      document.getElementById("lab-pick")?.scrollIntoView({block:"start"});
    }}/>
  </div>;
}
