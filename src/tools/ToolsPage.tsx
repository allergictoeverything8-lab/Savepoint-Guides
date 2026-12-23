import { lazy, Suspense } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Database as Data,
  Layers,
  FlaskConical,
  ListChecks,
  Map,
  Route,
  Swords,
} from "lucide-react";
import { Link, Navigate, NavLink, useNavigate, useParams } from "react-router-dom";
import { games, getGame } from "../data/games";
import { getSectionItemIds } from "../guide-utils";
import { useProgress } from "../progress";
import { useSavedState } from "../saved-state";
import { gearById, vocations } from "./equipment-data";
import { dd, gta, route, stageName, ygo, type Profile } from "./planning";
import Planner from "./Planner";

const Leonida = lazy(() => import("./Leonida"));
const Atlas = lazy(() => import("./Atlas"));
const DeckLab = lazy(() => import("./DeckLab"));
const Collection = lazy(() => import("./Collection"));
const Equipment = lazy(() => import("./Equipment"));
const Database = lazy(() => import("./Database"));

export function toolList(id: string) {
  return [
    { key: "planner", label: "Planner", title: "Your next move", Icon: Route },
    { key: "advance", label: "Before you advance", title: "Before you advance", Icon: ListChecks },
    { key: "database", label: "Database", title: "Game database", Icon: Data },
    ...(id === dd
      ? [{ key: "equipment", label: "Equipment", title: "Equipment optimizer", Icon: Swords }]
      : []),
    ...(id === dd || id === gta ? [{ key: "map", label: "Map", title: "Route map", Icon: Map }] : []),
    ...(id === ygo
      ? [
          { key: "collection", label: "Collection", title: "Card collection", Icon: Layers },
          { key: "lab", label: "Deck lab", title: "Deck lab", Icon: FlaskConical },
        ]
      : []),
  ];
}

export default function ToolsPage() {
  const { gameId, tool } = useParams();
  const navigate = useNavigate();
  const [profiles, set] = useSavedState<Record<string, Partial<Profile>>>("profiles", {});
  const { isItemComplete } = useProgress();
  const game = getGame(gameId);
  if (!game?.guide) return <Navigate to="/" replace />;
  const id = game.id;
  const base = "/tools/" + id + "/";
  const list = toolList(id);
  const selected = list.find((t) => t.key === tool);
  const { section, stages } = route(game);
  if (!section || !stages.length) return <Navigate to={"/game/" + id} replace />;
  if (!selected) return <Navigate to={base + "planner"} replace />;
  const stored = profiles[id] ?? {};
  const checkpoints = id === dd ? getSectionItemIds(game.guide.sections[0]).slice(0, stages.length) : [];
  const inferred = checkpoints.findIndex((key) => !isItemComplete(id, key));
  const index = Math.min(stages.length - 1, stored.stage ?? (inferred < 0 ? checkpoints.length : inferred));
  const profile: Profile = {
    stage: index,
    level: stored.level,
    dlc: stored.dlc ?? false,
    goal: stored.goal ?? "power",
    vocation: stored.vocation && vocations.includes(stored.vocation) ? stored.vocation : vocations[0],
    equipped: (stored.equipped ?? []).filter((k) => gearById.has(k)),
    owned: (stored.owned ?? []).filter((k) => gearById.has(k)),
  };
  const patch = (change: Partial<Profile>) => set((prev) => ({ ...prev, [id]: { ...prev[id], ...change } }));
  const selectGame = (target: string) =>
    navigate("/tools/" + target + "/" + (toolList(target).some((t) => t.key === tool) ? tool : "planner"));
  return (
    <div className={"sp-work page-enter accent-" + game.accent}>
      <div className="sp-row sp-between">
        <label className="sp-pick">
          <span className="eyebrow">Game</span>
          <select aria-label="Game" value={id} onChange={(e) => selectGame(e.target.value)}>
            {games
              .filter((g) => g.guide)
              .map((g) => (
                <option key={g.id} value={g.id}>
                  {g.shortTitle}
                </option>
              ))}
          </select>
        </label>
        <Link className="sp-link" to={"/game/" + id + "/" + section.id}>
          <BookOpen size={16} /> Walkthrough <ArrowUpRight size={14} />
        </Link>
      </div>
      <nav aria-label="Game tools" className="sp-tabs">
        {list.map(({ key, label, Icon }) => (
          <NavLink key={key} to={base + key}>
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="sp-title">
        <h1>{selected.title}</h1>
        {tool !== "collection" && tool !== "lab" && (
          <label className="sp-picker">
            Story progress
            <select value={index} onChange={(e) => patch({ stage: Number(e.target.value) })}>
              {stages.map((s, i) => (
                <option key={i} value={i}>
                  {stageName(id, s, i)}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {id === dd && tool !== "equipment" && tool !== "map" && (
        <label className="sp-check">
          <input type="checkbox" checked={profile.dlc} onChange={(e) => patch({ dlc: e.target.checked })} />
          Include Dark Arisen tips
        </label>
      )}
      <Suspense fallback={<p role="status">Loading {selected.label.toLowerCase()}…</p>}>
        {tool === "equipment" ? (
          <Equipment
            stage={index}
            vocation={profile.vocation}
            owned={profile.owned}
            equipped={profile.equipped}
            setVocation={(vocation) => patch({ vocation })}
            setEquipped={(equipped) => patch({ equipped })}
            setOwned={(owned) => patch({ owned })}
          />
        ) : tool === "map" && id === gta ? (
          <Leonida key={index} stage={index} gameId={id} />
        ) : tool === "map" ? (
          <Atlas stage={index} gameId={id} />
        ) : tool === "database" ? (
          <Database key={id} gameId={id} stage={index} dlc={profile.dlc} />
        ) : tool === "lab" ? (
          <DeckLab />
        ) : tool === "collection" ? (
          <Collection />
        ) : (
          <Planner
            key={id + tool + index}
            game={game}
            profile={profile}
            patch={patch}
            checkpoint={checkpoints[index]}
            advance={tool === "advance"}
          />
        )}
      </Suspense>
    </div>
  );
}
