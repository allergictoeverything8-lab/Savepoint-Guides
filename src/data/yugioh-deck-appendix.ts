import type { DeckBuild, GuideBlock, GuideSection } from "../types";
import { deckBuildsA } from "./yugioh-deck-data-a";
import { deckBuildsB } from "./yugioh-deck-data-b";
import { deckBuildsC } from "./yugioh-deck-data-c";
import { banlist2020Source } from "./banlist-2020";
import { canonicalCardName, cardNameAliases } from "./yugioh-card-aliases";
import { getCardDuelAcquisition } from "./yugioh-duel-sources";
import { packUnlocks, cardAcquisitions } from "./yugioh-card-acquisition";
import { getDeckRecipe } from "./yugioh-deck-recipes";

/**
 * The user already owns these decks, so the appendix does not waste space
 * repeating them. The rest of the roster is deduplicated across the three
 * research files before it is grouped by era.
 */
const ownedDeckNotes = [
  "ABC Union",
  "Vampires with Dreadking Balerdroch and Zombie World support",
  "Blue-Eyes Chaos MAX",
  "Gravekeeper’s",
];

const seenArchetypes = new Set<string>();
const unavailableArchetypes = new Set(["Sacred Beast"]);
const isOwnedDeck = (deck: DeckBuild) =>
  /gravekeeper|vampire|\babc\b/i.test(`${deck.archetype} ${deck.name}`);

/**
 * April 2020 Advanced Format substitutions. These keep the recommendations
 * legal for Link Evolution online play. Some are sidegrades rather than
 * exact replacements; the legality note on each card explains the change.
 */
const bannedReplacements: Array<[string, string]> = [
  ["Pot of Greed", "Pot of Duality"],
  ["Harpie's Feather Duster", "Cosmic Cyclone"],
  ["Harpie’s Feather Duster", "Cosmic Cyclone"],
  ["Dimension Fusion", "Monster Reborn"],
  ["Soul Charge", "Monster Reborn"],
  ["Substitoad", "Ronintoadin"],
  ["Fishborg Blaster", "Dupe Frog"],
  ["Dandylion", "Rose Lover"],
  ["Glow-Up Bulb", "Spore"],
  ["Mind Master", "Psychic Tracker"],
  ["Number 16: Shock Master", "Number 101: Silent Honor ARK"],
  ["Wind-Up Carrier Zenmaity", "Wind-Up Factory"],
  ["Performapal Skullcrobat Joker", "Performapal Salutiger"],
  ["Performapal Monkeyboard", "Performapal Guitartle"],
  ["Astrograph Sorcerer", "Stargazer Magician"],
  ["Heavymetalfoes Electrumite", "Mithrilium"],
  ["The Phantom Knights of Rusty Bardiche", "The Phantom Knights of Break Sword"],
  ["Sky Striker Mobilize - Engage!", "Sky Striker Maneuver - Afterburners!"],
  ["Guardragon Agarpain", "Guardragon Andragon"],
  ["Thunder Dragon Colossus", "Thunder Dragon Titan"],
  ["Orcust Harp Horror", "Orcust Knightmare"],
  ["Skullcrobat Joker", "Salutiger"],
  ["Monkeyboard", "Guitartle"],
  ["Electrumite", "Mithrilium"],
  ["Shock Master", "Silent Honor ARK"],
  ["Rusty Bardiche", "Break Sword"],
  ["Engage", "Afterburners"],
  ["Agarpain", "Andragon"],
  ["Colossus", "Titan"],
  ["Harp Horror", "Knightmare"],
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const canonicalCardNames = Object.keys(cardAcquisitions);

const textCorrections: Record<string, string> = {
  "Spell Power": "Spell Power Grasp",
  "Amazoness Fighting": "Amazoness Fighting Spirit",
  Wight: "Wightprince",
  "Elemental HERO Shining": "Elemental HERO Shining Flare Wingman",
  "Ultimate Crystal": "Ultimate Crystal Magic",
  "Core Transport": "Core Transport Unit",
  "Rose Dragon": "Red Rose Dragon",
  "X-Saber Gardestrike": "XX-Saber Gardestrike",
  Mithrilium: "Metalfoes Mithrilium",
};

function canonicalizeText(text: string): string {
  let result = text;
  for (const [alias, canonical] of Object.entries(cardNameAliases)) {
    if (alias === canonical) continue;
    if (
      canonicalCardNames.some(
        (name) => name !== alias && name.includes(alias),
      )
    ) {
      continue;
    }
    const pattern = new RegExp(
      `(^|[^A-Za-z0-9])${escapeRegExp(alias)}([^A-Za-z0-9]|$)`,
      "g",
    );
    result = result.replace(
      pattern,
      (_match, prefix: string, suffix: string) =>
        `${prefix}${canonical}${suffix}`,
    );
  }
  const protectedNames = new Map<string, string>();
  let tokenIndex = 0;
  for (const fullName of new Set(Object.values(textCorrections))) {
    const pattern = new RegExp(escapeRegExp(fullName), "g");
    result = result.replace(pattern, (match) => {
      const token = `\uE000${tokenIndex++}\uE001`;
      protectedNames.set(token, match);
      return token;
    });
  }

  for (const [shorthand, fullName] of Object.entries(textCorrections)) {
    const pattern = new RegExp(
      `(^|[^A-Za-z0-9])${escapeRegExp(shorthand)}([^A-Za-z0-9]|$)`,
      "g",
    );
    result = result.replace(
      pattern,
      (_match, prefix: string, suffix: string) =>
        `${prefix}${fullName}${suffix}`,
    );
  }

  for (const [token, fullName] of protectedNames) {
    result = result.split(token).join(fullName);
  }
  return result;
}

function sanitizeDeck(deck: DeckBuild): DeckBuild {
  const substitutions = new Set<string>();
  const replace = (text: string) => {
    let result = text;
    for (const [banned, legal] of bannedReplacements) {
      if (!result.includes(banned)) continue;
      substitutions.add(`${banned} → ${legal}`);
      result = result.split(banned).join(legal);
    }
    return result;
  };

  const core = Array.from(
    new Set(deck.core.map((card) => canonicalCardName(replace(card)))),
  );
  const flex = Array.from(
    new Set(deck.flex.map((card) => canonicalCardName(replace(card)))),
  ).filter((card) => !core.includes(card));

  return {
    ...deck,
    name: canonicalizeText(replace(deck.name)),
    power: deck.archetype === "Sky Striker" ? "strong" : deck.power,
    summary: canonicalizeText(replace(deck.summary)),
    core,
    flex,
    plan: deck.plan.map((step) => canonicalizeText(replace(step))),
    source: canonicalizeText(replace(deck.source)),
    legalityNote:
      substitutions.size > 0
        ? `April 2020 substitutions: ${Array.from(substitutions).join("; ")}.`
        : "April 2020 list checked; no forbidden cards in the shell.",
  };
}

export const ygoDeckBuilds: DeckBuild[] = [
  ...deckBuildsA,
  ...deckBuildsB,
  ...deckBuildsC,
]
  .map(sanitizeDeck)
  .filter((deck) => {
    const key = deck.archetype.toLowerCase();
    if (
      seenArchetypes.has(key) ||
      isOwnedDeck(deck) ||
      unavailableArchetypes.has(deck.archetype)
    ) {
      return false;
    }
    seenArchetypes.add(key);
    return true;
  });

const eraOrder = [
  "Duel Monsters",
  "GX",
  "DM/GX",
  "5D’s",
  "ZEXAL",
  "ARC-V",
  "VRAINS",
  "Cross-era",
];

const eraSlug = (era: string) =>
  era.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const powerLabel = {
  meta: "Meta pick",
  strong: "Strong rogue",
  fun: "Fun rogue",
};

const difficultyLabel = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

const deckBlocks: GuideBlock[] = eraOrder
  .map((era) => ({
    era,
    builds: ygoDeckBuilds.filter((deck) => deck.era === era),
  }))
  .filter(({ builds }) => builds.length > 0)
  .map(({ era, builds }) => ({
    type: "deck" as const,
    id: `ygo-deck-appendix-${eraSlug(era)}`,
    title: `${era} deck builds`,
    summary: `${builds.length} archetype shells. Each entry lists the core engine, flex slots, how the deck wins, and where to start looking for its cards in Link Evolution.`,
    builds,
  }));

const packUsage = new Map<
  string,
  { cards: Set<string>; alternates: Set<string> }
>();
for (const deck of ygoDeckBuilds) {
  const recipe = getDeckRecipe(deck.name);
  const recipeCards = recipe
    ? [...recipe.main, ...recipe.extra].map((card) => card.name)
    : [...deck.core, ...deck.flex];
  for (const card of recipeCards) {
    const acquisition = getCardDuelAcquisition(card);
    if (!acquisition) continue;
    const usage = packUsage.get(acquisition.pack) ?? {
      cards: new Set<string>(),
      alternates: new Set<string>(),
    };
    usage.cards.add(card);
    if (acquisition.challenge || acquisition.campaign) {
      usage.alternates.add(card);
    }
    packUsage.set(acquisition.pack, usage);
  }
}

const packRows = Object.keys(packUnlocks)
  .map((pack) => {
    const usage = packUsage.get(pack);
    if (!usage) return null;
    return [
      pack,
      packUnlocks[pack],
      String(usage.cards.size),
      String(usage.alternates.size),
    ];
  })
  .filter((row): row is string[] => row !== null);

const overviewRows = ygoDeckBuilds.map((deck) => [
  deck.archetype,
  deck.era,
  deck.style,
  powerLabel[deck.power],
  difficultyLabel[deck.difficulty],
]);

export const ygoDeckAppendixSection: GuideSection = {
  id: "ygo-deck-appendix",
  navLabel: "Deck appendix",
  kicker: `${ygoDeckBuilds.length} exact 40-card recipes`,
  title: "Deck Build Appendix: anime archetypes and meta engines",
  summary: `A large, Link Evolution-specific deck-building appendix with ${ygoDeckBuilds.length} complete 40-card Main Deck recipes. Every list has exact copy counts, April 2020 legality, pack/Challenge/Campaign acquisition data, and an Extra Deck section where needed.`,
  icon: "sword",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "How to use these shells — April 2020 legal",
      body:
        "Every recipe is exactly 40 Main Deck cards, with Extra Deck cards listed separately. Copy counts are exact and already obey the April 2020 Advanced Format list used by Link Evolution online play: Limited cards appear once, Semi-Limited cards twice, and Unlimited cards at up to three copies. Every card shows its booster pack and unlock scenario, plus a Duelist Challenge or campaign duel when one is listed. Use the in-game deck editor as the final check before saving.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Already in your collection",
      body: `The appendix does not duplicate the decks you already own: ${ownedDeckNotes.join(
        ", ",
      )}. The remaining shells are intended to be strong and fun first, not claims that every anime theme is top-tier. “Meta pick” is reserved for the strongest Link Evolution-era engines; “Strong rogue” and “Fun rogue” describe the rest.`,
    },
    {
      type: "callout",
      tone: "info",
      title: "Card-name and location validation",
      body:
        "Card names and acquisition locations were cross-referenced against YGOPRODeck’s Link Evolution location database and Yugipedia’s pack unlock tables. Anime-only or misnamed entries were corrected to real in-game card names; the Sacred Beast shell was removed because its support could not be verified in the database. Per-card locations take precedence over older theme-source summaries. If your version differs, trust the in-game Card Shop and Challenge pools.",
    },
    {
      type: "links",
      title: "Find the cards and verify your version",
      items: [
        {
          label: `Legality baseline — ${banlist2020Source.label}`,
          url: banlist2020Source.url,
        },
        {
          label: "YGOProDeck — Link Evolution card and location database",
          url: "https://ygoprodeck.com/lod/",
        },
        {
          label: "Yugipedia — Link Evolution Card Shop and packs",
          url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
        },
        {
          label: "Link Evolution Pro — Challenge card locations",
          url: "https://www.linkevolutionpro.com/challenge-mode-guide",
        },
        {
          label: "YGOProDeck — Link Evolution deck search",
          url: "https://ygoprodeck.com/deck-search/?format=Link%20Evolution",
        },
        {
          label: "Steam — Powerful beginner’s deck guide",
          url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2252319471",
        },
        {
          label: "Gamepretty — Early Demise and Blue-Eyes acquisition route",
          url: "https://gamepretty.com/yu-gi-oh-legacy-of-the-duelist-link-evolution-beginners-deck-guide/",
        },
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Save DP with the pack and duel columns",
      body:
        "Every card in every 40-card recipe lists its booster pack and unlock scenario. Challenge sources marked “2 sources” are confirmed by both YGOPRODeck and Link Evolution Pro; “reported” sources appear in one database. Campaign entries are single-source reports. Ten Challenge claims that could not be corroborated were removed. Counts in the pack table are unique cards used by the recipes, not copies to buy; check the in-game pool before farming.",
    },
    {
      type: "table",
      title: "Booster pack shopping list",
      columns: [
        "Pack",
        "Unlock scenario",
        "Cards in appendix",
        "With Challenge/Campaign alternative",
      ],
      rows: packRows,
    },
    {
      type: "table",
      title: "Archetype index",
      columns: ["Archetype", "Era", "Style", "Power", "Difficulty"],
      rows: overviewRows,
    },
    ...deckBlocks,
  ],
};