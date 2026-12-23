import { useEffect, useState } from "react";
import { Undo2 } from "lucide-react";
import "./duel-log.css";

type Props = { deck: string; opponent: string; modern: boolean };
type Order = "First" | "Second";
type Outcome = "Win" | "Loss" | "Draw";
type Duel = { opponent: string; modern: boolean; order: Order; outcome: Outcome };
type Log = { rows: Duel[]; error?: string };

function valid(row: unknown): row is Duel {
  if (!row || typeof row !== "object") return false;
  const { opponent, modern, order, outcome } = row as Partial<Duel>;
  return typeof opponent === "string" && !!opponent.trim() && typeof modern === "boolean" &&
    (order === "First" || order === "Second") &&
    (outcome === "Win" || outcome === "Loss" || outcome === "Draw");
}

// This log is deliberately separate from the synced progress archive.
function read(key: string): Log {
  let raw;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return { rows: [], error: "Allow local storage in this browser to record duels." };
  }
  if (raw === null) return { rows: [] };
  try {
    const rows: unknown = JSON.parse(raw);
    if (Array.isArray(rows) && rows.every(valid)) return { rows };
  } catch {
    // Leave unreadable results intact, even if the stored text is not JSON.
  }
  return { rows: [], error: "This deck’s saved results could not be read. Recording is paused to preserve them." };
}

function score(rows: Duel[]) {
  const n = rows.length;
  if (!n) return null;
  const wins = rows.filter((d) => d.outcome === "Win").length;
  const losses = rows.filter((d) => d.outcome === "Loss").length;
  const p = wins / n;
  // 95% Wilson score interval for a win vs. any other result.
  const z = 1.959964;
  const center = (wins + z * z / 2) / (n + z * z);
  const margin = z * Math.sqrt(n * p * (1 - p) + z * z / 4) / (n + z * z);
  return {
    record: [wins, losses, n - wins - losses].join("–"),
    percent: Number((100 * p).toFixed(1)) + "%",
    interval: Math.round(100 * (center - margin)) + "–" + Math.round(100 * (center + margin)) + "%",
  };
}

function Results({ title, rows }: { title: string; rows: Duel[] }) {
  return (
    <table className="dl-stats">
      <caption>{title} <span>· {rows.length} {rows.length === 1 ? "duel" : "duels"}</span></caption>
      <thead>
        <tr><th scope="col">Turn</th><th scope="col">W–L–D</th><th scope="col">Win rate</th><th scope="col">95% range</th></tr>
      </thead>
      <tbody>
        {["First", "Second", "All"].map((order) => {
          const result = score(order === "All" ? rows : rows.filter((r) => r.order === order));
          return (
            <tr key={order}>
              <th scope="row">{order}</th>
              <td>{result?.record ?? "0–0–0"}</td>
              <td><b>{result?.percent ?? "—"}</b></td>
              <td>{result?.interval ?? "—"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function MatchLog({ deck, opponent, modern }: Props) {
  const key = "savepoint-link-duels-v1/" + deck;
  const [log, setLog] = useState(() => read(key));
  const [order, setOrder] = useState<Order>("First");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if (event.key !== key && event.key !== null) return;
      setLog(read(key));
      setNotice("");
    };
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [key]);

  const matches = (d: Duel) => d.opponent === opponent && d.modern === modern;
  const selected = log.rows.filter(matches);
  const pooled = log.rows.filter((d) => d.modern);
  const last = selected.at(-1);

  function record(outcome: Outcome | "Undo") {
    const current = read(key);
    if (current.error) {
      setLog(current);
      return;
    }
    const rows = current.rows;
    if (outcome === "Undo") {
      // Do not undo a different result if another tab just changed this matchup.
      if (!last || JSON.stringify(rows.filter(matches)) !== JSON.stringify(selected)) {
        setLog(current);
        setNotice("Results changed. Review the latest duel before undoing.");
        return;
      }
      const target = rows.filter(matches).at(-1)!;
      rows.splice(rows.lastIndexOf(target), 1);
    } else {
      rows.push({ opponent, modern, order, outcome });
    }
    try {
      localStorage.setItem(key, JSON.stringify(rows));
      setLog({ rows });
      setNotice(outcome === "Undo" ? "Last result removed." : "");
    } catch {
      setNotice("Could not save this change. Check available browser storage and try again.");
    }
  }

  return (
    <section className="duel-log" aria-label={"Your duels against " + opponent}>
      <h3>Your duels vs. {opponent}</h3>
      <div className="dl-controls">
        <div className="dl-order" role="group" aria-label="Your turn order">
          {(["First", "Second"] as const).map((turn) => (
            <button type="button" key={turn} aria-pressed={order === turn} onClick={() => setOrder(turn)}>
              {turn}
            </button>
          ))}
        </div>
        <div className="dl-outcome" role="group" aria-label="Record your result">
          {(["Win", "Loss", "Draw"] as const).map((result) => (
            <button type="button" key={result} disabled={!!log.error} onClick={() => record(result)}>
              {result}
            </button>
          ))}
        </div>
      </div>
      {log.error ? <small role="alert">{log.error}</small> : (
        <div className="dl-last">
          <small role="status">
            {last ? `Duel ${selected.length} · ${last.outcome} going ${last.order.toLowerCase()}` : "No duels yet for this matchup. Choose your turn order and record the result."}
          </small>
          {last && (
            <button type="button" aria-label="Undo last result for this matchup" onClick={() => record("Undo")}>
              <Undo2 size={15} aria-hidden="true" /> Undo
            </button>
          )}
        </div>
      )}
      {notice && !log.error && <small role="status">{notice}</small>}
      {(selected.length > 0 || pooled.length > 0) && (
        <>
          <div className="dl-grids">
            {selected.length > 0 && <Results title="This matchup" rows={selected} />}
            {pooled.length > 0 && <Results title="All modern opponents in Link Evolution" rows={pooled} />}
          </div>
          <small>
            Wins ÷ duels, including draws. The 95% Wilson intervals show sampling uncertainty.
            {pooled.length > 0 && " Each modern duel has equal weight, so the opponents you play most count most."}
          </small>
        </>
      )}
      <small>Saved only in this browser. Sync and backups exclude duel results.</small>
    </section>
  );
}

export default function DuelLog(props: Props) {
  return <MatchLog key={JSON.stringify([props.deck, props.opponent, props.modern])} {...props} />;
}
