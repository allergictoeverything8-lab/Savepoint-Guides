import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, Clock3, Flag, RotateCcw, Swords } from "lucide-react";
import type { Game } from "../types";
import { useSavedState } from "../saved-state";
import { useProgress } from "../progress";
import { defaultStat, gearById, gearName, recommendedWeapon, unlocks, vocations } from "./equipment-data";
import {
  dd,
  ygo,
  gta,
  plan,
  route,
  stageName,
  open,
  type Profile,
  type Task,
  type Tasks,
  type Status,
} from "./planning";

interface Props {
  game: Game;
  profile: Profile;
  patch: (change: Partial<Profile>) => void;
  advance: boolean;
  checkpoint?: string;
}
type Change = (task: Task, state?: Status) => void;
function Item({ t, change, featured = false }: { t: Task; change: Change; featured?: boolean }) {
  const done = !open(t);
  const f = t.source;
  return (
    <div className={"sp-task" + (done ? " sp-closed" : "")}>
      <div className="sp-task-body">
        <div className="sp-row">
          {t.status && (
            <small className={t.status === "active" ? "sp-warn" : "sp-green"}>
              {t.status === "active" ? "In progress" : t.status === "skip" ? "Skipped" : "Done"}
            </small>
          )}
          {f && (
            <small className={"sp-proof sp-" + f.status}>
              {f.status} · {f.category}
            </small>
          )}
          {t.sensitive && !f && <small className="sp-warn">Guide timing · Check in game</small>}
        </div>
        <h3>{t.title}</h3>
        {!done && (
          <>
            {f && <p>{f.claim}</p>}
            {t.note && !f && <p>{t.note}</p>}
            {t.detail &&
              (f ? (
                <details>
                  <summary>Guide notes</summary>
                  <p>
                    {t.note} {t.detail}
                  </p>
                </details>
              ) : (
                <p>{t.detail}</p>
              ))}
            {f && (
              <div className="sp-cites">
                {f.sources.map((s, i) => (
                  <a key={i} href={s.url} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div className="sp-row">
        {done ? (
          <button className="sp-btn" onClick={() => change(t)}>
            <RotateCcw size={14} /> Undo
          </button>
        ) : (
          <>
            <button className={featured ? "sp-go" : "sp-btn"} onClick={() => change(t, "done")}>
              <Check size={15} /> Done
            </button>
            {t.quest && (
              <button
                className="sp-btn"
                aria-pressed={t.status === "active"}
                onClick={() => change(t, t.status === "active" ? undefined : "active")}
              >
                {t.status === "active" ? "Unmark started" : "Started"}
              </button>
            )}
            <button className="sp-text" onClick={() => change(t, "skip")}>
              Skip
            </button>
          </>
        )}
      </div>
    </div>
  );
}
function Group({
  title,
  note,
  tasks,
  change,
  expanded = true,
}: {
  title: string;
  note?: string;
  tasks: Task[];
  change: Change;
  expanded?: boolean;
}) {
  const [show, setShow] = useState(false);
  if (!tasks.length) return null;
  const remaining = tasks.filter(open);
  const closed = tasks.length - remaining.length;
  return (
    <details className="sp-panel sp-group" open={expanded}>
      <summary>
        {title}
        <span>{remaining.length} open</span>
      </summary>
      {note && <p>{note}</p>}
      {closed > 0 && (
        <button className="sp-text" onClick={() => setShow(!show)}>
          {show ? "Hide" : "Show"} {closed} done or skipped
        </button>
      )}
      {(show ? tasks : remaining).map((t) => (
        <Item key={t.id} t={t} change={change} />
      ))}
    </details>
  );
}

export default function Planner({ game, profile, patch, checkpoint, advance }: Props) {
  const [tasks, setTasks] = useSavedState<Tasks>("tasks", {});
  const [visited, setVisited] = useSavedState<Record<string, boolean>>("atlas", {});
  const [collection] = useSavedState<{ target?: string; counts?: Record<string, number> }>("collection", {});
  const { isItemComplete, toggleItem } = useProgress();
  const nav = useNavigate();
  const id = game.id,
    base = "/tools/" + id + "/";
  const index = profile.stage;
  const { level, vocation, equipped, owned } = profile;
  const { stages } = route(game);
  const { next, stage, windows, steps, sensitive, active, optional, checks, deadlines, finds } = plan(
    game,
    profile,
    tasks,
    visited,
  );
  const change: Change = (t, status) => {
    if (t.pin) setVisited((prev) => ({ ...prev, [t.pin!]: status === "done" }));
    setTasks((prev) => {
      const out = { ...prev };
      if (status && !(t.pin && status === "done")) out[t.id] = status;
      else delete out[t.id];
      return out;
    });
  };
  const nextStage = stages[index + 1];
  const compatible = equipped.filter((k) => gearById.get(k)?.forVocations.includes(vocation));
  const upgrade = id === dd && recommendedWeapon(vocation, index, equipped, owned);
  const windowCount = sensitive.filter(open).length + windows.filter(open).length;
  const heading = active.length
    ? "In progress · Check the time window"
    : next && deadlines.includes(next)
      ? "Check before moving on"
      : next && steps.includes(next)
        ? "Next story step"
        : "Suggested stop";
  const sub = stage.detour.optionalSection;
  const groups = { change };
  const go = () => {
    if (checkpoint && !isItemComplete(id, checkpoint)) toggleItem(id, checkpoint);
    if (nextStage) {
      patch({ stage: index + 1 });
      nav(base + "planner");
    }
  };

  return (
    <>
      {!advance && (
        <div className="sp-controls">
          <label className="sp-picker">
            Priority
            <select value={profile.goal} onChange={(e) => patch({ goal: e.target.value })}>
              <option value="power">
                {id === ygo ? "Deck upgrades" : id === gta ? "Money & weapons" : "Build power"}
              </option>
              <option value="story">Story first</option>
              {id === dd && <option value="loot">Treasure first</option>}
              <option value="completion">Completion</option>
            </select>
          </label>
          {id === dd && (
            <>
              <label className="sp-picker">
                Vocation
                <select value={vocation} onChange={(e) => patch({ vocation: e.target.value })}>
                  {vocations.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label className="sp-picker">
                Level
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="999"
                  placeholder="Optional"
                  value={level ?? ""}
                  onChange={(e) =>
                    patch({
                      level: e.target.value
                        ? Math.min(999, Math.max(1, Math.floor(+e.target.value)))
                        : undefined,
                    })
                  }
                />
              </label>
            </>
          )}
        </div>
      )}
      <section className="sp-panel sp-focus">
        <div className="sp-row sp-between">
          <span className="eyebrow">{advance ? "Review this stage" : next ? heading : "Stage reviewed"}</span>
          <small>
            {steps.filter((t) => t.status === "done").length} of {steps.length} story steps done
          </small>
        </div>
        {advance ? (
          <>
            <h2>{stage.story}</h2>
            <p>
              {active.length > 0
                ? active.length + " time-sensitive activities marked started. Check your quest log first."
                : windowCount
                  ? windowCount +
                    " timing reminders to review. Mark a quest started only after accepting it in game."
                  : "No outstanding timing reminders listed here. Check your in-game log for any other conditions."}
            </p>
            <p>
              <small>
                Only sourced, verified cutoffs appear as confirmed deadlines. Guide windows include suggested
                cleanup and may overlap individual quests.
              </small>
            </p>
          </>
        ) : (
          <>
            {next ? (
              <Item t={next} change={change} featured />
            ) : (
              <p>You’ve handled or skipped this stage’s tasks. Review your choices before moving on.</p>
            )}
            <Link className="sp-link" to={base + "advance"}>
              <Flag size={15} /> Before you advance · {windowCount} timing reminders <ArrowRight size={15} />
            </Link>
          </>
        )}
      </section>
      {advance && (
        <>
          <Group title="Confirmed deadlines" tasks={deadlines} {...groups} />
          <Group
            title="Time-sensitive activities"
            tasks={checks}
            note="A short window may depend on a trigger, a scene or the calendar. Starting a task here only tracks your progress."
            {...groups}
          />
          <Group
            title="Guide windows"
            tasks={windows}
            note="Reported in the walkthrough. Review the trigger and consequence before committing."
            {...groups}
          />
        </>
      )}
      {id === dd && (
        <div className="sp-panel">
          <h2>
            <Swords size={20} /> {vocation}
            {level ? " · Level " + level : ""}
          </h2>
          <p>
            {compatible.length
              ? "Loadout · " + compatible.map(gearName).join(", ")
              : "Add your current equipment to compare upgrades."}
          </p>
          {compatible.length < equipped.length && (
            <small>Some saved gear belongs to another vocation. Review the loadout in Equipment.</small>
          )}
          {upgrade ? (
            <p>
              Highest listed base stat for this route · <strong>{upgrade.name}</strong> ·{" "}
              {upgrade[defaultStat(vocation, "Weapon")]} base{" "}
              {defaultStat(vocation, "Weapon") === "physical" ? "Strength" : "Magick"}.{" "}
              {owned.includes(upgrade.id)
                ? "Already owned"
                : upgrade.location +
                  " · " +
                  (upgrade.cost ? upgrade.cost.toLocaleString() + " " + upgrade.unit : upgrade.unit)}
              {upgrade.condition && !owned.includes(upgrade.id) ? " · " + upgrade.condition : ""}
            </p>
          ) : (
            <p>
              {index < (unlocks[vocation]?.[0] ?? 0)
                ? unlocks[vocation][1]
                : "No higher base value for this vocation’s default weapon stat in the current list."}
            </p>
          )}
          <div className="sp-row">
            <Link className="sp-link" to={base + "equipment"}>
              Compare equipment →
            </Link>
            <Link className="sp-link" to={base + "map"}>
              Map the route →
            </Link>
          </div>
          {profile.dlc && (
            <p>
              <Link className="sp-link" to="/game/dragons-dogma-2/dd2-dark-arisen-integrated">
                Dark Arisen →
              </Link>{" "}
              {index === 7
                ? "Check expansion access before planning a detour."
                : level && level >= 40
                  ? "You meet the guide’s suggested level for the northern expedition. Check story prerequisites first."
                  : "The guide suggests level 40 for the northern expedition. This is a preparation target."}
            </p>
          )}
        </div>
      )}
      {id === gta && (
        <Link className="sp-link" to={base + "map"}>
          Explore chapter routes →
        </Link>
      )}
      {id === ygo && (
        <div className="sp-panel">
          <h2>{collection.target || "Pick a target deck"}</h2>
          <p>
            {Object.keys(collection.counts ?? {}).length} different cards tracked. Check missing copies and
            ranked limits before spending DP.
          </p>
          <Link className="sp-link" to={base + "collection"}>
            Plan card purchases →
          </Link>
        </div>
      )}
      {!advance && <Group title="Story steps" tasks={steps} note={stage.story} {...groups} />}
      <div className="sp-panel">
        <p className="eyebrow">Suggested detour</p>
        <h2>{stage.detour.title}</h2>
        <p>
          {stage.detour.when} {stage.detour.why}
        </p>
        <p>
          <strong>Return to the story</strong> · {stage.detour.returnWhen}
        </p>
        {stage.power && (
          <p>
            <strong>Build goals</strong> · {stage.power}
          </p>
        )}
        <div className="sp-row">
          {sub && (
            <Link className="sp-link" to={"/game/" + id + "/" + sub.id}>
              Open walkthroughs →
            </Link>
          )}
          <Link className="sp-link" to={base + "database"}>
            Check evidence →
          </Link>
        </div>
      </div>
      {!advance && <Group title="Timing to watch" tasks={sensitive} {...groups} />}
      <Group title="Treasure & unlocks" tasks={finds} note="Completion is shared with the map." {...groups} />
      <Group title="Optional activities & tips" tasks={optional} expanded={false} {...groups} />
      {advance && <Group title="Story steps" tasks={steps} expanded={false} {...groups} />}
      <div className="sp-panel">
        {advance ? (
          <>
            <h2>{nextStage ? "Next · " + stageName(id, nextStage, index + 1) : "End of this route"}</h2>
            <p>
              {windowCount ? "You still have timing reminders open. " : ""}Changing stages here leaves
              unfinished activities available for review.
              {checkpoint && " Finishing also checks this stage in Start Here."}
            </p>
            <div className="sp-row">
              {(nextStage || checkpoint) && (
                <button
                  className="sp-go"
                  onClick={go}
                  disabled={!nextStage && !!checkpoint && isItemComplete(id, checkpoint)}
                >
                  {nextStage
                    ? "Finish stage & continue"
                    : checkpoint && isItemComplete(id, checkpoint)
                      ? "Stage finished"
                      : "Finish stage"}{" "}
                  <ArrowRight size={15} />
                </button>
              )}
              <Link className="sp-link" to={base + "planner"}>
                Back to planner
              </Link>
            </div>
          </>
        ) : (
          <Link className="sp-go" to={base + "advance"}>
            Review before advancing <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </>
  );
}
