import type { Guide } from "../types";
import { yuGiOhPowerSections } from "./yugioh-power-route";
import { yuGiOhIntegratedSections } from "./yugioh-integrated-route";
import { ygoTipsSection, ygoBuildsSection } from "./yugioh-tips-builds";
import { ygoDeckAppendixSection } from "./yugioh-deck-appendix";

const yuGiOhGuideBase: Guide = {
  gameId: "yugioh-legacy-link-evolution",
  edition: "Link Evolution · Integrated campaign route",
  spoilerLevel: "Campaign, card, and farming spoilers",
  introduction:
    "A chronological campaign and collection route. Each scenario range includes the packs, Reverse Duels, Duelist Challenges, deck upgrades, and farming stops that become available, with all 183 scenarios retained as reference.",
  sections: [
    ...yuGiOhIntegratedSections,
    ...yuGiOhPowerSections,
    {
      id: "ygo-start",
      navLabel: "Start & decks",
      kicker: "Version, rules & first deck",
      title: "Start Link Evolution with a deck that can actually clear the campaign",
      summary:
        "Use the Fusion Structure Deck while you collect the core of Demise Armageddon OTK. Blue-Eyes Chaos MAX shares several Ritual cards with Demise and offers a second way to finish a duel.",
      icon: "compass",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Use Link Evolution advice, not original-game or Duel Links advice",
          body: "Link Evolution launched with Master Rule 4 and moved to the April 2020 rules commonly called Master Rule 5 in the free March 24, 2020 update. That update also expanded the card pool and added VRAINS content. An unpatched Switch installation can be missing cards, packs, and scenarios.",
        },
        {
          type: "prose",
          title: "The campaign is open, not a single ladder",
          body: [
            "All six anime hubs are available from the beginning. You do not need to finish Duel Monsters before starting GX, 5D’s, ZEXAL, ARC-V, or VRAINS. Within each series, stages are sequential. Later scenarios and Reverse Duels can be replayed.",
            "For completion, defeat every character in all normal and reverse appearances to unlock that character’s Duelist Challenge. Using a Story Deck or your own deck does not lock campaign progress. Story Decks are for the intended anime experience; a strong User Deck is faster for unlocking content.",
          ],
        },
        {
          type: "steps",
          title: "Recommended first deck route",
          items: [
            {
              title: "Bridge with the Fusion Structure Deck",
              body: "Its Polymerization, Fusion Gate, King of the Swamp, Fusion recovery, and First of the Dragons give it a coherent early plan. First of the Dragons is particularly useful against Bonz, although Raigeki or Dark Hole can still remove it.",
            },
            {
              title: "Build Demise, King of Armageddon",
              body: "Going second, use Advanced Ritual Art to send Blue-Eyes White Dragon from Deck to the GY and Ritual Summon Demise. Pay 2000 LP to destroy all other cards on the field, then use Silver’s Cry to revive Blue-Eyes. Equip Megamorph while behind on LP and attack with Blue-Eyes first for 6000, then Demise for 2400.",
            },
            {
              title: "Collect the core by unlocking Kaiba’s pack",
              body: "Look for Megamorph in Grandpa Muto’s pack. Joey Wheeler supplies Demise, Advanced Ritual Art, Manju, Candoll and Talismandra. Seto Kaiba supplies Blue-Eyes White Dragon and Silver’s Cry.",
            },
            {
              title: "Finish the ranked recipe in VRAINS",
              body: "Varis supplies Impcantation Chalislime and Impcantation Inception. Preparation of Rites from Joey can search Level 7 Chalislime. Demise is Level 8, so use Manju or Talismandra to search it.",
            },
            {
              title: "Transition or specialize",
              body: "For Blue-Eyes Chaos MAX, get Chaos Form and The Melody of Awakening Dragon from Kaiba and Creature Swap from Bakura. Give the opponent a 0 DEF Impcantation in Defense Position and attack it with Chaos MAX to deal 8000 double piercing damage.",
            },
          ],
        },
        {
          type: "table",
          title: "Early Demise core",
          columns: ["Card group", "Examples and purpose"],
          rows: [
            [
              "Ritual engine",
              "Demise, King of Armageddon and Advanced Ritual Art. Manju can find either piece. Candoll and Talismandra search when Special Summoned from the Deck.",
            ],
            [
              "Finishers",
              "Keep a Blue-Eyes White Dragon in the Deck as Level 8 Normal Monster material for Advanced Ritual Art.",
            ],
            [
              "OTK pieces",
              "Silver’s Cry revives the Dragon Normal Monster from your GY after the wipe. Megamorph doubles its original ATK while your LP are lower.",
            ],
            [
              "Complete deck lists",
              "In Tools → Deck lab, select Demise Armageddon OTK or Blue-Eyes Chaos MAX for full counts, opening routes and turn order.",
            ],
          ],
        },
        {
          type: "table",
          title: "Deck, Trunk, and rules essentials",
          columns: ["System", "Practical rule"],
          rows: [
            [
              "Deck construction",
              "40–60-card Main Deck, Extra Deck up to 15, and Side Deck up to 15 for Match play. The Trunk holds your owned cards.",
            ],
            [
              "Copies and packs",
              "The game stores up to three copies. Excess shop copies can be discarded without refund; a pack becomes unavailable once every card is at three copies.",
            ],
            [
              "Deck Recipes",
              "Recipes are lists, not free decks. Loading one draws from your Trunk; missing cards must still be earned or bought.",
            ],
            [
              "Story Decks",
              "Scenario-specific decks that do not grant cards to your Trunk. Their contents cannot be inspected before starting.",
            ],
            [
              "Master Rule 5",
              "Fusion, Synchro and Xyz Monsters coming from the face-down Extra Deck can use Main Monster Zones. Links and face-up Pendulums coming from the Extra Deck need an Extra Monster Zone or a Main Monster Zone a Link Monster points to.",
            ],
            [
              "Banlist",
              "Use Link Evolution’s March 2020 ranked list. Apply each copy cap across the Main, Extra and Side Decks combined.",
            ],
          ],
        },
        {
          type: "links",
          title: "Starter references",
          items: [
            {
              label: "Gamepretty — Early Demise deck and acquisition route",
              url: "https://gamepretty.com/yu-gi-oh-legacy-of-the-duelist-link-evolution-beginners-deck-guide/",
            },
            {
              label: "Yugipedia — Campaign list",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "Konami — March 2020 update",
              url: "https://www.konami.com/games/eu/en/topics/15437/",
            },
            {
              label: "Yugipedia — Master Rules",
              url: "https://yugipedia.com/wiki/Master_Rules",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-duel-monsters",
      navLabel: "Duel Monsters",
      kicker: "Campaign I · 32 scenarios",
      title: "Yu-Gi-Oh! Duel Monsters campaign",
      summary:
        "The full 32-scenario list, the early card-pack route, and detailed plans for Pegasus, Valon, and the final duel.",
      icon: "map",
      blocks: [
        {
          type: "prose",
          title: "Deck route",
          body: [
            "Start with the Fusion Structure Deck, then assemble the Demise core. The Grandpa Muto, Mai, Bakura, Joey, Kaiba, and Yugi packs unlock through this campaign and supply most of the early shell. Blue-Eyes Chaos MAX Dragon is the simple midgame alternative if you prefer Kaiba’s strategy.",
          ],
        },
        {
          type: "table",
          title: "All Duel Monsters scenarios",
          columns: ["#", "Scenario", "Duelists"],
          rows: [
            ["1", "The Duelist Kingdom", "Yugi Muto vs Joey Wheeler"],
            ["2", "The Heart of the Cards", "Yami Yugi vs Seto Kaiba"],
            ["3", "The Ultimate Great Moth", "Yami Yugi vs Weevil Underwood"],
            ["4", "The Harpie Lady", "Joey Wheeler vs Mai Valentine"],
            ["5", "Attack from the Deep", "Yami Yugi vs Mako Tsunami"],
            ["6", "The Dinosaur Duelist", "Joey Wheeler vs Rex Raptor"],
            ["7", "Evil Spirit of the Ring", "Yami Yugi vs Yami Bakura"],
            ["8", "PaniK Attack", "Yami Yugi vs PaniK"],
            ["9", "Arena of Lost Souls", "Joey Wheeler vs Bonz"],
            ["10", "The Face Off", "Seto Kaiba vs Yami Yugi"],
            ["11", "A Duel of Tears", "Téa Gardner vs Mai Valentine"],
            ["12", "Champion vs. Creator", "Maximillion Pegasus vs Seto Kaiba"],
            ["13", "Duel Identity", "Yami Yugi vs Mai Valentine"],
            ["14", "Keith’s Machinations", "Joey Wheeler vs Bandit Keith"],
            ["15", "Best Friends, Best Duelists", "Yami Yugi vs Joey Wheeler"],
            ["16", "The Match of the Millennium", "Yami Yugi vs Maximillion Pegasus"],
            ["17", "The Mystery Duelist", "Yugi Muto vs Bandit Keith"],
            ["18", "Battle City Begins", "Yami Yugi vs Seeker"],
            ["19", "The Master of Magicians", "Yami Yugi vs Arkana"],
            ["20", "Playing with a Parasite", "Joey Wheeler vs Weevil Underwood"],
            ["21", "Mime Control", "Yami Yugi vs Strings"],
            ["22", "The Dark Spirit Revealed", "Yami Yugi vs Yami Bakura"],
            ["23", "The Awakening of Evil", "Joey Wheeler vs Odion"],
            ["24", "A Duel with Destiny", "Seto Kaiba vs Ishizu Ishtar"],
            ["25", "Clash in the Colosseum", "Yami Yugi vs Seto Kaiba"],
            ["26", "The Final Face Off", "Yami Yugi vs Yami Marik"],
            ["27", "A New Evil", "Joey Wheeler vs Mai Valentine"],
            ["28", "Deja Duel", "Seto Kaiba vs Alister"],
            ["29", "Fighting for a Friend", "Joey Wheeler vs Valon"],
            ["30", "Grappling with a Guardian", "Yami Yugi vs Rafael"],
            ["31", "A Duel with Dartz!", "Yami Yugi vs Dartz"],
            ["32", "The Final Duel", "Yugi Muto vs Yami Yugi"],
          ],
        },
        {
          type: "quest",
          id: "ygo-dm-pegasus",
          title: "The Match of the Millennium — Pegasus",
          start:
            "Scenario 16, Yami Yugi vs Maximillion Pegasus.",
          timing:
            "One of the campaign’s better-known difficulty spikes. Use a User Deck if the Story Deck is stalling your progress.",
          steps: [
            "Expect Relinquished to be the central problem. Do not commit your entire board before checking how it will be absorbed.",
            "Use Mystical Space Typhoon on a dangerous set card before committing to the combo.",
            "With a User Deck, Book of Moon is a clean answer to Relinquished because it does not rely on destruction.",
            "If using the Story Deck, follow the intended Magician of Black Chaos/Relinquished line rather than trying to play it like a generic beatdown deck.",
          ],
          tips: [
            "A fast Demise or Chaos MAX plan is more consistent for unlocking than repeatedly hoping the Story Deck draws its intended combination.",
          ],
        },
        {
          type: "quest",
          id: "ygo-dm-valon",
          title: "Fighting for a Friend — Valon",
          start:
            "Scenario 29, Joey Wheeler vs Valon.",
          timing:
            "Rated among the campaign’s harder encounters because Valon’s boosted monsters can reach roughly 5,000 ATK.",
          steps: [
            "Do not give Valon several turns to assemble and boost a board.",
            "Use a fast Demise or Chaos MAX strategy rather than a slow fair deck.",
            "Keep removal for the boosted threat instead of spending it on an early small monster.",
            "Once your finisher resolves, end the duel before Valon can rebuild.",
          ],
        },
        {
          type: "quest",
          id: "ygo-dm-final",
          title: "The Final Duel — Yugi Muto vs Yami Yugi",
          start:
            "Scenario 32, the final Duel Monsters encounter.",
          timing:
            "Use this as a deck check. If you are still relying on an unfinished early shell, switch to your most consistent 40-card build.",
          steps: [
            "Use your strongest consistent User Deck rather than a thematic but incomplete Yugi build.",
            "Keep interaction for the opponent’s key boss turns instead of spending everything on your own first combo.",
            "After the normal clear, complete the reverse appearances needed for Yami Yugi’s Duelist Challenge.",
          ],
        },
        {
          type: "links",
          title: "Duel Monsters references",
          items: [
            {
              label: "Yugipedia — Full campaign order",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "TheGamer — Difficult campaign duels",
              url: "https://www.thegamer.com/yugioh-legacy-of-the-duelist-link-evolution-campaign-challenging-duels-ranked/",
            },
            {
              label: "Gamepretty — Early deck and card sources",
              url: "https://gamepretty.com/yu-gi-oh-legacy-of-the-duelist-link-evolution-beginners-deck-guide/",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-gx",
      navLabel: "GX",
      kicker: "Campaign II · 32 scenarios",
      title: "Yu-Gi-Oh! GX campaign",
      summary:
        "All 32 GX scenarios, the Cyber Dragon and HERO card routes, and the Marcel, Jesse, and Yubel encounters.",
      icon: "sword",
      blocks: [
        {
          type: "prose",
          title: "Deck route",
          body: [
            "Cyber Dragon and Cyber Dragon Infinity are in the Syrus pack; Elemental HERO Neos is in Jaden’s pack. Build HEROes only with real Fusion support. A generic trap-supported beatdown deck remains completely acceptable if you do not want to build either theme.",
          ],
        },
        {
          type: "table",
          title: "All GX scenarios",
          columns: ["#", "Scenario", "Duelists"],
          rows: [
            ["1", "The Next King of Games", "Jaden Yuki vs Dr. Vellian Crowler"],
            ["2", "A Duel in Love", "Jaden Yuki vs Alexis Rhodes"],
            ["3", "The Shadow Duelist", "Jaden Yuki vs Titan"],
            ["4", "For the Sake of Syrus", "Zane Truesdale vs Jaden Yuki"],
            ["5", "Formula for Success", "Bastion Misawa vs Chazz Princeton"],
            ["6", "Doomsday Duel", "Jaden Yuki vs Nightshroud"],
            ["7", "Field of Screams", "Jaden Yuki vs Camula"],
            ["8", "Duel Distractions", "Jaden Yuki vs Tania"],
            ["9", "A Reason to Win", "Alexis Rhodes vs Titan"],
            ["10", "Amnael’s Endgame", "Jaden Yuki vs Amnael"],
            ["11", "Rise of the Sacred Beasts", "Jaden Yuki vs Kagemaru"],
            ["12", "Magna Chum Laude", "Dr. Vellian Crowler vs Chumley Huffington"],
            ["13", "The Graduation Match", "Jaden Yuki vs Zane Truesdale"],
            ["14", "A New Breed of Hero", "Aster Phoenix vs Jaden Yuki"],
            ["15", "Schooling the Master", "Zane Truesdale vs Chancellor Sheppard"],
            ["16", "Blinded by the Light", "Jaden Yuki vs Chazz Princeton"],
            ["17", "Duel for Hire", "Maximillion Pegasus vs Dr. Vellian Crowler"],
            ["18", "Heart of Ice", "Jaden Yuki vs Alexis Rhodes"],
            ["19", "Tough Love", "Zane Truesdale vs Syrus Truesdale"],
            ["20", "The Hand of Justice", "Jaden Yuki vs Sartorius Kumar"],
            ["21", "Future Changes", "Chazz Princeton vs Blair Flannigan"],
            ["22", "A Jewel of a Duel", "Jaden Yuki vs Jesse Anderson"],
            ["23", "Hanging with Axel", "Jaden Yuki vs Axel Brodie"],
            ["24", "Primal Instinct", "Jim “Crocodile” Cook vs Tyranno Hassleberry"],
            ["25", "Head in the Clouds", "Adrian Gecko vs Chazz Princeton"],
            ["26", "A Snake in the Grass", "Jaden Yuki vs Prof. Thelonious Viper"],
            ["27", "A Dimensional Duel", "Jesse Anderson vs Zane Truesdale"],
            ["28", "Unleashing the Dragon", "Jaden Yuki vs Marcel Bonaparte"],
            ["29", "The Power Within", "Jaden Yuki vs Jesse Anderson"],
            ["30", "Return of the Supreme King", "Jaden Yuki vs Yubel"],
            ["31", "Darkness Returns", "Jaden Yuki vs Nightshroud"],
            ["32", "The Legendary Duelist", "Jaden Yuki vs Yami Yugi"],
          ],
        },
        {
          type: "quest",
          id: "ygo-gx-marcel",
          title: "Unleashing the Dragon — Marcel Bonaparte",
          start:
            "Scenario 28, Jaden Yuki vs Marcel Bonaparte.",
          timing:
            "Rated the second-hardest campaign duel in the cited difficulty roundup because Jaden’s openings are narrow and Marcel’s deck is strong.",
          steps: [
            "Use a fast User Deck to avoid the weakest part of the intended Story Deck experience.",
            "Do not overcommit to one scripted Fusion line; keep a backup play and generic removal.",
            "If testing Macro Cosmos against Future Fusion/Overload Fusion, do so as a tactical experiment: banished Fusion material cannot supply the intended Graveyard setup, but the complete version-specific Marcel recipe is not independently verified.",
            "End the duel quickly once your main combo resolves rather than allowing Marcel to rebuild.",
          ],
        },
        {
          type: "quest",
          id: "ygo-gx-jesse",
          title: "The Power Within — Jesse Anderson",
          start:
            "Scenario 29, Jaden Yuki vs Jesse Anderson.",
          timing:
            "Another encounter where the Story Deck’s need for particular combinations is the main difficulty.",
          steps: [
            "Use a consistent User Deck rather than relying on Jaden’s Story Deck drawing its intended pieces.",
            "Keep interaction for Jesse’s key Fusion turn.",
            "If your deck cannot win quickly, prioritize survival and card advantage over a single all-in attack.",
          ],
        },
        {
          type: "quest",
          id: "ygo-gx-yubel",
          title: "Return of the Supreme King — Yubel",
          start:
            "Scenario 30, Jaden Yuki vs Yubel.",
          timing:
            "A late-campaign check on whether your deck can function without one scripted Fusion line.",
          steps: [
            "Use a compact deck with a real Fusion engine if playing HEROes, or a generic fast deck for unlocking.",
            "Avoid spending every resource before checking for interruption.",
            "Complete the reverse encounter as well if you are working toward the relevant Duelist Challenge.",
          ],
        },
        {
          type: "links",
          title: "GX references",
          items: [
            {
              label: "Yugipedia — Campaign list",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "TheGamer — Strong deck archetypes",
              url: "https://www.thegamer.com/yugioh-legacy-duelist-link-evolution-best-decks/",
            },
            {
              label: "TheGamer — Difficult campaign duels",
              url: "https://www.thegamer.com/yugioh-legacy-of-the-duelist-link-evolution-campaign-challenging-duels-ranked/",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-5ds",
      navLabel: "5D’s",
      kicker: "Campaign III · 32 scenarios",
      title: "Yu-Gi-Oh! 5D’s campaign",
      summary:
        "All 32 5D’s scenarios, the Synchro card route, and the difficult Jack, Trudge, and Yusei encounters.",
      icon: "map",
      blocks: [
        {
          type: "prose",
          title: "Deck route",
          body: [
            "Botanical Lion and Rose Lover are in Akiza’s pack; Junk Synchron and Stardust Dragon are in Yusei’s pack; Blackwing Sirocco and Bora are in Crow’s pack. For Synchro construction, use enough Tuners and Level-appropriate non-Tuners instead of putting several copies of every high-Level boss into a deck without a way to Summon them.",
          ],
        },
        {
          type: "table",
          title: "All 5D’s scenarios",
          columns: ["#", "Scenario", "Duelists"],
          rows: [
            ["1", "Ready, Set, Duel", "Yusei Fudo vs Tetsu Trudge"],
            ["2", "A Blast from the Past", "Yusei Fudo vs Jack Atlas"],
            ["3", "The Facility", "Yusei Fudo vs Bolt Tanner"],
            ["4", "The Lockdown Duel", "Yusei Fudo vs Mr. Armstrong"],
            ["5", "The Take Back", "Yusei Fudo vs Tetsu Trudge"],
            ["6", "Welcome to the Fortune Cup", "Greiger vs Leo"],
            ["7", "Surprise Surprise", "Yusei Fudo vs Hunter Pace"],
            ["8", "Second Round Showdown", "Yusei Fudo vs Greiger"],
            ["9", "Duel of Dragons", "Yusei Fudo vs Akiza Izinski"],
            ["10", "The Fortune Cup Finale", "Yusei Fudo vs Jack Atlas"],
            ["11", "Supersensory Shakedown", "Sayer vs Leo"],
            ["12", "Digging Deeper", "Sayer vs Carly Carmine"],
            ["13", "Mark of the Monkey", "Leo vs Devack"],
            ["14", "A Whale of a Ride", "Crow Hogan vs Greiger"],
            ["15", "A Score to Settle", "Yusei Fudo vs Kalin Kessler"],
            ["16", "Destiny’s Will", "Yusei Fudo vs Roman Goodwin"],
            ["17", "Shadows of Doubt", "Jack Atlas vs Carly Carmine"],
            ["18", "Truth and Consequences", "Akiza Izinski vs Misty Tredwell"],
            ["19", "Signs of Doom", "Yusei Fudo vs Rex Goodwin"],
            ["20", "French Twist", "Yusei Fudo vs Sherry LeBlanc"],
            ["21", "The Edge of Elimination Part 1", "Yusei Fudo vs Andre"],
            ["22", "The Edge of Elimination Part 2", "Yusei Fudo vs Breo"],
            ["23", "The Edge of Elimination Part 3", "Yusei Fudo vs Jean"],
            ["24", "Duel for Redemption", "Jack Atlas vs Dragan"],
            ["25", "Tricking the Trickster", "Crow Hogan vs Broder"],
            ["26", "Tricking the Trickster 2", "Yusei Fudo vs Halldor"],
            ["27", "The Beginning of the End", "Jack Atlas vs Lester"],
            ["28", "Dawn of the Machines", "Jack Atlas vs Primo"],
            ["29", "Victory or Doom", "Yusei Fudo vs Aporia"],
            ["30", "Fight for the Future", "Yusei Fudo vs Antinomy"],
            ["31", "Hope", "Yusei Fudo vs Zone"],
            ["32", "Future Path", "Yusei Fudo vs Jack Atlas"],
          ],
        },
        {
          type: "quest",
          id: "ygo-5ds-trudge",
          title: "The Take Back — Tetsu Trudge",
          start:
            "Scenario 5, Yusei Fudo vs Tetsu Trudge, including the associated reverse encounter.",
          timing:
            "The reverse Trudge/Yusei encounter is cited as especially awkward because Trudge’s Story Deck is weak.",
          steps: [
            "Use a User Deck rather than trying to repair an intentionally weak Story Deck.",
            "If your goal is simply to unlock the reverse encounter, the cited difficulty roundup notes that decking Yusei out can be a legitimate practical route.",
            "Do not generalize that one unlock tactic into a normal deckbuilding strategy.",
            "Complete both normal and reverse appearances before assuming the related Duelist Challenge is bugged.",
          ],
        },
        {
          type: "quest",
          id: "ygo-5ds-yusei",
          title: "Yusei’s Scrap-Iron Scarecrow problem",
          start:
            "Applies to the Yusei encounters that use the Scrap-Iron Scarecrow interaction.",
          timing:
            "The difficulty roundup specifically identifies this card as a reason attacks into Yusei stall out.",
          steps: [
            "Identify Scrap-Iron Scarecrow before committing your Battle Phase.",
            "Remove it before declaring attacks that would otherwise be negated or redirected.",
            "Hold a backrow-removal card or Book of Moon-style answer when possible rather than hoping the Battle Phase resolves cleanly.",
          ],
        },
        {
          type: "links",
          title: "5D’s references",
          items: [
            {
              label: "Yugipedia — Campaign list",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "TheGamer — Difficult campaign duels",
              url: "https://www.thegamer.com/yugioh-legacy-of-the-duelist-link-evolution-campaign-challenging-duels-ranked/",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-zexal",
      navLabel: "ZEXAL",
      kicker: "Campaign IV · 26 scenarios",
      title: "Yu-Gi-Oh! ZEXAL campaign",
      summary:
        "All 26 ZEXAL scenarios, the Utopia/Mermail/Bujin card routes, and the late Don Thousand and Astral checks.",
      icon: "gem",
      blocks: [
        {
          type: "prose",
          title: "Deck route",
          body: [
            "Number 39: Utopia and Number 101: Silent Honor ARK are in Yuma’s pack; Mermail Abyssteus and Abysslinde are in Shark’s; Bujin Yamato and Arasuda are in Cathy’s. Choose one coherent Xyz Level/Rank or WATER/Mermail shell rather than mixing every Number shown in the anime.",
          ],
        },
        {
          type: "table",
          title: "All ZEXAL scenarios",
          columns: ["#", "Scenario", "Duelists"],
          rows: [
            ["1", "Go with the Flow", "Yuma Tsukumo vs Reginald Kastle"],
            ["2", "Flipping Out", "Yuma Tsukumo vs Flip Turner"],
            ["3", "The Sparrow", "Yuma Tsukumo vs Nelson Andrews"],
            ["4", "Feline Frenzy", "Yuma Tsukumo vs Cathy Katherine"],
            ["5", "Roots of the Problem", "Bronk Stone vs Number 96: Dark Mist"],
            ["6", "Love Hurts", "Yuma Tsukumo vs Anna Kaboom"],
            ["7", "Double Jeopardy", "Yuma Tsukumo vs Dextra"],
            ["8", "The Dragon Awakens", "Kite Tenjo vs Trey"],
            ["9", "Cosmic Chaos", "Kite Tenjo vs Quinton"],
            ["10", "Swimming with Sharks", "Reginald Kastle vs Quattro"],
            ["11", "Rockin’ and Rollin’", "Yuma Tsukumo vs Nistro"],
            ["12", "Duel of Destiny", "Yuma Tsukumo vs Reginald Kastle"],
            ["13", "Sphere of Fear", "Yuma Tsukumo vs Vetrix"],
            ["14", "A Trio’s Challenge", "Yuma Tsukumo vs Dr. Faker"],
            ["15", "Counter Offensive", "ZEXAL vs Alito"],
            ["16", "Dual Duel", "Ray Shadows vs Girag"],
            ["17", "Search for Shadows, Pt. 1", "Reginald Kastle vs Dumon"],
            ["18", "Search for Shadows, Pt. 2", "Kite Tenjo vs Mizar"],
            ["19", "Search for Shadows, Pt. 3", "Yuma Tsukumo vs Vector"],
            ["20", "Barian Vengeance", "Yuma Tsukumo vs Nistro"],
            ["21", "A Sea of Troubles", "Reginald Kastle vs Rio Kastle"],
            ["22", "A World of Chaos", "Yuma Tsukumo vs Number 96: Dark Mist"],
            ["23", "Clash of the Emperors", "Nash vs Vector"],
            ["24", "The New World", "ZEXAL 3 vs Don Thousand"],
            ["25", "The Battle of Three Worlds", "Yuma Tsukumo vs Nash"],
            ["26", "Forever ZEXAL", "Yuma Tsukumo vs Astral"],
          ],
        },
        {
          type: "quest",
          id: "ygo-zexal-finale",
          title: "The New World and Forever ZEXAL",
          start:
            "Scenarios 24 and 26: ZEXAL 3 vs Don Thousand and Yuma Tsukumo vs Astral.",
          timing:
            "Late-campaign checks on whether your deck can maintain a real Xyz engine rather than a pile of anime bosses.",
          steps: [
            "Use one-card removal such as Book of Moon or generic board clears rather than narrow answers to a single Number.",
            "If playing thematic Xyz, include searchable or reusable material and recovery.",
            "Keep enough interruption for the opponent’s key turn instead of spending every card on your own board.",
            "Complete normal and reverse appearances for Challenge unlocks after clearing the story versions.",
          ],
        },
        {
          type: "links",
          title: "ZEXAL references",
          items: [
            {
              label: "Yugipedia — Campaign list",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "TheGamer — Deck archetypes",
              url: "https://www.thegamer.com/yugioh-legacy-duelist-link-evolution-best-decks/",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-arcv",
      navLabel: "ARC-V",
      kicker: "Campaign V · 33 scenarios",
      title: "Yu-Gi-Oh! ARC-V campaign",
      summary:
        "All 33 ARC-V scenarios, the Pendulum/D/D/D/Burning Abyss card routes, and the Yuri, Declan, and Z-ARC encounters.",
      icon: "flag",
      blocks: [
        {
          type: "prose",
          title: "Deck route",
          body: [
            "Odd-Eyes Pendulum Dragon and Performapal Pendulum Sorcerer are in Yuya’s pack; D/D/D Wave High King Caesar and Flame High King Genghis are in Declan’s; Dante is in Shay’s. A full Burning Abyss package can instead be targeted through Kite’s Duelist Challenge. Fur Hire cards are a documented Challenge-farming option through Lulu.",
          ],
        },
        {
          type: "table",
          title: "All ARC-V scenarios",
          columns: ["#", "Scenario", "Duelists"],
          rows: [
            ["1", "Swing Into Action", "Yuya Sakaki vs The Sledgehammer"],
            ["2", "Trade Bait", "Yuya Sakaki vs Sylvio Sawatari"],
            ["3", "Dueling with the Stars", "Yuya Sakaki vs Dipper O’rion"],
            ["4", "You Show ’Em!", "Julia Krystal vs Zuzu Boyle"],
            ["5", "Going, Going, Gong", "Gong Strong vs Kit Blade"],
            ["6", "A Date With Fate", "Yuya Sakaki vs Aura Sentia"],
            ["7", "Fusion Foes", "Zuzu Boyle vs Julia Krystal"],
            ["8", "The Pendulum Swings Both Ways", "Yuya Sakaki vs Sylvio Sawatari"],
            ["9", "Making the Cut", "Shay Obsidian vs Sora Perse"],
            ["10", "A Dark Reflection", "Yugo vs Yuto"],
            ["11", "Obelisk Assault", "Celina vs Dennis McField"],
            ["12", "Battlefronts", "Shadow Moon vs Obelisk Force"],
            ["13", "Fighting for Fun", "Yuya Sakaki vs Sora Perse"],
            ["14", "City ’Scape", "Yugo vs Officer 227"],
            ["15", "Crow’s Crew", "Crow Hogan vs Gong Strong"],
            ["16", "A Concerted Effort", "Zuzu Boyle vs Chojiro Tokumatsu"],
            ["17", "Turbotainers", "Shay Obsidian vs Dennis McField"],
            ["18", "Battle Birds", "Crow Hogan vs Shay Obsidian"],
            ["19", "The Many Dimensions of Yuya", "Yuya Sakaki vs Crow Hogan"],
            ["20", "Chain Game", "Yugo vs Yuri"],
            ["21", "Friendship Finale", "Yuya Sakaki vs Jack Atlas"],
            ["22", "A Vicious Cycle", "Declan Akaba vs Jean Michel Roget"],
            ["23", "Rush to Revenge", "Yuya Sakaki vs Kite Tenjo"],
            ["24", "Rise of the Resistance", "Alexis Rhodes vs Obelisk Force"],
            ["25", "Last Laugh", "Yuya Sakaki vs Aster Phoenix"],
            ["26", "All Duel Hands on Deck", "Kite Tenjo vs Dennis McField"],
            ["27", "Grip of the Parasite", "Rin vs Yugo"],
            ["28", "Family Face Off", "Shay Obsidian vs Lulu Obsidian"],
            ["29", "Duel Interrupted", "Yuri vs Yugo"],
            ["30", "Time to Reunite", "Yuya Sakaki vs Yuri"],
            ["31", "A Ray of Hope", "Declan Akaba vs Z-ARC"],
            ["32", "One Last Duel", "Yuya Sakaki vs Declan Akaba"],
            ["33", "That’s a Wrap!", "Yuya Sakaki vs Yusho Sakaki"],
          ],
        },
        {
          type: "quest",
          id: "ygo-arcv-finale",
          title: "Yuri, Declan, and Z-ARC",
          start:
            "Scenarios 30–32: Time to Reunite, A Ray of Hope, and One Last Duel.",
          timing:
            "The final ARC-V encounters punish slow, overextended boards and inconsistent four-mechanic tribute decks.",
          steps: [
            "Use a compact, fast Link, Xyz, or Synchro User Deck if your goal is completion.",
            "Avoid committing every resource before checking for interruption, especially when using Pendulum Summons.",
            "If playing thematic Pendulum, keep a deliberate scale and engine rather than adding every anime boss.",
            "Clear reverse appearances for the relevant Challenge unlocks after the normal story encounters.",
          ],
        },
        {
          type: "links",
          title: "ARC-V references",
          items: [
            {
              label: "Yugipedia — Campaign list",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "TheGamer — Strong archetypes",
              url: "https://www.thegamer.com/yugioh-legacy-duelist-link-evolution-best-decks/",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-vrains",
      navLabel: "VRAINS",
      kicker: "Campaign VI · 28 scenarios",
      title: "Yu-Gi-Oh! VRAINS campaign",
      summary:
        "All 28 VRAINS scenarios, the Link-era card routes, and the difficult Windy, Bohman, and Ai encounters.",
      icon: "flag",
      blocks: [
        {
          type: "prose",
          title: "Deck route",
          body: [
            "For Salamangreat, get Sanctuary, Foxy, Jack Jaguar, Lady Debug and Flame Bufferlo from Playmaker. Get Gazelle, Spinny, Circle, Balelynx, Sunlight Wolf, Roar and Rage from Soulburner. Ai supplies Cynet Mining and Update Jammer. Blue Angel supplies Lightning Storm, Marincess cards and Magicians’ Souls.",
          ],
        },
        {
          type: "table",
          title: "All VRAINS scenarios",
          columns: ["#", "Scenario", "Duelists"],
          rows: [
            ["1", "My Name is Playmaker", "Playmaker vs Knight of Hanoi"],
            ["2", "The Three Count Rings", "Playmaker vs The Gore"],
            ["3", "Hanoi’s Angel", "Playmaker vs Blue Angel"],
            ["4", "A Storm is Coming", "Playmaker vs Varis"],
            ["5", "Ghost Gal’s Invitation", "Playmaker vs Ghost Gal"],
            ["6", "Dueling for Answers", "Playmaker vs Akira Zaizen"],
            ["7", "Under VRAINS", "Varis vs Ghost Gal"],
            ["8", "Once Upon a Time", "Spectre vs Blue Angel"],
            ["9", "A Bridge Too Far", "Playmaker vs Spectre"],
            ["10", "Gore at War", "Varis vs The Gore"],
            ["11", "Link to the Future", "Playmaker vs Varis"],
            ["12", "The Bounty Hunter", "Playmaker vs The Shepherd"],
            ["13", "Blue Gal’s Here!", "Soulburner vs Blue Gal"],
            ["14", "Tuning Rokkets", "Varis vs Windy"],
            ["15", "Battle of the Siblings", "The Shepherd vs Ghost Gal"],
            ["16", "Friend or Foe", "Varis vs The Shepherd"],
            ["17", "Specter’s Plan", "Lightning vs Spectre"],
            ["18", "Windy’s Revenge", "Soulburner vs Windy"],
            ["19", "A New World Coming", "Bohman vs Blue Maiden"],
            ["20", "Burning Soul", "Bohman vs Soulburner"],
            ["21", "Anything to Win", "Varis vs Lightning"],
            ["22", "A Wish Entrusted", "Playmaker vs Bohman"],
            ["23", "Go Go Roboppi!", "Roboppi vs Ghost Gal"],
            ["24", "Unbreakable Spirit", "Ai vs The Gore"],
            ["25", "Ai’s Conundrum", "Ai vs Blue Maiden"],
            ["26", "Roboppi’s Dream", "Soulburner vs Roboppi"],
            ["27", "Back to the Beginning", "Soulburner vs Varis"],
            ["28", "Separate Ways", "Playmaker vs Ai"],
          ],
        },
        {
          type: "quest",
          id: "ygo-vrains-windy",
          title: "Windy’s Revenge and the Windy reverse duel",
          start:
            "Scenario 18, Soulburner vs Windy, plus Windy vs Soulburner in Reverse Duels.",
          timing:
            "The reverse Windy vs Soulburner encounter is ranked the hardest campaign duel by the cited difficulty roundup.",
          steps: [
            "A slow Story-Deck game heavily favors Soulburner’s stronger strategy. Use a fast User Deck if your goal is completion.",
            "Do not try to out-value the intended deck over a long game.",
            "If your deck has a one-turn win condition, prioritize drawing and protecting it over building a conventional board.",
            "Clear both versions before treating the associated Duelist Challenge as locked by a bug.",
          ],
        },
        {
          type: "quest",
          id: "ygo-vrains-bohman-ai",
          title: "A Wish Entrusted and Separate Ways",
          start:
            "Scenario 22, Playmaker vs Bohman, and scenario 28, Playmaker vs Ai.",
          timing:
            "Late VRAINS checks on whether your Link-era deck can retain interaction while developing a board.",
          steps: [
            "Do not spend the whole hand on one large board that can be removed.",
            "Keep at least one interruption or recovery line for the opponent’s key turn.",
            "Respect Extra Monster Zone and Link-arrow positioning when using Link Monsters.",
            "For Ai, finish the normal and reverse appearances needed for the Ai Duelist Challenge and pack-completion goals.",
          ],
        },
        {
          type: "links",
          title: "VRAINS references",
          items: [
            {
              label: "Yugipedia — Campaign list",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
            },
            {
              label: "TheGamer — Difficult campaign duels",
              url: "https://www.thegamer.com/yugioh-legacy-of-the-duelist-link-evolution-campaign-challenging-duels-ranked/",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-packs-farming",
      navLabel: "Packs & farming",
      kicker: "Collection progression",
      title: "All 33 card-pack unlocks and efficient DP/card farming",
      summary:
        "Character packs are unlocked through campaign scenarios, not real money. Grandpa Muto costs 200 DP; normal packs cost 400 DP and contain eight cards according to the dedicated Card Shop reference.",
      icon: "gem",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Pack contents are not an online-legal deck list",
          body:
            "A card can appear in a pack even when ranked play restricts it. Check the game’s own list before buying packs for a ranked deck. The April 2020 tabletop TCG list can differ.",
        },
        {
          type: "table",
          title: "Duel Monsters packs",
          columns: ["Pack", "Scenario to clear"],
          rows: [
            ["Grandpa Muto", "The Heart of the Cards"],
            ["Mai Valentine", "The Ultimate Great Moth"],
            ["Bakura", "Attack from the Deep"],
            ["Joey Wheeler", "PaniK Attack"],
            ["Seto Kaiba", "A Duel of Tears"],
            ["Yugi", "Duel Identity"],
          ],
        },
        {
          type: "table",
          title: "GX packs",
          columns: ["Pack", "Scenario to clear"],
          rows: [
            ["Alexis Rhodes", "The Next King of Games"],
            ["Bastion Misawa", "The Shadow Duelist"],
            ["Chazz Princeton", "Formula for Success"],
            ["Syrus Truesdale", "Field of Screams"],
            ["Jesse Anderson", "A Reason to Win"],
            ["Jaden Yuki", "Magna Chum Laude"],
          ],
        },
        {
          type: "table",
          title: "5D’s packs",
          columns: ["Pack", "Scenario to clear"],
          rows: [
            ["Tetsu Trudge", "Ready, Set, Duel"],
            ["Leo/Luna", "The Lockdown Duel"],
            ["Akiza Izinski", "Welcome to the Fortune Cup"],
            ["Jack Atlas", "Second Round Showdown"],
            ["Crow", "Digging Deeper"],
            ["Yusei Fudo", "A Score to Settle"],
          ],
        },
        {
          type: "table",
          title: "ZEXAL packs",
          columns: ["Pack", "Scenario to clear"],
          rows: [
            ["Cathy Katherine", "Go with the Flow"],
            ["Quinton", "Feline Frenzy"],
            ["Kite Tenjo", "Double Jeopardy"],
            ["Shark", "Rockin’ and Rollin’"],
            ["Yuma Tsukumo", "Counter Offensive"],
          ],
        },
        {
          type: "table",
          title: "ARC-V packs",
          columns: ["Pack", "Scenario to clear"],
          rows: [
            ["Gong Strong", "Swing Into Action"],
            ["Zuzu Boyle", "A Date With Fate"],
            ["Shay", "Obelisk Assault"],
            ["Declan Akaba", "Crow’s Crew"],
            ["Yuya Sakaki", "Friendship Finale"],
          ],
        },
        {
          type: "table",
          title: "VRAINS packs",
          columns: ["Pack", "Scenario to clear"],
          rows: [
            ["Playmaker", "My Name is Playmaker"],
            ["Blue Angel", "Once Upon a Time"],
            ["Soulburner", "Blue Gal’s Here!"],
            ["Varis", "Anything to Win"],
            ["Ai", "Ai’s Conundrum"],
          ],
        },
        {
          type: "steps",
          title: "Farm DP and cards efficiently",
          items: [
            {
              title: "Use The Gore for late-game DP",
              body: "The documented route is Single Player → Duelist Challenges → VRAINS → The Gore. If The Gore wins rock-paper-scissors, it often chooses to go second, allowing an immediate first-turn surrender for approximately 900 DP. Repeat the cycle; the amount is not universal across versions.",
            },
            {
              title: "Farm Bonz and Kaiba early",
              body: "Bonz’s Armageddon challenge includes Demise, Manju and Advanced Ritual Art. Kaiba’s Wrath of the Dragon includes Blue-Eyes White Dragon and Silver’s Cry. For Chaos MAX Dragon, use Kaiba’s pack.",
            },
            {
              title: "Check Challenge rewards before buying packs",
              body: "The Leo/Luna pack contains both Ghost Ogre & Snow Rabbit and Ash Blossom & Joyous Spring. For ranked play, stop at two copies of Ash Blossom.",
            },
            {
              title: "Choose winning or surrendering based on the goal",
              body: "A win generally gives three cards from the opponent’s pool; a loss or surrender generally gives one. Surrender is often faster for raw DP, while quick wins are better for targeted card collection.",
            },
          ],
        },
        {
          type: "table",
          title: "High-value staples and where to look",
          columns: ["Card", "Shop / farm target"],
          rows: [
            ["Raigeki, Dark Hole", "Grandpa Muto pack"],
            ["Upstart Goblin (1), Torrential Tribute", "Mai Valentine pack"],
            ["Creature Swap", "Bakura pack"],
            ["Macro Cosmos (1)", "Bastion Misawa pack"],
            ["Cosmic Cyclone", "Quinton pack"],
            ["Mirror Force", "Seto Kaiba pack"],
            ["Monster Reborn, Mystical Space Typhoon", "Yugi pack"],
            ["Solemn Judgment, Warning, Strike, Forbidden Chalice/Lance", "Alexis Rhodes pack"],
            ["Effect Veiler", "Yusei Fudo pack or Tyranno/Kit/Yuri challenges"],
            ["Infinite Impermanence", "Bastion Misawa pack"],
            ["Book of Moon", "Yuya pack or farm from Ishizu and others"],
            ["Pot of Desires", "Yuma Tsukumo pack"],
            ["Called by the Grave", "Declan Akaba pack"],
            ["Ghost Ogre & Snow Rabbit", "Leo/Luna pack or Valon’s challenge"],
            ["Ash Blossom & Joyous Spring (2)", "Leo/Luna pack or Chojiro, Lulu or Yuri challenges"],
            ["Impcantation Chalislime, Impcantation Inception", "Varis pack"],
            ["Cynet Mining, Update Jammer", "Ai pack"],
            ["Blue-Eyes Chaos MAX Dragon, Chaos Form, The Melody of Awakening Dragon", "Seto Kaiba pack"],
          ],
        },
        {
          type: "links",
          title: "Pack and farming references",
          items: [
            {
              label: "Yugipedia — Card Shop",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
            },
            {
              label: "ChapterCheats — Pack unlock table",
              url: "https://www.chaptercheats.com/cheat/xboxone/466607/yugioh-legacy-of-the-duelist-link-evolution/unlocks/87883",
            },
            {
              label: "Link Evolution Pro — Challenge card locations",
              url: "https://www.linkevolutionpro.com/challenge-mode-guide",
            },
            {
              label: "iMore — Gore farming and User Decks",
              url: "https://www.imore.com/yu-gi-oh-legacy-duelist-link-evolution-tips-tricks",
            },
          ],
        },
      ],
    },
    {
      id: "ygo-faq",
      navLabel: "FAQ",
      kicker: "Modes & troubleshooting",
      title: "Link Evolution frequently asked questions",
      summary:
        "Answers about deck choice, reverse duels, missing modes, card legality, platform differences, farming, and what the game does not include.",
      icon: "list",
      blocks: [
        {
          type: "faq",
          title: "Common questions",
          items: [
            {
              question: "What is the best first deck?",
              answer:
                "Use the Fusion Structure Deck as a bridge, then build Demise/Advanced Ritual Art. If you prefer Blue-Eyes, transition into Blue-Eyes Chaos MAX Dragon from the Kaiba pack. The exact fresh-save structure-deck unlock timing is less consistently documented than the deck’s usefulness.",
            },
            {
              question: "Is Exodia faster?",
              answer:
                "Potentially, once its draw engine is assembled. Exodia pieces are associated with the Grandpa Muto pack, but the deck is not automatically easier for a beginner than Demise.",
            },
            {
              question: "Should I always surrender to farm?",
              answer:
                "For rapid DP, often yes—especially in the documented Gore setup. For collecting an opponent’s cards, a quick win gives three cards instead of one. Choose based on whether you need DP or specific cards.",
            },
            {
              question: "How do Reverse Duels work?",
              answer:
                "They put you on the opposing side of a scenario. Story Decks provide the intended anime challenge; a strong User Deck is faster for unlocking. Both normal and reverse appearances matter for Duelist Challenge unlocks.",
            },
            {
              question: "A Duelist Challenge is locked. Is it a bug?",
              answer:
                "Usually not. Complete every normal and reverse campaign appearance of that character first. If it is still locked, recheck the campaign list rather than assuming a glitch.",
            },
            {
              question: "Are Tag, Speed, or Rush Duels missing because I have not unlocked them?",
              answer:
                "No. They are not ordinary vanilla Link Evolution modes. The Tag/Speed/Rush configurations documented online come from an external PC helper/mod environment, not the retail menu.",
            },
            {
              question: "Can I use modern cards in old campaigns?",
              answer:
                "A User Deck can include any card available in the patched game, subject to the rules of the chosen mode. The anime era does not impose an additional cutoff.",
            },
            {
              question: "Does PvE ignore the normal banlist?",
              answer:
                "Community reports say PvE permits cards such as Pot of Greed and Graceful Charity even when multiplayer restrictions differ, but this is not backed by a clear official table in the sources reviewed. Verify in your own deck editor and do not generalize it to online play.",
            },
            {
              question: "How many cards are in a character pack?",
              answer:
                "The dedicated Card Shop reference says eight: seven Commons and one Rare. An older guide says ten, so the source conflict is real. Grandpa Muto costs 200 DP; normal packs cost 400 DP.",
            },
            {
              question: "Is there cross-save or cross-play?",
              answer:
                "No cross-save or cross-play is documented. Treat each platform’s save as local. Online play requires the applicable platform subscription, and player pools are separate.",
            },
            {
              question: "Can I switch back to Master Rule 3 or 4?",
              answer:
                "Not in the vanilla game. External Steam tools can force rule versions, but that is modification functionality and has no console equivalent.",
            },
            {
              question: "Are any campaign cards or quests permanently missable?",
              answer:
                "No conventional timed story branches permanently remove a duel, pack, avatar, or Challenge. Campaign and Reverse Duels can be replayed, losing still awards DP and a card, and Story Deck versus custom deck is not a branching reward choice.",
            },
          ],
        },
        {
          type: "checklist",
          id: "ygo-completion-checklist",
          title: "Campaign and collection checklist",
          items: [
            { id: "ygo-c-dm", label: "All 32 Duel Monsters scenarios and reverse appearances" },
            { id: "ygo-c-gx", label: "All 32 GX scenarios and reverse appearances" },
            { id: "ygo-c-5ds", label: "All 32 5D’s scenarios and reverse appearances" },
            { id: "ygo-c-zexal", label: "All 26 ZEXAL scenarios and reverse appearances" },
            { id: "ygo-c-arcv", label: "All 33 ARC-V scenarios and reverse appearances" },
            { id: "ygo-c-vrains", label: "All 28 VRAINS scenarios and reverse appearances" },
            { id: "ygo-c-packs", label: "All 33 character packs unlocked" },
            { id: "ygo-c-challenges", label: "All character Duelist Challenges unlocked" },
          ],
        },
        {
          type: "links",
          title: "Rules, modes, and platform references",
          items: [
            {
              label: "Konami — Official product page",
              url: "https://www.yugioh-card.com/en/products/legacy_of_the_duelist_2/",
            },
            {
              label: "Yugipedia — Card Shop mechanics",
              url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
            },
            {
              label: "pixeltris/Lotd — Custom duel tool documentation",
              url: "https://github.com/pixeltris/Lotd/blob/master/README.md",
            },
            {
              label: "TheGamer — Campaign duels",
              url: "https://www.thegamer.com/yugioh-legacy-of-the-duelist-link-evolution-campaign-challenging-duels-ranked/",
            },
          ],
        },
      ],
    },
  ],
};

const packReferenceSection = yuGiOhGuideBase.sections.find(
  (section) => section.id === "ygo-packs-farming",
);
const faqSection = yuGiOhGuideBase.sections.find(
  (section) => section.id === "ygo-faq",
);

if (!packReferenceSection || !faqSection) {
  throw new Error("A Yu-Gi-Oh! reference section is missing.");
}

export const yuGiOhLinkEvolutionGuide: Guide = {
  ...yuGiOhGuideBase,
  sections: [
    ...yuGiOhIntegratedSections,
    {
      id: "ygo-scenarios",
      navLabel: "Scenario index",
      kicker: "Campaign reference",
      title: "Campaign scenarios by series",
      summary: "Check the scenario number, title and duelists when following a pack unlock or replaying a duel. Numbering restarts in each series.",
      icon: "list",
      blocks: yuGiOhGuideBase.sections.flatMap((section) =>
        section.blocks.filter(
          (block) => block.type === "table" && block.columns[1] === "Scenario",
        ),
      ),
    },
    ygoTipsSection,
    ygoBuildsSection,
    ygoDeckAppendixSection,
    packReferenceSection,
    faqSection,
  ],
};
