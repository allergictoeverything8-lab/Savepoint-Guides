import type { GuideSection } from "../types";

export const endgameWalkthroughSections: GuideSection[] = [
  {
    id: "builds-detailed",
    navLabel: "Builds & maisters",
    kicker: "Power planning",
    title: "Vocations, skills, augments, and maister teachings",
    summary:
      "When to switch, what to buy first, how to make the main pawn useful without micromanaging, and where every vocation’s important teaching comes from.",
    icon: "sword",
    blocks: [
      {
        type: "prose",
        title: "The build rule that matters",
        body: [
          "Character level and vocation rank are separate. Character level comes from XP and drives your stats. Vocation rank is advanced with Discipline Points and unlocks that vocation’s skills and augments. Weapon skills remain tied to a compatible vocation and weapon, while unlocked augments can be equipped across vocations.",
          "Do not buy every weapon skill just because it is available. Buy the core skills for your current role, then invest in augments that remain useful after a switch. Later updates allow more weapon-skill slots than the launch version; on a four-slot setup, use the first four priorities below and swap the flex skills situationally.",
        ],
      },
      {
        type: "table",
        title: "Recommended power curve",
        columns: ["Stage", "Arisen", "Main pawn", "Why"],
        rows: [
          [
            "Borderwatch to Vernworth",
            "Thief",
            "Mage",
            "Thief has excellent mobility and early damage; Mage supplies healing, cleansing, boons, and elemental coverage.",
          ],
          [
            "After Readvent of Calamity",
            "Unlock Mystic Spearhand; switch when you can afford its core skills",
            "Mage",
            "Mystic Spearhand combines mobility, party protection, and strong large-enemy pressure.",
          ],
          [
            "Battahl and beyond",
            "Mystic Spearhand, or Magick Archer/Warrior if you prefer those styles",
            "Mage unless another reliable healer is in the party",
            "Sorcerer is powerful but does not replace Mage healing. A damage-only party is much less forgiving.",
          ],
          [
            "Endgame / NG+",
            "Warfarer is an optional flexible victory lap",
            "Mage, Sorcerer with a backup healer, or a specialized support build",
            "Warfarer can use every weapon type and compatible skills, but is Discipline-intensive and not a required power spike.",
          ],
        ],
      },
      {
        type: "table",
        title: "Thief priority",
        columns: ["Priority", "Choice", "Purpose"],
        rows: [
          ["1", "Skull Splitter", "Reliable multi-hit damage, especially from above or against large enemies."],
          ["2", "Draw and Quarter", "High weak-point damage and a safe disengage while clinging."],
          ["3", "Concussive Leap", "Mobility, positioning, and access to weak points."],
          ["4", "Implicate", "Grounds smaller or aerial enemies and capitalizes on staggered large enemies."],
          ["Flex", "Formless Feint or Blades of the Pyre", "Stamina-based defense or high burst from the Thief maisters."],
          ["Augments", "Endurance, Exaltation, Lethality, Ambuscade, Subtlety, Verve", "Stamina first, then weak-point/opening damage. Add Mettle or Vitality while learning."],
        ],
      },
      {
        type: "prose",
        title: "How to play Thief",
        body: [
          "Unlock Twin Fangs for real climbing and downed-enemy follow-up damage, Bump and Lift for passive theft, and Controlled Fall for recovery. Let a frontline pawn or stagger effect create an opening. Implicate smaller enemies, or climb a large enemy and use Draw and Quarter on its weak point. Skull Splitter is strongest when you can safely attack from above.",
          "Cutting Wind is a useful group-clear swap, Powder Blast helps with stagger setup, Plunder supports theft, and Shadow Veil supports stealth. Treat these as situational tools rather than permanent slots.",
        ],
      },
      {
        type: "table",
        title: "Mystic Spearhand priority",
        columns: ["Priority", "Choice", "Purpose"],
        rows: [
          ["Core", "Twein Cut, Magike Cut, Winding Cut", "Normal attacks and Winding Cut supply much of the practical damage."],
          ["1", "Mirour Shelde", "Party-protecting barrier; maintain it as much as practical."],
          ["2", "Ravinour’s Hond", "Stamina recovery and close-range pressure; central to the rotation."],
          ["3", "Dragoun’s Foin", "Gap close and engagement."],
          ["4", "Skiedragoun’s Feste", "Evasive repositioning."],
          ["Flex", "Seching Storm or Wild Furie", "Homing-blade pressure or burst while stamina permits."],
          ["Augments", "Endurance, Exaltation, Zeal, Dominance, Lethality, Voracity", "Stamina capacity and recovery first, then knockdown, weak-point damage, and sustain."],
        ],
      },
      {
        type: "prose",
        title: "How to play Mystic Spearhand",
        body: [
          "Apply Mirour Shelde, close with Dragoun’s Foin, and use normal or Winding Cut strings with Seching Storm. Use Ravinour’s Hond before exhaustion, reposition, and refresh the shield. Treat the vocation as a mobile hybrid rather than a stationary Warrior.",
        ],
      },
      {
        type: "table",
        title: "Mage main pawn support setup",
        columns: ["Slot", "Recommendation", "Reason"],
        rows: [
          ["1", "High Palladium", "Reduces incoming pressure with party protection."],
          ["2", "High Anodyne", "Reliable healing for the player and party."],
          ["3", "High Halidom", "Cleansing and support coverage."],
          ["4", "Fire, Ice, or Lightning Boon/Affinity", "Choose the element that helps the party and exploits current enemies."],
          ["Flex", "Argent Succor, Celestial Paean, Celerity, or attack magic", "Adjust for focused healing, party support, travel, or additional damage when support is covered."],
          ["Augments", "Perpetuation, Exaltation, Endurance, Subtlety, Apotropaism or Mettle", "Longer-lasting support, stamina, lower enemy focus, and survivability."],
          ["Behavior", "Kindhearted inclination and Chirurgeon specialization", "A practical support-oriented starting point; use Help to request useful pre-casting."],
        ],
      },
      {
        type: "table",
        title: "Every vocation unlock and maister",
        columns: ["Vocation", "Unlock", "Maister and teaching"],
        rows: [
          [
            "Fighter",
            "Starter",
            "Lennart in Melve: progress his and Melve’s assistance chain through Scaly Invaders and the dragon-defense sequence for Riotous Fury.",
          ],
          [
            "Archer",
            "Starter",
            "Taliesin in Sacred Arbor: progress Glyndwr’s Gift of the Bow questline for Heavenly Shot.",
          ],
          [
            "Mage",
            "Starter",
            "Eini north of Melve: complete Spellbound and resolve Trysha’s rampage for Celestial Paean.",
          ],
          [
            "Thief",
            "Starter",
            "Flaude in the Old Noble Manor teaches Blades of the Pyre; Srail in Nameless Village Depths teaches Formless Feint.",
          ],
          [
            "Warrior",
            "Vocation Frustration: bring Klaus the greatsword and archistaff from Trevo Mine.",
            "Beren, after his questline and relocation toward Battahl: complete his quests and visit him for Arc of Might.",
          ],
          [
            "Sorcerer",
            "The same Vocation Frustration quest.",
            "Trysha teaches Meteoron after Spellbound; Myrddin in Checkpoint Rest Town teaches Maelstrom through The Sorcerer’s Appraisal.",
          ],
          [
            "Mystic Spearhand",
            "Ask Sigurd about his fighting style after Readvent of Calamity; alternatively find him at Dragonsbreath Tower.",
            "Sigurd at Dragonsbreath Tower/Harve: defeat the tower drake for Wild Furie.",
          ],
          [
            "Trickster",
            "Pay Luz at Reverent Shrine or progress through Flickering Shadows.",
            "Luz at Reverent Shrine: reach Trickster rank 2 and find her real body in the ladder or upper area for Dragon’s Delusion.",
          ],
          [
            "Magick Archer",
            "Complete Put a Spring in Thy Step west of Volcanic Island Camp.",
            "Cliodhna at Geyser Hamlet: Martyr’s Bolt.",
          ],
          [
            "Warfarer",
            "Complete The Sotted Sage by giving Lamond three Newt Liqueurs.",
            "Lamond at Volcanic Island Camp/Geyser Hamlet: speak again for Rearmament.",
          ],
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "A note on build patches",
        body: "Skill slots, augments, and difficulty options have changed across updates. Use the priority lists as a framework rather than assuming an old four-slot screenshot describes your current version.",
      },
      {
        type: "links",
        title: "Build and vocation references",
        items: [
          {
            label: "Game8 — Thief builds",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Thief",
          },
          {
            label: "Game8 — Mystic Spearhand builds",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Mystic-Spearhand",
          },
          {
            label: "GamerGuides — Support Mage",
            url: "https://www.gamerguides.com/dragons-dogma-2/guide/vocations/mage/supportive-mage-build",
          },
          {
            label: "Game8 — Maister locations",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/447698",
          },
        ],
      },
    ],
  },
  {
    id: "sphinx-detailed",
    navLabel: "Sphinx",
    kicker: "A Game of Wits",
    title: "All ten Sphinx riddles, routes, and rewards",
    summary:
      "Preparation, both shrine routes, every riddle solution, the variable statue count, and the correct way to defeat the Sphinx without sacrificing the Eternal Wakestone.",
    icon: "gem",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "The two rules that prevent disaster",
        body: "Do not attack the Sphinx before all ten riddles are complete. After the final riddle, attack promptly before she leaves, then use the Key of Sagacity on the large chest. Make a save before the finale and do not waste the Unmaking Arrow before combat is active.",
      },
      {
        type: "prose",
        title: "Preparation",
        body: [
          "Bring two portable Portcrystals if possible, several Ferrystones or the reusable travel item from your version, camping supplies, and a bow-capable Archer or Warfarer for the finale. Note where you collected your first Seeker’s Token for the Rumination riddle.",
          "For Wisdom, recruit a pawn whose Moniker is SphinxParent, SphinxFather, or SphinxMother. Harve Village’s Riftstone of Fellowship is a convenient place to look. Check the Moniker field rather than assuming a similar display name works.",
        ],
      },
      {
        type: "steps",
        title: "Routes to the shrines",
        items: [
          {
            title: "Mountain Shrine via the Ancient Battleground",
            body: "Go north of Checkpoint Rest Town to the Ancient Battleground. Work through the rear or upper castle area into Worldsend Cavern, exit past the golem side, and follow the stairs or path to Mountain Shrine. This longer route connects naturally with Tolled to Rest.",
          },
          {
            title: "Mountain Shrine via the Misty Marshes",
            body: "Navigate toward the Abandoned Home in the Misty Marshes, continue north, climb toward Guerco Mountain Road, and follow the road, campsite, and pillar landmarks to the shrine. Place or activate a Portcrystal before starting.",
          },
          {
            title: "Frontier Shrine after five riddles",
            body: "From Checkpoint Rest Town, descend to the river beneath or near the main bridge and follow it west into the cavern. Climb the rubble on the right, continue past the fallen-log area and wooden bridge, pass the campsite and enemy encounters, and continue through the misty ruins to Frontier Shrine.",
          },
        ],
      },
      {
        type: "table",
        title: "All ten riddles",
        columns: ["Riddle", "Solution", "Reward"],
        rows: [
          [
            "Eyes",
            "Enter the opened ruin. The Sealing Phial chest is immediately above or behind the entrance doorway, not deep inside. Retrieve it and present it.",
            "Wakestone",
          ],
          [
            "Madness",
            "Put your main pawn on the pedestal and speak to the Sphinx. This is more predictable than guessing an NPC’s affinity.",
            "Portcrystal",
          ],
          [
            "Wisdom",
            "Place a pawn with the SphinxParent, SphinxFather, or SphinxMother Moniker on the pedestal and talk to her.",
            "1,200 Rift Crystals",
          ],
          [
            "Conviction",
            "Offer an accepted item. You get it back, and the reward chest supplies another copy. A Portcrystal is a common choice; do not experiment with unique quest items.",
            "Duplicate of the submitted item",
          ],
          [
            "Rumination",
            "Return to where you collected your first Seeker’s Token, collect the Finder’s Token, and return within seven in-game days. Retrieve anything left at Mountain Shrine before the final turn-in.",
            "Three Ferrystones",
          ],
          [
            "Reunion",
            "Find the Sphinx at Frontier Shrine.",
            "100,000 gold",
          ],
          [
            "Differentiation",
            "Bring the shown twin. Dante is on Checkpoint Rest Town’s Vermund side; Vergil is on the Battahl side. Carry him and use a Ferrystone to return.",
            "Whimsical Daydream",
          ],
          [
            "Futility",
            "Instead of transporting the fragile amphora, carry Maurits from Mural Byway in Bakbattahl, Ferrystone to Frontier Shrine, and place him near the amphora.",
            "Eternal Bond",
          ],
          [
            "Recollection",
            "Place the correct number of statues fully on the central dais. The answer is the number of riddles already credited, including Reunion. Count opened reward chests as a cross-check.",
            "Unmaking Arrow",
          ],
          [
            "Contest",
            "Equip the Ring of Derision and defeat the summoned opponent. Stagger or grab it and throw it from the arena or cliff for the easy solution. Unequip the ring afterward.",
            "Ring of Ambition",
          ],
        ],
      },
      {
        type: "table",
        title: "Recollection statue count",
        columns: ["When Recollection appears", "Statues on the dais"],
        rows: [
          ["Immediately after Reunion, before another Frontier riddle", "6"],
          ["After one additional Frontier riddle", "7"],
          ["After two additional Frontier riddles", "8"],
          ["After three additional Frontier riddles", "9"],
        ],
      },
      {
        type: "quest",
        id: "sphinx-finale-detailed",
        title: "Defeat the Sphinx and claim the Eternal Wakestone",
        start:
          "Finish all ten riddles, then attack before she departs. Switch to Archer or Warfarer first.",
        timing:
          "The arrow is consumed and its use is effectively committed by saving. A miss or premature shot can cost the easy kill.",
        reward:
          "Key of Sagacity, which opens the large chest containing the one-use Eternal Wakestone, plus additional gold and drops.",
        steps: [
          "Complete the final reward conversation and attack promptly to initiate the boss fight.",
          "Weaken her until the arrow-ready phase. Guides describe the cue as the necklace glowing purple or roughly half health; do not fire before combat has properly started.",
          "Fire the Unmaking Arrow during that phase. A conventional kill is possible by attacking the lion or bird body portions, but it is much slower.",
          "Collect the Key of Sagacity and use it on the largest chest behind her to obtain the Eternal Wakestone.",
        ],
        tips: [
          "The Eternal Wakestone is one-use despite its name. It revives multiple NPCs in an area and is best saved for a mass-casualty event such as terminal Dragonsplague in a town.",
          "Finish the entire quest before the A New Godsway turn-in. Guide descriptions of the exact cancellation point vary, so earlier is safer.",
        ],
      },
      {
        type: "links",
        title: "Sphinx references",
        items: [
          {
            label: "Rock Paper Shotgun — All Sphinx riddles",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-sphinx-riddle-solutions",
          },
          {
            label: "Game8 — Sphinx locations and solutions",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448793",
          },
          {
            label: "Game8 — Should you kill the Sphinx?",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/449768",
          },
          {
            label: "VGC — Sphinx guide",
            url: "https://www.videogameschronicle.com/guide/dragons-dogma-2-sphinx-location-riddles/",
          },
        ],
      },
    ],
  },
  {
    id: "godsway-legacy-detailed",
    navLabel: "Godsway & endings",
    kicker: "Act III · Endgame",
    title: "Wyrmslife Crystals, Moonglint Tower, and the true ending",
    summary:
      "How to power the Godsbane Blade, what to finish before each point of no return, how Guardian Gigantus works, and the exact self-sacrifice sequence that opens the Unmoored World.",
    icon: "flag",
    blocks: [
      {
        type: "quest",
        id: "new-godsway-detailed",
        title: "A New Godsway",
        start:
          "Automatically begins after Convergence. Take the Dulled Godsbane Blade to Ambrosius in the Forbidden Magick Research Lab, below or accessed from the Flamebearer Palace area in Bakbattahl.",
        timing:
          "Treat the 15-Wyrmslife-Crystal turn-in as a conservative side-content deadline. Finish Sphinx, romances, maisters, and vocation unlocks first and make a save.",
        reward:
          "After delivering the crystals and returning the next day: the Empowered Godsbane Blade.",
        steps: [
          "Speak to Ambrosius and learn that he requires 15 Wyrmslife Crystals.",
          "Farm drake or lesser-dragon kills. RPS reports roughly 10–15 crystals per kill, with two kills commonly enough, although amounts vary.",
          "Common targets include the drake northeast of the Nameless Village and the drake atop Dragonsbreath Tower in Wyrmsblood Forest.",
          "A Thief can also use Pilfer or Plunder to steal crystals from drakes, especially while they are down.",
          "Deliver 15 crystals to Ambrosius, let a day pass, and return in the morning to receive the Empowered Godsbane Blade.",
        ],
        tips: [
          "The Dragonforged at Bay Wayside Shrine spends Wyrmslife Crystals on travel items, arrows, and equipment. Reserve the 15 needed for the quest before shopping.",
          "Around level 30 with a healer and good equipment is a sensible starting point for drake hunting, not a hard requirement.",
        ],
      },
      {
        type: "table",
        title: "Three thresholds, not one vague point of no return",
        columns: ["Threshold", "What it means", "Safe action"],
        rows: [
          [
            "15-WLC turn-in / A New Godsway completion",
            "Conservative side-content deadline. The map may remain traversable, but quest availability can change.",
            "Finish Sphinx, maisters, romances, vocation unlocks, and other important side quests first; make a save.",
          ],
          [
            "Upper Moonglint Tower",
            "The explicit final-story-sequence threshold. Guardian Gigantus ends and Legacy begins around the tower-top sequence.",
            "Rest and prepare gear and pawns before going past the tower Riftstone or upper objective. Resolve Clash and Conclusion here.",
          ],
          [
            "Ending choice in Legacy",
            "Determines the bad, normal, or Unmoored branch. The final Unmoored beacon is the last exploration warning.",
            "Decide whether you want more open-world play before activating the last Seafloor Shrine beacon.",
          ],
        ],
      },
      {
        type: "quest",
        id: "guardian-gigantus-detailed",
        title: "The Guardian Gigantus",
        start:
          "Automatically follows A New Godsway. Follow Phaesus through the Spellseal Door only when you are ready to advance the final sequence.",
        timing:
          "Use the upper Moonglint Tower objective as the last ordinary preparation threshold. Do not start Legacy with unresolved side content.",
        steps: [
          "Prepare your weapon, armor, augments, healing supplies, and pawn composition before following the quest route.",
          "Follow Phaesus through the Spellseal Door and proceed through the Guardian Gigantus sequence.",
          "You can attack the construct’s glowing stakes for Wakestone Shards, but it can also become disabled without your intervention. Its combat objective is optional and does not prevent story advancement.",
          "Resolve Raghnall’s Clash and Conclusion on Moonglint Tower if its prerequisites are complete.",
          "Stop before the upper tower objective if you need to rest, resupply, or finish anything else. Proceeding triggers the transition into Legacy.",
        ],
        tips: [
          "Avoid petrifying Talos with a Medusa Head during this quest if you care about When Wills Collide; a conditional warning associates that interaction with losing the quest.",
        ],
      },
      {
        type: "quest",
        id: "legacy-true-ending-detailed",
        title: "Legacy and the true ending",
        start:
          "Automatically follows the Guardian Gigantus and Moonglint Tower sequence.",
        timing:
          "The self-use action happens during the Dragon flight. If you already defeated the Dragon normally, use the Pathfinder recovery route during the credits or coronation sequence.",
        reward:
          "Using the Empowered Godsbane Blade on yourself opens the Unmoored World route.",
        steps: [
          "Defeat the impostor’s guards or complete the tower-top encounter.",
          "When the Dragon appears, attack it to accept the battle. Refusing leads to the sacrifice or bad-ending branch, not the Unmoored World.",
          "During the flight on its back, crawl toward its underside and glowing heart rather than waiting to arrive at the normal battlefield.",
          "Open the inventory, select the Empowered Godsbane Blade, and choose Use on Self. This kills the Dragon and begins the Unmoored sequence.",
        ],
        choices: [
          {
            label: "Use the Empowered Godsbane Blade on yourself during the flight",
            result:
              "Opens the Unmoored World route and the true-ending sequence.",
          },
          {
            label: "Defeat the Dragon normally, then take the throne",
            result:
              "Leads to the normal ending. You can still recover the secret route before taking the throne by speaking to the Pathfinder.",
          },
          {
            label: "Defeated the Dragon normally but want the secret route",
            result:
              "Do not take the throne immediately. Find the glowing Pathfinder at the table to the side of the throne and speak to him twice. He returns you to the flight for the self-use sequence.",
          },
        ],
      },
      {
        type: "links",
        title: "Endgame references",
        items: [
          {
            label: "Game8 — A New Godsway",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/A-New-Godsway",
          },
          {
            label: "RPS — Point-of-no-return overview",
            url: "https://www.rpgsite.net/guide/15650-dragons-dogma-ii-point-no-return-guide",
          },
          {
            label: "Game8 — Legacy",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Legacy",
          },
          {
            label: "Game8 — Endings",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448658",
          },
        ],
      },
    ],
  },
  {
    id: "unmoored-detailed",
    navLabel: "Unmoored World",
    kicker: "Post-game",
    title: "Evacuate the Unmoored World without losing quests",
    summary:
      "The rest-driven destruction rules, every evacuation quest trigger, a risk-aware settlement order, and the final beacon sequence.",
    icon: "flag",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "This is not a victory lap",
        body: "Do not sleep unnecessarily. Bring Wakestones, Allheal Elixirs, and pawn-healing supplies. Clear red beacons as you go, and handle Talos promptly if you care about When Wills Collide. Oxcarts stop working, and death without revival can restart you from an earlier Unmoored checkpoint.",
      },
      {
        type: "prose",
        title: "How the destruction timer works",
        body: [
          "The Unmoored World is primarily rest-driven, not a normal real-time countdown. Resting at an inn, house, or camp advances the destructive state. Guide descriptions of the exact limit vary—roughly four days, ten rest days, or a sleep/checkpoint limit—but the consistent advice is to minimize rests.",
          "Clearing red beacons delays or prevents associated destruction, and restarting Talos can also arrest the process. Boss enemies can drop Ferrystones, and Rothais’s Seafloor Shrine sequence opens additional Portcrystal access. The final Seafloor Shrine beacon remains available even if you neglect evacuations, but doing so sacrifices content and rewards.",
        ],
      },
      {
        type: "steps",
        title: "Recommended opening and evacuation order",
        items: [
          {
            title: "1. Recover your pawn and clear Bakbattahl",
            body: "Enter the Unmoored World and go to the Forbidden Magick Research Lab to begin Dreams Apart and recover your Main Pawn. Then handle the Flamebearer Palace beacon for A Scholarly Pursuit and complete Civil Unrest.",
          },
          {
            title: "2. Secure Sacred Arbor",
            body: "Complete Wandering Roots. Prior completion of The Ailing Arborheart and the forge chain provides the easier Arborheart-cutting solution.",
          },
          {
            title: "3. Secure the Excavation Site",
            body: "Complete Shepherd of the Pawns by helping Henrique, retrieving the Overseers’ Lodge Key, and returning the Diminished Godsway.",
          },
          {
            title: "4. Complete Vernworth",
            body: "Start The Regentkin’s Resolve with Brant, then Sven. Bring Disa to Sven and resolve Allard’s oxcart situation.",
          },
          {
            title: "5. Complete Volcanic Island Camp",
            body: "For The Importance of Aiding Ernesto, bring Gautstafr and Cliodhna back to camp, then persuade Lamond to assist.",
          },
          {
            title: "6. Handle Talos and the final beacon",
            body: "After the evacuation and beacon work, approach Talos’s resting place or speak to Ambrosius for When Wills Collide. Watch Talos fight the Purgener Dragon, then activate the new Seafloor Shrine beacon only when exploration is finished.",
          },
        ],
      },
      {
        type: "table",
        title: "Every Unmoored quest trigger",
        columns: ["Quest", "Trigger and completion"],
        rows: [
          [
            "Dreams Apart",
            "Starts on entry. Go to Bakbattahl’s Forbidden Magick Research Lab and speak to Phaesus to recover your Main Pawn.",
          ],
          [
            "A Scholarly Pursuit",
            "At the red beacon outside Flamebearer Palace, respond with the Godsbane Blade. Protect and follow Phaesus, destroy the artifacts or statue, and avoid meteor markers. Rewards include 35 Wyrmslife Crystals.",
          ],
          [
            "Halls of the First Dawn",
            "Cross the seabed to Seafloor Shrine, activate its Portcrystal, and speak to Rothais and Luz to open the evacuation structure and additional travel points.",
          ],
          [
            "Civil Unrest",
            "Speak to Manella near the oxcart area in Bakbattahl. Resolve the northern brawl, marketplace argument, and Vocation Guild duel, then report back. If Nadinia is available, speak to her in the palace to finish the evacuation.",
          ],
          [
            "The Regentkin’s Resolve",
            "Speak to Brant in Vernworth’s tavern, then Sven upstairs in the castle. Bring Disa to Sven and resolve Allard’s oxcart situation at the station.",
          ],
          [
            "Wandering Roots",
            "Speak to Taliesin or Glyndwr in Sacred Arbor. Prior elf quests provide the easier Arborheart-cutting solution; otherwise expect repeated conversations, rests, or the longer cure route. A Woodland Wordsmith pawn helps.",
          ],
          [
            "The Importance of Aiding Ernesto",
            "Speak to Ernesto at Volcanic Island Camp, bring Gautstafr and Cliodhna back from the Windwalker’s Home area, then persuade Lamond to assist. Prior Newt Liqueur gifts can help.",
          ],
          [
            "Shepherd of the Pawns",
            "Help Henrique defeat the golem at the Excavation Site, use his Overseers’ Lodge Key, retrieve the Diminished Godsway, and return it to him.",
          ],
          [
            "When Wills Collide",
            "After evacuation and beacon work, speak to Ambrosius or approach Talos’s resting place north of Volcanic Island Camp. Watch Talos battle the Purgener Dragon.",
          ],
          [
            "Final beacon",
            "Use the Godsbane Blade on the new Seafloor Shrine beacon when all exploration is finished. Avoid the Dragon’s attacks during the final controlled sequence and finish the climb or encounter.",
          ],
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Order caveat",
        body: "There is no mandatory settlement order. Some guides prioritize Bakbattahl because it is close and efficient; others flag Sacred Arbor and the Excavation Site as early-risk locations. The order above is a risk-aware synthesis, not a universal destruction script. Saving Nadinia and completing the elf questline beforehand makes their evacuations easier.",
      },
      {
        type: "links",
        title: "Unmoored World references",
        items: [
          {
            label: "Game8 — Unmoored World walkthrough",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/449759",
          },
          {
            label: "RPS — Halls of the First Dawn",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-halls-of-the-first-dawn-quest-walkthrough",
          },
          {
            label: "RPS — When Wills Collide",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-when-wills-collide-quest-walkthrough",
          },
          {
            label: "Game8 — Dreams Apart",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Dreams-Apart",
          },
        ],
      },
    ],
  },
];