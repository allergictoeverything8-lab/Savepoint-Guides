import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react";
import { leonidaRoutes, weapons } from "./leonida-data";
import { useSavedState } from "../saved-state";
import { questKey, type Tasks } from "./planning";
import "./leonida.css";

const normalize = (text: string) => text.toLowerCase().replace(/[’']/g, "");
type Props = { gameId: string; stage: number };
export default function Leonida(props: Props) {
  return <RouteBoard key={props.stage} {...props} />;
}

function RouteBoard({ gameId, stage }: Props) {
  const [tasks, save] = useSavedState<Tasks>("tasks", {});
  const [filter, setFilter] = useState(leonidaRoutes[stage] ? stage : 0);
  const [search, setSearch] = useState("");
  const [chosen, choose] = useState("");
  const [hide, setHide] = useState(false);
  const words = normalize(search).trim().split(/\s+/);
  const route = leonidaRoutes[filter];
  const candidates = (route?.stops ?? leonidaRoutes.flatMap((r) => r.stops)).map((s) => ({
    ...s,
    id: questKey(gameId, s.key),
    status: tasks[questKey(gameId, s.key)],
  }));
  const done = candidates.filter((s) => s.status === "done").length;
  const pins = candidates.filter((s) => {
    if (hide && (s.status === "done" || s.status === "skip")) return false;
    const text = normalize([s.place, s.quest.name, s.quest.start, ...s.quest.steps].join(" "));
    return words.every((word) => text.includes(word));
  });
  const current =
    pins.find((s) => s.key === chosen) ??
    pins.find((s) => s.status !== "done" && s.status !== "skip") ??
    pins[0];
  const index = pins.indexOf(current);
  function toggle() {
    choose(current.key);
    save((prev) => {
      const next = { ...prev };
      if (prev[current.id] === "done") delete next[current.id];
      else next[current.id] = "done";
      return next;
    });
  }

  return (
    <section className="leo-root" aria-label="Leonida routes">
      <div className="leo-controls">
        <select
          aria-label="Select a chapter route"
          value={filter}
          onChange={(e) => {
            setFilter(+e.target.value);
            setSearch("");
            choose("");
          }}
        >
          {leonidaRoutes.map((r, i) => (
            <option key={i} value={i}>
              {i + 1}. {r.title}
              {stage === i && " · Current"}
            </option>
          ))}
          <option value={-1}>All routes · Spoilers</option>
        </select>
        <label>
          <Search size={17} aria-hidden />
          <input
            type="search"
            aria-label="Search stops"
            placeholder="Find a place or mission"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      <div className="leo-row">
        <span aria-live="polite">
          {done} of {candidates.length} done in planner
        </span>
        <label>
          <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} /> Hide done &amp;
          skipped
        </label>
      </div>
      {current ? (
        <div className="leo-layout">
          <section className="leo-board">
            <h3>{route?.title ?? "All Leonida routes"}</h3>
            <p>
              Suggested order only. Markers represent area stops or tasks. Use your in-game map for exact
              positions.
            </p>
            <ol>
              {pins.map((pin, i) => (
                <li key={pin.id}>
                  <button type="button" aria-current={pin.id === current.id} onClick={() => choose(pin.key)}>
                    <span>{pin.status === "done" ? <Check size={17} aria-label="Done" /> : i + 1}</span>
                    <span>
                      <strong>{pin.place}</strong>
                      <small>
                        {!route && "Ch. " + pin.chapter + " · "}
                        {pin.quest.name.replace(/^(Moses|Randy|Papa Audacity): /, "")}
                        {pin.status === "skip" && " · Skipped"}
                      </small>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </section>
          <article className="leo-card">
            <div className="leo-row">
              <button
                type="button"
                disabled={index <= 0}
                onClick={() => choose(pins[index - 1].key)}
                aria-label="Previous stop"
              >
                <ChevronLeft size={18} />
              </button>
              <span>
                Stop {index + 1} of {pins.length}
              </span>
              <button
                type="button"
                disabled={index + 1 === pins.length}
                onClick={() => choose(pins[index + 1].key)}
                aria-label="Next stop"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div aria-live="polite">
              <strong>
                <MapPin size={16} aria-hidden /> Ch. {current.chapter} · {current.place}
              </strong>
              <h3>{current.quest.name}</h3>
              <p>{leonidaRoutes[current.chapter - 1].note}</p>
              <p>{current.quest.start}</p>
              {current.chapter !== 5 && <p>{current.quest.steps[0]}</p>}
              {current.tip && <p className="leo-tip">{current.tip}</p>}
              {current.status === "skip" && <p>Skipped in planner</p>}
            </div>
            <button
              className="leo-done"
              type="button"
              aria-pressed={current.status === "done"}
              onClick={toggle}
            >
              {current.status === "done" ? "Completed · Undo" : "Mark complete"}
            </button>
            <a href={current.url} target="_blank" rel="noopener noreferrer">
              {current.url === weapons ? "Chapter 1 weapon locations" : "PowerPyx walkthrough"}{" "}
              <ArrowUpRight size={14} />
            </a>
            <Link to={`/game/${gameId}/${current.section}`}>Chapter {current.chapter} optional guide</Link>
          </article>
        </div>
      ) : (
        <div className="leo-empty">
          No matching stops.{" "}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setHide(false);
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <a href="https://gta6missables.com/map/" target="_blank" rel="noopener noreferrer">
        Open the interactive Leonida community map <ArrowUpRight size={15} />
      </a>
    </section>
  );
}
