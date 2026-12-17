import type { Game, GuideBlock } from "../types";
import { evidence, type Fact } from "./evidence";
import { atlasStops } from "./atlas-data";

export const dd = "dragons-dogma-2";
export const ygo = "yugioh-legacy-link-evolution";
export const gta = "gta-vi";
export type Profile = {
  stage: number;
  goal: string;
  level?: number;
  vocation: string;
  equipped: string[];
  owned: string[];
  dlc: boolean;
};
export type Stage = Extract<GuideBlock, { type: "itinerary" }>["stages"][number];
export type Status = "done" | "skip" | "active";
export type Tasks = Record<string, Status>;
export type Task = {
  id: string;
  title: string;
  note: string;
  detail?: string;
  stage: number;
  status?: Status;
  source?: Fact;
  pin?: string;
  quest?: boolean;
  sensitive?: boolean;
};
export function route(game: Game) {
  const section = game.guide?.sections.find((s) => s.id.endsWith("-integrated-route"));
  const stages = section?.blocks.find((b) => b.type === "itinerary")?.stages ?? [];
  return { section, stages };
}
export function stageName(id: string, stage: Stage, index: number) {
  if (id === dd)
    return [
      "Borderwatch and Melve",
      "First Vernworth visit",
      "Melve and Harve",
      "Before the coronation",
      "Battahl",
      "Volcanic Island and Sacred Arbor",
      "Moonglint Tower",
      "Ending and Unmoored World",
    ][index];
  if (id === gta) return "Chapter " + (index + 1) + " · " + stage.story.split(" → ")[0];
  return stage.story.split(":")[0];
}
export const questKey = (game: string, id: string) => game + "/quest/" + id;
export const open = (task: Task) => task.status !== "done" && task.status !== "skip";

// Specific windows from each guide's existing missable timeline. These remain
// reported until individually checked. Multi-stage entries are shared reminders.
export const timelineWindows: Record<string, number[][]> = {
  [dd]: [[0], [2, 3], [3], [1], [1], [4, 5], [6], [5, 6], [6], [6], [7]],
  "fire-emblem-fortunes-weave": [
    [7],
    [11],
    [9],
    [4],
    [4, 7],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    [12],
    [12],
    [12],
  ],
  [gta]: [[0], [0], [0], [1], [2, 3], [2], [3], [3], [3], [3], [2], [3, 4], [4]],
};
export function plan(game: Game, profile: Profile, saved: Tasks, visited: Record<string, boolean>) {
  const { section, stages } = route(game);
  const gameId = game.id;
  const at = profile.stage;
  const stage = stages[at];
  const facts = evidence.filter((f) => f.gameId === gameId && (!f.dlc || profile.dlc));
  const here = facts.filter((f) => f.stage === at);
  const create = (task: Task): Task => ({ ...task, status: saved[task.id] });
  const activities = stages.flatMap((s, index) =>
    (s.sideQuests ?? []).map((q, j) => {
      const key = questKey(gameId, s.detour.optionalSection?.id + "-" + index + "-" + j);
      const fact = facts.find((f) => !f.dlc && f.stage === index && f.quest === q.name);
      return create({
        id: key,
        stage: index,
        title: q.name,
        note: q.start,
        detail: [q.finish, q.reward].filter(Boolean).join(" "),
        quest: true,
        sensitive: q.timed || fact?.category === "timer" || fact?.category === "deadline",
        source: fact,
      });
    }),
  );
  const local = activities.filter((t) => t.stage === at);
  const active = activities.filter((t) => t.status === "active" && t.sensitive);
  // The spy can still be dealt with during coronation preparation. Surface this
  // verified check at the actual gate even when the previous stage was skipped.
  const carry = activities.filter(
    (t) =>
      t.stage !== at &&
      (active.includes(t) || (gameId === dd && at === 3 && t.source?.id === "dd-spy" && open(t))),
  );
  const reminders = here
    .filter((f) => !local.some((t) => t.source?.id === f.id))
    .map((f) =>
      create({
        id: gameId + "/fact/" + f.id,
        stage: at,
        title: f.title,
        note: f.claim,
        source: f,
        sensitive: f.category === "timer" || f.category === "deadline",
      }),
    );
  const steps = stage.objectives.map((title, i) =>
    create({ id: gameId + "/step/" + at + "/" + i, stage: at, title, note: "" }),
  );
  const finds = (stage.treasures ?? []).map((t) => {
    const pin = atlasStops.find((s) => s.name === t.name && s.stage === at)?.id;
    const row = create({
      id: gameId + "/loot/" + t.name,
      stage: at,
      title: t.name,
      note: t.location,
      detail: t.timing + " " + t.payoff,
      pin,
    });
    return pin && visited[pin] ? { ...row, status: "done" as const } : row;
  });
  const timeline = section?.blocks.find(
    (b) => b.type === "table" && b.title?.startsWith("Missable timeline"),
  );
  const windows =
    timeline?.type === "table"
      ? timeline.rows.flatMap(([title, note, detail], i) => {
          if (!timelineWindows[gameId]?.[i]?.includes(at)) return [];
          return [create({ id: gameId + "/window/" + i, stage: at, title, note, detail })];
        })
      : [];
  const sensitive = [...carry, ...local, ...reminders].filter((t) => t.sensitive);
  const deadlines = sensitive.filter(
    (t) => t.source?.category === "deadline" && t.source.status === "verified",
  );
  const checks = sensitive.filter((t) => !deadlines.includes(t));
  const optional = [...reminders, ...local].filter((t) => !t.sensitive);
  const focus = [...local, ...reminders, ...finds];
  const gains = focus.filter((t) =>
    /weapon|ability|unlock|vocation|augment|skill|power|license|class|pack|booster|gold|cash|\$[0-9]|dagger|ring\b/i.test(
      [t.title, t.detail, t.source?.claim].join(" "),
    ),
  );
  const priority =
    profile.goal === "story"
      ? steps
      : profile.goal === "loot"
        ? [...finds, ...gains, ...focus]
        : profile.goal === "completion"
          ? [...sensitive, ...focus, ...windows]
          : [...gains, ...finds, ...focus];
  const next = [
    ...active,
    ...local.filter((t) => t.status === "active"),
    ...deadlines,
    ...priority,
    ...steps,
    ...sensitive,
    ...windows,
    ...optional,
    ...finds,
  ].find(open);
  return { stage, next, steps, windows, optional, checks, finds, deadlines, active, sensitive };
}
