import type { GuideSection } from "../types";

export const faqWalkthroughSections: GuideSection[] = [
  {
    id: "faq",
    navLabel: "FAQ",
    kicker: "Troubleshooting & answers",
    title: "Frequently asked questions",
    summary:
      "Direct answers for the problems that usually send players searching through old videos: builds, saves, missed quests, dead NPCs, Dragonsplague, storage, travel, and version differences.",
    icon: "list",
    blocks: [
      {
        type: "faq",
        title: "Character, vocations, and builds",
        items: [
          {
            question: "Is my starting vocation permanent?",
            answer:
              "No. Change vocations at a Vocation Guild, such as the one below Shakir’s Inn in Vernworth. Character level and vocation rank are separate: XP raises character level, while Discipline Points raise the currently selected vocation. Weapon skills remain tied to compatible vocations and weapons, but unlocked augments persist and can be equipped on other vocations.",
          },
          {
            question: "When should I switch from Thief to Mystic Spearhand?",
            answer:
              "Unlock Mystic Spearhand during Readvent of Calamity, then switch once you can afford its core skills rather than arriving with an empty bar. Winding Cut, Mirour Shelde, and Ravinour’s Hond are the practical foundation. If you prefer ranged combat, use Archer into Magick Archer instead; if you prefer heavy melee, use Fighter into Warrior.",
          },
          {
            question: "Should my main pawn stay a Mage all game?",
            answer:
              "For a first playthrough, yes, unless another party member reliably covers healing and cleansing. Sorcerer has stronger offensive casting but does not replace the Mage’s healing role. A Mage main pawn should carry High Palladium, High Anodyne, High Halidom, and an element or boon appropriate to the party. Sorcerer is a reasonable switch only when you have a backup plan.",
          },
          {
            question: "Can my main pawn become Mystic Spearhand, Magick Archer, Trickster, or Warfarer?",
            answer:
              "No. Those four are Arisen-only. Pawns can use Fighter, Archer, Mage, Thief, Warrior, and Sorcerer. Plan the Arisen’s advanced vocation separately from the main pawn’s six options.",
          },
          {
            question: "Can I change my appearance or race?",
            answer:
              "Barberies can change hair, makeup, and markings. An Art of Metamorphosis, commonly purchased for 500 Rift Crystals from a pawn-guild vendor, allows a full appearance edit at a barberie and is consumed per character. Race is locked after character creation for both the Arisen and main pawn.",
          },
          {
            question: "Does body type matter?",
            answer:
              "It has practical trade-offs rather than being purely cosmetic. Larger or heavier characters generally carry more, while shorter characters tend to regenerate stamina more efficiently. There is no single mandatory min-maxed body for a successful first run. If you use a lighter build, distribute loot and invest in Thews, carrying rings, and Golden Trove Beetles.",
          },
        ],
      },
      {
        type: "faq",
        title: "Saves, time, and missed content",
        items: [
          {
            question: "How does saving actually work?",
            answer:
              "Use the pause-menu manual save before risky quest chains, and use inn or house sleeps as safer fallbacks. Field autosaves can preserve bad encounters or failed states, so simply reloading may not undo what happened. Current versions offer more save-slot flexibility than launch-era guides describe. An interim save is useful, but remember that sleeping at an inn, house, or camp can overwrite it.",
          },
          {
            question: "What does the hourglass icon mean?",
            answer:
              "It marks a quest that can resolve or fail with the passage of time. The game does not provide a dependable countdown. Accept it only when ready to act, avoid resting or long travel, and prioritize the objective. Hourglass quests can fail silently while you are doing something else.",
          },
          {
            question: "I missed a quest or let its timer expire. Can I recover?",
            answer:
              "Sometimes. If an NPC died, try a Wakestone on the body or locate them through the regional morgue or charnel house. If a key item was sold, check Ibrahim’s Scrap Store under Special Finds. If the quest itself is permanently closed, the remaining options are loading an earlier save or experiencing the alternate outcome in NG+. This is why the guide treats A New Godsway and upper Moonglint Tower as cleanup checkpoints.",
          },
          {
            question: "An NPC died. What do I do?",
            answer:
              "Use a Wakestone directly on the body, or find the body at the regional morgue or charnel house. Game8 lists a 5,000-gold body-location fee in the relevant interface. Three Wakestone Shards can be combined into one Wakestone. Act promptly because bodies can eventually be buried and the game does not present a clear universal timer.",
          },
          {
            question: "I sold a quest item. Is it gone forever?",
            answer:
              "Usually not. Ibrahim’s Scrap Store in Checkpoint Rest Town has a Special Finds section for important items. Ordinary sold weapons, armor, and consumables do not have a general buyback system, so check there specifically for quest items rather than expecting a universal refund.",
          },
          {
            question: "Can I finish every quest in one playthrough?",
            answer:
              "You can preserve nearly all meaningful content, but some outcomes are mutually exclusive and some quests have branching resolutions. A no-regret route means doing the quests, not seeing every possible outcome. Use manual saves before major choices if you want to inspect an alternate result without committing to it.",
          },
        ],
      },
      {
        type: "faq",
        title: "World systems and troubleshooting",
        items: [
          {
            question: "Is Dragonsplague real, and how do I recognize it?",
            answer:
              "It is real. Warning signs include glowing or flickering red eyes, headaches or coughing, lethargy, altered or aggressive dialogue, stronger combat behavior, and most importantly ignoring your orders. It can spread and incubate before obvious symptoms. At the terminal stage, resting in town can trigger a massacre. Current patches include a direct cure; on older versions, forfeit or dismiss the pawn safely, or kill and revive/re-summon them as appropriate.",
          },
          {
            question: "Do items rot in storage?",
            answer:
              "Food and flowers do not age while stored. Shared storage is available through an innkeeper’s Organize Storage option or a house chest, and the same storage network is used across locations. This makes it safe to stockpile ingredients and quest supplies until needed.",
          },
          {
            question: "How do I fast travel efficiently?",
            answer:
              "Activate fixed town Portcrystals, place portable Portcrystals at places you revisit, and use Ferrystones from the map. Oxcarts advance time and can be ambushed, and they stop working in the Unmoored World. Later patches add more generous travel options than launch-era guides describe, including additional fixed Portcrystals and, in current versions, a reusable travel item.",
          },
          {
            question: "A quest NPC is not where the guide says. What should I check?",
            answer:
              "Check the time of day, whether you completed the prerequisite, and whether an earlier quest choice changed their schedule. Many NPCs appear only at night, every other night, or after a few days. Use benches or the inn to advance time, then revisit the location. If an NPC died, check the relevant morgue or charnel house before assuming the quest is permanently broken.",
          },
          {
            question: "My pawn will not do what I want. Can I change their behavior?",
            answer:
              "Start with inclination and specialization. Kindhearted and Chirurgeon are practical support choices for a Mage main pawn. Use the Help command when you want support magic prepared, and use Go! or Wait for positioning during escorts and puzzles. If a pawn starts ignoring orders, coughing, or showing red eyes, treat it as a possible Dragonsplague warning rather than ordinary bad pathing.",
          },
          {
            question: "How hard should I expect the endgame to be?",
            answer:
              "Difficulty options changed after launch, so old answers about there being no difficulty selector may be outdated. As practical recommendations rather than requirements, level 30 or higher with good equipment is sensible for early drakes, 40–50 is comfortable for late-story encounters, and higher is better for the Unmoored World. Gear, augments, stamina management, and party composition matter as much as raw level.",
          },
          {
            question: "Can I get more Newt Liqueur for Warfarer?",
            answer:
              "Yes. One bottle is inside Windwalker’s Home during Put a Spring in Thy Step. You can also craft it from Saurian Tail plus Fruit Wine or buy bottles from Higgs’s Tavern Stand for 5,000 gold each. Humans generally need the Beastren Mask for that vendor; moving a sack into the fenced area serves as the entry signal.",
          },
          {
            question: "Should I kill the Sphinx?",
            answer:
              "Yes, but only after all ten riddles. The conventional kill is possible and does not inherently remove the riddle rewards, but the Unmaking Arrow is the intended reliable method. Weaken her into the arrow phase, start combat properly before firing, collect the Key of Sagacity, and open the large chest for the Eternal Wakestone.",
          },
        ],
      },
      {
        type: "links",
        title: "FAQ references",
        items: [
          {
            label: "RPS — Dragonsplague identification and removal",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-dragonsplague-identify-get-rid-of",
          },
          {
            label: "Game8 — NPC revival and morgues",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448867",
          },
          {
            label: "PC Invasion — Recovering sold key items",
            url: "https://www.pcinvasion.com/CAN-YOU-RECOVER-SOLD-ITEMS-IN-DRAGONS-DOGMA-2-ANSWERED/",
          },
          {
            label: "RPS — Changing appearance",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-change-character-appearance",
          },
          {
            label: "Game8 — Difficulty options",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448449",
          },
        ],
      },
    ],
  },
];