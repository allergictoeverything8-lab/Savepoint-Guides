import type { GuideBlock, GuideSection } from "../types";

const dd2IntegratedBase: GuideSection[] = [
  {
    id: "dd2-integrated-route",
    navLabel: "Integrated route",
    kicker: "Story + side quests + power",
    title: "The complete chronological route",
    summary:
      "Follow the story checkpoints in order. At each one, start the listed side quests, finish the timed or expiring ones before moving on, and take the power rewards that make the next chapter easier.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "dd2-main-itinerary",
        title: "Borderwatch to the Unmoored World",
        stages: [
          {
            story: "Prologue → Tale’s Beginning → In Dragon’s Wake",
            summary:
              "Create the Arisen, then the main pawn at Borderwatch. Use the road to Vernworth to learn combat and clear the early escorts.",
            objectives: [
              "Complete Gaoled Awakening and Tale’s Beginning. At Borderwatch, create a Mage main pawn if following the recommended support setup and hire two complementary pawns.",
              "Before leaving Melve with Gregor, complete Brothers Brave and Timid. Accompany Gregor through One-Eyed Interloper, using the flood and protecting his company for the Missive.",
              "Reach Vernworth and complete In Dragon’s Wake, then Seat of the Sovran at night with Captain Brant.",
            ],
            sideQuests: [
              {
                name: "The Provisioner’s Plight",
                start: "Geoffrey in Borderwatch’s central camp.",
                finish: "Deliver 3 Harspuds and 2 Salubrious Draughts to Markus, then report to Geoffrey. No hard timer; clear it before A New Godsway.",
                reward: "Crafting practice, Waking Powder, Dried Fruit",
              },
              {
                name: "Ordeals of a New Recruit",
                start: "Phill at Borderwatch’s southern gate after the first night.",
                finish: "Immediately. Rescue Accardo from harpies south of the outpost before returning to Phill.",
                reward: "Lantern Oil; Accardo survives",
                timed: true,
              },
              {
                name: "Claw Them Into Shape → Beren’s Final Lesson",
                start: "Beren at Moonglow Garden after early In Dragon’s Wake progress.",
                finish: "Recruit Humphrey and bring three swords, then return after the Cyclops battle and one day for Beren’s decision.",
                reward: "Lifetaker, Warrior-maister progression",
              },
              {
                name: "Spellbound",
                start: "Trysha at Eini’s house after early In Dragon’s Wake progress.",
                finish: "Collect five genuine grimoires across later regions and return before A New Godsway. Do not use forgeries on Trysha.",
                reward: "Meteoron and Celestial Paean",
              },
              {
                name: "Medicament Predicament",
                start: "Flora outside Runne’s Apothecary in Melve.",
                finish: "Bring a Fruit Roborant. No timer; Flora later provides the Chirurgeon’s Tome in Vernworth.",
                reward: "Ring of Exultation",
              },
              {
                name: "Brothers Brave and Timid",
                start: "Ian near Tristan’s Inn in Melve.",
                finish: "During the first Melve visit, before leaving for Vernworth. Escort Ian and Norbert back safely.",
                reward: "Homespun Cloak; Ian’s later help",
                timed: true,
              },
              {
                name: "Nesting Troubles",
                start: "Lennart near Melve’s eastern barricaded well.",
                finish: "Destroy the nest with a cask, then throw the purple poison jar. Save before the throw; no hard timer.",
                reward: "Stoutness Extract",
              },
            ],
            power:
              "A balanced party, the Missive, early crafting knowledge, and the first pieces of the Beren/Trysha maister routes.",
          },
          {
            story: "Seat of the Sovran → first Brant investigations",
            summary:
              "Start every early Vernworth chain now so later steps are waiting when their NPCs or regions become available.",
            timed: ["Disa’s Plot"],
            objectives: [
              "Choose one of Brant’s three initial topics to complete Seat of the Sovran, then accept Disa’s Plot, Monster Culling, and The Caged Magistrate.",
              "Start Vocation Frustration with Klaus and clear Trevo Mine while doing Monster Culling. Return the greatsword and archistaff for Warrior and Sorcerer.",
              "Do Disa’s Plot at night first, using the Marcher disguise from the Guardhouse.",
            ],
            sideQuests: [
              {
                name: "Vocation Frustration",
                start: "Klaus in Vernworth’s Vocation Guild; Roderick identifies Trevo Mine.",
                finish: "Now, alongside Monster Culling. Bring both weapon types back to Klaus.",
                reward: "Warrior and Sorcerer unlocks",
              },
              {
                name: "A Place to Call Home",
                start: "Mildred near/behind the Stardrop Inn.",
                finish: "House-sit for one week and buy for 20,000 gold. Required later for Crossing in Shadow and ‘Ware the Corrupted Beasts.",
                reward: "Free rest, storage, inn-save, house-triggered quests",
              },
              {
                name: "Gift of the Bow → A Trial of Archery → The Ailing Arborheart",
                start: "Give Glyndwr near Roderick’s Smithy a human bow.",
                finish: "Start now; Trial of Archery requires a Woodland Wordsmith pawn. Finish the chain before A New Godsway.",
                reward: "Ring of Proximity, Repeller Bow, Heavenly Shot, Arborheart route",
              },
              {
                name: "The Heel of History → Saint of the Slums",
                start: "Kendrick outside the Gracious Hand; donate food and 1,000 gold.",
                finish: "The Heel of History now because The Caged Magistrate needs the archive. Saint of the Slums can follow before A New Godsway.",
                reward: "Archive access, 11,000 gold from Saint",
              },
              {
                name: "The Ornate Box → Masked Correspondence → A Noble Exchange",
                start: "Sven’s daytime argument with Auriol in the Merchant Quarter.",
                finish: "The Ornate Box immediately, Masked Correspondence early, and A Noble Exchange during the documented masquerade window before A New Godsway.",
                reward: "Courtly clothes, Ring of Accrual, Ferrystone, Paragon Staff opportunity",
              },
              {
                name: "A Beggar’s Tale",
                start: "Benton by the Merchant Quarter fountain during the day.",
                finish: "Get the Beggar’s Garb and choose Hilda, Celina, or Albert. Return after several days for the outcome; finish before A New Godsway.",
                reward: "Choice-dependent Onyx/gold",
              },
              {
                name: "Oxcart Courier",
                start: "Donovan at North Vernworth Oxcart Station in the morning.",
                finish: "Immediately. Deliver the letter to Lennart in Melve without long detours; failure has no major story consequence but loses the reward.",
                reward: "5,000 gold, Miner’s Hosen",
                timed: true,
              },
              {
                name: "The Gift of Giving → House of the Blue Sunbright",
                start: "Daphne in the Slums near the Gracious Hand.",
                finish: "Supply flowers, Silver Ore, Gold Ore, and five Blight-curing items across waits; finish before A New Godsway.",
                reward: "Golden Trove Beetle, Fine Harspud Roborants",
              },
              {
                name: "A Case of Sculptor’s Block",
                start: "Klark outside his Noble Quarter estate.",
                finish: "Start now, but Fulvio’s next stage requires Bakbattahl. Finish the griffin observation and return after several days.",
                reward: "Quality-dependent gold",
              },
              {
                name: "The Sorcerer’s Appraisal",
                start: "Wear courtly clothes and visit Myrddin in Checkpoint Rest Town.",
                finish: "Can wait until the five grimoires are available. Give forgeries to Myrddin and originals to Trysha.",
                reward: "Maelstrom, Ares Morpho Robe",
              },
              {
                name: "Hunt for the Jadeite Orb",
                start: "Offulve and Everard in Checkpoint Rest Town.",
                finish: "No timer. Buy the genuine orb and forgery, then give the real one to Everard and the fake to Offulve.",
                reward: "Ring of Skullduggery, Elite Camping Kit",
              },
              {
                name: "Prey for the Pack",
                start: "Morris at Checkpoint Rest Town’s apothecary.",
                finish: "Only when ready to go immediately. Find Rodge in Putrid Cave and escort him back without sleeping or using an oxcart.",
                reward: "Miracle Roborants; Rodge survives",
                timed: true,
              },
              {
                name: "Tolled to Rest",
                start: "Rescue Oskar near the Ancient Battleground’s eastern approach.",
                finish: "Escort him to the bell before A New Godsway. Leave Nation’s Death Knell until after the rite.",
                reward: "Ancient Battleground Key",
              },
              {
                name: "Till Death Do Us Part",
                start: "Hear Oswald’s rumor, then speak to Margit at Watchhead’s Home.",
                finish: "Immediately. Go to Illdoers’ Resting Place, save Gregor from the Dullahan, and return promptly.",
                reward: "Lustrous Targe, Steeled Virtue",
                timed: true,
              },
            ],
            power:
              "Warrior/Sorcerer access, courtly/masquerade access, the house, the archive, and a large set of rings and maister routes are now in motion.",
          },
          {
            story: "Monster Culling → return to Melve",
            summary:
              "This is the first mandatory-feeling power detour. Do not continue Brant’s list until the dragon and Harve chain are resolved.",
            objectives: [
              "Clear Trevo Mine, Harve’s Stormwind Cave, and the eastern freight attack for Monster Culling, then report to Brant at night.",
              "Return to Melve after time away to trigger Readvent of Calamity. Repel the dragon and speak to Sigurd before leaving.",
              "Complete Readvent’s Ulrika steps, then return to Harve for Scaly Invaders and Trouble on the Cape.",
            ],
            sideQuests: [
              {
                name: "Readvent of Calamity",
                start: "Return to Melve after at least one Brant assignment and several days away.",
                finish: "Before Feast of Deception. Speak to Sigurd after the dragon battle.",
                reward: "Mystic Spearhand, Ring of Grit",
              },
              {
                name: "Scaly Invaders",
                start: "Fyoran in Harve after the Stormwind Cave rescue for Monster Culling.",
                finish: "Clear two surface waves separated by 2–3 days away from the area. Required for the clean Harve/Ulrika route.",
                reward: "Saurian materials, Harve rebuilding",
              },
              {
                name: "Trouble on the Cape",
                start: "Enter Harve after Scaly Invaders and Ulrika’s arrival.",
                finish: "Rescue Zoran in Stormwind Cave and escort him back. Required for Home Is Where the Hearth Is.",
                reward: "Ferrystone, Ulrika becomes chief",
              },
              {
                name: "The Arisen’s Shadow",
                start: "After Monster Culling, roam Vernworth until Bermudo is revealed.",
                finish: "Chase and grab him before Feast of Deception. Hand him to Brant for the captured-agent lead.",
                reward: "Border/intelligence benefits",
              },
            ],
            power:
              "Mystic Spearhand is the first major build spike. Harve’s Ferrystone and the Ulrika chain also make the rest of Act I smoother.",
          },
          {
            story: "The Caged Magistrate → The Nameless Village → The Stolen Throne → An Unsettling Encounter",
            summary:
              "Finish the remaining Brant assignments while their linked side quests are available. This is also the safest point to set up Wilhelmina and the final early cleanup.",
            objectives: [
              "Free Waldhar through The Heel of History archive, then complete The Nameless Village and both Thief maisters.",
              "Complete The Stolen Throne on an eligible masquerade night, followed by An Unsettling Encounter between midnight and dawn.",
              "After An Unsettling Encounter, return to occupied Melve and complete Home Is Where the Hearth Is before Feast of Deception.",
            ],
            sideQuests: [
              {
                name: "Home Is Where the Hearth Is",
                start: "After Trouble on the Cape and An Unsettling Encounter, return to occupied Melve.",
                finish: "Before Feast of Deception. Supply four swords, repel the soldiers, then meet Ulrika at Harve’s pier at night.",
                reward: "Ring of Reassurance, Ulrika romance",
              },
              {
                name: "Every Rose Has Its Thorn",
                start: "After Stolen Throne and Unsettling Encounter, max Wilhelmina’s affinity, leave Vernworth, return at night, and use the portrait peephole.",
                finish: "Immediately after starting: three-day evidence deadline. Get the Murder Report and Bribery Findings, secure Brant’s aid, restrain Allard, and return the next night.",
                reward: "Ring of Benevolence, romance",
                timed: true,
              },
              {
                name: "A Magisterial Amenity",
                start: "Waldhar in the Gracious Hand Vaults, several days after The Caged Magistrate.",
                finish: "Retrieve the Exquisite Spectacles from Vernworth Hall’s southwest storage. No hard timer.",
                reward: "Winter’s Path",
              },
              {
                name: "Masked Correspondence / A Noble Exchange",
                start: "Sven after The Ornate Box; attend a masquerade with courtly clothes and Eventide Mask.",
                finish: "Complete early and no later than the documented A New Godsway window. Discard the Paragon Staff before catching the thief.",
                reward: "Onyx, gold, staff purchase opportunity",
              },
            ],
            power:
              "Both Thief teachings, the Ring of Accrual, the Ring of Benevolence, and the last major early-story power rewards are now secured.",
          },
          {
            story: "Feast of Deception → Nation of the Lambent Flame → Bakbattahl",
            summary:
              "Cross into Battahl and immediately open the new quest chains. Do not rush Flickering Shadows and Convergence until the local side content is underway.",
            objectives: [
              "Equip courtly clothes and complete Feast of Deception, then obtain the border permit and cross into Battahl using the permit, Beastren Mask, carriage, or alternate route.",
              "Meet Menella at Rockmouse’s Burrow for the Battahl Residence Permit.",
              "Start Shadowed Prayers immediately and save before the prayer scene. Then begin the Godsway investigation through Flickering Shadows and Convergence when ready.",
            ],
            sideQuests: [
              {
                name: "Shadowed Prayers → A Candle in the Storm → Crossing in Shadow",
                start: "Menella around her Bakbattahl introduction and Flamebearer Palace.",
                finish: "Shadowed Prayers immediately: grab Herman by his tied hair/wounded arm. Continue Candle when available; Crossing requires the Vernworth house and a night entry.",
                reward: "Ring of Amplification, 20,000 gold, house/story outcomes",
                timed: true,
              },
              {
                name: "Welcome to Battahl → Tensions on the Highroad",
                start: "Walk through Wanderer’s Haven for the forced brawl, then find Simon in Vernworth after winning/finishing.",
                finish: "Complete the escort and Guerco Cavern before Guardian Gigantus. Supporting Raghnall is recommended.",
                reward: "Fruit Wine, 12,000 gold, Clash and Conclusion",
              },
              {
                name: "The Phantom Oxcart",
                start: "After Nation of the Lambent Flame, overhear Guerrero and Dagras at West Vernworth Oxcart Station.",
                finish: "Before completing A New Godsway. Use the pawn-disguise route for the achievement and maximum reward.",
                reward: "Ring of Momentum, 14,500 gold, optional 5,000 bribe",
              },
              {
                name: "A Veil of Gossamer Clouds",
                start: "Sven after Feast of Deception; Masked Correspondence and Battahl access are the reliable prerequisites.",
                finish: "Retrieve the Letter to Lord Phaesus from the Forbidden Magick Research Lab before A New Godsway, or use Waldhar’s shorter conclusion.",
                reward: "20,000 gold and Ferrystone on the full route",
              },
              {
                name: "Mercy Among Thieves → Off the Pilfered Path",
                start: "Toumi/Lyssandro around Checkpoint Rest Town after border access; then Ekratt at Bakbattahl Gaol.",
                finish: "Complete Tolled to Rest and Shadowed Prayers for the full setup. If Hugo learns the truth, go immediately to the Ancient Battleground.",
                reward: "White-Leather Kerchief, Frosted Edges, job outcome",
              },
              {
                name: "A Poisonous Proposal",
                start: "Jarle’s Home after Nation of the Lambent Flame.",
                finish: "No hard timer; bring Wakestones and keep Jarle alive through the Chimera experiment and trip home.",
                reward: "Ring of Purification",
              },
              {
                name: "Short-Sighted Ambition",
                start: "Buy anything at Isaac’s Wares after reaching Bakbattahl.",
                finish: "No hard timer; deliver the quince and chosen grimoire after the required waits.",
                reward: "16,000 gold or Ring of Disfavor, Hugo job option",
              },
              {
                name: "‘Twixt a Rock and a Hard Place",
                start: "Akakios in Bakbattahl’s Mercantile Ward.",
                finish: "Deliver to Ernesto at Volcanic Island Camp, then Barbas at the Excavation Site. No hard timer.",
                reward: "20,000 gold, Ferrystone",
              },
              {
                name: "A Case of Sculptor’s Block",
                start: "Fulvio’s Workshop in Bakbattahl after starting Klark’s quest.",
                finish: "Use a Medusa Head at Wasteland Griffin’s Nest with pawns waiting, then return after several days for the unveiling.",
                reward: "Quality-dependent gold",
              },
            ],
            power:
              "The empress chain, Hugo’s job options, Randy/vehicle economy equivalents, and Bakbattahl’s rings/gold are now available. Shadowed Prayers is the non-negotiable timed piece.",
          },
          {
            story: "Volcanic Island, Sacred Arbor, and the Regalia forge",
            summary:
              "Use the regional story travel to finish the elf/forge chains and both island vocation unlocks before the late-story cutoff.",
            objectives: [
              "Reach Agamen Volcanic Island and complete Put a Spring in Thy Step and The Sotted Sage for Magick Archer and Warfarer.",
              "Advance The Ailing Arborheart through Brokkr/Sara, then finish Out of the Forest, Into the Forge promptly.",
              "Complete Dulled Steel, Cold Forge and Steeled Resolve, Blazing Forge to unlock Sara’s Dwarven enhancements.",
            ],
            sideQuests: [
              {
                name: "Put a Spring in Thy Step",
                start: "Gautstafr on the road west of Volcanic Island Camp.",
                finish: "Give three wildflowers and escort him to Geyser Hamlet before A New Godsway.",
                reward: "Magick Archer, Martyr’s Bolt",
              },
              {
                name: "The Sotted Sage",
                start: "Lamond at Geyser Hamlet/Volcanic Island Camp.",
                finish: "Bring three Newt Liqueurs, then speak again for Grandmaster’s Path.",
                reward: "Warfarer, Rearmament",
              },
              {
                name: "The Ailing Arborheart → Out of the Forest, Into the Forge",
                start: "Doireann after Gift of the Bow and A Trial of Archery.",
                finish: "Translate gwyfencha, supply rotten apple/fish, escort Doireann, and gather Scalecinder quickly. Complete before the Unmoored World.",
                reward: "Warbler Capelet, elf evacuation support",
                timed: true,
              },
              {
                name: "Dulled Steel, Cold Forge → Steeled Resolve, Blazing Forge",
                start: "Roman in Vernworth Castle courtyard after Seat of the Sovran; requires Battahl.",
                finish: "Deliver 15 Glimmercoal, wait through Sara’s progress, clear Mountain Base Cave, and escort her before the hammer cools.",
                reward: "35,000 gold, Dwarven enhancements",
              },
              {
                name: "A Trial of Archery",
                start: "Glyndwr outside Roderick’s Smithy after Gift of the Bow.",
                finish: "Bring a Woodland Wordsmith pawn, escort him to Sacred Arbor, and rescue Doireann from the Ancestral Chamber.",
                reward: "Repeller Bow, Portcrystal, Heavenly Shot route",
              },
            ],
            power:
              "Magick Archer, Warfarer, Dwarven upgrades, and the elf questline are the major midgame power/progression spikes.",
          },
          {
            story: "A New Godsway → The Guardian Gigantus",
            summary:
              "Treat the 15-Wyrmslife turn-in as the conservative cleanup deadline. Finish side content, then use the upper Moonglint Tower threshold for final preparation.",
            objectives: [
              "Before turning in crystals, finish the Sphinx, remaining maisters/vocation unlocks, romances, and regional quests. Farm two drakes for 15 Wyrmslife Crystals.",
              "Deliver the crystals to Ambrosius, wait a day, and collect the Empowered Godsbane Blade.",
              "At Moonglint Tower, resolve Clash and Conclusion before Legacy. Rest, enhance gear, set augments, and make an interim save.",
            ],
            sideQuests: [
              {
                name: "A Game of Wits",
                start: "Find the Sphinx at Mountain Shrine, north of Checkpoint Rest Town.",
                finish: "Complete all ten riddles and the Unmaking Arrow finale before the A New Godsway turn-in for the safest route.",
                reward: "Eternal Wakestone, 100,000 gold, Ring of Ambition",
              },
              {
                name: "Clash and Conclusion",
                start: "Climb Moonglint Tower during Guardian Gigantus after Tensions on the Highroad.",
                finish: "Before Legacy. Grapple/pin Raghnall for the nonlethal outcome or defeat him conventionally.",
                reward: "The Exalted, 20,000 gold, Moonglint Key on nonlethal route",
              },
              {
                name: "‘Ware the Corrupted Beasts",
                start: "Read the warning notice in your owned Vernworth house after a few days.",
                finish: "Complete its nighttime hunts and follow-up notices before the endgame. Exact follow-up content is patch-dependent.",
                reward: "Gold, XP, drops/containers",
              },
            ],
            power:
              "The Eternal Wakestone, Empowered Godsbane Blade, and a finished build. This is the point to stop optional leveling and commit only when ready.",
          },
          {
            story: "Legacy → Unmoored World",
            summary:
              "Use the Empowered Godsbane Blade on yourself during the Dragon flight. In the Unmoored World, minimize rests and clear evacuations in a deliberate order.",
            objectives: [
              "Accept the Dragon’s challenge and move to its underside/glowing heart. Use the Empowered Godsbane Blade on yourself.",
              "Recover your main pawn in Dreams Apart, activate Seafloor Shrine, and start Halls of the First Dawn.",
              "Clear Bakbattahl, Sacred Arbor, the Excavation Site, Vernworth, and Volcanic Island Camp while managing rest. Handle Talos promptly, then activate the final Seafloor Shrine beacon.",
            ],
            sideQuests: [
              {
                name: "A Scholarly Pursuit",
                start: "Respond to the red beacon outside Flamebearer Palace with the Godsbane Blade.",
                finish: "Protect Phaesus and destroy the artifacts before the fog removes the opportunity.",
                reward: "35 Wyrmslife Crystals",
              },
              {
                name: "Civil Unrest",
                start: "Manella near Bakbattahl’s oxcart area.",
                finish: "Resolve the brawl, marketplace argument, and Vocation Guild duel, then report to Nadinia if available.",
                reward: "Bakbattahl evacuation",
              },
              {
                name: "Wandering Roots",
                start: "Taliesin/Glyndwr in Sacred Arbor.",
                finish: "Use prior elf-quest progress for the easier Arborheart solution; otherwise follow the longer cure/persuasion route.",
                reward: "Sacred Arbor evacuation",
              },
              {
                name: "Shepherd of the Pawns",
                start: "Henrique at the Excavation Site.",
                finish: "Defeat the golem, use the lodge key, retrieve the Diminished Godsway, and return it.",
                reward: "Excavation Site evacuation",
              },
              {
                name: "The Regentkin’s Resolve",
                start: "Brant in Vernworth’s tavern.",
                finish: "Bring Disa to Sven and resolve Allard’s oxcart situation, then report back.",
                reward: "Vernworth evacuation",
              },
              {
                name: "The Importance of Aiding Ernesto",
                start: "Ernesto at Volcanic Island Camp.",
                finish: "Bring Gautstafr and Cliodhna back, then persuade Lamond to assist.",
                reward: "Volcanic Island evacuation",
              },
              {
                name: "When Wills Collide",
                start: "Speak to Ambrosius or approach Talos’s resting place after evacuation/beacon work.",
                finish: "Promptly, before excessive rests. Watch Talos fight the Purgener Dragon.",
                reward: "Opens the final beacon",
              },
            ],
            power:
              "The true ending and the maximum post-game quest/reward retention. After this, NG+ is the efficient place for remaining builds and missed outcomes.",
          },
        ],
      },
      {
        type: "table",
        title: "Missable timeline: when content disappears",
        columns: ["Content", "No longer available / safe cutoff", "Consequence"],
        rows: [
          [
            "Ordeals of a New Recruit, Brothers Brave and Timid",
            "Immediately after starting Ordeals; Brothers should be completed on the first Melve visit before leaving for Vernworth.",
            "Accardo or the brothers can die; Ian’s later help can be lost.",
          ],
          [
            "Readvent of Calamity, Home Is Where the Hearth Is, The Arisen’s Shadow",
            "Before completing Feast of Deception.",
            "Ulrika’s route and captured-agent outcome can be lost; Mystic Spearhand remains recoverable later.",
          ],
          [
            "Every Rose Has Its Thorn",
            "The hidden Rolf/peephole setup should be done before the Battahl transition; once started, the evidence deadline is three days.",
            "Wilhelmina can be jailed and her romance lost.",
          ],
          [
            "Hourglass quests: Disa’s Plot, Oxcart Courier, Till Death Do Us Part, Prey for the Pack, Shadowed Prayers, Out of the Forest Into the Forge",
            "Immediately after acceptance; the game does not show a reliable exact countdown.",
            "NPCs can die and follow-up quests can close. Do not start them before a power detour or repeated rests.",
          ],
          [
            "Gift of the Bow, A Veil of Gossamer Clouds, A Game of Wits, A Beggar’s Tale, The Gift of Giving, Saint of the Slums, Spellbound, The Sotted Sage, Tolled to Rest, The Phantom Oxcart, Put a Spring in Thy Step",
            "Before starting A New Godsway, the conservative cutoff used by this guide.",
            "The quests become unavailable and their rewards/follow-ups are lost for that playthrough.",
          ],
          [
            "Clash and Conclusion",
            "On Moonglint Tower before starting Legacy.",
            "Raghnall’s tower encounter is canceled.",
          ],
          [
            "Ordinary pre-ending side content",
            "Before passing the upper Moonglint Tower objective after the tower Riftstone.",
            "The final-story sequence begins; use an interim save if attempting last-minute cleanup.",
          ],
          [
            "Unmoored World evacuations and When Wills Collide",
            "Before excessive rests and before the final Seafloor Shrine beacon.",
            "The fog can remove settlements and quest opportunities; the final beacon ends exploration.",
          ],
        ],
      },
      {
        type: "links",
        title: "Integrated-route references",
        items: [
          {
            label: "Powerpyx — Side-quest availability",
            url: "https://www.powerpyx.com/dragons-dogma-2-all-side-quests/",
          },
          {
            label: "Game8 — Missables and points of no return",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/447927",
          },
          {
            label: "Game8 — What to do before coronation",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/449610",
          },
          {
            label: "Game8 — Unmoored World",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/449759",
          },
        ],
      },
    ],
  },
];

const dd2FullRoute = dd2IntegratedBase[0];
const dd2Itinerary = dd2FullRoute.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);
const dd2MissableTimeline = dd2FullRoute.blocks.find(
  (block) =>
    block.type === "table" &&
    block.title?.startsWith("Missable timeline") === true,
);
const dd2IntegratedLinks = dd2FullRoute.blocks.find(
  (block) => block.type === "links",
);

if (!dd2Itinerary || !dd2MissableTimeline) {
  throw new Error("The integrated Dragon’s Dogma 2 route is incomplete.");
}

const dd2ItineraryBlock = dd2Itinerary;
function makeDD2Region(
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
        ...dd2ItineraryBlock,
        type: "itinerary" as const,
        id: `${id}-itinerary`,
        title: `${title} — story and side quests`,
        stages: stageIndexes.map((index) => dd2ItineraryBlock.stages[index]),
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

export const dd2IntegratedSections: GuideSection[] = [
  {
    ...dd2FullRoute,
    navLabel: "Full route",
    kicker: "Complete integrated route",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Two ways to use the same walkthrough",
        body: "Read this page straight through for one continuous story-and-power route, or use the regional sections below to jump to Borderlands, Vernworth, Battahl, and the later areas. The regional sections repeat the same checkpoints with local treasure and landmark notes; they are navigation aids, not separate playthrough paths.",
      },
      ...dd2FullRoute.blocks,
    ],
  },
  makeDD2Region(
    "dd2-borderlands",
    "Borderlands",
    "Prologue · Melve",
    "Borderlands and Melve",
    "Create the party, clear the first escorts, and leave Melve with the early questlines intact.",
    [0],
    [
      [
        "Moonglow Garden",
        "Beren’s camp west/southwest of Borderwatch",
        "Starts Claw Them Into Shape and leads to Lifetaker and the Warrior-maister route",
      ],
      [
        "Eini’s House",
        "North of Melve",
        "Starts Spellbound and the Meteoron/Celestial Paean rewards",
      ],
      [
        "Borderwatch Riftstone",
        "Inside the outpost",
        "Create the main pawn and fill the two support-pawn slots",
      ],
      [
        "Melve’s river nest",
        "East of the village across the river",
        "Nesting Troubles; explosive cask and poison-jar throws",
      ],
      [
        "Northern supply area",
        "North of Borderwatch",
        "Harspuds and crafting ingredients for The Provisioner’s Plight",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-vernworth-early",
    "Vernworth I",
    "Seat of the Sovran",
    "Vernworth: open the early questlines",
    "Start Brant’s investigations, Trevo Mine, the house, the archive, and the timed quests that punish leaving them unattended.",
    [1],
    [
      [
        "Trevo Mine",
        "West/northwest of Vernworth",
        "Two-Hander and Grievous Horns chests, soldier rescue, fixed treasure, Seeker’s Tokens, and beetles",
      ],
      [
        "The Gracious Hand and its Vaults",
        "Vernworth slums and the ruined tower",
        "The Heel of History archive, Waldhar’s refuge, and Saint of the Slums",
      ],
      [
        "Vocation Guild and Roderick’s Smithy",
        "Central Vernworth",
        "Vocation unlocks, Vocation Frustration, Glyndwr’s bow quest, and equipment",
      ],
      [
        "Stardrop Inn and Common Quarter",
        "Central Vernworth",
        "Brant’s nighttime briefings, Mildred’s house, saves and time passage",
      ],
      [
        "Vernworth Hall and Rose Chateau Bordelrie",
        "Castle/Noble Quarter",
        "Masquerades, Sven’s correspondence, Wilhelmina’s hidden quest, and the secret passage",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-vernworth-melve",
    "Vernworth II",
    "Brant & the Melve dragon",
    "Melve and the Mystic Spearhand detour",
    "Return to Melve after the first Brant assignment, unlock Mystic Spearhand, and finish Harve’s chain before the coronation.",
    [2],
    [
      [
        "Stormwind Cave",
        "Below Harve Village",
        "Monster Culling soldiers, Scaly Invaders, and Trouble on the Cape",
      ],
      [
        "Ulrika’s house and Harve’s pier",
        "Melve and Harve",
        "Readvent overnight scene and the final Home Is Where the Hearth Is meeting",
      ],
      [
        "Nameless Village Depths",
        "Beneath the Old Noble Manor",
        "Srail’s Thief teaching and the obstacle-course treasure route",
      ],
      [
        "Old Noble Manor",
        "Northern end of the Nameless Village",
        "Flaude’s Blades of the Pyre and the entrance to the Depths",
      ],
      [
        "Vermund Charnel House",
        "Vermund region",
        "Wakestone Shards for escort and rescue insurance",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-vernworth-feast",
    "Vernworth III",
    "Masquerade & coronation",
    "Finish Vernworth before the Feast",
    "Complete the remaining Brant assignments, Wilhelmina’s hidden quest, and the early-story cleanup before Feast of Deception.",
    [3],
    [
      [
        "Rose Chateau Bordelrie",
        "Between the Noble Quarter and castle",
        "Wilhelmina’s affinity/peephole quest and the hidden masquerade route",
      ],
      [
        "Allard’s Estate and Patrick’s Estate",
        "Noble Quarter",
        "Murder Report and the evidence route for Every Rose Has Its Thorn",
      ],
      [
        "Checkpoint Rest Town",
        "Western Vermund near the Battahl border",
        "Myrddin’s grimoires, Ibrahim’s forgeries/Special Finds, Jadeite Orb, and Prey for the Pack",
      ],
      [
        "Ancient Battleground",
        "Northeast of Checkpoint Rest Town",
        "Oskar’s bell, the Ancient Battleground Key, and a Nation’s Death Knell source",
      ],
      [
        "Illdoers’ Resting Place",
        "Misty Marshes",
        "Gregor’s timed rescue and the Lustrous Targe",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-battahl",
    "Battahl",
    "Bakbattahl & the empress",
    "Battahl and its side-quest chains",
    "Open the border, protect Nadinia, and start the prisoner, poison, grimoire, and smuggler chains without rushing the Godsway.",
    [4],
    [
      [
        "Forbidden Magick Research Lab",
        "Flamebearer Palace/Bakbattahl",
        "A New Godsway, the Letter to Lord Phaesus, and Dreams Apart in the Unmoored World",
      ],
      [
        "Bay Wayside Shrine",
        "North of Bakbattahl",
        "The Dragonforged’s Wyrmslife-Crystal shop and Flickering Shadows lore",
      ],
      [
        "Digger’s Ruins",
        "Southwest of Bakbattahl",
        "At least 15 Glimmercoal for Sara’s Regalia Sword repair",
      ],
      [
        "Guerco Cavern",
        "Near the Tensions on the Highroad rendezvous",
        "Raghnall/Augustin encounter and route to Clash and Conclusion",
      ],
      [
        "Putrid Cave",
        "East of Checkpoint Rest Town",
        "Rodge’s timed rescue for Prey for the Pack",
      ],
      [
        "Bakbattahl Gaol",
        "Bakbattahl",
        "Herman, Hugo/Brefft, and the Off the Pilfered Path setup",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-island-arbor",
    "Island & Arbor",
    "Volcanic Island & Sacred Arbor",
    "Vocation unlocks and the dwarven forge",
    "Secure Magick Archer, Warfarer, the elf questline, and Dwarven enhancements before the late-story cutoff.",
    [5],
    [
      [
        "Ancestral Chamber",
        "Near Arbor Bridge in Sacred Arbor",
        "Doireann rescue, Repeller Bow, and the Archer-maister route",
      ],
      [
        "Mountain Base Cave",
        "Agamen Volcanic Island",
        "Sara’s Blazehammer escort and Dwarven forge unlock",
      ],
      [
        "Windwalker’s Home",
        "West of Volcanic Island Camp",
        "Gautstafr/Cliodhna, a Newt Liqueur, and Dwarven enhancement services",
      ],
      [
        "Geyser Hamlet",
        "Volcanic Island Camp hot springs",
        "Lamond’s three Newt Liqueurs, Warfarer, and Rearmament",
      ],
      [
        "Drabnir’s Grotto",
        "Southern route into Agamen Volcanic Island",
        "Alternate island access and the road to Gautstafr",
      ],
      [
        "Stragglers’ Cave",
        "Outside Bakbattahl",
        "The timed Scalecinder collection for Out of the Forest, Into the Forge",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-endgame",
    "Endgame",
    "A New Godsway → Legacy",
    "Finish the build before the ending",
    "Complete the Sphinx and remaining side content, secure the Empowered Godsbane Blade, and prepare for Moonglint Tower and Legacy.",
    [6],
    [
      [
        "Mountain Shrine and Frontier Shrine",
        "Northwestern Vermund and the river route from Checkpoint Rest Town",
        "All ten Sphinx riddles, the Unmaking Arrow, Key of Sagacity, and Eternal Wakestone",
      ],
      [
        "Dragonsbreath Tower",
        "Wyrmsblood Forest",
        "A practical drake for Wyrmslife Crystals and Sigurd’s Mystic Spearhand teaching",
      ],
      [
        "Drake northeast of the Nameless Village",
        "Eastern Vermund",
        "A second practical Wyrmslife Crystal source",
      ],
      [
        "Seafloor Shrine",
        "Reached through the Convergence route",
        "Rothais, the Dulled Godsbane Blade, and the later final beacon",
      ],
      [
        "Moonglint Tower",
        "Agamen Volcanic Island",
        "Clash and Conclusion, the final preparation threshold, and the Legacy transition",
      ],
    ],
  ),
  makeDD2Region(
    "dd2-unmoored",
    "Unmoored World",
    "Post-game",
    "Evacuate the Unmoored World",
    "Recover the main pawn, minimize rests, and finish every settlement and beacon before the final ending trigger.",
    [7],
    [
      [
        "Seafloor Shrine Portcrystal",
        "The drained seabed",
        "Activate it early for Unmoored fast travel and Rothais/Luz’s evacuation structure",
      ],
      [
        "Forbidden Magick Research Lab",
        "Bakbattahl",
        "Dreams Apart and recovery of the main pawn",
      ],
      [
        "Flamebearer Palace beacon",
        "Outside the palace",
        "A Scholarly Pursuit and 35 Wyrmslife Crystals",
      ],
      [
        "Sacred Arbor and the Excavation Site",
        "Northern and eastern Unmoored routes",
        "Wandering Roots and Shepherd of the Pawns; prioritize them before the fog advances",
      ],
      [
        "Talos’s resting place",
        "North of Volcanic Island Camp",
        "When Wills Collide and the final beacon sequence",
      ],
    ],
  ),
  {
    id: "dd2-missables",
    navLabel: "Missable timeline",
    kicker: "Reference",
    title: "When every missable disappears",
    summary:
      "Use this as a quick deadline check while following either the full route or the regional sections.",
    icon: "flag",
    blocks: [
      dd2MissableTimeline,
      ...(dd2IntegratedLinks ? [dd2IntegratedLinks] : []),
    ],
  },
];