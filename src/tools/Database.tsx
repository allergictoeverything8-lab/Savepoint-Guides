import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, ChevronDown, Search } from "lucide-react";
import { buildDatabase, searchable, type Entry } from "./database-index";
import "./database.css";

type Props = { gameId: string; stage: number; dlc: boolean };
const levels = ["verified", "reported", "disputed", "recommended"] as const;
const levelLabels = {
  verified: "Verified",
  reported: "Reported",
  disputed: "Disputed",
  recommended: "Recommended",
};
const categories: Record<Entry["category"], string> = {
  deadline: "Deadline",
  timer: "Timer",
  opportunity: "Opportunity",
  reward: "Reward",
  mechanic: "Mechanic",
  activity: "Quest or activity",
  treasure: "Treasure",
};
const batch = 12;

function Result({ entry, gameId, stage }: { entry: Entry; gameId: string; stage: number }) {
  const { fact, activity, status } = entry;
  return (
    <article className="db-card">
      <div className="db-meta">
        <span className="db-badge" data-level={status}>
          {levelLabels[status]}
        </span>
        <span>{categories[entry.category]}</span>
        {entry.dlc && <span>Dark Arisen</span>}
        {typeof entry.stage === "number" && (
          <span>
            Stage {entry.stage + 1}
            {entry.stage === stage && " · Current"}
          </span>
        )}
      </div>
      <h3>{entry.title}</h3>
      {fact?.quest && !searchable(entry.title).includes(searchable(fact.quest)) && (
        <span className="db-quest">{fact.quest}</span>
      )}
      <p>{entry.claim}</p>
      <div className="db-attribution">
        <div className="db-review">
          {fact ? (
            <>
              {fact.version} · Checked <time dateTime={fact.checked}>{fact.checked}</time>
            </>
          ) : (
            "Guide notes · No source attached"
          )}
        </div>
        <div className="db-links">
          {fact?.sources.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
              <span>{source.label}</span>
              <ArrowUpRight size={15} aria-hidden />
            </a>
          ))}
          {entry.section && (
            <Link to={`/game/${gameId}/${entry.section}`} aria-label={`Open guide for ${entry.title}`}>
              <BookOpen size={15} aria-hidden /> Open guide
            </Link>
          )}
        </div>
      </div>
      {activity && (
        <details className="db-details">
          <summary>
            {fact ? "Guide notes · No source attached" : "Timing, rewards and steps"}
            <ChevronDown size={16} aria-hidden />
          </summary>
          {fact && (
            <p>
              <strong>Start</strong> {activity.start}
            </p>
          )}
          <p>
            <strong>Timing</strong> {activity.finish}
          </p>
          {activity.reward && (
            <p>
              <strong>Reward</strong> {activity.reward}
            </p>
          )}
          <ol>
            {activity.steps.map((text, i) => (
              <li key={i}>{text}</li>
            ))}
          </ol>
          {activity.choices?.map((c, i) => (
            <p key={i}>
              <strong>{c.label}</strong> {c.result}
            </p>
          ))}
          {activity.tips?.map((tip, i) => (
            <p key={i}>
              <strong>Tip</strong> {tip}
            </p>
          ))}
        </details>
      )}
    </article>
  );
}

function SearchDatabase({ gameId, stage, dlc }: Props) {
  const { entries, stages } = useMemo(() => buildDatabase(gameId, dlc), [gameId, dlc]);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState<"" | Entry["status"]>("");
  const [sourced, setSourced] = useState(false);
  const [limit, setLimit] = useState(batch);

  const words = searchable(query).split(" ").filter(Boolean);
  const matches = entries.filter(
    (e) =>
      (!scope || (scope === "dlc" ? e.dlc : scope === String(e.stage))) &&
      (!category || category === e.category || (category === "activity" && e.fact?.quest)) &&
      (!sourced || e.fact?.sources.length) &&
      words.every((word) => e.searchKey.includes(word)),
  );
  const rank = (e: (typeof entries)[number]) =>
    (words.every((word) => e.titleKey.includes(word)) ? 4 : 0) +
    (e.fact ? 2 : 0) +
    (e.stage === stage ? 1 : 0);
  const results = matches.filter((e) => !level || level === e.status).sort((a, b) => rank(b) - rank(a));
  const reset = () => {
    setQuery("");
    setScope("");
    setCategory("");
    setLevel("");
    setSourced(false);
    setLimit(batch);
  };

  return (
    <section className="db-root" aria-label="Search game entries">
      <div className="db-controls" onChange={() => setLimit(batch)}>
        <label className="db-search">
          <Search size={19} aria-hidden />
          <input
            type="search"
            aria-label="Search entries"
            placeholder="Search quests, rewards…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="db-selects">
          <label>
            Filter by stage
            <select value={scope} onChange={(e) => setScope(e.target.value)}>
              <option value="">All stages</option>
              {stages.map((story, i) => (
                <option key={i} value={i}>
                  {i + 1}
                  {i === stage ? " · Current" : ""} · {story}
                </option>
              ))}
              {entries.some((e) => e.dlc) && <option value="dlc">Dark Arisen only</option>}
            </select>
          </label>
          <label>
            Entry type
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All types</option>
              {Object.entries(categories).map(
                ([key, name]) =>
                  entries.some((e) => e.category === key) && (
                    <option key={key} value={key}>
                      {name}
                    </option>
                  ),
              )}
            </select>
          </label>
          <label className="db-sourced">
            <input type="checkbox" checked={sourced} onChange={(e) => setSourced(e.target.checked)} />
            Linked sources only
          </label>
        </div>
        <div className="db-levels" role="group" aria-label="Evidence status">
          {(["", ...levels] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={level === key}
              data-level={key}
              onClick={() => {
                setLevel(key);
                setLimit(batch);
              }}
            >
              {key ? levelLabels[key] : "All"}
              <span>{key ? matches.filter((e) => e.status === key).length : matches.length}</span>
            </button>
          ))}
        </div>
        <details className="db-help">
          <summary>How to read the labels</summary>
          <p>
            <strong>Verified</strong> means the linked evidence supports the claim for the version shown.
            <strong> Reported</strong> entries still need confirmation, including notes from the guide.
            <strong> Disputed</strong> marks conflicting accounts.
            <strong> Recommended</strong> is strategy advice. A suggested stage is a planning aid, never proof
            of a deadline.
          </p>
        </details>
      </div>
      <div className="db-summary">
        <span role="status">
          {results.length} {results.length === 1 ? "entry" : "entries"}
          {results.length > limit && ` · Showing ${limit}`}
        </span>
        <button type="button" onClick={reset} disabled={!query && !scope && !category && !sourced && !level}>
          Clear filters
        </button>
      </div>
      <div className="db-results">
        {results.slice(0, limit).map((e) => (
          <Result key={e.id} entry={e} gameId={gameId} stage={stage} />
        ))}
        {!results.length && (
          <p className="db-empty">No matching entries. Try a shorter name or clear the filters.</p>
        )}
      </div>
      {results.length > limit && (
        <button className="db-more" type="button" onClick={() => setLimit((n) => n + batch)}>
          Show {Math.min(batch, results.length - limit)} more
        </button>
      )}
    </section>
  );
}

export default function Database(props: Props) {
  return <SearchDatabase key={`${props.gameId}-${props.dlc}`} {...props} />;
}
