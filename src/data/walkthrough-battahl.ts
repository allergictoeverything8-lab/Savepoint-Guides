import type { GuideSection } from "../types";

export const battahlWalkthroughSections: GuideSection[] = [
  {
    id: "battahl-main-detailed",
    navLabel: "Battahl main",
    kicker: "Act II · Bakbattahl",
    title: "Battahl’s main story and the empress chain",
    summary:
      "The complete route from the border crossing through the Godsway investigation, plus Shadowed Prayers, A Candle in the Storm, and Crossing in Shadow with their failure states and choices.",
    icon: "map",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "Open Shadowed Prayers immediately",
        body: "When Menella’s quest becomes available, start it promptly. It is the clean entry point into A Candle in the Storm and Crossing in Shadow. Make a save before the prayer scene, and identify Herman by his tied-back hair and wounded right arm rather than relying on a left/right description.",
      },
      {
        type: "quest",
        id: "nation-lambent-flame-detailed",
        title: "Nation of the Lambent Flame",
        start:
          "Starts automatically after Feast of Deception. Captain Brant directs you toward Battahl.",
        timing:
          "No fixed timer or major dialogue branch. Before leaving Vernworth for an extended period, consider finishing Wilhelmina’s quest because it can affect Hugo’s later options.",
        reward:
          "Battahl Residence Permit; automatically leads to Flickering Shadows.",
        steps: [
          "Travel west toward Checkpoint Rest Town, either on foot or by oxcart.",
          "Cross the Battahl border. A Beastren can present the permit normally. A human can buy and equip Ibrahim’s Beastren Mask for 8,700 gold and present the appropriate permit.",
          "Alternatively, use the carriage infiltration method: store the permit first, then climb into the back of the royal carriage when it passes. A longer river or path route also exists.",
          "Continue to Bakbattahl and enter the Rockmouse’s Burrow inn.",
          "Speak with Menella to obtain the Battahl Residence Permit and finish the quest.",
        ],
        tips: [
          "The Residence Permit makes later Bakbattahl movement easier. Keep your border documents and disguise options in mind for A Veil of Gossamer Clouds.",
        ],
      },
      {
        type: "quest",
        id: "flickering-shadows-detailed",
        title: "Flickering Shadows",
        start:
          "Automatically follows Nation of the Lambent Flame.",
        timing:
          "No consequential branch or timer. This quest unlocks Trickster through Oracle Luz.",
        reward:
          "3,200 XP, 25,000 gold, and the Trickster vocation. Automatically starts Convergence.",
        steps: [
          "Enter Bakbattahl and meet the Pathfinder in the Mercantile Ward.",
          "Find Ambrosius on the northeastern Olta’Battahl Coast. He may be under attack by a griffin and other flying enemies.",
          "Collect a Small Blue Crystal Shard from the nearby shore and give it to him.",
          "Visit the Dragonforged at Bay Wayside Shrine, north of the coast, and ask about the Godsway for additional lore.",
          "Travel to the Reverent Shrine in Enoa’Battahl Forest and speak with the apparition of Oracle Luz. Her conversation unlocks Trickster.",
          "Go to Harve Village, southwest near Stormwind Cave, and speak with the Rivage Elder. If it is late, the scene advances to morning and the Seafloor Shrine rises, completing the quest.",
        ],
        tips: [
          "Luz may ask for a small payment for directional information. Pay attention to her dialogue if you are following the main objective without a marker.",
        ],
      },
      {
        type: "quest",
        id: "convergence-detailed",
        title: "Convergence",
        start:
          "Automatically follows Flickering Shadows.",
        timing:
          "No timer or documented alternate outcome. Bring light and curatives for Stormwind Cave.",
        reward:
          "4,000 XP, 15,000 gold, and the Dulled Godsbane Blade. Automatically leads to A New Godsway.",
        steps: [
          "From the Harve Village or Rivage Elder area, enter the newly opened route into Stormwind Cave.",
          "Follow the objective marker and blue glimmers generally south, fighting Saurians and Rattlers.",
          "Enter the Seafloor Shrine and descend. Drop into the large chamber to meet Rothais.",
          "Exhaust his Godsway dialogue. The choice between asking about the Godsway and expressing interest in an artifact has no documented mechanical branch.",
        ],
      },
      {
        type: "quest",
        id: "shadowed-prayers-detailed",
        title: "Shadowed Prayers",
        start:
          "Speak with Menella when her request becomes available around her introduction on the outskirts of Bakbattahl, then go to Flamebearer Palace as directed.",
        timing:
          "Time-sensitive. The identification scene allows only a few minutes. Save at an inn before attending the prayer.",
        reward:
          "Successful apprehension: 3,500 XP, 18,000 gold, and five Jasper. Enables the normal route into A Candle in the Storm.",
        steps: [
          "Pass time until morning and return to the inner Flamebearer Palace.",
          "Speak with Menella and attend Nadinia’s prayers.",
          "Identify Herman, the assassin: his hair is tied back and he has a wound on his right arm. Use those physical clues rather than a guide’s left/right wording.",
          "Grab him before the prayer ends. Menella’s increasingly urgent warnings indicate how little time remains.",
        ],
        choices: [
          {
            label: "Grab Herman in time",
            result:
              "Nadinia survives and the normal A Candle in the Storm route opens.",
          },
          {
            label: "Grab the wrong person or wait too long",
            result:
              "Nadinia is assassinated. Some guides document recovery by reviving her at Battahl Morgue with a Wakestone, but downstream locks may vary; reload if possible.",
          },
        ],
      },
      {
        type: "quest",
        id: "candle-in-storm-detailed",
        title: "A Candle in the Storm",
        start:
          "After a successful Shadowed Prayers, find Menella around Volcanic Island Camp or the hot springs.",
        timing:
          "No dependable overall day limit is documented, but it gates Crossing in Shadow. Complete it promptly.",
        reward:
          "Outcome-dependent. The best-documented result is 4,800 XP, 25,000 gold, and the Ring of Amplification.",
        steps: [
          "Return to Bakbattahl Gaol and question Herman. He normally requires a 5,000-gold bribe.",
          "Report the Coral Snakes connection to Menella at Volcanic Island Camp.",
          "Return to the gaol and tell Ashe that the empress is in your custody, supplying the false Pilgrim’s Path location. If Ashe is absent, check the tavern beside Pilgrim’s Inn.",
          "Report to Menella on Bakbattahl’s west side, then follow her to the Pilgrim’s Path empty abode.",
          "Choose whether to support Nadinia’s proposal to act as bait herself.",
          "For the best outcome, support Nadinia. When Irmhild orders you to kill the empress, swing your weapon near her without attacking Irmhild. The ruse succeeds and Irmhild is arrested.",
        ],
        choices: [
          {
            label: "Support Nadinia and stage the attack without hitting Irmhild",
            result:
              "Best-documented outcome: 4,800 XP, 25,000 gold, and the Ring of Amplification.",
          },
          {
            label: "Oppose Nadinia’s plan",
            result:
              "A substitute is used, the mastermind sees through it, and reinforcements attack. Reduced reward.",
          },
          {
            label: "Support Nadinia, then attack Irmhild",
            result:
              "Her identity is exposed, but she kills herself before a full arrest or interrogation. Reduced reward.",
          },
        ],
      },
      {
        type: "quest",
        id: "crossing-in-shadow-detailed",
        title: "Crossing in Shadow",
        start:
          "Requires A Candle in the Storm and ownership of the Vernworth house. Enter your house at night after those conditions are met.",
        timing:
          "Night-triggered. Incorrect handling of the street encounters can expose the party and fail the quest.",
        reward: "4,000 XP and 20,000 gold.",
        steps: [
          "Speak to Vera and agree to help escort Nadinia through Vernworth without exposing her identity.",
          "Follow Vera and Nadinia through the city.",
          "At the medicine scene, speak to Philbert and provide 1,000 gold. This is the guide-recommended safe interaction.",
          "When a man pursued by a soldier asks for assistance, refuse to help him.",
          "Continue behind Vera and Nadinia to Rose Chateau Bordelrie to complete the escort.",
        ],
        tips: [
          "If the quest does not trigger, verify that you own the house, completed the correct Candle in the Storm route, and are entering at night.",
        ],
      },
      {
        type: "links",
        title: "Battahl main-story references",
        items: [
          {
            label: "Fextralife — Nation of the Lambent Flame",
            url: "https://dragonsdogma2.wiki.fextralife.com/Nation_of_the_Lambent_Flame",
          },
          {
            label: "Fextralife — Shadowed Prayers",
            url: "https://dragonsdogma2.wiki.fextralife.com/Shadowed_Prayers",
          },
          {
            label: "PowerPyx — A Candle in the Storm",
            url: "https://www.powerpyx.com/dragons-dogma-2-a-candle-in-the-storm-walkthrough/",
          },
          {
            label: "Game8 — Crossing in Shadow",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Crossing-in-Shadow",
          },
        ],
      },
    ],
  },
  {
    id: "battahl-side-detailed",
    navLabel: "Battahl side quests",
    kicker: "Act II · Bakbattahl",
    title: "Duels, prisoners, poison, and ambition",
    summary:
      "The detailed routes for Welcome to Battahl, Raghnall’s questline, Hugo’s branching rescue, Jarle’s experiments, and Isaac’s dangerous book.",
    icon: "sword",
    blocks: [
      {
        type: "quest",
        id: "welcome-battahl-detailed",
        title: "Welcome to Battahl",
        start:
          "Automatically activates the first time you walk through the Wanderer’s Haven area of central Bakbattahl, near the oxcart station.",
        timing:
          "Not time-sensitive. Required before Tensions on the Highroad. Keep the Fruit Wine reward for crafting Newt Liqueur later.",
        reward:
          "Outcome-dependent: 2,800 XP, up to 13,500 gold, and Fruit Wine.",
        steps: [
          "Roger objects to your presence and forces a three-against-one fight. Your pawns cannot assist.",
          "Win the original brawl if possible, or continue through the alternative duel sequence if Raghnall intervenes.",
        ],
        choices: [
          {
            label: "Win the original three-against-one brawl",
            result: "2,800 XP, 13,500 gold, and Fruit Wine.",
          },
          {
            label: "Win the one-on-one duel after Raghnall intervenes",
            result: "2,800 XP, 8,500 gold, and Fruit Wine.",
          },
          {
            label: "Continue losing until Raghnall concedes",
            result:
              "2,800 XP and a 3,000-gold loss. The quest still advances.",
          },
        ],
      },
      {
        type: "quest",
        id: "tensions-highroad-detailed",
        title: "Tensions on the Highroad",
        start:
          "Complete Welcome to Battahl, return to Vernworth, and find Simon near the northern gate, fountain, or oxcart area.",
        timing:
          "No overall timer is documented, but it must be completed before Raghnall can appear in Clash and Conclusion.",
        reward: "4,000 XP and 12,000 gold.",
        steps: [
          "Accept the escort request and take the letter to the marked rendezvous north or northeast of Checkpoint Rest Town.",
          "When Raghnall challenges the escort, choose whether to support him or Simon’s soldiers. The choice does not materially change the listed route or reward.",
          "Pursue Raghnall and Augustin into Guerco Cavern.",
          "After falling through the floor and being separated from your pawns, take the left or forward route to Raghnall and help him fight the Saurians.",
          "Camp with him, then leave through the opposite exit the following day.",
        ],
        tips: [
          "Supporting Raghnall is recommended for better disposition and the later tower encounter, even though the immediate route is similar.",
        ],
      },
      {
        type: "quest",
        id: "clash-conclusion-detailed",
        title: "Clash and Conclusion",
        start:
          "During The Guardian Gigantus, climb Moonglint Tower after completing Tensions on the Highroad. Raghnall appears automatically.",
        timing:
          "Do not begin Legacy before resolving this. The encounter is canceled by later story progression.",
        reward:
          "Kill/flee outcomes and nonlethal rewards differ. The nonlethal route is associated with The Exalted, 20,000 gold, and the Moonglint Key.",
        steps: [
          "Fight Raghnall alone; your pawns will not intervene.",
          "For the nonlethal resolution, repeatedly grapple, lift, or pin him without depleting his health until the yielding scene.",
          "For a conventional kill, defeat him normally or knock him from the tower. He can subsequently be revived with a Wakestone, although the usefulness of doing so is disputed.",
        ],
        choices: [
          {
            label: "Defeat or throw Raghnall from the tower",
            result:
              "Listed conventional reward is 7,600 XP and 15,000 gold.",
          },
          {
            label: "Repeatedly grapple or pin him until he yields",
            result:
              "Nonlethal resolution associated with The Exalted, 20,000 gold, and the Moonglint Key.",
          },
        ],
        tips: [
          "Do not assume throwing him from the tower counts as sparing him. Repeated grappling or pinning is the clearer nonlethal method.",
        ],
      },
      {
        type: "quest",
        id: "mercy-among-thieves-detailed",
        title: "Mercy Among Thieves",
        start:
          "After you can pass the Battahl border, give Toumi near Checkpoint Rest Town’s gate food twice—not rotten food—then question the men near the oxcart station and accept Lyssandro’s request.",
        timing:
          "Not time-limited. Required for Hugo’s follow-up, Off the Pilfered Path.",
        reward: "4,000 XP and 8,000 gold.",
        steps: [
          "Ask travelers and NPCs about the Coral Snakes if you want help locating their hideout.",
          "Search south of Checkpoint Rest Town.",
          "Follow the fleeing bandit southwest into the cavern hideout.",
          "Fight through the bandits, assisted by soldiers. The leader escapes; Hugo and Brefft are taken to Bakbattahl Gaol.",
        ],
        tips: [
          "Guides summarize the opening differently, but the Toumi/food sequence is the most explicit documented trigger.",
        ],
      },
      {
        type: "quest",
        id: "off-pilfered-path-detailed",
        title: "Off the Pilfered Path",
        start:
          "Speak with Ekratt at Bakbattahl Gaol after Mercy Among Thieves. For the full route, also complete Tolled to Rest and Shadowed Prayers so the relevant prisoners are present, especially Brefft.",
        timing:
          "The vengeance route is effectively timed: if Hugo learns the truth, go immediately to the Ancient Battleground. Waiting a day or two can result in Hugo and Lanzo being found dead.",
        reward:
          "Full route with a job: 4,500 XP, 7,000 gold, White-Leather Kerchief, and Frosted Edges.",
        steps: [
          "Prepare a job option first. Complete Every Rose Has Its Thorn with Wilhelmina free, unlocking the Rose Chateau option, or complete Short-Sighted Ambition with the real grimoire, leaving Isaac’s Wares available.",
          "Speak to Brefft in the cell beside Hugo to learn about Hugo’s parents and the Ancient Battleground. Herman’s information is optional.",
          "Choose the peaceful release route if you want the safer sequence: do not tell Hugo Brefft’s story. Learn about Ekratt’s bribery route instead.",
          "For peaceful release, pay 1,000 gold, return after a day, pay 2,500 gold, return after another day, and finally pay 5,000 gold.",
          "When Hugo is released, offer him one of the unlocked jobs.",
          "For the vengeance route, tell Hugo what Brefft said. He escapes and kills Brefft, so go immediately to the Ancient Battleground.",
          "On the vengeance route, kill Lanzo and his bandits before Hugo and Lanzo kill each other. Then tell Hugo he can live honestly and recommend an unlocked workplace.",
        ],
        choices: [
          {
            label: "Bribe Ekratt and release Hugo peacefully",
            result:
              "Safer, slower route. Offer a job for the full reward and workplace epilogue.",
          },
          {
            label: "Tell Hugo Brefft’s story and pursue vengeance",
            result:
              "Starts an urgent race to the Ancient Battleground. Hugo and Lanzo can die if you delay.",
          },
          {
            label: "Release Hugo without arranging a job",
            result:
              "Produces a lesser outcome with no workplace epilogue or bonus.",
          },
        ],
        tips: [
          "This quest is frequently reported as buggy. Save at an inn first, and avoid using a cell key because it can provoke the guards and get Hugo killed.",
        ],
      },
      {
        type: "quest",
        id: "poisonous-proposal-detailed",
        title: "A Poisonous Proposal",
        start:
          "After Nation of the Lambent Flame, enter the downstairs portion of Jarle’s Home, across from Rockmouse’s Burrow, and speak with Jarle.",
        timing:
          "Jarle can die during the experiment or journey home. Bring Wakestones and do not let your pawns remove the debilitations too early.",
        reward:
          "Best outcome: 5,000 XP, 19,000 gold, and the Ring of Purification.",
        steps: [
          "Let an Asp poison you. Have your pawns wait so they do not kill it or remove the condition before Jarle examines you.",
          "Return to Jarle, then repeat the process with a Venin Harpy. Harpies are daytime encounters.",
          "Meet Jarle for the Chimera experiment and bring Wakestones.",
          "Let the Chimera’s snake component poison Jarle. Avoid killing the Chimera before that happens; carrying or positioning Jarle near the venom can help.",
          "Follow Jarle home rather than lingering to finish the monster. If he dies en route, revive him promptly.",
        ],
        tips: [
          "Killing the Chimera too early can leave the quest incomplete until story progression ends it. Jarle’s survival is the real objective.",
        ],
      },
      {
        type: "quest",
        id: "short-sighted-ambition-detailed",
        title: "Short-Sighted Ambition",
        start:
          "After reaching Bakbattahl, buy anything at Isaac’s Wares and watch the mistaken-item scene.",
        timing:
          "No fixed timer is documented. Several steps require waiting days, so start it alongside other Bakbattahl activities.",
        reward:
          "Forged-grimoire route: 3,000 XP and 16,000 gold. Genuine-grimoire route changes the family outcome and provides the Ring of Disfavor instead.",
        steps: [
          "Bring Isaac a Ripened Quince. Obtain a quince and let it ripen for roughly three days, or find one already ripened.",
          "Return after several more days. Isaac asks for On the Transference of Souls 2.",
          "Buy the genuine volume from Ibrahim in Checkpoint Rest Town for 2,000 gold.",
          "Speak with Esmerelda, who asks you to stop Isaac.",
          "Choose whether to deliver the genuine book or pay Ibrahim 2,400 gold for a forgery. The forgery takes about two days and is titled On the Transit of Souls 2.",
        ],
        choices: [
          {
            label: "Deliver the forged grimoire",
            result:
              "Isaac’s family survives. Reward: 3,000 XP and 16,000 gold.",
          },
          {
            label: "Deliver the genuine grimoire",
            result:
              "Isaac’s wife and daughter die, and he abandons the shop. You receive 3,000 XP and can loot the Ring of Disfavor from Esmerelda’s remains. This also opens the Isaac’s Wares job option for Hugo.",
          },
        ],
      },
      {
        type: "links",
        title: "Battahl side-quest references",
        items: [
          {
            label: "Fextralife — Welcome to Battahl",
            url: "https://dragonsdogma2.wiki.fextralife.com/Welcome_to_Battahl",
          },
          {
            label: "IGN — Off the Pilfered Path",
            url: "https://www.ign.com/wikis/dragons-dogma-2/Off_the_Pilfered_Path",
          },
          {
            label: "Fextralife — A Poisonous Proposal",
            url: "https://dragonsdogma2.wiki.fextralife.com/A_Poisonous_Proposal",
          },
          {
            label: "Fextralife — Short-Sighted Ambition",
            url: "https://dragonsdogma2.wiki.fextralife.com/Short-Sighted_Ambition",
          },
        ],
      },
    ],
  },
  {
    id: "island-arbor-detailed",
    navLabel: "Island & Sacred Arbor",
    kicker: "Act II–III · Regional unlocks",
    title: "Volcanic Island, the elven questline, and the Regalia Sword",
    summary:
      "Exact routes for Magick Archer and Warfarer, the two Akakios deliveries, the Arborheart cure, and the dwarven forge chain that connects Sacred Arbor to Battahl.",
    icon: "gem",
    blocks: [
      {
        type: "quest",
        id: "twixt-rock-hard-place-detailed",
        title: "‘Twixt a Rock and a Hard Place",
        start:
          "Speak with Akakios in Bakbattahl’s Mercantile Ward after reaching the city. Delivering the second letter requires access to Agamen Volcanic Island.",
        timing:
          "No timer or branching outcome is documented. Both Akakios and Ernesto can die in the open world; check Battahl Morgue and use a Wakestone if necessary.",
        reward:
          "2,500 XP, 20,000 gold, and a Ferrystone.",
        steps: [
          "Take Akakios’s Letter of Request to Ernesto at Volcanic Island Camp.",
          "Ernesto asks you to deliver another letter to Barbas.",
          "Find Barbas at the Agamen Ruins or Excavation Site, east of the camp, and hand over the letter.",
        ],
      },
      {
        type: "quest",
        id: "put-spring-step-detailed",
        title: "Put a Spring in Thy Step",
        start:
          "While taking the southern route into Agamen Volcanic Island through Drabnir’s Grotto, encounter Gautstafr on the road west of Volcanic Island Camp.",
        timing:
          "No fixed timer is documented. The practical danger is losing Gautstafr during the escort.",
        reward:
          "4,800 XP, 23,000 gold, Laurel Circlet, and the Magick Archer vocation. Cliodhna also teaches Martyr’s Bolt.",
        steps: [
          "Give Gautstafr three wildflowers or herbs; many common herb types qualify.",
          "Visit Windwalker’s Home and speak with Gautstafr and Cliodhna.",
          "Offer to escort Gautstafr to Geyser Hamlet.",
          "Protect him along the route past Magma Scales, Hobgoblins, and potentially a Stone Golem. He walks slowly, so do not simply sprint to the destination.",
          "Carrying him can bypass some danger, although you may need to put him down to fight.",
          "Reach the hot spring and speak with Cliodhna. Speak to her again for Spellbow’s Paradox, which teaches Martyr’s Bolt.",
        ],
        tips: [
          "Gautstafr subsequently provides equipment and Dwarven enhancement services, making this quest useful even if you do not immediately play Magick Archer.",
        ],
      },
      {
        type: "quest",
        id: "sotted-sage-detailed",
        title: "The Sotted Sage",
        start:
          "Reach Geyser Hamlet or the Volcanic Island Camp hot-spring area and approach Lamond near the reception area.",
        timing:
          "No timer or branching outcome. Bring three Newt Liqueurs in total.",
        reward:
          "Warfarer vocation and Grandmaster’s Path, which teaches Rearmament. Also lists a small XP and gold reward.",
        steps: [
          "Give Lamond the first Newt Liqueur. He gives you a Rotten Soft-Boiled Egg.",
          "Give him the second and third bottles. After the third, he grants Warfarer.",
          "Speak to Lamond once more to receive Grandmaster’s Path and learn Rearmament.",
        ],
        tips: [
          "Newt Liqueur can be crafted from Saurian Tail plus Fruit Wine, found inside Windwalker’s Home during Put a Spring in Thy Step, or bought from Higgs’s Tavern Stand for 5,000 gold each.",
          "Humans generally need the Beastren Mask for the tavern vendor. Moving a sack into the fenced area serves as the entry signal; rest to reset the area if sacks fail to spawn.",
        ],
      },
      {
        type: "quest",
        id: "ailing-arborheart-detailed",
        title: "The Ailing Arborheart",
        start:
          "Complete Gift of the Bow and A Trial of Archery, saving Doireann. Then speak with her at the Arborheart.",
        timing:
          "No overall timer is documented. If Sara is preoccupied with the Regalia Sword, finish Steeled Resolve, Blazing Forge before advancing this quest.",
        reward:
          "1,600 XP and no gold; automatically begins Out of the Forest, Into the Forge.",
        steps: [
          "Learn that gwyfencha is the substance needed to heal the tree.",
          "Translate the term by speaking with Glyndwr at Mountain Ruins, using a Woodland Wordsmith pawn, or following the longer alternative through Gautstafr after Put a Spring in Thy Step.",
          "The translation is Scalecinder.",
          "Travel to Brokkr’s Smithy in Bakbattahl and speak with Sara. She explains that Brokkr may part with it in exchange for the elven dish nutriabh.",
        ],
        tips: [
          "Do not leave this quest until the Unmoored World. Sacred Arbor’s later evacuation is easier when the elf questline is complete.",
        ],
      },
      {
        type: "quest",
        id: "out-forest-forge-detailed",
        title: "Out of the Forest, Into the Forge",
        start:
          "Automatically follows The Ailing Arborheart.",
        timing:
          "The clearly documented limit is the short Scalecinder collection window, not a reliable overall day deadline. Move quickly once collection begins.",
        reward:
          "13,000 gold and the Warbler Capelet.",
        steps: [
          "Return to Doireann at Sacred Arbor.",
          "Supply a rotten apple and a rotten fish. Fresh versions can be carried while resting for several days. Avoid Stasis and pawns that automatically combine ingredients if you are deliberately spoiling food.",
          "Doireann prepares nutriabh and gives you a Ferrystone.",
          "Escort her to Brokkr’s Smithy and deliver the dish to Sara.",
          "Follow Sara out of Bakbattahl to Stragglers’ Cave or the scalecinder dumping area.",
          "Gather the green Scalecinder piles inside, then tell Sara you are finished. Move ahead promptly to collect all six piles before time expires.",
        ],
      },
      {
        type: "quest",
        id: "dulled-steel-cold-forge-detailed",
        title: "Dulled Steel, Cold Forge",
        start:
          "After Seat of the Sovran, enter Vernworth Castle’s courtyard and speak with Roman; nighttime may help trigger his approach. Finishing requires Battahl access.",
        timing:
          "No overall timer is documented. This is the first half of the Regalia Sword chain.",
        reward: "2,800 XP and 12,000 gold.",
        steps: [
          "Accept the Dulled Regalia Sword from Roman.",
          "Ask Vernworth’s armorer for direction, then take the sword to Brokkr’s Smithy in Bakbattahl.",
          "Brokkr refuses. After he leaves, speak with Sara, who agrees to attempt the repair.",
          "Collect at least 15 Glimmercoal in Digger’s Ruins, southwest of Bakbattahl. Turn your lantern off to spot the green-glowing deposits and watch for Slimes and Goblins.",
          "Deliver the Glimmercoal to Sara and allow her to take the sword. The sword is not restored yet; this completes only the first quest.",
        ],
        tips: [
          "You can initially refuse Sara’s help, but that leaves you searching for another smith. There is no advantage to doing so on the standard route.",
        ],
      },
      {
        type: "quest",
        id: "steeled-resolve-detailed",
        title: "Steeled Resolve, Blazing Forge",
        start:
          "Begins at Brokkr’s Smithy immediately after Dulled Steel, Cold Forge. Speak with Brokkr and Sara as prompted.",
        timing:
          "Several stages require waiting, and the final escort must be completed before the Blazehammer cools. Clear the cave before speaking to Sara at the forge.",
        reward:
          "Returning the original sword: 6,000 XP and 35,000 gold, plus Sara’s Dwarven smithing services.",
        steps: [
          "Leave the area and pass time—roughly two days per progress check works—then return to Sara.",
          "Leave and wait again, then return and speak with Brokkr to learn that Sara has gone to Mountain Base Cave on Agamen Volcanic Island.",
          "Clear enemies along the cave route before speaking to Sara at the natural forge.",
          "Escort Sara back to the cave entrance before the Blazehammer cools. Taking too long forces another forging attempt.",
          "Return to Brokkr’s Smithy for the Restored Regalia Sword.",
          "Deliver it to Roman in Vernworth Castle’s garden.",
        ],
        choices: [
          {
            label: "Return the genuine restored sword",
            result:
              "Best-documented reward: 6,000 XP and 35,000 gold.",
          },
          {
            label: "Sell the genuine sword and deliver a forgery",
            result:
              "A forgery can be made at Ibrahim’s for 7,000 gold and the real sword sold for 18,000, but Roman pays less for the forgery. This route is not the profitable choice.",
          },
        ],
        tips: [
          "Sara’s Dwarven enhancements improve knockdown-related equipment properties. Completing this chain also frees her to advance The Ailing Arborheart.",
        ],
      },
      {
        type: "quest",
        id: "phantom-oxcart-detailed",
        title: "The Phantom Oxcart",
        start:
          "After Nation of the Lambent Flame, return to Vernworth and overhear Guerrero and Dagras discussing the oxcart at the West Vernworth Oxcart Station.",
        timing:
          "Night is required, but there is no hourglass. Completing A New Godsway is documented as canceling the quest.",
        reward:
          "Guides list 4,000 XP, the Ring of Momentum, and 14,500 gold for the maximum package. Releasing Navil adds a 5,000-gold bribe.",
        steps: [
          "At night, go to the marked roadside intersection outside Vernworth and observe Navil and Mansenn.",
          "Let the cart leave before approaching. Chasing Navil too early or letting Mansenn see you repeatedly can make later infiltration harder.",
          "Catch or grab Navil and obtain the Merchant’s Document. Accept 5,000 gold and release him for maximum gold, or escort him to jail; the main quest continues either way.",
          "Bring the document to Captain Brant at the Stardrop Inn at night.",
          "On another night, return to the cart for the recommended pawn-disguise route. Tell your pawns to wait away from the road.",
          "Remove weapons, armor, cloak, and accessories. Walk rather than sprint toward Mansenn—approaching from behind is safest—and ask to board.",
          "During the goblin ambush, fight only with unarmed attacks. Do not equip gear, use weapon skills, or issue pawn commands.",
          "At Checkpoint Rest Town, allow the guards to abuse you without retaliating.",
          "At the Flamebearer Palace Spellseal Door in Bakbattahl, the disguise is exposed. Re-equip everything and defeat the guards.",
          "Obtain the Labor Requisition Orders and deliver them to Brant at the Stardrop Inn at night.",
        ],
        tips: [
          "Riding inside while disguised unlocks the Are We There Yet? achievement. Following the cart is an alternative, but the disguise route is better documented.",
        ],
      },
      {
        type: "links",
        title: "Island and Arbor references",
        items: [
          {
            label: "Game8 — Put a Spring in Thy Step",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Put-a-Spring-in-Thy-Step",
          },
          {
            label: "Game8 — The Sotted Sage",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/The-Sotted-Sage",
          },
          {
            label: "Fextralife — The Ailing Arborheart",
            url: "https://dragonsdogma2.wiki.fextralife.com/The_Ailing_Arborheart",
          },
          {
            label: "PowerPyx — Steeled Resolve, Blazing Forge",
            url: "https://www.powerpyx.com/dragons-dogma-2-steeled-resolve-blazing-forge-walkthrough/",
          },
          {
            label: "Game8 — The Phantom Oxcart",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448921",
          },
        ],
      },
    ],
  },
];