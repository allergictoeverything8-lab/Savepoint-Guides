import type { DeckBuild, GuideBlock, GuideSection } from "../types";
import { getCardDuelAcquisition } from "./yugioh-duel-sources";
import { packUnlocks } from "./yugioh-card-acquisition";
import { builds, getDeckRecipe } from "./yugioh-deck-recipes";
import { rankedShop } from "../tools/limits-pool";

export const ygoDeckBuilds: DeckBuild[] = builds.map(
  ({ name, archetype, style, era, difficulty, power, routes, main, plan, prefer }) => {
    const core = [...new Set(routes.flat())];
    const packs = new Set(core.map(card => rankedShop.get(card)?.replace(" Booster Pack", "")));
    return {
      name, archetype, style, era, difficulty, power, core,
      flex: Object.keys(main).filter(card => !core.includes(card)),
      summary: `Go ${prefer.toLowerCase()} · ${routes.length} opening patterns. See Deck lab for odds and matchup tests.`,
      plan,
      source: "Opening cards · " + [...packs].join(" / "),
    };
  },
);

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
    summary: `${builds.length} ranked builds. Each includes a primary line, a backup plan and card locations.`,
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
  kicker: `${ygoDeckBuilds.length} suggested 40-card recipes`,
  title: "Deck Build Appendix: anime archetypes and meta engines",
  summary: `Explore ${ygoDeckBuilds.length} 40-card builds with matchup tests in Deck lab. Each uses the updated 2020 multiplayer pool and copy limits. Power labels and turn preferences are editorial judgments.`,
  icon: "sword",
  blocks: [
    {
      type: "callout",
      tone: "info",
      title: "March 2020 multiplayer rules",
      body:
        "The list checks include Main and Extra Deck card types, shared names and combined copy limits. No Side Decks are assumed. Under the updated rules, Fusion, Synchro and Xyz Monsters can go straight to Main Monster Zones. A Link Summon or a Pendulum Summon from the face-up Extra Deck still needs an Extra Monster Zone or a linked zone.",
    },
    {
      type: "callout",
      tone: "info",
      title: "How to check a card location",
      body:
        "Start with the location beside the individual card. The pack summary covers the listed opening cards. Check the exact card name and the Link Evolution edition in the sources below before grinding a specific opponent.",
    },
    {
      type: "links",
      title: "Find the cards and verify your version",
      items: [
        {
          label: "Konami · Multiplayer list effective March 24, 2020",
          url: "https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=limited",
        },
        {
          label: "Konami · April 2020 summoning rules",
          url: "https://www.yugioh-card.com/japan/howto/masterrule2020/",
        },
        {
          label: "Link Evolution Pro — ranked Forbidden & Limited list",
          url: "https://www.linkevolutionpro.com/forbidden-limited-list",
        },
        {
          label: "Konami — card text and summoning conditions",
          url: "https://www.db.yugioh-card.com/yugiohdb/card_search.action?request_locale=en",
        },
        {
          label: "Yugipedia — Syrus Truesdale pack, including Cyber Dragon Nova and Cyber Twin Dragon",
          url: "https://yugipedia.com/wiki/Syrus_Truesdale_pack_(Link_Evolution)",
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
        "“2 sources” means both stored datasets name every displayed Challenge opponent for the card. “Reported” means at least one opponent lacks an exact name match, or the location comes from a single source. Campaign locations are single-source reports. Drops are random. The pack table counts distinct card names, regardless of how many copies the recipes suggest.",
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