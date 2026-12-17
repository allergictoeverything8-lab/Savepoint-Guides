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
          "Title Update 3.2 lets you equip six weapon skills. Core skills use no weapon slots. The tables show suggested loadouts using base-game skills. On older four-slot versions, start with priorities 1–4. Use the basic skill until you reach its upgrade rank.",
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
            "After the dragon fight in Melve",
            "Ask Sigurd about his fighting style, then switch at a guild when you want to start ranking Mystic Spearhand",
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
        title: "Thief • six weapon skills",
        columns: ["Priority", "Choice", "Purpose"],
        rows: [
          ["1", "Helm Splitter → Skull Splitter (rank 5)", "Use against tall enemies so more spins connect."],
          ["2", "Gut and Run → Draw and Quarter (rank 8)", "Cling to a weak point to deal damage as you disengage."],
          ["3", "Concussive Step → Concussive Leap (rank 6)", "Use the blast to reposition or reach a ledge."],
          ["4", "Ensnare → Implicate (rank 7)", "Pull small enemies in or topple a staggered large enemy."],
          ["5", "Formless Feint", "Srail’s defensive technique drains stamina while active. Turn it off between fights."],
          ["6", "Pilfer → Plunder (rank 8)", "Steal from vulnerable enemies. Down large targets first."],
          ["Augments", "Endurance, Exaltation, Lethality, Ambuscade, Subtlety, Verve", "Stamina first, then weak-point/opening damage. Add Mettle or Vitality while learning."],
        ],
      },
      {
        type: "prose",
        title: "How to play Thief",
        body: [
          "Twin Fangs is your starting heavy attack. Hold it to cling to a large target or pin a small, staggered one. Bump and Lift adds a small theft chance to Carve. Controlled Fall helps you recover from a knockdown.",
          "Swap in Cutting Wind to close gaps or Powder Blast for a planted explosive. Flaude’s Blades of the Pyre can burn you. If you try it, activate Formless Feint first and watch your stamina.",
        ],
      },
      {
        type: "table",
        title: "Mystic Spearhand • six weapon skills",
        columns: ["Priority", "Choice", "Purpose"],
        rows: [
          ["Core", "Twein Cut, Magike Cut, Winding Cut (rank 4)", "Normal attacks and Winding Cut supply much of the practical damage."],
          ["1", "Mirour Vesture (rank 3) → Mirour Shelde (rank 6)", "On 3.2 and later, charge the cast to shield nearby allies. A tap protects only you."],
          ["2", "Thef’s Hond (rank 3) → Ravinour’s Hond (rank 5)", "Drain an enemy at close range to regain stamina."],
          ["3", "Dragoun’s Foin", "Gap close and engagement."],
          ["4", "Skiedragoun’s Feste", "Evasive repositioning."],
          ["5", "Seching Blade → Seching Storm", "Homing blades add pressure while you attack."],
          ["6", "Wild Furie", "Use Sigurd’s burst skill during a safe opening with stamina to spare."],
          ["Augments", "Endurance, Exaltation, Zeal, Dominance, Lethality, Voracity", "Stamina capacity and recovery first, then knockdown, weak-point damage, and sustain."],
        ],
      },
      {
        type: "prose",
        title: "How to play Mystic Spearhand",
        body: [
          "Begin with Dragoun’s Stabbe and Seching Blade. At rank 3, budget 900 DCP for Mirour Vesture and Thef’s Hond together. Charge your barrier near your party, close the gap, then strike. The barrier can break and slows natural stamina recovery. Use Hond before exhaustion and recast the barrier when needed.",
        ],
      },
      {
        type: "table",
        title: "Mage main pawn support setup",
        columns: ["Slot", "Recommendation", "Reason"],
        rows: [
          ["Core", "Anodyne", "The Mage starts with this healing field. It takes no weapon slot."],
          ["1", "Palladium → High Palladium (rank 4)", "The upgrade extends protection to nearby allies."],
          ["2", "Levin → High Levin (rank 4)", "Ranged damage against small or flying targets."],
          ["3", "Halidom → High Halidom (rank 6)", "Cures a wider range of debilitations after the upgrade."],
          ["4", "Fire, Ice, or Lightning Boon/Affinity", "Choose the element that helps the party and exploits current enemies."],
          ["5", "Celerity → High Celerity (rank 7)", "Speeds up nearby allies."],
          ["6", "Argent Succor (rank 8) or Celestial Paean", "Choose focused healing or a party buff. The latter exhausts the caster."],
          ["Augments", "Perpetuation, Exaltation, Endurance, Subtlety, Apotropaism, Mettle", "Longer-lasting support, stamina, lower enemy focus, and survivability."],
          ["Behavior", "Kindhearted inclination and Chirurgeon specialization", "A practical support-oriented starting point; use Help to request useful pre-casting."],
        ],
      },
      {
        type: "table",
        title: "Useful cross-vocation augments",
        columns: ["Effect", "Augment", "Rank and purchase cost"],
        rows: [
          ["Physical defense", "Mettle", "Fighter 2 · 300 DCP"],
          ["Maximum stamina", "Endurance", "Archer 4 · 900 DCP"],
          ["Carry weight", "Thew", "Fighter 6 · 1,800 DCP"],
          ["Knockdown resistance", "Constancy", "Sorcerer 6 · 1,800 DCP"],
          ["Knockdown power", "Dominance", "Warrior 8 · 3,000 DCP"],
          ["Stamina recovery", "Exaltation", "Mage 9 · 5,000 DCP"],
        ],
      },
      {
        type: "table",
        title: "Base-game vocation unlocks and maisters",
        columns: ["Vocation", "Unlock", "Maister and teaching"],
        rows: [
          [
            "Fighter",
            "Starter",
            "Raise Lennart’s affinity in Melve. Speak to him after Readvent of Calamity for Soldier’s Code, which teaches Riotous Fury.",
          ],
          [
            "Archer",
            "Starter",
            "Complete Gift of the Bow and A Trial of Archery to raise Taliesin’s affinity. Speak to him again in Sacred Arbor for Heavenly Shot.",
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
            "Hand the greatsword from Trevo Mine to Klaus in Vernworth during Vocation Frustration.",
            "Complete Claw Them Into Shape and Beren’s Final Lesson. Speak to Beren at his childhood home south of Checkpoint Rest Town for Arc of Might.",
          ],
          [
            "Sorcerer",
            "Hand the archistaff from Trevo Mine to Klaus during Vocation Frustration.",
            "Trysha teaches Meteoron after Spellbound; Myrddin in Checkpoint Rest Town teaches Maelstrom through The Sorcerer’s Appraisal.",
          ],
          [
            "Mystic Spearhand",
            "Ask Sigurd about his fighting style immediately after the dragon battle in Melve. If you missed him, check Harve’s Coastal Hut or Dragonsbreath Tower.",
            "Raise Sigurd’s affinity for Wild Furie. Help him fight at Dragonsbreath Tower, then check his hut in Harve if needed.",
          ],
          [
            "Trickster",
            "Speak to Luz’s projection inside the Reverent Shrine in Battahl.",
            "Climb the outside ladder and walk toward the front of the roof. Meet Luz in person for Theurgist’s Rite, which teaches Dragon’s Delusion.",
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
        title: "How to unlock a maister skill",
        body: "Use the teaching item in your inventory, then equip the skill on the matching vocation at a guild. If a maister is holding back after a quest, try speaking again or raising their affinity. The Arisen and main pawn train and purchase ordinary skills and augments separately.",
      },
      {
        type: "links",
        title: "Build and vocation references",
        items: [
          {
            label: "Title Update 3.2 — six weapon slots, barrier charging and stamina",
            url: "https://www.pushsquare.com/news/2026/09/colossal-game-changing-dragons-dogma-2-patch-3-2-out-now-on-ps5",
          },
          {
            label: "AlcastHQ — Thief core skills and rank requirements",
            url: "https://alcasthq.com/dragons-dogma-2-thief-vocation-class-guide/",
          },
          {
            label: "The Game Crater — Mystic Spearhand ranks and costs",
            url: "https://www.thegamecrater.com/dragons-dogma-2-full-mystic-spearhand-vocation-guide/",
          },
          {
            label: "Dragon’s Dogma 2 Wiki — Anodyne and Mage skill list",
            url: "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AAnodyne",
          },
          {
            label: "Augment ranks, costs and effects",
            url: "https://dragonsdogma2.net/vocations/augments/",
          },
          {
            label: "PowerPyx — maister locations and affinity",
            url: "https://www.powerpyx.com/dragons-dogma-2-all-maisters-teachings-locations/",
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
        title: "Prepare the bow before answering the last riddle",
        body: "To keep all ten rewards, wait until the final answer before attacking. Switch to Archer or Warfarer and equip a physical bow before you answer. Make an inn or interim save first. Firing the Unmaking Arrow triggers an autosave, even on a miss.",
      },
      {
        type: "prose",
        title: "Preparation",
        body: [
          "Mark where you collect the first Seeker’s Token of this playthrough. Bring a portable Portcrystal for each shrine or move one between them. Bring Ferrystones or use your Eternal Ferrystone on updated versions.",
          "For Wisdom, try the Riftstone of Fellowship at Harve Village. The reliable choice is a Capcom pawn with the moniker SphinxParent, SphinxFather or SphinxMother.",
        ],
      },
      {
        type: "steps",
        title: "Routes to the shrines",
        items: [
          {
            title: "Mountain Shrine via the Ancient Battleground",
            body: "Take the road northeast from Checkpoint Rest Town to the Ancient Battleground. Climb the castle ramparts and find Worldsend Cavern. Pass the golem, cross the Shrine Corridor and climb the long staircase to Mountain Shrine. Pair this trip with Tolled to Rest.",
          },
          {
            title: "Mountain Shrine via the Misty Marshes",
            body: "From the west side of the Misty Marshes, follow the main road through Rock Wall Berme to the Ancient Battleground. Continue through Worldsend Cavern as above.",
          },
          {
            title: "Frontier Shrine after five riddles",
            body: "Follow the river west under the bridge at Checkpoint Rest Town. Follow the cavern and mountain path through the misty ruins to Frontier Shrine. Set down a portable Portcrystal here for the NPC riddles. After Reunion, the last four riddles arrive in random order.",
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
            "Within seven in-game days, fetch the Finder’s Token from the location of your first Seeker’s Token this playthrough and hand it over. If you miss the deadline, you can continue the quest but lose this reward and a perfect run.",
            "Three Ferrystones",
          ],
          [
            "Reunion",
            "Find the Sphinx at Frontier Shrine.",
            "100,000 gold",
          ],
          [
            "Differentiation",
            "Screenshot the twin. Straight-haired Dante is on the Vermund side of Checkpoint Rest Town. Curly-haired Vergil is on the Battahl side. Carry the correct twin and use a Ferrystone to return.",
            "Whimsical Daydream",
          ],
          [
            "Futility",
            "Instead of transporting the fragile amphora, carry Maurits from Mural Byway in Bakbattahl, Ferrystone to Frontier Shrine, and place him near the amphora.",
            "Eternal Bond",
          ],
          [
            "Recollection",
            "Put one statue on the dais for each riddle already solved, including Reunion. Count unlocked reward chests at both shrines. The table below assumes you solved the first five.",
            "Unmaking Arrow",
          ],
          [
            "Contest",
            "The Sphinx equips the Ring of Derision. Stagger the opponent, pick him up and throw him off the cliff. Remove the ring afterward to restore your damage.",
            "Ring of Ambition",
          ],
        ],
      },
      {
        type: "table",
        title: "Recollection statue count if you solved every previous riddle",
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
          "Before the final answer, equip a physical bow as Archer or Warfarer. Finish the last riddle, then attack promptly before the Sphinx leaves.",
        timing:
          "Fire only when your shot is clear. The game autosaves on firing the Unmaking Arrow.",
        reward:
          "Key of Sagacity, which opens the large chest containing the one-use Eternal Wakestone, plus additional gold and drops.",
        steps: [
          "Use normal attacks on the animal half of the Sphinx until combat starts and you see the boss health bar.",
          "If Recollection was last, quickly collect the Unmaking Arrow from its chest once you have stopped her departure. If you already have the arrow, equip it now.",
          "Shoot the animal flank or hind leg. You can fire once combat begins. For a conventional kill, tell pawns to wait and focus your attacks on the legs and rear. Hitting the human head or chest risks making her flee.",
          "Collect the Key of Sagacity and use it on the largest chest behind her to obtain the Eternal Wakestone.",
        ],
        tips: [
          "The Eternal Wakestone is one-use despite its name. It revives multiple NPCs in an area and is best saved for a mass-casualty event such as terminal Dragonsplague in a town.",
          "Finishing before the 15-crystal hand-in is a planning recommendation. The hand-in is not a confirmed Sphinx cutoff.",
        ],
      },
      {
        type: "links",
        title: "Sphinx references",
        items: [
          {
            label: "PowerPyx — Riddle order, prizes and Finder’s Token",
            url: "https://www.powerpyx.com/dragons-dogma-2-all-sphinx-riddles-solutions/",
          },
          {
            label: "GameSpot — Sphinx solutions and the Unmaking Arrow",
            url: "https://www.gamespot.com/gallery/dragons-dogma-2-sphinx-riddles-solutions-puzzles-guide/2900-5188/",
          },
          {
            label: "Push Square — Riddle recovery and fighting without the arrow",
            url: "https://www.pushsquare.com/guides/dragons-dogma-2-all-sphinx-riddle-answers-locations-and-rewards",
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
          "After giving Ambrosius 15 Wyrmslife Crystals and returning the next day, receive the Empowered Godsbane Blade, 6,000 XP, 35,000 gold and a Wakestone.",
        steps: [
          "Speak to Ambrosius and learn that he requires 15 Wyrmslife Crystals.",
          "Count the crystals you already have. If you need more, hunt dragons and loot their bodies. Check the total after each fight.",
          "Try the dragon at Dragonsbreath Tower southwest of Bakbattahl, where Sigurd may help, or the drake at the Ancient Battleground northeast of Checkpoint Rest Town.",
          "A Thief can also use Pilfer or Plunder to steal crystals from drakes, especially while they are down.",
          "Deliver 15 crystals to Ambrosius, let a day pass, and return in the morning to receive the Empowered Godsbane Blade.",
        ],
        tips: [
          "The Dragonforged at Bay Wayside Shrine sells an Unmaking Arrow for eight Wyrmslife Crystals. To buy it for the Gigantus fight and still complete this quest, set aside 23 crystals in total.",
          "Around level 30 with a healer and good equipment is a sensible starting point for drake hunting, not a hard requirement.",
        ],
      },
      {
        type: "table",
        title: "Three late-game checkpoints",
        columns: ["Threshold", "What it means", "Safe action"],
        rows: [
          [
            "Before delivering 15 Wyrmslife Crystals",
            "This is a suggested cleanup stop. Handing over the crystals and collecting the finished blade the next day are separate steps. The Phantom Oxcart can cancel when you complete A New Godsway.",
            "Finish important side quests, stock up for the Talos fight and save before returning for the blade.",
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
          "Prepare before approaching the Spellseal Door. For a quick stop, equip a bow as Archer and bring an Unmaking Arrow. The Dragonforged sells one for eight Wyrmslife Crystals.",
          "Follow Phaesus through the door. If using the arrow, get a clear shot at Talos’s upper body as he approaches the bridge. He can continue walking for a while even after the stakes break.",
          "Alternatively, break all the glowing stakes by climbing, shooting or using ballistae. Check fallen stakes for Wakestone Shards. The story can advance if you ignore him, but stopping him early protects structures and helps preserve When Wills Collide.",
          "Resolve Raghnall’s Clash and Conclusion on Moonglint Tower if its prerequisites are complete.",
          "Stop before the upper tower objective if you need to rest, resupply, or finish anything else. Proceeding triggers the transition into Legacy.",
        ],
        tips: [
          "If you want Talos to help later, stop him with his body intact. Aim for an early stop and avoid petrifying him.",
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
          "Survive the encounter with the impostor and his guards until the summoning scene plays.",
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
              "Remain seated through the credits for the normal ending. To pursue the secret ending afterward, choose Load from Last Save at the title screen. Starting New Game+ moves you to the next playthrough.",
          },
          {
            label: "Defeated the Dragon normally but want the secret route",
            result:
              "During the coronation, speak to the glowing Pathfinder beside the throne. Find him again in the crowd and speak to him a second time to replay the flight.",
          },
        ],
      },
      {
        type: "links",
        title: "Endgame references",
        items: [
          {
            label: "PowerPyx — A New Godsway",
            url: "https://www.powerpyx.com/dragons-dogma-2-a-new-godsway-walkthrough/",
          },
          {
            label: "PowerPyx — The Guardian Gigantus",
            url: "https://www.powerpyx.com/dragons-dogma-2-the-guardian-gigantus-walkthrough/",
          },
          {
            label: "PowerPyx — Legacy and replaying the flight",
            url: "https://www.powerpyx.com/dragons-dogma-2-legacy-walkthrough/",
          },
          {
            label: "XboxAchievements — The Phantom Oxcart cutoff",
            url: "https://www.xboxachievements.com/game/dragons-dogma-2/achievement/are-we-there-yet.html",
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
        title: "Clear regional trials before spending rests",
        body: "Do not sleep unnecessarily. Bring Wakestones, Allheal Elixirs, and pawn-healing supplies. Clear red beacons as you go, and handle Talos promptly if you care about When Wills Collide. Oxcarts stop working, and death without revival can restart you from an earlier Unmoored checkpoint.",
      },
      {
        type: "prose",
        title: "How the destruction timer works",
        body: [
          "Resting in a bed advances the day and can let the red fog swallow regions with unresolved trials. Plan around rests, not minutes spent exploring. The first region lost and the limit on total rests are different milestones.",
          "Clear the regional red beams and check the fallen Talos if available. With those threats resolved, finish the evacuations and explore before using the final red beacon at Seafloor Shrine. You still have a limited number of rests.",
        ],
      },
      {
        type: "steps",
        title: "Recommended opening and evacuation order",
        items: [
          {
            title: "1. Recover your pawn and open the evacuation hub",
            body: "In Dreams Apart, climb the stairs above Ambrosius’s workshop at the Forbidden Magick Research Lab and speak to Phaesus. Visit Seafloor Shrine and speak to Rothais at the blue light for Halls of the First Dawn. Leave the final red beam alone.",
          },
          {
            title: "2. Clear the threats outside the shrine",
            body: "Handle the red trials at Vernworth and Sacred Arbor and A Scholarly Pursuit in Bakbattahl. Check the Talos marker on Agamen Volcanic Island with your main pawn. Resolve any remaining island trials yourself.",
          },
          {
            title: "3. Evacuate Sacred Arbor and the Excavation Site",
            body: "Complete Wandering Roots with the Arborheart cutting if you finished the elf questline. At the Excavation Site, defeat the golem and bring Henrique the Diminished Godsway for Shepherd of the Pawns.",
          },
          {
            title: "4. Evacuate Bakbattahl and Vernworth",
            body: "Speak to Menella and resolve the three conflicts in Civil Unrest. For The Regentkin’s Resolve, visit Brant and Sven, bring Disa to Sven and secure the oxcarts.",
          },
          {
            title: "5. Complete Volcanic Island Camp",
            body: "For The Importance of Aiding Ernesto, bring Gautstafr and Cliodhna back to camp, then persuade Lamond to assist.",
          },
          {
            title: "6. Return to Seafloor Shrine",
            body: "Verify all five settlement evacuations and finish exploration and shopping. Use the Empowered Godsbane Blade at the final red beam only when you are ready to leave the Unmoored World.",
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
            "Use the Godsbane Blade at the Flamebearer Palace red beacon. Follow Phaesus around the barrier to the dragon statue. Avoid impact zones and revive him if necessary. Guides report either 30 or 35 Wyrmslife Crystals.",
          ],
          [
            "Halls of the First Dawn",
            "Cross the seabed to Seafloor Shrine, activate its Portcrystal, and speak to Rothais and Luz to open the evacuation structure and additional travel points.",
          ],
          [
            "Civil Unrest",
            "Find Menella near the Bakbattahl oxcart area or palace. Resolve the brawl, market dispute and Vocation Guild duel. Return to Menella, then follow the objective to Nadinia at the palace.",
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
            "Speak to Ernesto at Volcanic Island Camp. Escort Gautstafr and Cliodhna from Windwalker’s Home and ask Lamond to guard the couple, then report to Ernesto.",
          ],
          [
            "Shepherd of the Pawns",
            "Help Henrique defeat the golem at the Excavation Site, use his Overseers’ Lodge Key, retrieve the Diminished Godsway, and return it to him.",
          ],
          [
            "When Wills Collide",
            "After Dreams Apart, approach the Talos marker on Agamen Volcanic Island with your main pawn if the construct survived. Follow Phaesus. Talos can deal with island trials. Check the remaining red beams afterward.",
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
        body: "Settlement order is flexible. Trial completion protects regions from the fog. Evacuation is a separate objective. Prior completion of the Arborheart quests saves rests, and saving Nadinia makes the palace handoff easier.",
      },
      {
        type: "links",
        title: "Unmoored World references",
        items: [
          {
            label: "PowerPyx — Dreams Apart",
            url: "https://www.powerpyx.com/dragons-dogma-2-dreams-apart-walkthrough/",
          },
          {
            label: "PowerPyx — When Wills Collide",
            url: "https://www.powerpyx.com/dragons-dogma-2-when-wills-collide-walkthrough/",
          },
          {
            label: "PowerPyx — Halls of the First Dawn",
            url: "https://www.powerpyx.com/dragons-dogma-2-halls-of-the-first-dawn-walkthrough/",
          },
          {
            label: "PowerPyx — A Scholarly Pursuit",
            url: "https://www.powerpyx.com/dragons-dogma-2-a-scholarly-pursuit-walkthrough/",
          },
          {
            label: "Neoseeker — A Scholarly Pursuit reward comparison",
            url: "https://www.neoseeker.com/dragons-dogma-2/guides/A_Scholarly_Pursuit",
          },
          {
            label: "PowerPyx — The Importance of Aiding Ernesto",
            url: "https://www.powerpyx.com/dragons-dogma-2-the-importance-of-aiding-ernesto-walkthrough/",
          },
        ],
      },
    ],
  },
];