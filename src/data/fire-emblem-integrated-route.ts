import type { GuideBlock, GuideSection } from "../types";

const fireEmblemIntegratedBase: GuideSection[] = [
  {
    id: "fe-integrated-route",
    navLabel: "Integrated route",
    kicker: "Story + Paralogues + builds",
    title: "The Leda-first campaign, integrated",
    summary:
      "Follow Leda → Dietrich → Theodora → Cai in order. Each checkpoint lists the story battles, the fixed side content that opens there, exact start conditions, safe finish dates, and the build/power gained before continuing.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "fe-main-itinerary",
        title: "Prologue through Salvation",
        stages: [
          {
            story: "Prologue: Descent → Interlude: The Weaver of Causality",
            summary:
              "Learn Matches, Clashes, Free Time, gifts, and the route-switching structure before choosing the powergaming opener.",
            objectives: [
              "Complete The White Bird and The Ruined Land, then the Interlude. Customize Eshmel and choose Normal/Casual for learning or Normal/Classic for permadeath.",
              "Use the opening to learn ZL range inspection, Effective weapons, follow-up thresholds, terrain Avoid, and Fortuna’s Blessing.",
              "When Free Time opens, check the calendar before spending turns. Only turn-consuming actions advance it, and required destinations must show a green checkmark.",
            ],
            power:
              "Your difficulty and Eshmel setup are the only real opening decisions. The build power comes from route order, Renown, classes, and Paralogues—not from replaying the Prologue.",
          },
          {
            story: "Leda Ch. 1–3: The Vengeful Dancer → Battle at Coris Mine → The Rose of Caelus",
            summary:
              "Open the powergaming route with Leda. Establish the early infantry core and start the performance/Renown engine immediately.",
            objectives: [
              "Ch. 1: Defeat all enemies and Bjor; Sirocco provides healing. Use ZL to avoid overextending.",
              "Ch. 2: Clear Coris Mine before Balboa. Get the archer’s key and open the Mini Bow chest before killing him; Balboa drops Lakshashi’s Iron Fan.",
              "Ch. 3: In the ten-turn Olympia battle, finish with more blue flames than red by prioritizing outer flames. Leda’s Blaze Arts can flip several at once.",
            ],
            sideQuests: [
              {
                name: "Performances and Perform Quests",
                start: "Leda’s route-specific Free Time activity.",
                finish: "Use them during each early Free Time window; they are the efficient Renown/Gold engine.",
                reward: "Renown, Gold, route progression",
              },
              {
                name: "Catania recruitment",
                start: "Tutorial recruitment after Chapter 3/early Leda route; use gift, Bond, and the route-specific Recruit requirements.",
                finish: "Before Chapter 5’s armored-heavy battle if possible.",
                reward: "Strong early flier; Soldier long-term",
              },
              {
                name: "Weekly routine",
                start: "Arena, shrine, Pale Raven, gifts, and inn meals.",
                finish: "Use the efficient weekly options rather than repeating low-level dungeons.",
                reward: "Class readiness, Support, Renown",
              },
            ],
            power:
              "Leda → Hunter, Buccar → Gladiator/Ornius Rider, Sirocco → Diviner or sword user, Mu → Gladiator, and Catania → Soldier is the early power core.",
          },
          {
            story: "Leda Ch. 4–6: The Indelible Past → Women at Battle → The Soaring Maiden",
            summary:
              "Start the Dancer/drink progression and prepare for armor and the first major difficulty spikes.",
            objectives: [
              "Ch. 4: Defeat Lechner, then escape northeast. Use trees for Avoid and magic against armor. Check missable Mikaela and Talimun scenes.",
              "Ch. 5: In Rains of Palma, defeat Jasmine, split north/east, and hit switches to nullify Pure Water. Save before Monster in the Night. Leda becomes a Hunter.",
              "Ch. 6: Defeat Alexandra and the Silver Knights by letting enemies approach. Vandahl trading and the Blacksmith open; add a seventh recruit for the next deployment.",
            ],
            sideQuests: [
              {
                name: "Dancer path: Great Dancer’s Successor",
                start: "Leda route, requires Hingosh from Baina Oasis during the long Chapter 9 window.",
                finish: "Chapter 9; do not postpone past the desert exploration window.",
                reward: "Dancer class path",
              },
              {
                name: "Drink/class chain",
                start: "Leda’s drinks and Benetnasch Wonder Leaves.",
                finish: "Develop through Chapters 9–11 for Ranger and Troubadour.",
                reward: "Ranger and Troubadour",
              },
              {
                name: "Diversionary Tactics — Leda",
                start: "Not available on Leda’s own path; available on Dietrich/Theodora Sept. 2–8.",
                finish: "Complete on those routes, not here.",
                reward: "Silver Shield",
              },
            ],
            power:
              "Buy Flyssa, Halberd, or Hammer before Rains of Palma. Start Specialty-class planning around Renown 4/level 20; Leda’s infantry core should remain close enough for songs/support.",
          },
          {
            story: "Leda Ch. 7–9: Rose of Retribution → Shape of the Conspiracy → Discordance",
            summary:
              "Use the long Chapter 9 window for desert exploration, Dancer, and the Paralogue dates that begin opening.",
            objectives: [
              "Ch. 7: Defeat Lechner in Taking the Carriage using onagers and Cleansing/armor-piercing equipment. Maria’s summons are optional EXP.",
              "Ch. 8: Defeat Inyoni, respecting the third-turn arrow and ballistae. Prioritize expiring quests in this short window.",
              "Ch. 9: Explore the desert, complete Great Dancer’s Successor, and handle Cai’s battle: Buccar returns after turn 1, and Maria turns the Demonic Beast hostile on turn 3. Use explosives.",
            ],
            sideQuests: [
              {
                name: "Queen of the Erased — Anatolia",
                start: "Leda/Dietrich, Oct. 5–14; effective deadline Oct. 17.",
                finish: "During Chapter 9/10 as the calendar allows. Remove villager Confusion, escort them counterclockwise, and stun the boss through animated worms.",
                reward: "Electron Agitator; Spellshard/Dew of Peace if all villagers survive",
              },
              {
                name: "Great Escape — Cai",
                start: "All routes except Cai, Oct. 16–22; battle Oct. 22.",
                finish: "Accept in time and stop enemies reaching the destination; rushing Centurio is the fast approach.",
                reward: "Gem Box, Cai’s later availability",
              },
              {
                name: "Sealed-Off Past — Dietrich",
                start: "Theodora/Leda, Oct. 16 onward.",
                finish: "Complete the ten-turn defense before the route’s effective deadline.",
                reward: "Two Salamanders, Dietrich’s later availability",
              },
              {
                name: "Orchel’s Regret — Orchel",
                start: "Leda/Dietrich Oct. 18–25; effective deadline Oct. 27.",
                finish: "Activate both switches to fire the Onager; also supports Diego’s recruitment.",
                reward: "Healing Staff, Orchel later",
              },
            ],
            power:
              "Dancer, the start of Ranger/Troubadour, and the first late-route Paralogue units. Do not leave these Paralogues for the short final chapters.",
          },
          {
            story: "Leda Ch. 10–12: A Father’s Request → Banquet of the Risen Dead → Revenge’s End",
            summary:
              "Finish the route’s unique weapon, the Martila spike, and the remaining Paralogue windows before Chapter 12’s fire.",
            objectives: [
              "Ch. 10: Anatolia’s is Leda’s only Paralogue this chapter. Complete Kalla’s level-30 Trial Clash for Kalla’s Bow. Flip a lever when Theodora threatens Earthen Hurl and bring Physic to the semifinal.",
              "Ch. 11: Stay grouped against Martila/Guillermo, use Song of Icewater on acid, and kill Guillermo first. Use Wonder Leaves to advance Ranger/Troubadour.",
              "Ch. 12: Pull Gaitz out early, destroy southwest/southeast artillery, then split east/west. Fire spreads from the starting area on turn 7; every map chest has a Luxury Weapon Crate.",
            ],
            sideQuests: [
              {
                name: "Kalla’s Bow",
                start: "Unmarked level-30 Trial Clash at Kalla’s Main Temple during Leda Chapter 10.",
                finish: "Before finishing Leda’s Part I. This is separate from the Part III Kalla trial.",
                reward: "Kalla’s Bow",
              },
              {
                name: "Remaining Leda Paralogues",
                start: "Great Escape, Sealed-Off Past, and Orchel’s Regret windows above.",
                finish: "Before Chapter 12’s short calendar ends.",
                reward: "Gem Box, Salamanders, Healing Staff, later recruits",
              },
            ],
            power:
              "Kalla’s Bow, Dancer/Ranger/Troubadour options, and the Leda-route Paralogue recruits are now secured. Finish one Part I path before starting Dietrich.",
          },
          {
            story: "Dietrich Ch. 1–3: A Stranger Comes to Dagda → Sacrifice and Strife → The Grand Megalith",
            summary:
              "Start the Combat Art route and establish the player-phase core.",
            objectives: [
              "Ch. 1: Defeat all bandits and keep Dietrich, Fabio, and Esmeralda involved for EXP.",
              "Ch. 2: Defeat Redears while protecting Dietrich and Esmeralda. Use their Support conversations.",
              "Ch. 3: Clear Heretics’ Cave, then defeat Anatolia in the Saint Katarina battle. Avoid sand and fully loot fixed chests.",
            ],
            sideQuests: [
              {
                name: "Combat Art and Answerer’s Cry setup",
                start: "Dietrich’s route systems after the opening battles.",
                finish: "Begin upgrades immediately; the Blacksmith later expects ten upgrades.",
                reward: "Teachable Combat Arts and player-phase damage",
              },
              {
                name: "Weekly routine",
                start: "Arena, shrine, Pale Raven, gifts, and meals.",
                finish: "Use each week; do not repeat low-level maps for marginal EXP.",
                reward: "Renown and class readiness",
              },
            ],
            power:
              "Dietrich → Gladiator, Fabio → Diviner, Esmeralda → Soldier, and Yang Jie as healer is the early core. Keep a healer so Fabio can focus on offense later.",
          },
          {
            story: "Dietrich Ch. 4–8: Brute Force → Cetus, the Sea Tyrant",
            summary: "The route’s main system-unlock window: Dread Warriors, Blacksmith, Guardian, and Cetus.",
            objectives: [
              "Ch. 4: Complete the Lowtown Event Clash and missable Talimun scenes, then defeat Benditz. Mikaela joins and Yang Jie should heal.",
              "Ch. 5: Use all levers within ten turns in Hannibal’s Trial, then defeat Hannibal. Elephant Riders cannot be damaged until both switches are hit.",
              "Ch. 6: Defeat Alexandra by letting enemies approach. Buy Specialty Licenses and appropriate Halberd/Flyssa/Ji/Hammer weapons.",
              "Ch. 7: Defeat Nathan and Creek, protect fragile units, and remember that destroying the Bell Tower makes Elephant Riders hostile to everyone.",
              "Ch. 8: Clear Uncharted Isle, use Answerer’s Cry at the required sea locations, and place Magic Traps where Cetus is or will jump.",
            ],
            sideQuests: [
              {
                name: "Diversionary Tactics — Leda",
                start: "Dietrich/Theodora, Sept. 2–8; battle Sept. 8.",
                finish: "Accept and complete within the window.",
                reward: "Silver Shield",
              },
              {
                name: "Missing Brave-Warrior Statue — Theodora",
                start: "Dietrich only, Sept. 3–12; finish by Sept. 15.",
                finish: "Stand on all three mechanisms in fog-of-war and protect fragile units.",
                reward: "Pilum",
              },
              {
                name: "Dread Warrior challenges",
                start: "Dietrich’s route after the system unlocks; Il-Lara is the key early example.",
                finish: "Complete for class options, including Guardian from Il-Lara.",
                reward: "Guardian and other class access",
              },
              {
                name: "Ten Combat Art upgrades",
                start: "Dietrich’s Blacksmith/teaching systems.",
                finish: "Spread them across Chapters 4–9 rather than leaving all ten for the end.",
                reward: "Blacksmith progression and stronger player-phase units",
              },
            ],
            power:
              "Guardian, Combat Art teaching, and Grasitha from Cetus are the key spikes. Fabio → Diviner, Esmeralda → Soldier, and Yang Jie → Bishop is a reliable core.",
          },
          {
            story: "Dietrich Ch. 9–12: The Legend of the White Egg → Mars, Bringer of War",
            summary:
              "The Paralogue-heavy half of the route, including the one-day Bertrand window.",
            objectives: [
              "Ch. 9: Be in Dagsion on Sept. 17 with Bertrand’s requirements ready. Also clear Southern Passage and stay grouped at Kunlun.",
              "Ch. 10: Anatolia’s summons are hostile to everyone once activated. Avoid wasteland tiles and prioritize Advanced classes/Anna’s Paralogue in the short window.",
              "Ch. 11: Use Bertrand’s trap/artillery map carefully and schedule the remaining Paralogues.",
              "Ch. 12: Use healing tiles/Physic in the two-stage Mars battle. Do not hit Brandisher with artillery.",
            ],
            sideQuests: [
              {
                name: "Friendly Match with Brigid’s King — Bertrand",
                start: "Dietrich only, Sept. 17 in Chapter 9.",
                finish: "That day. Defeat four giants before Peppe’s group.",
                reward: "Extra Large Bullion, Bertrand later",
              },
              {
                name: "Golden Secret — Anna",
                start: "Dietrich Sept. 29–Oct. 5.",
                finish: "Bring a healer and armor-breaking damage; destroy the final ore deposit only when ready.",
                reward: "Orichalcum, Anna’s Summit shop",
              },
              {
                name: "Queen of the Erased — Anatolia",
                start: "Dietrich/Leda Oct. 5–14; deadline Oct. 17.",
                finish: "Protect all villagers for the full reward and rescue Sha Lan.",
                reward: "Electron Agitator, Sha Lan",
              },
              {
                name: "Great Escape — Cai",
                start: "All except Cai, Oct. 16–22.",
                finish: "Rush Centurio and stop enemies reaching the destination.",
                reward: "Gem Box, Cai later",
              },
              {
                name: "Sealed-Off Past — Dietrich",
                start: "Theodora/Leda, Oct. 16 onward.",
                finish: "Ten-turn defense; on Theodora treat Oct. 24 as the real deadline.",
                reward: "Two Salamanders",
              },
              {
                name: "Orchel’s Regret — Orchel",
                start: "Dietrich/Leda Oct. 18–25; deadline Oct. 27.",
                finish: "Activate both switches and also satisfy Diego’s requirement.",
                reward: "Healing Staff, Orchel later",
              },
              {
                name: "Answerer Arisen",
                start: "Speak to Fabio at the start of Dietrich Chapter 12.",
                finish: "Before progressing past the opening scene.",
                reward: "Answerer upgrade",
              },
            ],
            power:
              "Advanced classes, Da Mina equipment, ten Combat Art upgrades, Paralogue recruits, and Answerer Arisen are the late-route power spikes.",
          },
          {
            story: "Theodora Ch. 1–8: The Iron Bastion → Rendezvous with Troy",
            summary:
              "Use battalions and sea travel while keeping the exhibition and Trafalgar prerequisites on schedule.",
            objectives: [
              "Ch. 1–3: Use Earthen Throw on the Bullion carrier, exploit Avoid tiles against Dyan, and let the guest units help against Idi.",
              "Ch. 4: Defeat Zarcone and receive Novice Hunters. Theodora becomes a Soldier.",
              "Ch. 5: Defeat Bartholome, respecting ballistae until rain disables them on turns 5–9. Do not miss Anatolia’s optional inn scene.",
              "Ch. 6: Attend the April 6, 18:00 exhibition. Ship travel opens; explore the Lir/Danann seas and buy Advanced Licenses in Megaira.",
              "Ch. 7: Defeat Alexandra by letting enemies approach. See her optional scenes and collect fish for Send Supplies.",
              "Ch. 8: Defeat Nuzzuo within 20 turns, use the Wandering Wood butterfly sequence 1-3-2-1-3, and visit Tritopater Corridor.",
            ],
            sideQuests: [
              {
                name: "Diversionary Tactics — Leda",
                start: "Dietrich/Theodora Sept. 2–8.",
                finish: "Complete on this route if not already done.",
                reward: "Silver Shield",
              },
              {
                name: "Friendly Match with Brigid’s King — Bertrand",
                start: "Theodora Sept. 17–25.",
                finish: "Complete within the window; much more forgiving than Dietrich’s one-day version.",
                reward: "Extra Large Bullion",
              },
              {
                name: "Secret of the Vanished Carriage — Talimun",
                start: "Cai/Dietrich/Theodora Sept. 17–22 or Oct. 1–10; deadline Oct. 12.",
                finish: "Intercept thieves taking cargo to the north exit.",
                reward: "Cleansing Blade, Ursula/Talimun later",
              },
              {
                name: "Golden Secret — Anna",
                start: "Theodora Sept. 24–Oct. 5.",
                finish: "Bring Physic and armor-breaking damage; use the final ore deposit as the stun setup.",
                reward: "Orichalcum, Anna’s shop",
              },
              {
                name: "Send Supplies: Ladon Loach",
                start: "Theodora’s Send Supplies system.",
                finish: "Deliver the required fish to unlock Cataphract.",
                reward: "Cataphract",
              },
            ],
            power:
              "Theodora → Soldier, Bonaventure → Diviner, Tobias → Gladiator, Sofia as healer, and Lilian with a bow. Keep infantry for battalions.",
          },
          {
            story: "Theodora Ch. 9–12: To the Forbidden Land → The War of Zanbar",
            summary:
              "Make the Trafalgar decision and treat Oct. 24 as the practical late-Paralogue deadline.",
            objectives: [
              "Ch. 9: Collect Southern/Northern Passage treasures and defeat the three-health-bar Digamma by targeting animated worms. Bring Antitoxins.",
              "Ch. 10: Lend Anatolia the ship for Chapter 12 assistance. In Talimun’s 12-turn orb contest, hold center artillery. Leda’s is the only Paralogue this chapter.",
              "Ch. 11: Use the long Free Time to finish recruitment and Cai’s semifinal safely.",
              "Ch. 12: Dismount cavalry before stairs, bring bows for the flier reinforcements, and use artillery. Anatolia and Sha Lan appear if the ship was lent.",
            ],
            sideQuests: [
              {
                name: "Trafalgar / Anatolia ship request",
                start: "Anatolia’s Chapter 10 conversation.",
                finish: "Lend the ship; it returns and secures Chapter 12 assistance.",
                reward: "Anatolia/Sha Lan assistance",
              },
              {
                name: "Late Theodora Paralogues",
                start: "Great Escape, Sealed-Off Past, and Orchel’s Regret windows.",
                finish: "Effectively by Oct. 24 on this route, even if a UI date suggests later.",
                reward: "Gem Box, Salamanders, Healing Staff",
              },
            ],
            power:
              "Cataphract, Advanced classes from Megaira, and Anatolia’s assistance are the route’s major power additions. Finish recruitment before Chapter 12’s 32-turn window.",
          },
          {
            story: "Cai Ch. 1–8: Uproar in Ribeira → Unyielding Feelings",
            summary:
              "The final route in this powergaming order still supplies carriages, mounts, and important recruits for the combined army.",
            objectives: [
              "Ch. 1: Seize the red jewel, then defeat Nero. Collect settlement pickups and use Tialla’s healing.",
              "Ch. 2: Clear Galen Fort Ruins, protect the caravan, and search Dagsion’s sewers. Do not skip the Castor/Centurio scene.",
              "Ch. 3: Clear Niraga Mine, defeat Goliath, and begin Yang Jie’s Bond. Guzran joins through the tutorial.",
              "Ch. 4: Defeat Zarcone, use Centurio’s Archer’s Ring and Bertrand’s Sword EXP, and finish Yang Jie’s recruitment. Only 24 turns.",
              "Ch. 5: Defeat Benditz using pillars and magic, collect the Zanbato/Iron Shield, and transition Cai to Ornius Rider.",
              "Ch. 6: Defeat Nuzzuo at Har Hali, take the Bullion, and complete Artisans of Megaira for carriages.",
              "Ch. 7: Defeat Inyoni while tracking ballistae and third-turn arrows. Begin Specialty preparation.",
              "Ch. 8: Focus the Demonic Beast in Leda’s match and complete Beasts Blocking the Path Home for Idyia.",
            ],
            sideQuests: [
              {
                name: "Yang Jie recruitment",
                start: "Gift/Bond after Cai Chapter 3; target Support 2 and Renown 3.",
                finish: "Before Chapter 5’s short schedule if possible.",
                reward: "Second magic user",
              },
              {
                name: "Noctula recruitment",
                start: "Renown 4 on Cai’s route.",
                finish: "When available; easy early physical/dodge unit.",
                reward: "Noctula",
              },
              {
                name: "Artisans of Megaira",
                start: "Cai’s route after the Blacksmith/carriages become available.",
                finish: "Early; carriages improve every later route.",
                reward: "Carriages",
              },
              {
                name: "Aurora’s request",
                start: "Renown 8 on Cai’s route.",
                finish: "Complete to unlock Dragoon.",
                reward: "Dragoon",
              },
            ],
            power:
              "Cai → Ornius Rider, Peter → Hunter, Tialla → Diviner, Guzran frontline, and Noctula physical/dodge. Carriages are the most important account-wide efficiency unlock.",
          },
          {
            story: "Cai Ch. 9–12: Mystery at Aurora’s Temple → Just One Wish",
            summary:
              "Use the short windows carefully and finish Cai’s Paralogue set before the final battle.",
            objectives: [
              "Ch. 9: Stay grouped in Zenzele’s fog and expect attacks from several directions. Obtain the Star Spear and use guest Aurora’s support.",
              "Ch. 10: Lure Theodora away from bonus tiles in the semifinal and complete Bertrand’s Renown 10 request for Troubadour/Advanced License.",
              "Ch. 11: Accept Orchel’s Paralogue Oct. 18–20 and use patterned tiles in the sewer battle.",
              "Ch. 12: Drop Bertrand/Castor’s barrier via both switches or Cai defeating Castor. Use Kalla’s Movement blessing and Physic.",
            ],
            sideQuests: [
              {
                name: "Friendly Match with Brigid’s King — Bertrand",
                start: "Cai Sept. 17–25.",
                finish: "Complete within the window.",
                reward: "Extra Large Bullion",
              },
              {
                name: "Secret of the Vanished Carriage — Talimun",
                start: "Cai Sept. 17–22 or Oct. 1–10; deadline Oct. 12.",
                finish: "Intercept cargo thieves and preserve the later recruitment chain.",
                reward: "Cleansing Blade, Ursula/Talimun later",
              },
              {
                name: "Golden Secret — Anna",
                start: "Cai Sept. 24–Oct. 5.",
                finish: "Bring Physic and armor-breaking damage.",
                reward: "Orichalcum, Anna’s shop",
              },
              {
                name: "Orchel’s Regret — Orchel",
                start: "Cai Oct. 18–20; effective deadline Oct. 21.",
                finish: "This is the tightest Cai window. Activate both switches and complete promptly.",
                reward: "Healing Staff, Orchel later",
              },
            ],
            power:
              "Troubadour, Advanced License, Kalla support, and Cai’s Paralogue recruits complete the route’s contribution to the combined army.",
          },
          {
            story: "Part II: War → Part III: Salvation",
            summary:
              "Now combine the routes. Play Part II for training control, then merge and recruit the combined army for Salvation.",
            objectives: [
              "Complete all six War chapters: Klytius Plains, Agris Stronghold, Beyond the Salt Road, The Storming of Dagsion/Alcineus Span, Divine Emperor Dagda, and The Underworld Incarnate/Flight from Dagsion.",
              "Keep Aswan and Tahonia alive in War Chapter 3 for automatic Salvation Section 5 recruitment.",
              "In Salvation Section 2, recruit the Part I characters again. Orchel, Talimun, Anatolia, and Bertrand require their Paralogues.",
              "Recruit Creek and Nathan in Part II, then speak to them again in Section 3. Keep Klapka alive against Mahadu in Section 5.",
              "Use Merge Causality, Boons of Salvation, and Divine classes on units you will actually deploy, then finish the three final Section 6 encounters.",
            ],
            sideQuests: [
              {
                name: "My Late Sister’s Accessory",
                start: "Creek’s request on Dietrich or Leda’s Part I path.",
                finish: "Before Part II if you want Creek and consequently Nathan in the recruitment chain.",
                reward: "Creek/Nathan recruitment",
              },
              {
                name: "Merge Causality and Boons",
                start: "Part III systems and Karma Shards from Notable Deeds.",
                finish: "Spend on deployed units’ merges and Boons before low-value reliquary withdrawals.",
                reward: "Optimized combined stats/abilities",
              },
              {
                name: "Divine Licenses and Keys of Diadem",
                start: "Part III Divine-class system.",
                finish: "Assign one unit per Divine class based on the final team’s needs.",
                reward: "Divine-class power",
              },
            ],
            power:
              "The combined army is now stronger than any auto-prepared version. Finish the finale when the core is merged and equipped; remaining class mastery can wait for replay/cleanup.",
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "About generic subquests",
        body: "Fortune’s Weave also generates bulletin-board/subquest content semi-randomly, and there is no verified universal list that behaves identically for every save. This route lists every fixed Paralogue and named route activity; for generated requests, check the requester, expiry, and reward before spending turns.",
      },
      {
        type: "table",
        title: "Missable timeline: when content disappears",
        columns: ["Content", "No longer available / safe cutoff", "Consequence"],
        rows: [
          [
            "Friendly Match with Brigid’s King — Dietrich",
            "September 17 in Dietrich Chapter 9 only.",
            "The Paralogue and its Bertrand/Part III setup are lost on that route unless recovered through replay/another route.",
          ],
          [
            "Orchel’s Regret — Cai",
            "Accept Oct. 18–20; effective deadline Oct. 21.",
            "Orchel’s Paralogue and later recruitment setup are lost on that route.",
          ],
          [
            "Sealed-Off Past and late Paralogues — Theodora",
            "Treat Oct. 24 as the practical cutoff, even if a UI date appears later.",
            "The Paralogue and associated later availability are lost on that route.",
          ],
          [
            "Kalla’s Bow",
            "Leda Chapter 10, before finishing Leda’s Part I.",
            "The unmarked Kalla trial and bow cannot be completed later in that Part I route.",
          ],
          [
            "My Late Sister’s Accessory / Creek and Nathan",
            "Complete Creek’s request on Dietrich or Leda’s Part I path before Part II.",
            "Creek and consequently Nathan can be lost from the Part II recruitment chain.",
          ],
          [
            "Timed route activities and generic subquests",
            "Their listed calendar expiry or when the Free Time window ends; the clock does not expire for non-turn actions.",
            "The request/reward disappears even if it was not labeled a Paralogue.",
          ],
          [
            "Aswan and Tahonia",
            "Keep both alive during War Chapter 3.",
            "Their automatic Salvation Section 5 recruitment is lost.",
          ],
          [
            "Klapka",
            "Keep him alive during the Salvation Battle vs. Mahadu.",
            "His later recruitment is lost.",
          ],
          [
            "Part I recruits in Salvation",
            "Speak to and recruit them again in Section 2; Paralogue-dependent characters also need their Part I Paralogue.",
            "They are not automatically in the final army merely because they joined in Part I.",
          ],
        ],
      },
      {
        type: "links",
        title: "Integrated-route references",
        items: [
          {
            label: "RPG Site — Leda route",
            url: "https://www.rpgsite.net/guide/21210-fire-emblem-fortunes-weave-part-i-ledas-path-walkthrough",
          },
          {
            label: "RPG Site — Dietrich route",
            url: "https://www.rpgsite.net/guide/21212-fire-emblem-fortunes-weave-part-i-dietrichs-path-walkthrough",
          },
          {
            label: "RPG Site — Theodora route",
            url: "https://www.rpgsite.net/guide/21211-fire-emblem-fortunes-weave-part-i-theodoras-path-walkthrough",
          },
          {
            label: "RPG Site — Cai route",
            url: "https://www.rpgsite.net/guide/21213-fire-emblem-fortunes-weave-part-i-cais-path-walkthrough",
          },
          {
            label: "Game8 — Paralogue calendar",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624240",
          },
        ],
      },
    ],
  },
];

const feFullRoute = fireEmblemIntegratedBase[0];
const feItinerary = feFullRoute.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);
const feMissableTimeline = feFullRoute.blocks.find(
  (block) =>
    block.type === "table" &&
    block.title?.startsWith("Missable timeline") === true,
);
const feIntegratedLinks = feFullRoute.blocks.find(
  (block) => block.type === "links",
);

if (!feItinerary || !feMissableTimeline) {
  throw new Error("The integrated Fortune’s Weave route is incomplete.");
}

const feItineraryBlock = feItinerary;
function makeFESection(
  id: string,
  navLabel: string,
  kicker: string,
  title: string,
  summary: string,
  stageIndexes: number[],
  notes: string[][],
): GuideSection {
  return {
    id,
    navLabel,
    kicker,
    title,
    summary,
    icon: "map",
    blocks: [
      {
        ...feItineraryBlock,
        type: "itinerary" as const,
        id: `${id}-itinerary`,
        title: `${title} — story and side content`,
        stages: stageIndexes.map((index) => feItineraryBlock.stages[index]),
      },
      {
        type: "table",
        title: "Notable regional finds",
        columns: ["Find", "Where / how to get it", "Why it matters"],
        rows: notes,
      },
    ],
  };
}

export const fireEmblemIntegratedSections: GuideSection[] = [
  {
    ...feFullRoute,
    navLabel: "Full route",
    kicker: "Complete integrated route",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Two ways to use the same walkthrough",
        body: "Read this page straight through for the complete Leda-first campaign, or use the route sections below to jump to a specific lord. Both formats contain the same story checkpoints, side content, deadlines, and build power.",
      },
      ...feFullRoute.blocks,
    ],
  },
  makeFESection(
    "fe-prologue",
    "Prologue",
    "Opening",
    "Prologue and systems",
    "Create Eshmel, learn Matches/Clashes, and set the Leda-first powergaming order before Part I.",
    [0],
    [
      [
        "Pale Raven’s Perch",
        "Free Time hub",
        "Route switching, Foresight, and the weekly preparation routine",
      ],
      [
        "Arena and shrine",
        "Free Time facilities",
        "Class-exam readiness, Support, and efficient weekly progression",
      ],
      [
        "Hightown Exam Proctor",
        "Dagsion/Free Time",
        "Specialty and Advanced Certification Exams",
      ],
    ],
  ),
  makeFESection(
    "fe-leda-integrated",
    "Leda’s path",
    "Part I · Eagle Obelisk",
    "Leda: performances, Dancer, and Kalla’s Bow",
    "The powergaming opener: use performances/drinks for Renown and build a support-backed infantry core.",
    [1, 2, 3, 4],
    [
      [
        "Coris Mine",
        "Leda Chapter 2",
        "Mini Bow chest, Vulnerary, Archer’s Ring, Large Coin, and Lakshashi’s Iron Fan from Balboa",
      ],
      [
        "Baina Oasis",
        "Leda Chapter 9 desert exploration",
        "Hingosh for Great Dancer’s Successor and the Dancer path",
      ],
      [
        "Kalla’s Main Temple",
        "Leda Chapter 10",
        "Unmarked level-30 Trial Clash for Kalla’s Bow",
      ],
      [
        "Wonder Leaves",
        "Benetnasch during Leda’s route",
        "Drink chain that unlocks Ranger and Troubadour",
      ],
      [
        "Martila/Guillermo encounter",
        "Leda Chapter 11",
        "Major difficulty spike; Song of Icewater and Guillermo-first tactics",
      ],
    ],
  ),
  makeFESection(
    "fe-dietrich-integrated",
    "Dietrich’s path",
    "Part I · Lion Obelisk",
    "Dietrich: Combat Arts and Dread Warriors",
    "Use Answerer’s Cry, Combat Art teaching, Dread Warriors, and the one-day Bertrand Paralogue for player-phase power.",
    [5, 6, 7],
    [
      [
        "Heretics’ Cave",
        "Dietrich Chapter 3",
        "Dew of Protection, Vulnerary, and dungeon chest practice",
      ],
      [
        "Shadowy Cave",
        "Dietrich Chapter 5",
        "Coin, Killing Edge, both magic manuals, and another Coin",
      ],
      [
        "Uncharted Isle",
        "Before the Cetus hunt in Chapter 8",
        "Clear it before Answerer’s Cry; Grasitha reward follows Cetus",
      ],
      [
        "Southern Passage",
        "Dietrich Chapter 9",
        "Salamander and Archive Z",
      ],
      [
        "Kunlun",
        "Dietrich Chapter 9",
        "Sandstorm map; stay grouped while moving north",
      ],
    ],
  ),
  makeFESection(
    "fe-theodora-integrated",
    "Theodora’s path",
    "Part I · Wolf Obelisk",
    "Theodora: battalions, sea travel, and Trafalgar",
    "Use the exhibition, Megaira licenses, Send Supplies, and the Trafalgar decision to accelerate the army.",
    [8, 9],
    [
      [
        "Exhibition vs. Bertrand",
        "April 6, 18:00 in Chapter 6",
        "Only damage him enough; missing it is a calendar mistake",
      ],
      [
        "Megaira",
        "Reachable through Theodora’s sea travel",
        "Advanced Licenses before Dagsion stocks them",
      ],
      [
        "Wandering Wood",
        "Chapter 8",
        "Butterfly sequence 1-3-2-1-3 and the route to Tritopater Corridor",
      ],
      [
        "Southern/Northern Passage",
        "Chapter 9",
        "Salamander/Archive Z and Dew of Peace",
      ],
      [
        "Fort Zanbar",
        "Chapter 12",
        "Dismount before stairs, bring bows for flier reinforcements, and use artillery",
      ],
    ],
  ),
  makeFESection(
    "fe-cai-integrated",
    "Cai’s path",
    "Part I · Fox Obelisk",
    "Cai: mounts, farming, and carriages",
    "The final route in this powergaming order, supplying carriages, mounts, and recruits for the combined army.",
    [10, 11],
    [
      [
        "Niraga Mine",
        "Cai Chapter 3",
        "White Magic Manual, Miracle Gem, two Coins, and the Goliath objective",
      ],
      [
        "Temple of Balor",
        "After Har Hali in Chapter 6",
        "Lashing Rapture and Elixir",
      ],
      [
        "Idyia",
        "Unlocked through Beasts Blocking the Path Home",
        "Route/exploration support and later Paralogue access",
      ],
      [
        "Zenzele fog map",
        "Cai Chapter 9",
        "Credna’s visibility blessing and grouped movement are valuable",
      ],
      [
        "Orchel’s Paralogue",
        "Cai Chapter 11, Oct. 18–20",
        "The tightest Cai window; activate both switches for the Onager shot",
      ],
    ],
  ),
  makeFESection(
    "fe-war-integrated",
    "War & Salvation",
    "Parts II and III",
    "Combine the routes and finish the army",
    "Play Part II for control, then merge and recruit the combined army for Salvation.",
    [12],
    [
      [
        "Drifting Reliquary",
        "After the War Arc",
        "Spend Karma Shards on targeted item retrieval for Salvation",
      ],
      [
        "Merge Causality",
        "Part III",
        "Combine recruited versions for better stats/abilities rather than simple stat addition",
      ],
      [
        "Divine Licenses and Keys of Diadem",
        "Part III",
        "One unit per Divine class; assign based on final team needs",
      ],
      [
        "Battle vs. Mahadu",
        "Salvation Section 5",
        "Keep Klapka alive for later recruitment",
      ],
    ],
  ),
  {
    id: "fe-missables",
    navLabel: "Missable timeline",
    kicker: "Reference",
    title: "When every missable disappears",
    summary:
      "Use this as a quick deadline check while following either the full route or the individual lord sections.",
    icon: "flag",
    blocks: [
      feMissableTimeline,
      ...(feIntegratedLinks ? [feIntegratedLinks] : []),
    ],
  },
];