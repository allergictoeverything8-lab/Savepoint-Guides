import type { Game } from "../types";
import { dragonsDogmaGuide } from "./dragons-dogma-2";
import { fireEmblemFortunesWeaveGuide } from "./fire-emblem-fortunes-weave";
import { gtaViGuide } from "./gta-vi";
import { yuGiOhLinkEvolutionGuide } from "./yugioh-legacy-link-evolution";

export const games: Game[] = [
  {
    id: "dragons-dogma-2",
    title: "Dragon’s Dogma 2",
    shortTitle: "Dragon’s Dogma 2",
    meta: "Action RPG · Base game + Dark Arisen",
    tagline: "Become powerful without losing the story.",
    description:
      "A full long-form companion with exact quest triggers and objectives, choices and consequences, vocation builds, hidden questlines, the Sphinx, both endings, an FAQ, and a separately tracked Dark Arisen expansion route.",
    monogram: "DD",
    accent: "lime",
    tags: ["Full walkthrough", "Dark Arisen", "Builds & maisters", "FAQ"],
    guide: dragonsDogmaGuide,
  },
  {
    id: "fire-emblem-fortunes-weave",
    title: "Fire Emblem: Fortune’s Weave",
    shortTitle: "Fortune’s Weave",
    meta: "Tactical RPG · Base game + Wave 1",
    tagline: "Four routes. One combined army. No missed windows.",
    description:
      "A route-by-route completionist companion with all 52 base-game chapters, every paralogue window, class and recruitment planning, War and Salvation, DLC boundaries, and a detailed FAQ.",
    monogram: "FW",
    accent: "violet",
    tags: ["All four routes", "Paralogues", "Builds", "FAQ"],
    guide: fireEmblemFortunesWeaveGuide,
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    shortTitle: "GTA VI",
    meta: "Open world · PS5 / Xbox Series",
    tagline: "Leonida, mission by mission.",
    description:
      "A post-release companion with all 91 core story missions, points of no return, money and vehicle systems, stranger strands, 100% requirements, missables, endings, and an FAQ.",
    monogram: "VI",
    accent: "orange",
    tags: ["Full story", "100% checklist", "Missables", "FAQ"],
    guide: gtaViGuide,
  },
  {
    id: "yugioh-legacy-link-evolution",
    title: "Yu-Gi-Oh! Legacy of the Duelist: Link Evolution",
    shortTitle: "Legacy of the Duelist",
    meta: "Dueling · Link Evolution",
    tagline: "Every duel, unlock, and card-farming route—organized.",
    description:
      "A complete campaign and collection companion with all 183 scenarios, reverse-duel and Challenge unlocks, a practical deck route, all 33 card-pack unlocks, DP farming, and an FAQ.",
    monogram: "YGO",
    accent: "blue",
    tags: ["183 scenarios", "Deck builds", "Card packs", "FAQ"],
    guide: yuGiOhLinkEvolutionGuide,
  },
];

export function getGame(gameId: string | undefined): Game | undefined {
  return games.find((game) => game.id === gameId);
}