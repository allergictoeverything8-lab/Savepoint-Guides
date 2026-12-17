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
              "Ask Sigurd about his fighting style after the dragon battle during Readvent of Calamity in Melve. Switch when you want to start earning Mystic Spearhand ranks. At rank 3, buy Mirour Vesture and Thef’s Hond for 450 DCP each. Add Winding Cut at rank 4, Ravinour’s Hond at 5 and Mirour Shelde at 6. On 3.2 and later, charge the barrier to include nearby pawns.",
          },
          {
            question: "Should my main pawn stay a Mage all game?",
            answer:
              "A Mage main pawn makes healing predictable, but you can hire one while training your pawn in other vocations. Anodyne is a built-in healing field and uses no weapon slot. Try High Palladium, High Levin, High Halidom and an elemental Affinity as they unlock. With six slots, add High Celerity and Argent Succor.",
          },
          {
            question: "Can my main pawn become Mystic Spearhand, Magick Archer, Trickster, or Warfarer?",
            answer:
              "No. Those four are Arisen-only. Pawns can use Fighter, Archer, Mage, Thief, Warrior, and Sorcerer. Plan the Arisen’s advanced vocation separately from the main pawn’s six options.",
          },
          {
            question: "Can I change my appearance or race?",
            answer:
              "A barberie handles simple edits. For a wider appearance change, get Art of Metamorphosis at the Pawn Guild and use it at a barberie. Each use costs one book. It leaves the Arisen’s race and both characters’ names and monikers unchanged.",
          },
          {
            question: "Does body type matter?",
            answer:
              "A heavier character can usually carry more. Choose the appearance you like and manage your load by sharing equipment and supplies. If you run out of space often, try the Fighter augment Thew, carrying rings and Golden Trove Beetles.",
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
              "Title Update 3.2 expanded the game from one adventure slot to three. Each holds an Autosave, an Interim Save and a Last Inn Rest Save. For a manual checkpoint, use Pause → System → Save outside combat. Rest at an inn or your own dwelling to set the inn checkpoint. Camping advances time without setting that checkpoint. Check the save type and timestamp before rolling back.",
          },
          {
            question: "What does the hourglass icon mean?",
            answer:
              "An hourglass beside a quest means that time can change the outcome. Go directly to the objective and avoid resting or taking a long oxcart trip. A quest without an hourglass can still close when you advance the story.",
          },
          {
            question: "I missed a quest or let its timer expire. Can I recover?",
            answer:
              "Sometimes. If an NPC died, try a Wakestone on the body or locate them through the regional morgue or charnel house. If a key item was sold, check Ibrahim’s Scrap Store under Special Finds. If the quest itself is permanently closed, the remaining options are loading an earlier save or experiencing the alternate outcome in NG+. This is why the guide treats A New Godsway and upper Moonglint Tower as cleanup checkpoints.",
          },
          {
            question: "An NPC died. What do I do?",
            answer:
              "Use a Wakestone carried by the Arisen on the body. If the body has moved, look in the regional morgue or charnel house. The attendant can mark the coffin with a candle for 5,000 gold. Bring your own Wakestone, which forms from three Wakestone Shards.",
          },
          {
            question: "I sold a quest item. Is it gone forever?",
            answer:
              "Usually not. Ibrahim’s Scrap Store in Checkpoint Rest Town has a Special Finds section for important items. Ordinary sold weapons, armor, and consumables do not have a general buyback system, so check there specifically for quest items rather than expecting a universal refund.",
          },
          {
            question: "Can I finish every quest in one playthrough?",
            answer:
              "Some quest outcomes exclude each other. Aim to complete the storylines you care about, then use NG+ for other outcomes. On 3.2 and later, check your Interim Save before making a choice you may want to revisit.",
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
              "Watch for glowing red eyes, headaches and unusual refusals to follow orders. In Casual Mode, a pawn can recover without triggering a town disaster. In other modes, treat suspected cases before resting in town. Use Dragonsbaulk Draught from Title Update 3.2 onward. Dismiss a suspect hire or, if your main pawn becomes forfeit, summon them again at a Riftstone. Simply reviving a downed pawn does not clear the infection.",
          },
          {
            question: "Do items rot in storage?",
            answer:
              "Shared inn and house storage keeps perishables fresh during ordinary play. Players have reported stored food spoiling on the transition to the Unmoored World. Use or process valuable perishables before that transition as a precaution.",
          },
          {
            question: "How do I fast travel efficiently?",
            answer:
              "Since the June 2026 update, the first meeting with Captain Brant in Vernworth during Seat of the Sovran grants the reusable Eternal Ferrystone. Examine fixed Portcrystals as you travel and place portable ones near repeated stops. Select a Portcrystal on the map to travel. If travel fails, exit combat and try again under open sky.",
          },
          {
            question: "A quest NPC is not where the guide says. What should I check?",
            answer:
              "Check your active quest and earlier choices, then try the regional morgue. If the NPC keeps a different schedule, check for time-sensitive quests before waiting on a bench or sleeping.",
          },
          {
            question: "My pawn will not do what I want. Can I change their behavior?",
            answer:
              "Start with inclination and specialization. Kindhearted and Chirurgeon are practical support choices for a Mage main pawn. Use the Help command when you want support magic prepared, and use Go! or Wait for positioning during escorts and puzzles. If a pawn starts ignoring orders, coughing, or showing red eyes, treat it as a possible Dragonsplague warning rather than ordinary bad pathing.",
          },
          {
            question: "How hard should I expect the endgame to be?",
            answer:
              "The updated game offers Casual, Normal and Hard modes. On Normal, try a first drake around level 30 with a healer and upgraded weapons. Treat levels 40–50 as a rough late-story target. Your gear, stamina management and party matter more than hitting a precise number.",
          },
          {
            question: "Can I get more Newt Liqueur for Warfarer?",
            answer:
              "Yes. One bottle is inside Windwalker’s Home during Put a Spring in Thy Step. You can also craft it from Saurian Tail plus Fruit Wine or buy bottles from Higgs’s Tavern Stand for 5,000 gold each. Humans generally need the Beastren Mask for that vendor; moving a sack into the fenced area serves as the entry signal.",
          },
          {
            question: "Should I kill the Sphinx?",
            answer:
              "Defeat her for the Eternal Wakestone. For the arrow route, switch to Archer and equip a bow before the final riddle. After the tenth answer, start combat promptly with ordinary shots at her hindquarters. Once she fights back, equip the Unmaking Arrow and aim at her animal hindquarters, away from her head and chest. Firing saves the game even if you miss. Use the Key of Sagacity to open the large chest.",
          },
        ],
      },
      {
        type: "links",
        title: "FAQ references",
        items: [
          {
            label: "Capcom — saving, editing your appearance and using Ferrystones",
            url: "https://www.capcom-support.com/hc/en-us/articles/13194547904540-Dragon-s-Dogma-2-Frequently-Asked-Questions-All-Platforms",
          },
          {
            label: "Title Update 3.2 — saves, six skills and Dragonsbaulk Draught",
            url: "https://www.pushsquare.com/news/2026/09/colossal-game-changing-dragons-dogma-2-patch-3-2-out-now-on-ps5",
          },
          {
            label: "All Things How — Eternal Ferrystone acquisition and map instructions",
            url: "https://allthings.how/dragon-s-dogma-2-how-to-get-the-eternal-ferrystone-and-fast-travel-to-a-portcrystal/",
          },
          {
            label: "Capcom — item storage in ordinary play",
            url: "https://game.capcom.com/manual/dd2/en/ps5/page/6/3",
          },
          {
            label: "Steam players — reported spoilage on reaching the Unmoored World",
            url: "https://steamcommunity.com/app/2054970/discussions/0/4352239720870277980/",
          },
          {
            label: "PowerPyx — Sphinx riddles and treasure",
            url: "https://www.powerpyx.com/dragons-dogma-2-all-sphinx-riddles-solutions/",
          },
          {
            label: "Gameplay demonstration — where to aim the Unmaking Arrow",
            url: "https://www.youtube.com/watch?v=ZNM9RXucmvg",
          },
          {
            label: "GamesRadar+ — Newt Liqueur sources",
            url: "https://www.gamesradar.com/dragons-dogma-2-newt-liqueur/",
          },
        ],
      },
    ],
  },
];
