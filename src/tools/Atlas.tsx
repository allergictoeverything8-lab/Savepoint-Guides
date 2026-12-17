import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Circle, MapPin, Search } from "lucide-react";
import { useSavedState } from "../saved-state";
import { atlasStops, categories, places, stages, type AtlasStop } from "./atlas-data";
import { Terrain, frameFor } from "./atlas-terrain";
import "./atlas.css";

const priority = { now: "Detour now", later: "Return later", "on-the-way": "On the way" };
const normalize = (s: string) => s.toLowerCase().replace(/[’']/g, "");
const views = ["World", "Route", "Close-up"];

type Props = { gameId: string; stage: number };
export default function Atlas(props: Props) {
  return <RouteMap key={props.stage} {...props} />;
}

function RouteMap({ gameId, stage }: Props) {
  const [visited, setVisited] = useSavedState("atlas", {} as Record<string, boolean>);
  const [scope, setScope] = useState(stages[stage] ? stage : 0);
  const [kind, setKind] = useState("");
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState(false);
  const [selection, select] = useState("");
  const [zoom, setZoom] = useState(1);
  const detail = useRef<HTMLElement>(null);
  const route = atlasStops.filter(s => scope === -1 || s.stage === scope);
  const done = route.filter(s => visited[s.id]).length;
  const tokens = normalize(query.trim()).split(/\s+/);
  const visible = route.filter(s => {
    if ((pending && visited[s.id]) || (kind && kind !== s.category)) return false;
    const index = normalize([places[s.place][0], s.name, s.location, s.payoff, s.timing, ...s.steps].join(" "));
    return tokens.every(word => index.includes(word));
  });
  const active = visible.find(s => s.id === selection) ?? visible.find(s => !visited[s.id]) ?? visible[0];
  const index = visible.indexOf(active);
  const markers = [...new Set(visible.map(s => s.place))];
  const frame = frameFor(markers, zoom, active?.place);
  const toggle = (stop: AtlasStop) => {
    select(stop.id);
    setVisited(prev => ({ ...prev, [stop.id]: !prev[stop.id] }));
  };
  function reset() {
    setPending(false);
    setQuery("");
    setKind("");
    select("");
    setZoom(1);
  }

  return (
    <section className="atlas-root" aria-label="Dragon’s Dogma 2 route map">
      <div className="atlas-controls">
        <label>Map filter
          <select value={scope} onChange={e => { setScope(+e.target.value); reset(); }}>
            {stages.map((name, i) => (
              <option key={i} value={i}>{name}{stage === i ? " · Current" : ""}</option>
            ))}
            <option value={-1}>All stages · Spoilers</option>
          </select>
        </label>
        <label>Objective
          <select value={kind} onChange={e => setKind(e.target.value)}>
            <option value="">All types</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Search this view
          <span><Search size={17} aria-hidden />
            <input type="search" value={query} placeholder="Item, place or quest" onChange={e => setQuery(e.target.value)} />
          </span>
        </label>
      </div>
      <div className="atlas-summary">
        <span aria-live="polite">{done} of {route.length} complete</span>
        <progress value={done} max={route.length} aria-label="Route completion"/>
        <label><input type="checkbox" checked={pending} onChange={e => setPending(e.target.checked)} />Hide completed</label>
      </div>
      {!active ? (
        <div className="atlas-empty">
          <p>{done === route.length && pending ? "You’ve finished this route." : "No matching objectives in this view."}</p>
          <button type="button" onClick={reset}>Clear filters</button>
          {scope >= 0 && <button type="button" onClick={() => setScope(-1)}>Search all stages · Spoilers</button>}
        </div>
      ) : (
        <>
          <div className="atlas-layout">
            <figure className="atlas-map">
              <div className="atlas-toolbar" role="group" aria-label="Map zoom">
                {views.map((view, i) => (
                  <button key={view} type="button" aria-pressed={zoom === i} onClick={() => setZoom(i)}>{view}</button>
                ))}
              </div>
              <div className="atlas-surface">
                <Terrain frame={frame} markers={markers} drained={scope === 7} route={scope !== -1}/>
                {markers.map((place, i) => {
                  const [name, x, y] = places[place];
                  const left = (x - frame.x) / frame.w * 100;
                  const top = (y - frame.y) / frame.h * 100;
                  if (left < 4 || top < 4 || left > 96 || top > 96) return null;
                  const stops = visible.filter(s => s.place === place);
                  const first = stops.find(s => !visited[s.id]);
                  const title = `${i + 1}. ${name} · ${stops.length} objective${stops.length === 1 ? "" : "s"}`;
                  return (
                    <button key={place} type="button" title={title} aria-label={title}
                      className="atlas-pin" aria-pressed={place === active.place} data-done={!first}
                      style={{ left: left + "%", top: top + "%" }}
                      onClick={() => select((first ?? stops[0]).id)}>
                      {first ? i + 1 : <Check size={16} aria-hidden />}
                    </button>
                  );
                })}
              </div>
              <figcaption>
                <strong><MapPin size={16} aria-hidden />{markers.indexOf(active.place) + 1}. {places[active.place][0]}</strong>
                Approximate locations only. {scope === -1 ? "Choose one stage for a suggested route." : "Dashes connect recommended stops. Follow the in-game map for roads."}
                {scope === 7 && " The coast shows the old waterline."}
              </figcaption>
            </figure>
            <article className="atlas-detail" ref={detail} tabIndex={-1}>
              <div className="atlas-navigate">
                <button type="button" aria-label="Previous objective" disabled={index <= 0} onClick={() => select(visible[index - 1].id)}><ChevronLeft size={19}/></button>
                <span>Objective {index + 1} of {visible.length}</span>
                <button type="button" aria-label="Next objective" disabled={index + 1 >= visible.length} onClick={() => select(visible[index + 1].id)}><ChevronRight size={19}/></button>
              </div>
              <div aria-live="polite">
                <div className="atlas-meta">Stage {active.stage + 1} · {active.category} · {priority[active.priority]}</div>
                <h3>{active.name}</h3>
                <p>{active.payoff}</p>
                <p><strong>Where</strong> {active.location}</p>
                <p><strong>When</strong> {active.timing}</p>
              </div>
              <button type="button" className="atlas-check" aria-pressed={!!visited[active.id]} onClick={() => toggle(active)}>
                {visited[active.id] ? <Check size={17}/> : <Circle size={16}/>}
                {visited[active.id] ? "Completed · Undo" : "Mark complete"}
              </button>
              <details key={active.id}>
                <summary>Directions and tips</summary>
                <ol>{active.steps.map((step,i) => <li key={i}>{step}</li>)}</ol>
                {active.tips?.map((tip,i) => <p key={i}>{tip}</p>)}
              </details>
              <div className="atlas-sources">
                {active.sources.map(({label, url}) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={14} aria-hidden /></a>
                ))}
              </div>
            </article>
          </div>
          <h3 className="atlas-list-title">{scope === -1 ? "All matching objectives" : "Suggested order"}</h3>
          <ol className="atlas-route">
            {visible.map(stop => (
              <li key={stop.id}>
                <button type="button" aria-current={active === stop} onClick={() => {
                  select(stop.id);
                  detail.current?.focus({ preventScroll: true });
                  detail.current?.scrollIntoView({ block: "nearest" });
                }}>
                  <span>{markers.indexOf(stop.place) + 1}</span>
                  <span><small>{places[stop.place][0]} · {stop.category}</small>{stop.name}</span>
                  {visited[stop.id] ? <Check size={18} aria-label="Complete"/> : <Circle size={15} aria-label="Incomplete"/>}
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
      <footer className="atlas-footer">
        <Link to={`/game/${gameId}/dd2-treasure-route`}>Treasure &amp; power-ups guide</Link>
        <a href="https://allthings.how/dragons-dogma-2/map/" target="_blank" rel="noopener noreferrer">Detailed world map <ArrowUpRight size={14}/></a>
      </footer>
    </section>
  );
}
