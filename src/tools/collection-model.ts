import { cardAcquisitions, packUnlocks } from "../data/yugioh-card-acquisition";
import { currentTitle, deckRecipes } from "../data/yugioh-deck-recipes";
import { getCardDuelAcquisition } from "../data/yugioh-duel-sources";
import type { CardDuelAcquisition } from "../types";
import { cardKey, checkDeckLimits, limitGroup } from "./limits";
import { rankedShop, cardTypes } from "./limits-pool";

export const areas = ["main", "extra", "side"] as const;
export type Zone = (typeof areas)[number];
export type ListCard = { name: string; count: number; zone: Zone };
export type Limit = 0 | 1 | 2 | 3;
export interface CollectionState {
  target: string;
  counts: Record<string, number>;
  packs: string[];
  overrides: Record<string, Limit>;
  custom: ListCard[];
}
export const initialCollection: CollectionState = {
  target: "",
  counts: {},
  packs: [],
  overrides: {},
  custom: [],
};
export const customName = "My custom deck";
export const allPacks = Object.keys(packUnlocks);
export const shortPack = (p: string) => p.replace(/ Booster Pack$/, "");
export const dpCost = (pack: string) => (pack === "Grandpa Muto Booster Pack" ? 200 : 400);
export const keyOf = cardKey;

export function cardPack(name: string) {
  return rankedShop.get(name) ?? cardAcquisitions[name]?.pack;
}
export function sourceFor(name: string): CardDuelAcquisition | undefined {
  const pack = cardPack(name);
  if (!pack) return;
  return { ...getCardDuelAcquisition(name), pack, packUnlock: packUnlocks[pack] };
}

// Unify spelling variants for ownership only. Cards that share a name under
// deck-building rules still have independent inventories and pack sources.
const index = new Map<string, string>();
for (const name of rankedShop.keys()) {
  const key = keyOf(name);
  if (!index.has(key)) index.set(key, name);
}
export const catalog = [...index.values()].sort((a, b) => a.localeCompare(b));
export const indexedName = (name: string) => index.get(keyOf(name));
const safeName = (s: unknown): s is string =>
  typeof s === "string" &&
  s.length <= 120 &&
  !/[\x00-\x1F]/.test(s) &&
  !!keyOf(s) &&
  !Object.hasOwn(Object.prototype, s) &&
  !["constructor", "prototype"].includes(keyOf(s));
const validCount = (v: unknown): v is Limit =>
  typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 3;
const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);

export const recipes = new Map<string, ListCard[]>(
  Object.entries(deckRecipes).map(([title, recipe]) => [
    title,
    (["main", "extra"] as const).flatMap((zone) =>
      recipe[zone].map(({ name, count }) => ({ name: indexedName(name) ?? name, count, zone })),
    ),
  ]),
);
export const deckNames = [...recipes.keys()].sort((a, b) => a.localeCompare(b));

export function cleanCollection(raw: unknown): CollectionState {
  if (!isRecord(raw)) return initialCollection;
  const counts: CollectionState["counts"] = {};
  const overrides: CollectionState["overrides"] = {};
  if (isRecord(raw.counts))
    for (const [name, qty] of Object.entries(raw.counts)) {
      if (safeName(name) && validCount(qty) && qty) counts[indexedName(name) ?? name] = qty;
    }
  if (isRecord(raw.overrides))
    for (const [group, max] of Object.entries(raw.overrides)) {
      if (safeName(group) && validCount(max)) overrides[limitGroup(group)] = max;
    }
  const packs = Array.isArray(raw.packs) ? [...new Set(raw.packs.filter((p) => allPacks.includes(p)))] : [];
  const custom: ListCard[] = [];
  if (Array.isArray(raw.custom))
    for (const row of raw.custom.slice(0, 500)) {
      if (
        !isRecord(row) ||
        !safeName(row.name) ||
        !Number.isInteger(row.count) ||
        typeof row.count !== "number" ||
        row.count < 1 ||
        row.count > 99 ||
        !areas.includes(row.zone as Zone)
      )
        continue;
      custom.push({ name: indexedName(row.name) ?? row.name, count: row.count, zone: row.zone as Zone });
    }
  const title = typeof raw.target === "string" ? currentTitle(raw.target) : "";
  const target = recipes.has(title) || (title === customName && custom.length) ? title : "";
  return { target, counts, packs, custom, overrides };
}

export function allNames(state: CollectionState) {
  const extra = new Set(
    [...Object.keys(state.counts), ...state.custom.map((x) => x.name)].filter((name) => !indexedName(name)),
  );
  return extra.size ? [...extra].sort((a, b) => a.localeCompare(b)).concat(catalog) : catalog;
}

export function parseList(text: string, mode: "counts" | "custom", names: string[]) {
  const lookup = new Map(names.map((n) => [keyOf(n), n]));
  const rows = new Map<string, ListCard>();
  const errors: string[] = [];
  const unlisted = new Set<string>();
  let zone: Zone = "main";
  for (const [i, raw] of text.split(/\r?\n/).entries()) {
    const line = raw.trim().replace(/^[-•*]\s+/, "");
    if (!line) continue;
    const heading = line.match(/^\[?(main|extra|side)(?:\s+deck)?\]?:?$/i);
    if (heading) {
      zone = heading[1].toLowerCase() as Zone;
      continue;
    }
    if (line.length > 140) {
      errors.push(`Line ${i + 1} is too long.`);
      continue;
    }
    const prefix = line.match(/^(?:[x×]\s*)?(\d+)(?:[x×]\s*|\s+[x×]\s+|\s+)(.+)$/i);
    const suffix =
      line.match(/^(.+?)\s+(?:[x×]\s*|:\s*)(\d+)$/i) ??
      line.match(/^(.+?)\s*:\s*(\d+)$/) ??
      line.match(/^(.+?)\s+(\d+)[x×]$/i);
    const intact = lookup.has(keyOf(line)) && !prefix?.[0].match(/^\d+\s*[x×]/i);
    const useSuffix = suffix && (!prefix || lookup.has(keyOf(suffix[1])));
    const entered = (intact ? line : useSuffix ? suffix[1] : (prefix?.[2] ?? line)).trim();
    const qty = intact ? 1 : Number(useSuffix ? suffix[2] : (prefix?.[1] ?? 1));
    if (!safeName(entered) || (mode === "counts" ? !validCount(qty) : qty < 1 || qty > 99)) {
      errors.push(`Line ${i + 1} needs a card name and a valid count.`);
      continue;
    }
    const key = keyOf(entered);
    const name = lookup.get(key) ?? entered;
    if (!indexedName(name)) unlisted.add(name);
    lookup.set(key, name);
    const id = mode === "counts" ? key : zone + "/" + key;
    const existing = rows.get(id);
    if (existing && mode === "counts") {
      errors.push(`Line ${i + 1} repeats ${name}. Enter its total once.`);
      continue;
    }
    const count = (existing?.count ?? 0) + qty;
    if (count > 99) {
      errors.push(`Line ${i + 1} exceeds 99 copies.`);
      continue;
    }
    rows.set(id, { name, count, zone });
  }
  if (mode === "custom" && rows.size > 500) errors.push("Use at most 500 deck entries.");
  return { cards: [...rows.values()], errors, unlisted: [...unlisted] };
}

export function listText(cards: ListCard[]) {
  return areas
    .flatMap((zone) => {
      const part = cards.filter((c) => c.zone === zone);
      return part.length ? [zone + " deck", ...part.map((c) => c.count + "x " + c.name), ""] : [];
    })
    .join("\n")
    .trim();
}

export function summarize(cards: ListCard[], state: CollectionState) {
  const counts = new Map<string, number>();
  const sizes = { main: 0, extra: 0, side: 0 };
  for (const c of cards) {
    sizes[c.zone] += c.count;
    counts.set(c.name, (counts.get(c.name) ?? 0) + c.count);
  }
  const limits = checkDeckLimits(cards, state.overrides);
  const blocked = new Set(limits.violations.flatMap((v) => v.members.map(limitGroup)));
  const conflicts = new Set([...counts.keys()].filter((n) => blocked.has(limitGroup(n))));
  let owned = 0;
  const packTargets = new Map<string, { name: string; missing: number }[]>();
  const needed = new Map<string, number>();
  for (const [name, qty] of counts) {
    const have = Math.min(qty, state.counts[name] ?? 0);
    owned += have;
    const missing = qty - have;
    if (!missing) continue;
    needed.set(name, missing);
    const pack = cardPack(name);
    if (!pack || conflicts.has(name)) continue;
    const targets = packTargets.get(pack) ?? [];
    targets.push({ name, missing });
    packTargets.set(pack, targets);
  }
  const priorities = [...packTargets.entries()]
    .map(([pack, targets]) => ({
      pack,
      targets,
      unlocked: state.packs.includes(pack),
      copies: targets.reduce((n, card) => n + card.missing, 0),
    }))
    .sort(
      (a, b) =>
        Number(b.unlocked) - Number(a.unlocked) ||
        b.targets.length / dpCost(b.pack) - a.targets.length / dpCost(a.pack) ||
        b.copies - a.copies ||
        a.pack.localeCompare(b.pack),
    );
  const total = sizes.main + sizes.extra + sizes.side;
  const sizeOK = sizes.main >= 40 && sizes.main <= 60 && sizes.extra <= 15 && sizes.side <= 15;
  const misplaced = cards.filter(({name, zone}) => {
    const kind = cardTypes.get(indexedName(name) ?? name);
    return kind && zone !== "side" && (kind === "extra") !== (zone === "extra");
  });
  return { sizes, sizeOK, misplaced, total, owned, counts, needed, priorities, limits, conflicts };
}

// Optional edits to built-in lists only. Use flexible Main Deck cards and never
// put a Main Deck card in an Extra Deck slot. A preview never mutates the recipe.
const flexible = [
  "Ash Blossom & Joyous Spring",
  "Infinite Impermanence",
  "Effect Veiler",
  "Called by the Grave",
  "Solemn Judgment",
  "Solemn Strike",
  "Twin Twisters",
  "Book of Moon",
  "Cosmic Cyclone",
  "Compulsory Evacuation Device",
  "Mystical Space Typhoon",
  "Lost Wind",
  "Forbidden Chalice",
  "Torrential Tribute",
  "Mirror Force",
].flatMap((name) => indexedName(name) ?? []);

export function suggestSwaps(target: string, state: CollectionState) {
  const original = recipes.get(target);
  if (!original) return;
  const { violations, unknown } = checkDeckLimits(original, state.overrides);
  if (!violations.length || unknown.length) return;
  const cards = original.map((c) => ({ ...c }));
  let slots = 0;
  for (const v of violations) {
    let excess = v.count - v.limit;
    for (const card of cards) {
      if (!v.members.includes(card.name)) continue;
      const removed = Math.min(excess, card.count);
      card.count -= removed;
      excess -= removed;
      if (card.zone === "main") slots += removed;
    }
  }
  const added = new Map<string, number>();
  while (slots > 0) {
    const options = flexible.flatMap((name) => {
      const total = cards.reduce((sum, c) => sum + (c.name === name ? c.count : 0), 0);
      if (checkDeckLimits([...cards, { name, count: 1 }], state.overrides).violations.length) return [];
      const available = (state.counts[name] ?? 0) > total;
      const unlocked = state.packs.includes(cardPack(name) ?? "");
      return [{ name, score: (available ? 100 : 0) + (unlocked ? 10 : 0) - (added.get(name) ?? 0) }];
    });
    const pick = options.sort((a, b) => b.score - a.score)[0]?.name;
    if (!pick) return;
    const row = cards.find((c) => c.zone === "main" && c.name === pick);
    if (row) row.count++;
    else cards.push({ name: pick, zone: "main", count: 1 });
    added.set(pick, (added.get(pick) ?? 0) + 1);
    slots--;
  }
  const revised = cards.filter((c) => c.count > 0);
  const checked = summarize(revised, state);
  if (checked.sizeOK && !checked.limits.violations.length && !checked.limits.unknown.length) {
    return { cards: revised, added: [...added].map(([name, count]) => count + "× " + name) };
  }
}
