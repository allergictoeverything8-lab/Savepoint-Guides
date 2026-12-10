import type { DeckBuild, GuideBlock, GuideSection } from "../types";
import { deckBuildsA } from "./yugioh-deck-data-a";
import { deckBuildsB } from "./yugioh-deck-data-b";
import { deckBuildsC } from "./yugioh-deck-data-c";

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
const isOwnedDeck = (deck: DeckBuild) =>
  /gravekeeper|vampire|\babc\b/i.test(`${deck.archetype} ${deck.name}`);

export const ygoDeckBuilds: DeckBuild[] = [
  ...deckBuildsA,
  ...deckBuildsB,
  ...deckBuildsC,
].filter((deck) => {
  const key = deck.archetype.toLowerCase();
  if (seenArchetypes.has(key) || isOwnedDeck(deck)) return false;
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
  kicker: `${ygoDeckBuilds.length} archetype shells`,
  title: "Deck Build Appendix: anime archetypes and meta engines",
  summary: `A large, Link Evolution-specific deck-building appendix with ${ygoDeckBuilds.length} archetype shells. Find Dark Magician, Magician Girls, Fortune Lady, Harpies, Red-Eyes, HERO, Naturia, Madolche, Red Dragon Archfiend, Performapal, Dinosaurs, and many more, with core cards, flex tech, game plans, and pack sources.`,
  icon: "sword",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "How to use these shells",
      body:
        "These are core deck plans, not rigid 40-card tournament lists. Start with the named engine, add two or three copies of the best starters where legal, keep one or two boss monsters, and fill the remaining slots with draw, removal, and Extra Deck answers that fit your collection. Check the in-game legality indicator and Card Shop search before buying; pack contents and card availability can differ by version.",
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
      type: "links",
      title: "Find the cards and verify your version",
      items: [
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
      type: "table",
      title: "Archetype index",
      columns: ["Archetype", "Era", "Style", "Power", "Difficulty"],
      rows: overviewRows,
    },
    ...deckBlocks,
  ],
};