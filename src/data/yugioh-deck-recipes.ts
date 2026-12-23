import type { DeckBuild, DeckRecipe, DeckRecipeCard } from "../types";
import { cardTypes } from "../tools/limits-pool";
import { deckBuildsA } from "./yugioh-deck-data-a";
import { deckBuildsB } from "./yugioh-deck-data-b";
import { deckBuildsC } from "./yugioh-deck-data-c";
import titles from "./yugioh-recipe-titles.json";

export type DeckSpec = Pick<DeckBuild, "name" | "archetype" | "era" | "style" | "power" | "difficulty"> & {
  main: Record<string, number>;
  extra: Record<string, number>;
  prefer: "First" | "Second";
  /** OR between routes, AND within a route. Each route uses distinct card names. */
  routes: string[][];
  plan: [string, string];
};

export const builds = [...deckBuildsA, ...deckBuildsB, ...deckBuildsC];
export const currentTitle = (name: string) =>
  Object.hasOwn(titles, name) ? titles[name as keyof typeof titles] : name;

function cards(counts: Record<string, number>): DeckRecipeCard[] {
  return Object.entries(counts).map(([name, count]) => {
    const kind = cardTypes.get(name);
    if (!kind) throw Error("Card missing from the Link Evolution pool — " + name);
    return { name, count, kind };
  });
}

export const deckRecipes: Record<string, DeckRecipe> = Object.fromEntries(
  builds.map(({ name, main, extra }) => [name, { main: cards(main), extra: cards(extra) }]),
);

export function getDeckRecipe(deckName: string): DeckRecipe | undefined {
  return deckRecipes[currentTitle(deckName)];
}
