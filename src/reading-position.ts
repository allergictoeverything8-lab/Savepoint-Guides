import { games, getGame } from "./data/games";

import { readSlot, saveSlot } from "./saved-state";

function resolvePosition(gameId?: string, sectionId?: string) {
  const game = getGame(gameId);
  if (!game?.guide) return;
  const section = game.guide.sections.find((entry) => entry.id === sectionId) ?? game.guide.sections[0];
  if (!section) return;
  return { game, section, path: `/game/${game.id}/${section.id}` };
}

export function readingPosition(pathname?: string) {
  const [, route, gameId, sectionId] = pathname?.split("/") ?? [];
  if (route === "game") {
    const active = resolvePosition(gameId, sectionId);
    if (active) return active;
  }
  try {
    const [, , savedGame, savedSection] = readSlot<string>("reading")?.split("/") ?? [];
    const saved = resolvePosition(savedGame, savedSection);
    if (route === "tools" && saved?.game.id !== gameId) return resolvePosition(gameId);
    if (saved) return saved;
  } catch {
    // Private browsing may disallow storage.
  }
  return resolvePosition(games.find((game) => game.guide)?.id);
}

export function rememberChapter(path: string) {
  try {
    saveSlot("reading", path);
  } catch {
    // Reading is still available without persistence.
  }
}
