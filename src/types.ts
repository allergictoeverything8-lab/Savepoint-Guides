export interface QuestChoice {
  label: string;
  result: string;
}

export interface RouteDetour {
  title: string;
  when: string;
  why: string;
  returnWhen: string;
  optionalSection?: {
    id: string;
    number: number;
    label: string;
  };
}

export interface SideQuestWalkthrough {
  name: string;
  start: string;
  finish: string;
  reward?: string;
  timed?: boolean;
  steps: string[];
  choices?: QuestChoice[];
  tips?: string[];
}

export type TreasurePriority = "now" | "on-the-way" | "later";

export interface DeckBuild {
  name: string;
  archetype: string;
  era: string;
  style: string;
  power: "meta" | "strong" | "fun";
  difficulty: "easy" | "medium" | "hard";
  summary: string;
  core: string[];
  flex: string[];
  plan: string[];
  source: string;
  legalityNote?: string;
}

export interface TreasurePickup {
  name: string;
  location: string;
  timing: string;
  payoff: string;
  priority: TreasurePriority;
  steps: string[];
  tips?: string[];
}

export interface CardAcquisition {
  pack: string;
  packUnlock?: string;
  challenge?: string;
  campaign?: string;
}

export interface CardDuelAcquisition extends CardAcquisition {
  challengeVerified?: boolean;
  campaignVerified?: boolean;
}

export interface DeckRecipeCard {
  name: string;
  count: number;
  kind: "monster" | "spell" | "trap" | "extra";
}

export interface DeckRecipe {
  main: DeckRecipeCard[];
  extra: DeckRecipeCard[];
}

export type GuideBlock =
  | {
      type: "prose";
      title?: string;
      body: string[];
    }
  | {
      type: "callout";
      tone: "tip" | "warning" | "info";
      title: string;
      body: string;
    }
  | {
      type: "steps";
      title?: string;
      items: Array<{
        title: string;
        body: string;
      }>;
    }
  | {
      type: "checklist";
      id: string;
      title: string;
      description?: string;
      items: Array<{
        id: string;
        label: string;
        detail?: string;
      }>;
    }
  | {
      type: "table";
      title?: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: "links";
      title: string;
      items: Array<{
        label: string;
        url: string;
      }>;
    }
  | {
      type: "quest";
      id: string;
      title: string;
      questType?: "main" | "side";
      timed?: boolean;
      start: string;
      timing: string;
      reward?: string;
      steps: string[];
      choices?: QuestChoice[];
      tips?: string[];
    }
  | {
      type: "faq";
      title?: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    }
  | {
      type: "detour";
      id: string;
      title: string;
      when: string;
      goal: string;
      steps: string[];
      payoff: string[];
      returnWhen: string;
    }
  | {
      type: "deck";
      id: string;
      title: string;
      summary?: string;
      builds: DeckBuild[];
    }
  | {
      type: "treasure";
      id: string;
      title: string;
      summary?: string;
      pickups: TreasurePickup[];
    }
  | {
      type: "itinerary";
      id: string;
      title: string;
      stages: Array<{
        story: string;
        summary?: string;
        objectives: string[];
        timed?: string[];
        detour: RouteDetour;
        treasures?: TreasurePickup[];
        sideQuests?: SideQuestWalkthrough[];
        power?: string;
      }>;
    };

export type SectionIcon =
  | "compass"
  | "sword"
  | "map"
  | "gem"
  | "flag"
  | "list";

export interface GuideSection {
  id: string;
  navLabel: string;
  kicker: string;
  title: string;
  summary: string;
  icon: SectionIcon;
  blocks: GuideBlock[];
}

export interface Guide {
  gameId: string;
  edition: string;
  spoilerLevel: string;
  introduction: string;
  sections: GuideSection[];
}

export interface Game {
  id: string;
  title: string;
  shortTitle: string;
  meta: string;
  tagline: string;
  description: string;
  monogram: string;
  accent: "lime" | "violet" | "orange" | "blue";
  tags: string[];
  guide?: Guide;
}

export interface SearchEntry {
  id: string;
  gameId: string;
  sectionId?: string;
  title: string;
  subtitle: string;
  kind: "game" | "section" | "checkpoint";
  keywords?: string;
}