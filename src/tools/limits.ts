import { rankedCaps } from "./limits-data";
import { rankedShop } from "./limits-pool";

type Limit = 0 | 1 | 2 | 3;
type Overrides = Readonly<Record<string, Limit>>;
type Violation = { name: string; count: number; limit: Limit; members: string[] };

export const limitSources = [
  { label: "Konami · Multiplayer limits", url: "https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=limited" },
  { label: "Konami · In-game cards", url: "https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=exist" },
  { label: "Link Evolution Pro · Ranked list, March 2020", url: "https://www.linkevolutionpro.com/forbidden-limited-list" },
  { label: "Link Evolution Pro · Card shop", url: "https://www.linkevolutionpro.com/updated-card-shop-guide" },
  { label: "Konami · Harpie Lady name rule", url: "https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=5239&ope=2&request_locale=en" },
  { label: "Konami · Umi name rule", url: "https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=5387&ope=2&request_locale=en" },
  { label: "Konami · Polymerization name rule", url: "https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=11504&ope=2&request_locale=en" },
];

// Ignore typography in imports. Rai-Mei (monster) and Raimei (spell) are distinct.
function normalized(name: string) {
  const key = name.normalize("NFKD").trim().toLowerCase();
  if (/^rai\s*\p{Dash_Punctuation}\s*mei$/u.test(key)) return "rai-mei";
  return key.replace(/[^\p{L}\p{N}]/gu, "");
}

// Retain earlier spelling variants when reading saved collections and pasted lists.
const previousNames = new Map(Object.entries({
  "fistoftheunrivaledtenyi": "fistsoftheunrivaledtenyi",
  "earthboundrevival": "earthboundimmortalrevival",
  "tyrantdynofusion": "tyrantdinofusion",
  "fiendishengineω": "fiendishengineomega",
  "crystalcounter": "countergem",
  "armitylethechaosphantom": "armitylethechaosphantasm",
  "meteorbdragon": "meteorblackdragon",
  "starvingvenomylethaldosedragon": "starvingvenemylethaldosedragon",
  "evilheroadjustedgold": "evilheroadustedgold",
  "lunalightyellownarten": "lunalightyellowmarten",
  "worldchaliceguardagonalmarduke": "worldchaliceguardragonalmarduke",
  "reptillianeechidna": "reptilianneechidna",
  "bskulldragon": "blackskulldragon",
  "pendulumhault": "pendulumhalt",
  "falchionβ": "falchionbeta",
  "redeyesbdragon": "redeyesblackdragon",
  "reptillianelamia": "reptiliannelamia",
  "damagevaccineωmax": "damagevaccineomegamax",
  "magistryalchemist": "magisteryalchemist",
  "cloudianaerosal": "cloudianaerosol",
  "roaroftheearthbound": "roaroftheearthboundimmortal",
  "aidlerebon": "aidlereborn",
  "maleficredeyesbdragon": "maleficredeyesblackdragon"
}));
export function cardKey(name: string): string {
  const key = normalized(name);
  return previousNames.get(key) ?? key;
}

const gameNames = new Set(Array.from(rankedShop.keys(), cardKey));

// Only unconditional name changes apply while building a deck. A name assumed
// on the field or in the Graveyard has no effect on this count.
const sharedNames = new Map<string, string>();
for (const [name, ...aliases] of [
  ["Harpie Lady", "Harpie Lady 1", "Harpie Lady 2", "Harpie Lady 3", "Cyber Harpie Lady"],
  ["Umi", "A Legendary Ocean", "Lemuria, the Forgotten City", "Pacifis, the Phantasm City"],
  ["Polymerization", "Fusion Substitute"],
]) {
  for (const card of [name, ...aliases]) sharedNames.set(cardKey(card), name);
}

export function limitGroup(name: string): string {
  const key = cardKey(name);
  const shared = sharedNames.get(key);
  return shared ? cardKey(shared) : key;
}

/** Ranked Duels in the March 2020 game. Overrides are keyed by limitGroup(). */
export function getCardLimit(name: string, overrides?: Overrides): Limit | null {
  const group = limitGroup(name);
  if (overrides && Object.hasOwn(overrides, group)) {
    const value = overrides[group];
    if (value === 0 || value === 1 || value === 2 || value === 3) return value;
  }
  if (!gameNames.has(cardKey(name))) return null;
  return rankedCaps.get(group) ?? 3;
}

/** Pass all Main, Extra and Side Deck rows together, including repeated names. */
export function checkDeckLimits(
  cards: readonly { name: string; count: number }[], overrides?: Overrides,
): { violations: Violation[]; unknown: string[] } {
  const groups = new Map<string, { count: number; members: Map<string, string> }>();
  for (const {name, count} of cards) {
    if (count <= 0) continue;
    const group = limitGroup(name);
    let item = groups.get(group);
    if (!item) {
      item = { count: 0, members: new Map() };
      groups.set(group, item);
    }
    item.count += count;
    const key = cardKey(name);
    if (!item.members.has(key)) item.members.set(key, name);
  }

  const violations: Violation[] = [];
  const unknown: string[] = [];
  for (const [group, item] of groups) {
    const members = [...item.members.values()];
    const limit = getCardLimit(members[0], overrides);
    if (limit === null) unknown.push(...members);
    // Even a name we cannot verify is subject to the three-copy ceiling.
    const ceiling = limit ?? 3;
    if (item.count > ceiling) {
      const name = sharedNames.get(group) ?? members[0];
      violations.push({ name, count: item.count, limit: ceiling, members });
    }
  }
  return { violations, unknown };
}
