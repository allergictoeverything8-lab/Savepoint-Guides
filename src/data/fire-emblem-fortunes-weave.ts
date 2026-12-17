import type { Guide } from "../types";

import { fireEmblemIntegratedSections } from "./fire-emblem-integrated-route";
import { feTipsSection, feBuildsSection } from "./fire-emblem-tips-builds";

const fortuneWeaveGuideBase: Guide = {
  gameId: "fire-emblem-fortunes-weave",
  edition: "Base game + Wave 1 · Integrated power route",
  spoilerLevel: "Full campaign and build spoilers",
  introduction:
    "A Leda-first chronological campaign that integrates story battles, fixed Paralogues, recruit requests, class/Renown breakpoints, and build power at each checkpoint. Includes safe finish windows and the War/Salvation carryover route.",
  sections: [
    {
      id: "fe-start",
      navLabel: "Start here",
      kicker: "Systems & route planning",
      title: "Understand the calendar, classes, and four-route structure",
      summary:
        "The game is not four permanently separate campaigns. The best first-run route is to finish one Part I path at a time, protect every paralogue, and only then combine the army for War and Salvation.",
      icon: "compass",
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: "Powergaming route: Leda → Dietrich → Theodora → Cai",
          body: "Start with Leda for this powergaming route. Her performances and drinks turn Free Time into Renown and Gold efficiently, while her songs reward a compact infantry core. Follow with Dietrich for Combat Art acceleration, Theodora for battalions and sea resources, and Cai for mounted/farming carryover. Finish one Part I path before starting another: ordinary levels and items do not transfer between separate paths, but Supports, Bless Levels, Notable Deeds, and Boons of Salvation are global.",
        },
        {
          type: "prose",
          title: "The shape of the campaign",
          body: [
            "After the Prologue and Interlude, Part I splits into Cai’s Fox Obelisk, Dietrich’s Lion Obelisk, Theodora’s Wolf Obelisk, and Leda’s Eagle Obelisk. Each has 12 chapters. Completing one path unlocks Part II: War, but a completionist run should clear all four paths and their paralogues before combining the army in Part II and Part III.",
            "Use the Pale Raven’s Perch to enter the Obelisk Chamber and switch paths between matches. The paths are not mutually exclusive, but advancing all four one chapter at a time sacrifices useful carryover. Later Part II paths can be skipped, although doing so gives you less control over unit development.",
          ],
        },
        {
          type: "table",
          title: "The four Part I routes",
          columns: ["Route", "Exclusive systems", "Best for"],
          rows: [
            [
              "Cai — Fox Obelisk",
              "Farming, mount capture and assignment, Mentoring, Kindness Quests",
              "A mounted-team and farming route; a gentler alternative if you are learning the systems",
            ],
            [
              "Dietrich — Lion Obelisk",
              "Answerer’s Cry, Combat Art upgrading and teaching, Dread Warrior challenges",
              "Player-phase combat and Fódlan-style weapon builds",
            ],
            [
              "Theodora — Wolf Obelisk",
              "Battalions and Gambits, Send Supplies, soldier recruitment, ship travel",
              "Politics, battalion play, and full sea exploration",
            ],
            [
              "Leda — Eagle Obelisk",
              "Performances, drinks and spellsongs, Perform Quests",
              "Powergaming opener: efficient Renown/Gold and a support-backed infantry core",
            ],
          ],
        },
        {
          type: "steps",
          title: "The Free Time routine that prevents most mistakes",
          items: [
            {
              title: "Read the calendar before spending turns",
              body: "Only turn-consuming actions advance the schedule. Free activities include praying at shrines, Arena training, feeding the Pale Raven, gift-giving, and weekly inn meals. Check Paralogue windows and expiring quests before exploration.",
            },
            {
              title: "Use Pale Raven Foresight",
              body: "Foresight previews the next battle’s recommended unit types. Use it before spending turns or buying equipment. If armor, fliers, undead, or fog are coming, prepare the appropriate weapons and Blessings now.",
            },
            {
              title: "Visit required destinations",
              body: "You do not need to stand at the next mission site when time expires, but you must have visited it. Confirm the green checkmark beside the destination.",
            },
            {
              title: "Return to Dagsion regularly",
              body: "Use settlements for recruitment, licenses, meals, training, and expiring chores. Yellow settlement pickups refresh and are semi-random; fixed dungeon chests are the reliable treasure source.",
            },
            {
              title: "End with pre-battle preparation",
              body: "Use the final turns for Blessings, gifts, class changes, equipment, and facilities such as the Thermae rather than starting a long optional dungeon.",
            },
          ],
        },
        {
          type: "table",
          title: "Classes and inheritance",
          columns: ["Tier", "Unlock / recommendation", "Practical use"],
          rows: [
            ["Beginner", "Renown 1; around level 5", "The first story class change is free. Establish a healer and frontline immediately."],
            ["Specialty", "Renown 4; around level 20", "The main midgame power spike. Buy licenses and prepare certification before the calendar tightens."],
            ["Advanced", "Renown 8; around level 35", "A major late-Part I upgrade; some locations sell these before Dagsion does."],
            ["Elephant", "Part III; around level 35", "Special license category with distinctive mounted options."],
            ["Master", "Part III; around level 45", "Includes powerful unique Combat Arts."],
            ["Divine", "Keys of Diadem and special license items", "One unit per Divine class; certification can be returned."],
          ],
        },
        {
          type: "prose",
          title: "Certification, mastery, and Combat Arts",
          body: [
            "Buy the appropriate license and visit the Hightown Exam Proctor during Free Time. Exam success depends on level and weapon/class skills. A failed exam consumes the license, and the game autosaves before the result, so do not plan around save-scumming. Aim for 100% where practical and roughly 75% as a late-Free-Time compromise.",
            "Using a class in battle earns class EXP. Master a class to bank its ability permanently, then equip that ability in later classes. Check mount restrictions: infantry-only inherited abilities stop working while mounted, and mounted-only abilities stop working on foot.",
            "Combat Arts add Might, Hit, Crit, range, or special effects but consume durability. Dietrich can upgrade and teach them. Blaze Arts are powerful lord abilities that cost HP; overfilling the Blaze Gauge causes a Burst and reduces maximum HP for that combat.",
          ],
        },
        {
          type: "table",
          title: "Difficulty and consequences",
          columns: ["Setting", "Effect", "Recommendation"],
          rows: [
            [
              "Casual / Classic",
              "Casual units withdraw for the current map; Classic deaths are permanent once the map ends without undoing them.",
              "Casual for learning; Classic if permanent loss is part of the experience you want.",
            ],
            [
              "Normal",
              "Easier enemies and unlimited Fortuna’s Blessing rewinds.",
              "Best first-playthrough choice.",
            ],
            [
              "Hard",
              "Stronger enemies and additional pressure; rewinds cost 5 Divine Sand.",
              "Choose only if you are comfortable managing a shared rewind/Blessing budget.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "One save, but not zero recovery",
          body: "The game uses one save file with chapter-start states for replay. Replaying rolls back later progress from that point, although support progress is an important exception. Difficulty can be lowered at the Shrine of Causality; raising it again requires Descend Again and replaying the Prologue.",
        },
        {
          type: "links",
          title: "Systems references",
          items: [
            {
              label: "RPG Site — In-depth beginner guide",
              url: "https://www.rpgsite.net/guide/21407-fire-emblem-fortunes-weave-walkthrough-in-depth-guides-100",
            },
            {
              label: "Game8 — Class guide",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/618925",
            },
            {
              label: "Game8 — Difficulty guide",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/620626",
            },
            {
              label: "Nintendo — Official game page",
              url: "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-2-games/Fire-Emblem-Fortune-s-Weave-2915498.html",
            },
          ],
        },
      ],
    },
    {
      id: "fe-cai",
      navLabel: "Cai’s path",
      kicker: "Part I · Fox Obelisk",
      title: "Cai’s Path: farming, mounts, and long-term power",
      summary:
        "All 12 Cai chapters with objective notes, treasure, recruitment priorities, and the short Free Time windows that cause the most missed events.",
      icon: "map",
      blocks: [
        {
          type: "quest",
          id: "fe-cai-full-route",
          title: "Cai’s Part I route, Chapters 1–12",
          start:
            "Select Cai at the Fox Obelisk. In this guide’s powergaming order, Cai is the final Part I route. Its farming, mount capture/assignment, and Mentoring systems are still important for the combined army; it is also a gentler alternative if you are learning the systems.",
          timing:
            "The short windows in Chapters 4, 9, and 11 matter. Chapter 4 has only 24 Free Time turns; Chapter 9 has 32; Chapter 11’s Orchel Paralogue is available only Oct. 18–20 with an Oct. 21 effective deadline.",
          reward:
            "Completing the path unlocks its carryover, the War Arc, and the units/recruits needed for the combined Part III army.",
          steps: [
            "Ch. 1 — Uproar in Ribeira: Seize the red jewel, then defeat Nero. Collect settlement pickups before entering Cai’s home. Tialla can heal, Cai learns Underworld Burst, and Fortuna’s Blessing unlocks on turn 2. Talk to Tialla and Peter near Cai for early Support.",
            "Ch. 2 — Road to the Capital: Complete Galen Fort Ruins for the Hunter’s Bow and Vulnerary, then clear the carriage battle without letting the caravan fall. Castor handles the north while Cai’s group takes the south. In Dagsion, search the sewers for another Vulnerary and Talisman Shield, and do not skip the optional Castor/Centurio scene.",
            "Ch. 3 — Partings and Hopes: Clear Niraga Mine for the White Magic Manual, Miracle Gem, and Coins, then defeat Goliath. Guzran joins through the gift tutorial. Begin Yang Jie’s Bond and target Support 2 plus Renown 3. Free Time is Feb. 20–28.",
            "Ch. 4 — Festival of the Strong: Defeat Zarcone in the Gaia Brigade qualifier, approaching over the bridge instead of the slow shoals. Centurio’s mentoring awards an Archer’s Ring; Bertrand’s jail scene grants Sword EXP. Finish Yang Jie’s recruitment and prioritize Renown during this very short window.",
            "Ch. 5 — Cai’s Battle: Defeat Benditz and the Thundercloud Knights. Split clockwise and counterclockwise, topple pillars, and use magic against armor. The southeast chest holds a Zanbato and the northwest an Iron Shield; enemies can take chest items, but drops can be recovered. Cai becomes an Ornius Rider.",
            "Ch. 6 — To the Land of Cybele: Defeat Nuzzuo at Har Hali by grouping, using high-Avoid tiles, and moving clockwise. Take the northwest Bullion. Follow with the Temple of Balor for Lashing Rapture and an Elixir. Complete Artisans of Megaira early to unlock carriages.",
            "Ch. 7 — Opposed Agendas: Defeat Inyoni and the Braganca Brotherhood. Track the ballista with ZL, remember her long-range arrow every third turn, and keep HP high. A Cleansing Blade is near the start. Begin Specialty-class preparation and recruit Alexandra/Jasmine if their conditions are met.",
            "Ch. 8 — Unyielding Feelings: In the match against Leda, lure and focus the Demonic Beast, using explosives and armor-piercing weapons. Buccar arrives as a guest on turn 3. This is the point to have your main team entering Specialty classes and to complete Beasts Blocking the Path Home for Idyia access.",
            "Ch. 9 — Mystery at Aurora’s Temple: Only 32 turns and Ultand is unavailable. The Zenzele battle is fog-of-war; remain grouped and expect attacks from several directions. Obtain the Star Spear. Guest Aurora supplies Heal, Recover, Fortify, and Warp.",
            "Ch. 10 — Precious Time: Three Paralogues become available. In Theodora’s semifinal, lure her away from bonus tiles and take the field Hammer and Levin Sword. Bertrand’s Renown 10 request unlocks Troubadour and awards an Advanced License.",
            "Ch. 11 — Dagda’s Cauldron: Orchel’s Paralogue is available only Oct. 18–20, so handle it first. In the sewer battle, use patterned tiles and lure enemies off the southeastern +40 Avoid tile. Check all Paralogue dates before spending turns.",
            "Ch. 12 — Just One Wish: Defeat Bertrand and Castor. Their barrier drops by hitting both switches or by having Cai defeat Castor. Kalla’s Movement blessing and Physic are especially useful for the final push.",
          ],
          tips: [
            "Early class core: Cai → Ornius Rider, Peter → Hunter, Tialla → Diviner, Guzran as frontline, and Noctula as an early physical/dodge unit.",
            "Longer-term targets include Bardinger or Caladrius for Cai, Troubadour/Bishop/Ovate for Tialla, Sniper/Charioteer for Peter, and Dragoon for Seteth.",
            "Mounted units are excellent, but ensure your healers can keep up. Captured mount abilities can be build-defining.",
          ],
        },
        {
          type: "links",
          title: "Cai route references",
          items: [
            {
              label: "RPG Site — Cai’s Path walkthrough",
              url: "https://www.rpgsite.net/guide/21213-fire-emblem-fortunes-weave-part-i-cais-path-walkthrough",
            },
            {
              label: "Game8 — 100% walkthrough and turn budgets",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/618786",
            },
          ],
        },
      ],
    },
    {
      id: "fe-dietrich",
      navLabel: "Dietrich’s path",
      kicker: "Part I · Lion Obelisk",
      title: "Dietrich’s Path: Combat Arts, Dread Warriors, and the sea hunt",
      summary:
        "All 12 Dietrich chapters, including the one-day Bertrand Paralogue, Hannibal’s trial, Cetus, and the two-stage finale.",
      icon: "sword",
      blocks: [
        {
          type: "quest",
          id: "fe-dietrich-full-route",
          title: "Dietrich’s Part I route, Chapters 1–12",
          start:
            "Select Dietrich at the Lion Obelisk. This route emphasizes Combat Arts, Answerer’s Cry skirmishes, Dread Warrior challenges, and player-phase units.",
          timing:
            "Bertrand’s Friendly Match with Brigid’s King is available only on Sept. 17 in Dietrich Chapter 9. Be in Dagsion with its requirements ready. Chapter 10 is also extremely short.",
          reward:
            "Route carryover, Combat Art systems, and the recruits/Paralogues needed for the combined army.",
          steps: [
            "Ch. 1 — A Stranger Comes to Dagda: Defeat all bandits. This is a straightforward tutorial; keep Dietrich, Fabio, and later Esmeralda involved so all three gain experience.",
            "Ch. 2 — Sacrifice and Strife: Defeat Redears while protecting Dietrich and Esmeralda. Use Dietrich/Fabio conversations with Esmeralda for Support. Fortuna’s Blessing unlocks on turn 2.",
            "Ch. 3 — The Grand Megalith: Clear Heretics’ Cave for the Dew of Protection and Vulnerary, then defeat Anatolia in the Saint Katarina battle. Avoid sand and fully explore fixed chests before exiting.",
            "Ch. 4 — Brute Force: Complete the Lowtown Event Clash and missable Talimun scenes. In the Thundercloud Knights battle, defeat Benditz and use the same pillar, armor, and chest logic as Cai’s version. Mikaela joins; Yang Jie should become your healer so Fabio can focus on offense.",
            "Ch. 5 — The Essence of a Warrior: Dietrich becomes a Gladiator. In Hannibal’s Trial, use all levers within ten turns, then defeat Hannibal. Elephant Riders cannot be damaged until both switches are hit; defeating them weakens Hannibal. Shadowy Cave contains a Coin, Killing Edge, both magic manuals, and another Coin.",
            "Ch. 6 — Instinct and Reason: Defeat Alexandra and the Silver Knights of Tellus. Let enemies approach rather than charging. The Blacksmith opens; begin buying Specialty Licenses and appropriate Halberd, Flyssa, Ji, or Hammer weapons for armor and cavalry.",
            "Ch. 7 — Gazing at the Rose Moon: Defeat Nathan and Creek and the Twin Jewels of Arago. Bring cavalry-effective weapons and protect fragile units. Destroying the Bell Tower turns Elephant Riders into a third army hostile to everyone. Teach Secrets lets Dietrich spread learned Combat Arts.",
            "Ch. 8 — Cetus, the Sea Tyrant: Use Answerer’s Cry at the required sea locations before Cetus appears. Place Magic Traps where Cetus is or is about to jump to stun him. Clear Uncharted Isle first. Il-Lara’s Dread Warrior challenge unlocks Guardian.",
            "Ch. 9 — The Legend of the White Egg: Paralogues begin, including Bertrand’s Sept. 17-only window. Southern Passage contains Salamander and Archive Z. At Kunlun, stay together while moving north. Start Da Mina equipment and ten Combat Art upgrades.",
            "Ch. 10 — The Mediator of Nuwa: Free Time is very short. Anatolia summons Lesser and Greater Titanus units; activated golems are hostile to everyone. Avoid wasteland tiles. Prioritize Advanced classes and Anna’s Paralogue.",
            "Ch. 11 — Twisted Love: Bertrand’s map uses traps and artillery; entering his range removes trap tiles. Schedule Anatolia’s, Cai’s, and Orchel’s Paralogues before this window closes.",
            "Ch. 12 — Mars, Bringer of War: Mars is a two-stage battle ending in Dietrich’s solo duel. Use healing tiles and Physic. Do not hit the Brandisher form with artillery or it summons reinforcements.",
          ],
          tips: [
            "Early core: Dietrich → Gladiator, Fabio → Diviner, Esmeralda → Soldier, and Yang Jie as healer. Longer-term targets include Shido, Ovate, Dreadnought, Bishop, and Ranger/Forest Knight.",
            "Answerer’s Cry and Combat Art teaching define this route. Do not treat them as optional flavor if you want the intended Dietrich power curve.",
          ],
        },
        {
          type: "links",
          title: "Dietrich route references",
          items: [
            {
              label: "RPG Site — Dietrich’s Path walkthrough",
              url: "https://www.rpgsite.net/guide/21212-fire-emblem-fortunes-weave-part-i-dietrichs-path-walkthrough",
            },
            {
              label: "RPG Site — Paralogue guide",
              url: "https://www.rpgsite.net/guide/21387-fire-emblem-fortunes-weave-paralogues-how-to-access-all-paralogue-battles-where-to-find-them",
            },
          ],
        },
      ],
    },
    {
      id: "fe-theodora",
      navLabel: "Theodora’s path",
      kicker: "Part I · Wolf Obelisk",
      title: "Theodora’s Path: battalions, sea travel, and Zanbar",
      summary:
        "All 12 Theodora chapters with battalion preparation, the Trafalgar decision, Send Supplies, sea exploration, and the route-specific Paralogue deadlines.",
      icon: "map",
      blocks: [
        {
          type: "quest",
          id: "fe-theodora-full-route",
          title: "Theodora’s Part I route, Chapters 1–12",
          start:
            "Select Theodora at the Wolf Obelisk. This route adds battalions, Gambits, Send Supplies, soldier recruitment, and the only full Part I sea exploration.",
          timing:
            "Do not miss the Chapter 6 exhibition or the Chapter 10 Trafalgar conversation. Theodora’s Chapter 12 ends Oct. 24, so treat that as the practical deadline for late Paralogues even if a UI window suggests later.",
          reward:
            "Route carryover, battalion systems, sea-only resources, and recruits needed for the combined army.",
          steps: [
            "Ch. 1 — Theodora, the Iron Bastion: Reach the destination, then defeat all enemies. Tobias and Bonaventure join on turn 2. Obtain Mahadu’s Arm/Spear and Earthen Throw; use the latter on the Bullion carrier or maneuver around the boss.",
            "Ch. 2 — Dyan’s Uprising: Defeat Dyan and use Avoid tiles aggressively. Fortuna’s Blessing unlocks on turn 2.",
            "Ch. 3 — Tumult at the Imperial Capital: Defeat Idi with the guest units. Theodora’s Blaze Art can reach the Bullion carrier. The post-battle dialogue choice grants a small Support bonus.",
            "Ch. 4 — Unlikely Allegiances: Defeat Zarcone in the Gaia Brigade match, using the bridge rather than the shoals. The battalion tutorial grants Novice Hunters; Theodora becomes a Soldier.",
            "Ch. 5 — An Ominous Clash: Defeat Bartholome and the Forgotten Alcor. Split left and right and respect ballista ranges. Rain begins on turn 5 and disables ballistae until turn 9. Do not miss Anatolia’s optional scene near the inn.",
            "Ch. 6 — The Treasure Hunter: Attend the April 6, 18:00 exhibition against Bertrand; you only need to damage him enough. In Bahr Vahn, deal with undead, trap floors, and boss-triggered adds. Ship travel opens, as does the ability to explore the Lir and Danann seas.",
            "Ch. 7 — A Voice from the Darkness: Defeat Alexandra and the Silver Knights. Let enemies approach and beware Theodora’s scripted max-HP loss. See Alexandra’s optional scenes and begin collecting fish for Send Supplies.",
            "Ch. 8 — Rendezvous with Troy: Defeat Nuzzuo at Har Hali within 20 turns. The safer eastern/counterclockwise route is slower. The Wandering Wood butterfly sequence is 1-3-2-1-3. Visit Tritopater Corridor so the end-of-chapter transport check is satisfied.",
            "Ch. 9 — To the Forbidden Land: Southern Passage contains Salamander and Archive Z; Northern Passage contains Dew of Peace. Seize Epimenium effectively means defeating the three-health-bar Digamma. Target the animated worms to trigger surrounding kills and bring Antitoxins.",
            "Ch. 10 — The Queen and the Merchant: Lend Anatolia the ship to secure her assistance in Chapter 12; refusing removes sea travel temporarily. Leda’s Paralogue is the only one this chapter. In Talimun’s 12-turn orb contest, hold the center artillery and exploit the enemy’s missing twelfth turn.",
            "Ch. 11 — A Sudden Turn: In Cai’s semifinal, choose the slower but safer approach of hitting switches one at a time. The sewer section yields a Talisman Shield and Vulnerary. Use this long Free Time to finish recruitment because Chapter 12 has only 32 turns.",
            "Ch. 12 — The War of Zanbar: Fort Zanbar has two rear reinforcement waves, mostly fliers, when climbing the first stairs. Dismount cavalry before stairs, bring bows, and use supplied artillery. Anatolia and Sha Lan appear if you lent the ship.",
          ],
          tips: [
            "Early core: Theodora → Soldier, Bonaventure → Diviner, Tobias → Gladiator, and Sofia as healer. Give Lilian a good bow.",
            "Keep infantry available for battalions: cavalry and fliers cannot use them. Enemy-phase tanks benefit from Gambit-centered play.",
            "Longer-term targets include Guardian/Dreadnought Theodora, Ovate Bonaventure, Bishop Sofia, Cataphract Tobias, and Sniper Lilian.",
          ],
        },
        {
          type: "links",
          title: "Theodora route references",
          items: [
            {
              label: "RPG Site — Theodora’s Path walkthrough",
              url: "https://www.rpgsite.net/guide/21211-fire-emblem-fortunes-weave-part-i-theodoras-path-walkthrough",
            },
            {
              label: "Game8 — Limited-time events",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624310",
            },
          ],
        },
      ],
    },
    {
      id: "fe-leda",
      navLabel: "Leda’s path",
      kicker: "Part I · Eagle Obelisk",
      title: "Leda’s Path: performances, revenge, and the Dancer line",
      summary:
        "All 12 Leda chapters, including Kalla’s Bow, the Dancer unlock, the Martila difficulty spike, and the turn-7 fire spread in the finale.",
      icon: "gem",
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: "Start here for the powergaming route",
          body: "Leda is the opener for this guide. Use performances and drinks to keep Renown, Gold, and support growth efficient, then build a compact infantry core that can stay inside her song/support area. Follow with Dietrich, Theodora, and Cai in that order.",
        },
        {
          type: "quest",
          id: "fe-leda-full-route",
          title: "Leda’s Part I route, Chapters 1–12",
          start:
            "Select Leda at the Eagle Obelisk. This route replaces farming and battalions with performances, drinks/spellsongs, and an efficient Renown economy.",
          timing:
            "Complete Kalla’s unmarked level-30 Trial Clash during Chapter 10 for Kalla’s Bow. Chapter 8 is very short. In Chapter 12, fire starts spreading from the starting area on turn 7.",
          reward:
            "Route carryover, the Dancer path, and recruits needed for the combined army.",
          steps: [
            "Ch. 1 — The Vengeful Dancer: Defeat all enemies and Bjor. Sirocco has Heal. Leda learns Song of Passion on her first turn; rewind becomes available after turn 1.",
            "Ch. 2 — Battle at Coris Mine: Clear the mine before confronting Balboa. Defeat the archer near the chest for a key and open the Mini Bow chest before killing the boss. Coris also contains a Vulnerary, Archer’s Ring, and Large Coin. Balboa drops Lakshashi’s Iron Fan.",
            "Ch. 3 — The Rose of Caelus: In the ten-turn Olympia battle, finish with more blue flames than red. Prioritize outer flames because they chain inward; Leda’s Blaze Arts can flip several at once.",
            "Ch. 4 — The Indelible Past: Defeat Lechner, then escape to the northeast corner. Use trees for Avoid and magic against armor. Catania is the tutorial recruit and a strong early flier. Check missable Mikaela and Talimun city scenes.",
            "Ch. 5 — Women at Battle: Leda becomes a Hunter. In Rains of Palma, defeat Jasmine, split north and east, bring armor answers, and hit switches to nullify Pure Water effects. Save before Dagsion’s dangerous Monster in the Night Event Clash.",
            "Ch. 6 — The Soaring Maiden: Defeat Alexandra and the Silver Knights, letting enemies approach. Vandahl trading and the Blacksmith open. The next deployment allows seven units, making this a good time to add a seventh recruit.",
            "Ch. 7 — Rose of Retribution: Defeat Lechner in Taking the Carriage. Use onagers near the start and bring Cleansing or armor-piercing equipment. Maria periodically summons enemies; defeating her is optional EXP and does not change the outcome.",
            "Ch. 8 — Shape of the Conspiracy: Defeat Inyoni and the Braganca Brotherhood with the same third-turn arrow and ballista cautions seen on Cai’s route. Talimun heals and Tialla brings Heal/Physic. Prioritize expiring quests during this short window.",
            "Ch. 9 — Discordance: Use the long Free Time to explore the desert. In the Cai battle, Buccar defects on turn 1 but returns afterward; Maria summons undead and turns the Demonic Beast hostile on turn 3. Use explosives. Great Dancer’s Successor requires Hingosh from Baina Oasis and unlocks Dancer.",
            "Ch. 10 — A Father’s Request and a Daughter’s Wish: Anatolia’s is Leda’s only Paralogue this chapter. Complete Kalla’s level-30 Trial Clash for Kalla’s Bow. Flip a lever when Theodora threatens Earthen Hurl and bring at least one Physic user into the semifinal.",
            "Ch. 11 — Banquet of the Risen Dead: Martila/Guillermo is a difficulty spike. Stay grouped, use Song of Icewater on acid, and kill Guillermo first. Wonder Leaves from Benetnasch support the drink chain that unlocks Ranger and Troubadour.",
            "Ch. 12 — Revenge’s End: Pull Gaitz out early, destroy the southwest and southeast artillery, then split east and west. Fire spreads from the starting area on turn 7. Every map chest contains a Luxury Weapon Crate.",
          ],
          tips: [
            "Early core: Leda → Hunter, Buccar → Gladiator/Ornius Rider, Sirocco → Diviner or sword user, Mu → Gladiator, and Catania → Soldier.",
            "Longer-term targets include Dancer/Ranger Leda, Dreadnought Buccar, Ovate Sirocco, Bishop Olympia, and Wing Soldier Catania.",
            "Leda benefits from infantry that can remain within her support and song area. Use drinks before difficult battles.",
          ],
        },
        {
          type: "links",
          title: "Leda route references",
          items: [
            {
              label: "RPG Site — Leda’s Path walkthrough",
              url: "https://www.rpgsite.net/guide/21210-fire-emblem-fortunes-weave-part-i-ledas-path-walkthrough",
            },
            {
              label: "Game8 — Paralogue calendar",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624240",
            },
          ],
        },
      ],
    },
    {
      id: "fe-paralogues",
      navLabel: "Paralogues",
      kicker: "No-miss calendar",
      title: "All nine Paralogues, windows, and battle notes",
      summary:
        "Every Paralogue awards 20,000 gold and 150 Renown plus a unique reward. The dates below are acceptance windows; use the earlier safe date whenever guides conflict.",
      icon: "list",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "The two easiest windows to miss",
          body: "Dietrich’s Friendly Match with Brigid’s King is available only on Sept. 17 in Chapter 9. Cai’s Orchel’s Regret is available only Oct. 18–20, with an Oct. 21 effective deadline. Leda’s and Cai’s Paralogues also have special forced-start behavior, so do not leave acceptance until the final listed day.",
        },
        {
          type: "table",
          title: "Paralogue schedule",
          columns: ["Paralogue", "Routes and safe window", "Reward", "Battle notes"],
          rows: [
            [
              "Diversionary Tactics — Leda",
              "Dietrich/Theodora, Sept. 2–8; battle Sept. 8",
              "Silver Shield",
              "The simplest Paralogue. Destroy obstacles and watch poison.",
            ],
            [
              "Missing Brave-Warrior Statue — Theodora",
              "Dietrich only, Sept. 3–12; finish by Sept. 15",
              "Pilum",
              "Fog-of-war. Stand on the southeast, southwest, and northwest mechanisms and protect fragile units.",
            ],
            [
              "Friendly Match with Brigid’s King — Bertrand",
              "Cai/Theodora Sept. 17–25; Dietrich Sept. 17 only",
              "Extra Large Bullion",
              "Defeat four giants before Peppe’s group. Use bait to protect a target for a turn and prioritize enemies near your chosen giant.",
            ],
            [
              "Secret of the Vanished Carriage — Talimun",
              "Cai/Dietrich/Theodora, Sept. 17–22 or Oct. 1–10; deadline Oct. 12",
              "Cleansing Blade",
              "Birds and thieves fight each other too. Once a thief takes cargo, it heads for the north exit; leave a unit behind to intercept.",
            ],
            [
              "Golden Secret — Anna",
              "Cai/Theodora Sept. 24–Oct. 5; Dietrich Sept. 29–Oct. 5",
              "Orichalcum",
              "Limited deployment. Bring a healer with Physic and armor-breaking damage. Save the final ore deposit until ready: destroying it lowers the giant’s armor and stuns it.",
            ],
            [
              "Queen of the Erased — Anatolia",
              "Dietrich/Leda, Oct. 5–14; deadline Oct. 17",
              "Electron Agitator",
              "Remove villager Confusion, then escort them counterclockwise around the pentkehydra. Hitting animated worms stuns the boss. All villagers surviving adds Spellshard and Dew of Peace.",
            ],
            [
              "Great Escape — Cai",
              "All except Cai, Oct. 16–22; battle Oct. 22",
              "Gem Box",
              "Stop enemies reaching the destination. Rushing Centurio is the documented fast approach.",
            ],
            [
              "Sealed-Off Past — Dietrich",
              "Theodora/Leda, Oct. 16 onward; Theodora effectively Oct. 24",
              "Two Salamanders",
              "Ten-turn defense. Put archers east for Pegasus Knights and the main force elsewhere.",
            ],
            [
              "Orchel’s Regret — Orchel",
              "Cai Oct. 18–20; Dietrich/Leda Oct. 18–25; Theodora effectively Oct. 24",
              "Healing Staff",
              "Split toward two switches; activating both fires the Onager at the boss. Also satisfies one of Diego’s recruitment requirements.",
            ],
          ],
        },
        {
          type: "prose",
          title: "Other calendar-sensitive content",
          body: [
            "Timed subquests, support scenes, festivals, arena spectating, and calendar bonuses can expire even when they are not labeled Paralogues. On Cai Chapter 4, complete the optional hidden Bertrand event for a Sword-skill improvement. Kalla’s Bow in Leda Chapter 10 is a separate, unmarked level-30 Trial Clash, not the Part III Kalla trial.",
            "Complete Creek’s My Late Sister’s Accessory request on Dietrich’s or Leda’s Part I path. Otherwise Creek—and consequently Nathan—can be lost from the Part II recruitment chain. Theodora’s Anatolia ship decision in Chapter 10 affects Chapter 12.",
          ],
        },
        {
          type: "checklist",
          id: "fe-paralogue-checklist",
          title: "Paralogue completion tracker",
          items: [
            { id: "fe-p-diversion", label: "Diversionary Tactics" },
            { id: "fe-p-statue", label: "Missing Brave-Warrior Statue" },
            { id: "fe-p-bertrand", label: "Friendly Match with Brigid’s King" },
            { id: "fe-p-carriage", label: "Secret of the Vanished Carriage" },
            { id: "fe-p-anna", label: "Golden Secret" },
            { id: "fe-p-anatolia", label: "Queen of the Erased" },
            { id: "fe-p-cai", label: "Great Escape" },
            { id: "fe-p-dietrich", label: "Sealed-Off Past" },
            { id: "fe-p-orchel", label: "Orchel’s Regret" },
          ],
        },
        {
          type: "links",
          title: "Paralogue references",
          items: [
            {
              label: "Game8 — Paralogue calendar",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624240",
            },
            {
              label: "RPG Site — Paralogue guide",
              url: "https://www.rpgsite.net/guide/21387-fire-emblem-fortunes-weave-paralogues-how-to-access-all-paralogue-battles-where-to-find-them",
            },
          ],
        },
      ],
    },
    {
      id: "fe-war-salvation",
      navLabel: "War & Salvation",
      kicker: "Parts II and III",
      title: "Combine the routes, survive War, and finish Salvation",
      summary:
        "How carryover and merging work, when to enter Part II, which survivor conditions matter, and the six Salvation sections.",
      icon: "flag",
      blocks: [
        {
          type: "prose",
          title: "When to leave Part I",
          body: [
            "One completed Part I path can unlock Part II, but entering early is not the completionist route. Finish all four paths and their Paralogues first. Sequential completion carries over shared subquest completion, Blessings, support progress, Boons, and world-map unlocks. Part III then combines the armies and unit progress, including weapon experience and available classes.",
            "Later Part II paths can be skipped for approximately equivalent EXP, but doing so gives you less control over training. For a no-miss first run, play them. Characters recruited in Part I must be spoken to and recruited again in Part III, Section 2.",
          ],
        },
        {
          type: "steps",
          title: "Part II: War, six chapters",
          items: [
            {
              title: "1. The Battle of Klytius Plains",
              body: "The first combined-army battle. Re-establish a balanced core rather than assuming every Part I carryover is equally trained. Check merged classes and weapon experience before deployment.",
            },
            {
              title: "2. Showdown at Agris Stronghold",
              body: "Continue the combined campaign and preserve the survivor conditions that matter for Part III. Do not treat guest or sublord units as disposable.",
            },
            {
              title: "3. Beyond the Salt Road",
              body: "Keep Aswan and Tahonia alive. Their survival is required for automatic Part III recruitment in Section 5.",
            },
            {
              title: "4. The Storming of Dagsion / The Battle of Alcineus Span",
              body: "This is a major combined-army check. Bring anti-armor and anti-flier answers and protect units whose later recruitment depends on survival.",
            },
            {
              title: "5. Divine Emperor Dagda",
              body: "The penultimate War battle. Review Divine-class preparation and ensure the characters you want in Salvation have been properly recruited and developed.",
            },
            {
              title: "6. The Underworld Incarnate",
              body: "Finish the War Arc, including the concluding Flight from Dagsion escape sequence. Afterward, the Drifting Reliquary and other Salvation systems become relevant.",
            },
          ],
        },
        {
          type: "table",
          title: "Part III: Salvation",
          columns: ["Section", "Battles", "Completion notes"],
          rows: [
            [
              "1. The Liberation of Dagsion",
              "Battle vs. Dagda",
              "Begin the future conflict and recover your merged army.",
            ],
            [
              "2. True Strength",
              "Battle vs. Breza",
              "Speak to and recruit the Part I characters again. Orchel, Talimun, Anatolia, and Bertrand require their Part I Paralogues for availability.",
            ],
            [
              "3. The Inheritors",
              "Battle vs. Shenlo",
              "Creek and Nathan must first have been recruited in Part II, then spoken to again here.",
            ],
            [
              "4. The Hopes of Monarchs and the People",
              "Battles vs. Baozi and Hanno",
              "Two encounters; keep a balanced reserve rather than spending everything on the first.",
            ],
            [
              "5. Song of the Living",
              "Battles vs. Drake, Cohen, and Mahadu",
              "Keep Klapka alive in the Mahadu battle for later recruitment.",
            ],
            [
              "6. To the Edge of Twilight",
              "Showdown vs. Lyrah; Balor’s Last Stand; Malice’s End",
              "Final preparation. Eshmel’s level-5 support determines the eligible ending partner.",
            ],
          ],
        },
        {
          type: "prose",
          title: "Merging, Divine classes, and endings",
          body: [
            "Merge Causality combines recruited versions of a character for Part III, generally taking better stats and abilities rather than simply adding every stat. Karma Shards from Notable Deeds fund Boons of Salvation, merges, and Drifting Reliquary withdrawals. The reliquary lets you retrieve collected items for Salvation.",
            "Divine classes require Keys of Diadem and special license items, with one unit per Divine class. Ordinary character pairs do not have conventional S supports; Eshmel is the exception. Non-Eshmel paired endings generally require an A support and a strong mutual support-point relationship.",
          ],
        },
        {
          type: "checklist",
          id: "fe-route-checklist",
          title: "Campaign completion tracker",
          items: [
            { id: "fe-cai-complete", label: "Cai’s Part I path complete" },
            { id: "fe-dietrich-complete", label: "Dietrich’s Part I path complete" },
            { id: "fe-theodora-complete", label: "Theodora’s Part I path complete" },
            { id: "fe-leda-complete", label: "Leda’s Part I path complete" },
            { id: "fe-war-complete", label: "Part II · War cleared or skipped for each army I want in Part III" },
            { id: "fe-salvation-complete", label: "Part III: Salvation complete" },
            { id: "fe-survivors", label: "Aswan, Tahonia, and Klapka survivor conditions checked" },
          ],
        },
        {
          type: "links",
          title: "War and Salvation references",
          items: [
            {
              label: "Game8 — War Arc guide",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624554",
            },
            {
              label: "Game8 — Timeskip recruitment",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/618838",
            },
            {
              label: "Game8 — Postgame and replay structure",
              url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/625536",
            },
          ],
        },
      ],
    },
    {
      id: "fe-dlc-faq",
      navLabel: "DLC & FAQ",
      kicker: "Editions & common questions",
      title: "DLC boundaries and frequently asked questions",
      summary:
        "What is in the base game, what is paid DLC, what is not yet released at the research date, and the answers to the most common route and progression questions.",
      icon: "list",
      blocks: [
        {
          type: "table",
          title: "Base game versus Expansion Pass",
          columns: ["Content", "Status at Dec. 8, 2026", "Guide treatment"],
          rows: [
            [
              "Main campaign, four Part I routes, War, Salvation, nine Paralogues",
              "Base game",
              "Fully included in this walkthrough",
            ],
            [
              "Wave 1: Prototype VII, I, XI, and V",
              "Released Oct. 14 as paid DLC",
              "Separate paid-DLC section below",
            ],
            [
              "Wave 2: Godly Aid",
              "Scheduled Dec. 16; not yet available at the research date",
              "Do not treat Aurora, Smyrnos, or Jurah as currently recruitable",
            ],
            [
              "Wave 3: additional lord stories",
              "Scheduled for 2027",
              "No invented chapter details",
            ],
          ],
        },
        {
          type: "table",
          title: "Wave 1 prototype-weapon quests",
          columns: ["Route", "Quest", "Reward"],
          rows: [
            ["Cai", "To Cai, the Young Man of Rumor", "Prototype VII, based on Areadbhar"],
            ["Dietrich", "To Dietrich, the Foreign Swordsman", "Prototype I, based on the Sword of the Creator"],
            ["Theodora", "To Theodora, Queen of Saramis", "Prototype XI, based on Failnaught"],
            ["Leda", "To Leda, the Famed Musician", "Prototype V, based on Aymr"],
          ],
        },
        {
          type: "faq",
          title: "Fortune’s Weave FAQ",
          items: [
            {
              question: "Do I need to play Three Houses first?",
              answer:
                "No. Fortune’s Weave shares a world and historical connections, but it is designed to stand alone with a different period and region.",
            },
            {
              question: "Which route should I start with?",
              answer:
                "For this guide’s powergaming route, start with Leda. Her performances and drinks generate efficient Renown and Gold, and her support style rewards a tightly built infantry core. Follow with Dietrich for Combat Art acceleration, Theodora for battalions and sea resources, and Cai for mounted/farming carryover. Cai is the gentler learning alternative, but not our recommended powergaming opener.",
            },
            {
              question: "Am I locked into my first Flame Lord?",
              answer:
                "No. Once the functionality unlocks, use the Pale Raven’s Perch to enter the Obelisk Chamber and switch paths. For efficiency, finish one Part I path before starting another rather than advancing all four simultaneously.",
            },
            {
              question: "Can I reach the ending without doing everything?",
              answer:
                "Yes. One Part I path opens War. To bring all four armies into Part III, clear War for each leader. After the first War run, use the in-game Skip option for subsequent paths if you want the EXP without playing the battles manually.",
            },
            {
              question: "Casual or Classic?",
              answer:
                "Normal/Casual is the forgiving starting point. Casual defeats only remove a unit for the current map. Classic makes deaths permanent in Parts II and III. Normal’s unlimited rewinds make learning much easier.",
            },
            {
              question: "Are missed Paralogues gone forever?",
              answer:
                "Usually they are missed for that route or time window, not erased from the entire save. Chapter replay and other routes can recover them, but replay rolls back later progress from that point. Use replay as a fallback rather than a schedule.",
            },
            {
              question: "Why did my Certification Exam fail?",
              answer:
                "Exam success depends on level and weapon/class skills, and a failed exam consumes the license. The game autosaves before the result. Improve Arena training and spectating, then retry with a better chance rather than assuming you can save-scum.",
            },
            {
              question: "Is there a conventional New Game Plus?",
              answer:
                "No. The game uses one save, chapter-start replay data, route carryover, Descend Again, and character merging. After the ending, it returns you to just before the final boss rather than opening a separate postgame campaign.",
            },
            {
              question: "What is the difference between Matches and Clashes?",
              answer:
                "Heroic Games and many story battles use grid-based Matches. Dungeon encounters use party-based Clashes with Link Attacks and different support-building opportunities. They can be automated or skipped when appropriate.",
            },
            {
              question: "Do I need the Expansion Pass for the main walkthrough?",
              answer:
                "No. All four routes, War, Salvation, and all nine Paralogues are base-game content. Wave 1 is paid DLC, Wave 2 was not yet released at the research date, and Wave 3 is scheduled for 2027.",
            },
          ],
        },
        {
          type: "links",
          title: "DLC and official references",
          items: [
            {
              label: "Nintendo — Expansion Pass",
              url: "https://www.nintendo.com/us/store/products/fire-emblem-fortunes-weave-expansion-pass-70070000041191-switch-2/",
            },
            {
              label: "Nintendo — DLC support",
              url: "https://en-americas-support.nintendo.com/app/answers/detail/a_id/71888/~/what-dlc-is-available%3F-(fire-emblem:-fortunes-weave)",
            },
            {
              label: "Nintendo — Developer interview",
              url: "https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-23-fire-emblem-fortunes-weave-part-2/",
            },
          ],
        },
      ],
    },
  ],
};

const powergamingSectionOrder = [
  "fe-start",
  "fe-leda",
  "fe-dietrich",
  "fe-theodora",
  "fe-cai",
  "fe-paralogues",
  "fe-war-salvation",
  "fe-dlc-faq",
];

const orderedSections = powergamingSectionOrder.map((sectionId) => {
  const section = fortuneWeaveGuideBase.sections.find(
    (candidate) => candidate.id === sectionId,
  );
  if (!section) {
    throw new Error(`Missing Fortune’s Weave section: ${sectionId}`);
  }
  return section;
});

const dlcFaqSection = orderedSections.find(
  (section) => section.id === "fe-dlc-faq",
);

if (!dlcFaqSection) {
  throw new Error("The Fortune’s Weave DLC/FAQ section is missing.");
}

export const fireEmblemFortunesWeaveGuide: Guide = {
  ...fortuneWeaveGuideBase,
  sections: [
    ...fireEmblemIntegratedSections,
    {
      id: "fe-progress",
      navLabel: "Progress",
      kicker: "Route tracker",
      title: "Campaign and Paralogues",
      summary: "Track the four paths, the endgame and the nine base-game Paralogues.",
      icon: "list",
      blocks: [
        ...orderedSections.flatMap((section) =>
          section.blocks.filter((block) => block.type === "checklist"),
        ),
        {
          type: "links",
          title: "Campaign references",
          items: [{
            label: "RPG Site · War and army carryover",
            url: "https://www.rpgsite.net/guide/21325-fire-emblem-fortunes-weave-part-2-war-walkthrough",
          }, {
            label: "RPG Site · All nine base-game Paralogues",
            url: "https://www.rpgsite.net/guide/21387-fire-emblem-fortunes-weave-paralogues-how-to-access-all-paralogue-battles-where-to-find-them",
          }],
        },
      ],
    },
    feTipsSection,
    feBuildsSection,
    dlcFaqSection,
  ],
};