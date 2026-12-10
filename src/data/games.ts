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
    tagline: "Story and power, one route.",
    description:
      "A chronological walkthrough with every side quest’s start and deadline, integrated vocation/build power, story-timed treasure pickups, Dark Arisen, missable timelines, and full quest references. Includes practical tips and suggested vocation builds.",
    monogram: "DD",
    accent: "lime",
    tags: ["Integrated route", "Treasure route", "Missables", "Dark Arisen"],
    guide: dragonsDogmaGuide,
  },
  {
    id: "fire-emblem-fortunes-weave",
    title: "Fire Emblem: Fortune’s Weave",
    shortTitle: "Fortune’s Weave",
    meta: "Tactical RPG · Base game + Wave 1",
    tagline: "Leda first, story and power together.",
    description:
      "A Leda-first integrated campaign with every fixed Paralogue, recruit request, class/Renown breakpoint, safe finish window, and War/Salvation carryover step. Includes practical tips and suggested class/unit builds.",
    monogram: "FW",
    accent: "violet",
    tags: ["Integrated route", "Leda first", "Paralogues", "Missables"],
    guide: fireEmblemFortunesWeaveGuide,
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    shortTitle: "GTA VI",
    meta: "Open world · PS5 / Xbox Series",
    tagline: "Story, cash, weapons, and secrets in one route.",
    description:
      "A chronological Leonida route combining every core story chapter with side missions, bank jobs, Illegal Operations, yellow weapons, easter eggs, 100% requirements, and missable deadlines. Includes practical tips and non-XP loadout setups.",
    monogram: "VI",
    accent: "orange",
    tags: ["Integrated route", "Side missions", "Easter eggs", "Missables"],
    guide: gtaViGuide,
  },
  {
    id: "yugioh-legacy-link-evolution",
    title: "Yu-Gi-Oh! Legacy of the Duelist: Link Evolution",
    shortTitle: "Legacy of the Duelist",
    meta: "Dueling · Link Evolution",
    tagline: "Campaign, packs, and deck power together.",
    description:
      "An integrated campaign/collection route with all 183 scenarios, every pack unlock, Reverse Duel and Challenge timing, deck upgrades, and the DP farming stops that matter. Includes a 125-shell archetype deck appendix with pack, Challenge, and campaign acquisition data plus April 2020 legality.",
    monogram: "YGO",
    accent: "blue",
    tags: ["Integrated route", "Deck appendix", "Card sources", "183 scenarios"],
    guide: yuGiOhLinkEvolutionGuide,
  },
];

export function getGame(gameId: string | undefined): Game | undefined {
  return games.find((game) => game.id === gameId);
}