import type {
  GuideBlock,
  GuideSection,
  SideQuestWalkthrough,
} from "../types";

type ItineraryBlock = Extract<GuideBlock, { type: "itinerary" }>;
type ItineraryStage = ItineraryBlock["stages"][number];

export interface OptionalContentSpec {
  number: number;
  id: string;
  navLabel: string;
  title: string;
  summary: string;
  storySectionId: string;
  storyLabel: string;
  stageIndexes: number[];
}

export function sideQuestToQuestBlock(
  sideQuest: SideQuestWalkthrough,
  id: string,
): GuideBlock {
  return {
    type: "quest",
    id,
    title: sideQuest.name,
    questType: "side",
    timed: sideQuest.timed,
    start: sideQuest.start,
    timing: sideQuest.finish,
    reward: sideQuest.reward,
    steps: sideQuest.steps,
    choices: sideQuest.choices,
    tips: sideQuest.tips,
  };
}

/**
 * Attach the optional-content directory destination to each story stop.
 * The story route can then stay concise while every side quest remains a
 * full walkthrough one click away.
 */
export function withOptionalSectionLinks(
  block: ItineraryBlock,
  specs: OptionalContentSpec[],
): ItineraryBlock {
  return {
    ...block,
    stages: block.stages.map((stage, index) => {
      const spec = specs.find((candidate) =>
        candidate.stageIndexes.includes(index),
      );
      if (!spec) return stage;
      return {
        ...stage,
        detour: {
          ...stage.detour,
          optionalSection: {
            id: spec.id,
            number: spec.number,
            label: spec.storyLabel,
          },
        },
      };
    }),
  };
}

export function makeOptionalDirectoryLinks(
  gamePath: string,
  fullRouteId: string,
  specs: OptionalContentSpec[],
): GuideBlock {
  return {
    type: "links",
    title: "Story and optional-content directory",
    items: [
      {
        label: "Stay on the main story — Full route",
        url: `${gamePath}/${fullRouteId}`,
      },
      ...specs.map((spec) => ({
        label: `Go to Optional Content ${spec.number} — ${spec.storyLabel}`,
        url: `${gamePath}/${spec.id}`,
      })),
    ],
  };
}

/**
 * Build a standalone optional-content chapter. The main route links here at
 * the point where the detour makes sense; this chapter contains every full
 * side-quest card so story-only readers never have to scroll through it.
 */
export function makeOptionalGuideSection(
  spec: OptionalContentSpec,
  sourceStages: ItineraryStage[],
  gamePath: string,
  fullRouteId: string,
): GuideSection {
  const stages = spec.stageIndexes.map((index) => sourceStages[index]);
  const blocks: GuideBlock[] = [
    {
      type: "callout",
      tone: "info",
      title: `Optional Content ${spec.number} — a clean break from the story`,
      body: `Use this section when the story route links you here. Each quest below has its own trigger, deadline, reward, and ordered steps. Story-only readers can skip the entire section and continue the main walkthrough.`,
    },
    {
      type: "links",
      title: "Return to the story",
      items: [
        {
          label: `Return to ${spec.storyLabel}`,
          url: `${gamePath}/${spec.storySectionId}`,
        },
        {
          label: "Open the story route",
          url: `${gamePath}/${fullRouteId}`,
        },
      ],
    },
    {
      type: "table",
      title: "When to take each story break",
      columns: ["Story stop", "Leave the story", "Return when"],
      rows: stages.map((stage) => [
        stage.story,
        stage.detour.when,
        stage.detour.returnWhen,
      ]),
    },
  ];

  stages.forEach((stage, stageOffset) => {
    blocks.push({
      type: "prose",
      title: stage.story,
      body: [
        `Leave the story here: ${stage.detour.when}`,
        `Why this break is worth it: ${stage.detour.why}`,
        `Return to the story: ${stage.detour.returnWhen}`,
      ],
    });

    if (stage.treasures && stage.treasures.length > 0) {
      blocks.push({
        type: "treasure",
        id: `${spec.id}-treasure-${stageOffset}`,
        title: `Treasure & power-ups — ${stage.story}`,
        summary:
          "These are the pickups worth considering at this story stop. Detour now means leave the story for the power; On the way means collect it while the quest is already taking you there; Come back later means skip it for now.",
        pickups: stage.treasures,
      });
    }

    (stage.sideQuests ?? []).forEach((sideQuest, questIndex) => {
      blocks.push(
        sideQuestToQuestBlock(
          sideQuest,
          `${spec.id}-${spec.stageIndexes[stageOffset]}-${questIndex}`,
        ),
      );
    });
  });

  return {
    id: spec.id,
    navLabel: spec.navLabel,
    kicker: "Optional content · story breaks",
    title: spec.title,
    summary: spec.summary,
    icon: "gem",
    blocks,
  };
}