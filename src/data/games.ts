import type { Game } from "../types";
import { dragonsDogmaGuide } from "./dragons-dogma-2";

export const games: Game[] = [
  {
    id: "dragons-dogma-2",
    title: "Dragon’s Dogma 2",
    shortTitle: "Dragon’s Dogma 2",
    meta: "Action RPG · Base game",
    tagline: "Become powerful without losing the story.",
    description:
      "A full long-form companion with exact quest triggers and objectives, choices and consequences, vocation builds, hidden questlines, the Sphinx, both endings, and an FAQ.",
    monogram: "DD",
    accent: "lime",
    tags: ["Full walkthrough", "Builds & maisters", "FAQ", "Quest index"],
    guide: dragonsDogmaGuide,
  },
  {
    id: "fire-emblem-fortunes-weave",
    title: "Fire Emblem: Fortune’s Weave",
    shortTitle: "Fortune’s Weave",
    meta: "Tactical RPG · Guide slot",
    tagline: "A place for your next tactical campaign.",
    description:
      "Reserved for a future chapter-by-chapter guide. The app is ready for recruitment notes, route decisions, collectibles, and per-chapter checklists.",
    monogram: "FW",
    accent: "violet",
    tags: ["Chapter guide", "Recruitment", "Route planning"],
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    shortTitle: "GTA VI",
    meta: "Open world · Guide slot",
    tagline: "Your next open-world checklist starts here.",
    description:
      "Reserved for a future verified walkthrough. No story steps, activities, or collectibles have been invented for this placeholder.",
    monogram: "VI",
    accent: "orange",
    tags: ["Story route", "Activities", "Collectibles"],
  },
  {
    id: "yugioh-legacy-link-evolution",
    title: "Yu-Gi-Oh! Legacy of the Duelist: Link Evolution",
    shortTitle: "Legacy of the Duelist",
    meta: "Dueling · Guide slot",
    tagline: "Every duel, unlock, and card-farming route—organized.",
    description:
      "Reserved for a future campaign and card-unlock guide. Its content structure can support duel checklists, deck notes, unlock conditions, and farming routes.",
    monogram: "YGO",
    accent: "blue",
    tags: ["Duel checklist", "Deck notes", "Unlock routes"],
  },
];

export function getGame(gameId: string | undefined): Game | undefined {
  return games.find((game) => game.id === gameId);
}