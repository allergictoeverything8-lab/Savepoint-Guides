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
    tagline: "Leave the story stronger.",
    description:
      "A power-first route with explicit detours for vocations, maisters, treasure, Sphinx rewards, Lost Rites, Norgan Relics, and endgame builds, plus full story and quest references.",
    monogram: "DD",
    accent: "lime",
    tags: ["Power route", "Dark Arisen", "Builds", "Quest index"],
    guide: dragonsDogmaGuide,
  },
  {
    id: "fire-emblem-fortunes-weave",
    title: "Fire Emblem: Fortune’s Weave",
    shortTitle: "Fortune’s Weave",
    meta: "Tactical RPG · Base game + Wave 1",
    tagline: "Leda first. Every detour has a payoff.",
    description:
      "A powergaming route with Leda-first ordering, Renown and class breakpoints, Paralogue deadlines, efficient Free Time detours, and full campaign reference tables.",
    monogram: "FW",
    accent: "violet",
    tags: ["Power route", "Leda first", "Class builds", "Paralogues"],
    guide: fireEmblemFortunesWeaveGuide,
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    shortTitle: "GTA VI",
    meta: "Open world · PS5 / Xbox Series",
    tagline: "Cash, weapons, secrets—on your schedule.",
    description:
      "A map-and-unlock route for cash, yellow unique weapons, gang hideouts, bank jobs, UFO/Satan/Hyde Island/Mushroom Trip/1010 secrets, and best-ending preparation, with story reference.",
    monogram: "VI",
    accent: "orange",
    tags: ["Map unlocks", "Yellow weapons", "Easter eggs", "100%"],
    guide: gtaViGuide,
  },
  {
    id: "yugioh-legacy-link-evolution",
    title: "Yu-Gi-Oh! Legacy of the Duelist: Link Evolution",
    shortTitle: "Legacy of the Duelist",
    meta: "Dueling · Link Evolution",
    tagline: "Build the deck. Farm the right cards.",
    description:
      "A collection-first power route with Demise/Blue-Eyes/Chaos MAX breakpoints, targeted staple farming, The Gore DP loop, all 33 card-pack unlocks, and all 183 scenarios as reference.",
    monogram: "YGO",
    accent: "blue",
    tags: ["Power route", "Deck builds", "Card packs", "DP farming"],
    guide: yuGiOhLinkEvolutionGuide,
  },
];

export function getGame(gameId: string | undefined): Game | undefined {
  return games.find((game) => game.id === gameId);
}