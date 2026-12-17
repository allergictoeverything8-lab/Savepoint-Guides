import { getGame } from "../data/games";
import type { SideQuestWalkthrough } from "../types";
import { evidence, type Fact } from "./evidence";

export type Entry = {
  id: string;
  title: string;
  claim: string;
  category: Fact["category"] | "activity" | "treasure";
  status: Fact["status"];
  stage: number | "expansion";
  dlc?: boolean;
  section?: string;
  fact?: Fact;
  activity?: SideQuestWalkthrough;
};

export const searchable = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

export function buildDatabase(gameId: string, dlc: boolean) {
  const sections = getGame(gameId)?.guide?.sections ?? [];
  // Regional chapters repeat the combined route, so only index each route once.
  const main = sections.find((s) => s.id.endsWith("-integrated-route"));
  const expansion = dlc ? sections.find((s) => s.id === "dd2-dark-arisen-integrated") : undefined;
  const stages = main?.blocks.find((b) => b.type === "itinerary")?.stages ?? [];
  const facts = evidence.filter((f) => f.gameId === gameId && (!f.dlc || dlc));
  const entries: Entry[] = [];
  const covered = new Map<string, Entry[]>();
  const key = (name: string, stage: number, expansion: boolean) =>
    (expansion ? "dlc" : stage) + "/" + searchable(name);
  for (const fact of facts) {
    const entry = { ...fact, fact, section: fact.section ?? main?.id };
    entries.push(entry);
    if (fact.quest) {
      const id = key(fact.quest, fact.stage, !!fact.dlc);
      covered.set(id, [...(covered.get(id) ?? []), entry]);
    }
  }

  for (const section of [main, expansion]) {
    if (!section) continue;
    const isDlc = section === expansion;
    const route = section.blocks.find((b) => b.type === "itinerary");
    route?.stages.forEach((stop, index) => {
      // Expansion chapters use their own numbering, independent of the main route.
      const stage = isDlc ? "expansion" : index;
      const add = (activity: SideQuestWalkthrough, treasure: boolean, i: number) => {
        const cards = !treasure && covered.get(key(activity.name, index, isDlc));
        if (cards) {
          // Notes retain their own review label even on independently sourced cards.
          cards.forEach((card) => {
            card.activity = activity;
          });
          return;
        }
        entries.push({
          id: `${section.id}-${index}-${treasure ? "find" : "task"}-${i}`,
          stage,
          dlc: isDlc,
          section: treasure
            ? (sections.find((s) => s.id === "dd2-treasure-route")?.id ?? section.id)
            : (stop.detour.optionalSection?.id ?? section.id),
          title: activity.name,
          claim: activity.start,
          status: "reported",
          category: treasure ? "treasure" : "activity",
          activity,
        });
      };
      stop.sideQuests?.forEach((q, i) => add(q, false, i));
      stop.treasures?.forEach((t, i) =>
        add(
          {
            name: t.name,
            start: t.location,
            finish: t.timing,
            reward: t.payoff,
            steps: t.steps,
            tips: t.tips,
          },
          true,
          i,
        ),
      );
    });
  }
  return {
    stages: stages.map((s) => s.story),
    entries: entries.map((entry) => {
      const { activity: a, fact: f } = entry;
      const title = searchable([entry.title, f?.quest].join(" "));
      const detail = searchable(
        [
          entry.claim,
          entry.category,
          f?.version,
          f?.sources.map((s) => s.label).join(" "),
          a?.start,
          a?.finish,
          a?.reward,
          a?.steps.join(" "),
          a?.tips?.join(" "),
          a?.choices?.map((c) => c.label + " " + c.result).join(" "),
        ].join(" "),
      );
      return { ...entry, titleKey: title, searchKey: title + " " + detail };
    }),
  };
}
