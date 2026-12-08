import type { GuideSection } from "../types";

export const earlyWalkthroughSections: GuideSection[] = [
  {
    id: "start-here",
    navLabel: "Start here",
    kicker: "Prologue & first decisions",
    title: "Create your party and understand the rules",
    summary:
      "A complete opening route: character and pawn creation, the four starting vocations, the prologue’s combat tutorial, saving, time-sensitive quests, and the early systems that prevent most beginner mistakes.",
    icon: "compass",
    blocks: [
      {
        type: "prose",
        title: "How to use this guide",
        body: [
          "Read the detailed walkthrough for the quest you are doing, then use the quest index at the end as a quick audit. The numbered steps are ordered to minimize backtracking. Where a quest has a hidden trigger, a choice, or a way to break its follow-up, that information appears before the steps rather than after you have already made the mistake.",
          "This guide is version-aware. Later updates changed save slots, fast travel, weapon-skill slots, Dragonsplague treatment, and difficulty options. If an old video describes a different limitation, it may simply be describing the launch version.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "Recommended first-party setup",
        body: "Choose Thief if you want the smoothest route into Mystic Spearhand. Make your main pawn a Mage so the party always has healing. At Borderwatch, hire one frontline pawn and one pawn that covers ranged or elemental damage. Change any of this later at a Vocation Guild; the starting choice is not a permanent build.",
      },
      {
        type: "quest",
        id: "gaoled-awakening-detailed",
        title: "Gaoled Awakening",
        start:
          "Begins automatically when you start a new game. Create the Arisen, then follow Fiska through the excavation-site prison.",
        timing:
          "No hourglass timer or branching outcome. Treat this as the movement, grabbing, carrying, and combat tutorial.",
        steps: [
          "Select a preset or the central hooded figure to open character creation. Choose any of Fighter, Archer, Mage, or Thief; this only determines your opening equipment and skills.",
          "Follow Fiska out of the prison area and speak to Rook when the route brings you to him.",
          "Descend into the excavation area, pick up one of the loose stone boulders, and carry it back to the marked placement area near Rook.",
          "Investigate the disturbance and collect a weapon. Follow Rook’s vocation-specific combat prompts when the gorgon attacks.",
          "Reduce the creature’s health enough to make it withdraw, then follow Rook during the escape. Use the prompted jump at the cliff to finish the sequence at the waterfall.",
        ],
        tips: [
          "Practice grabbing and throwing during the boulder objective; the same controls are used for environmental attacks, rescuing NPCs, and moving quest characters.",
          "Do not worry about optimizing character sliders on a first playthrough. You can revise your appearance later, and a slightly suboptimal body is not a ruined save.",
        ],
      },
      {
        type: "quest",
        id: "tales-beginning-detailed",
        title: "Tale’s Beginning",
        start:
          "Automatically follows Gaoled Awakening. Justinn meets you after the escape and leads you toward Borderwatch Outpost.",
        timing:
          "No hourglass timer. The compulsory inn rest is part of the quest, not an optional suggestion.",
        reward: "200 XP and 700 gold.",
        steps: [
          "Follow Justinn along the road toward Borderwatch Outpost and defeat the goblin groups on the way.",
          "At the outpost, follow the Riftstone introduction and create your Main Pawn. The Main Pawn is the only pawn whose appearance, skills, augments, and inclinations you directly develop throughout the campaign.",
          "Use the Riftstone to hire two support pawns. Aim for a balanced party rather than four copies of your own vocation.",
          "Try to leave through the gate toward Melve. A guard stops you and directs you to rest.",
          "Use the nearby inn or lodging and sleep for the night. Wake up to complete the quest and begin In Dragon’s Wake.",
        ],
        tips: [
          "A Mage main pawn is the low-maintenance recommendation. If you play Mage yourself, use a Fighter main pawn and hire a Mage from the Rift.",
          "Before leaving, experiment with the Go! and Help pawn commands. Help is particularly useful for asking a Mage to prepare support magic before a fight.",
        ],
      },
      {
        type: "table",
        title: "What each starting vocation teaches you",
        columns: ["Vocation", "Role", "Beginner consideration"],
        rows: [
          [
            "Fighter",
            "Sword-and-shield frontline",
            "The most forgiving place to learn guarding, spacing, enemy attention, and basic party survival.",
          ],
          [
            "Thief",
            "Mobile melee and weak-point damage",
            "Excellent damage and evasion, but stamina management matters. Recommended for the route into Mystic Spearhand.",
          ],
          [
            "Archer",
            "Ranged physical damage and debilitations",
            "Strong against flying enemies and exposed weak points, but vulnerable if something closes the distance.",
          ],
          [
            "Mage",
            "Healing, boons, cleansing, and elemental damage",
            "Extremely valuable in a party. Casting can be interrupted, so positioning is part of the job.",
          ],
        ],
      },
      {
        type: "prose",
        title: "Systems to understand before leaving Borderwatch",
        body: [
          "Saving: create a manual save from the pause menu before risky quest chains, and use inn or house saves as safer fallbacks. Field autosaves can preserve an unfortunate encounter or failed state, so do not assume that reloading the title screen will undo everything. Current versions have more save-slot flexibility than launch-era guides describe.",
          "Hourglass quests: a symbol that changes into an orange hourglass marks a time-sensitive quest. The game does not give a reliable countdown. Accept it only when you are ready to do it immediately, and avoid resting or long travel until it is resolved.",
          "Weight: larger characters generally carry more, while shorter characters tend to have better stamina regeneration. Being overburdened reduces movement and stamina efficiency. Distribute loot across the party, and use the Fighter’s Thews augment, rings, and Golden Trove Beetles to increase capacity.",
          "Fast travel: activate fixed town Portcrystals whenever you find them. Portable Portcrystals, Ferrystones, and oxcarts solve different travel problems. Later patches add more generous travel options than launch-era guides describe, so use whatever your version provides rather than hoarding travel items out of habit.",
        ],
      },
      {
        type: "links",
        title: "Opening references",
        items: [
          {
            label: "Game8 — Gaoled Awakening",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Gaoled-Awakening",
          },
          {
            label: "Rock Paper Shotgun — In Dragon’s Wake",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-in-dragons-wake-quest-walkthrough",
          },
          {
            label: "Game8 — Weight and carrying capacity",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448650",
          },
        ],
      },
    ],
  },
  {
    id: "borderlands-detailed",
    navLabel: "Borderlands",
    kicker: "Prologue & early side quests",
    title: "Melve, Borderwatch, and the road to Vernworth",
    summary:
      "Full instructions for the opening journey, the Cyclops encounter, both early escort problems, and every Borderlands side quest that is easy to postpone until it becomes inconvenient.",
    icon: "map",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "Do these in this order",
        body: "Take Ordeals of a New Recruit as soon as Phill offers it and rescue Accardo immediately. During your first Melve visit, complete Brothers Brave and Timid before leaving with Gregor. Fit the other local errands around those two time-sensitive objectives.",
      },
      {
        type: "quest",
        id: "in-dragons-wake-detailed",
        title: "In Dragon’s Wake",
        start:
          "Begins after the compulsory rest at Borderwatch. Leave by the southern exit and travel to Melve.",
        timing:
          "The main objective is not an hourglass quest, but the route is the reliable opportunity to accompany Gregor and trigger One-Eyed Interloper.",
        reward: "500 XP and 6,000 gold.",
        steps: [
          "Enter Melve and follow the priority markers into the ruins. The route leads left/north and then uphill into a cutscene and flashback.",
          "During the flashback, attack the dragon until the scene in which it takes your heart. You do not need to win a conventional boss fight.",
          "Awaken in Ulrika’s house, then go to Tristan’s Inn and speak with Lennart. Outside, Dahlia directs you to Gregor near Melve’s entrance.",
          "Agree to accompany Gregor toward the capital if you want the associated encounter and its favorable reward. Follow his company and handle the creatures on the road.",
          "At the rock-blocked river crossing, resolve the Cyclops encounter described under One-Eyed Interloper. Speak to Gregor afterward and choose whether to continue with him or travel independently.",
          "Reach Vernworth and complete the questioning/dialogue with Captain Brant to finish the quest and gain normal access to the city.",
        ],
        tips: [
          "Complete Brothers Brave and Timid before leaving Melve with Gregor. Its cancellation conditions are less forgiving than the main road’s travel time suggests.",
          "Bring at least one ranged damage option for the harpies and other awkward enemies on the capital road.",
        ],
      },
      {
        type: "quest",
        id: "one-eyed-interloper-detailed",
        title: "One-Eyed Interloper",
        start:
          "Approach the suspicious rock obstruction in the shallow river while accompanying Gregor during In Dragon’s Wake. There is no separate quest giver.",
        timing:
          "Tightly attached to this journey rather than a normal countdown. Leaving Gregor behind can prevent the expected trigger.",
        reward:
          "A favorable outcome provides the Missive to the Captain and an oxcart opportunity; combat also supplies XP and vocation discipline.",
        steps: [
          "Approach the obstruction until the camouflaged Cyclops reveals itself.",
          "If practical, break the upstream water obstruction using the nearby environmental objects. Releasing the water early damages the Cyclops and reduces the chance of catching allies in the flood.",
          "Ranged characters should attack the eye when it is exposed. Melee characters can work on the legs from behind and avoid standing directly in front of its swings.",
          "When the Cyclops becomes unbalanced, grab and pull or push its limbs to bring it down fully, then attack the head or eye weak point.",
          "Keep Gregor and his soldiers alive. After the fight, speak to Gregor and decide whether to continue with his company or proceed independently.",
        ],
        choices: [
          {
            label: "Defeat the Cyclops while preserving Gregor’s company",
            result:
              "Produces the favorable outcome, including the Missive to the Captain and transport opportunity.",
          },
          {
            label: "Release the water and leave most of the fighting to the NPCs",
            result:
              "Can produce a less favorable outcome and normally forfeits the Missive. Do not treat the environmental shortcut as a free win.",
          },
        ],
        tips: [
          "The flood is safest when used before the fight becomes chaotic. You still need to participate enough to secure the good outcome.",
        ],
      },
      {
        type: "quest",
        id: "ordeals-new-recruit-detailed",
        title: "Ordeals of a New Recruit",
        start:
          "After the first outpost night, approach Borderwatch’s southern gate. Phill raises the alarm about Accardo.",
        timing:
          "Hourglass quest. Go immediately; Accardo can die while you are shopping or exploring.",
        reward:
          "400 XP, Lantern Oil, and a small gold reward. Accardo dies if the rescue fails.",
        steps: [
          "Accept Phill’s request and head straight south down the main road.",
          "Find Accardo being attacked by a flock of harpies.",
          "Ground or kill the harpies quickly. Accardo and nearby allies can assist once combat begins.",
          "Return to Borderwatch and report to Phill.",
        ],
        tips: [
          "A bow or offensive magic makes this much easier. Buying an expensive harpy-grounding item is poor value for this one early rescue.",
          "Do not clear every enemy along the road first. Accardo’s survival is the objective.",
        ],
      },
      {
        type: "quest",
        id: "brothers-brave-timid-detailed",
        title: "Brothers Brave and Timid",
        start:
          "Speak to Ian near Lennart’s house/Tristan’s Inn in Melve. The safest window is your first Melve visit, before leaving for Vernworth.",
        timing:
          "Time-affected escort quest. Ian and Norbert can be endangered or killed, and leaving Melve can cancel the opportunity.",
        reward:
          "400 XP, 1,500 gold, and the Homespun Cloak. Ian’s survival also helps during Home Is Where the Hearth Is.",
        steps: [
          "Agree to help Ian find Norbert and follow him into the woods. Staying slightly behind him makes it easier to intercept enemies approaching him.",
          "If Gregor asks about departing for the capital, decline so you can continue with Ian.",
          "At the forest campfire, speak to Ian again to resume the search.",
          "Defeat the goblin encounter farther along the route and continue until you hear Norbert being attacked by wolves.",
          "Kill the wolves quickly, then escort both brothers all the way back into Melve. The quest completes when the concluding conversation plays inside the village.",
        ],
        tips: [
          "Prioritize speed and the brothers’ health over looting. Bring healing, but do not assume the escort will wait patiently for you to open every chest.",
        ],
      },
      {
        type: "quest",
        id: "provisioners-plight-detailed",
        title: "The Provisioner’s Plight",
        start:
          "Speak to Geoffrey near the central tables and tents in Borderwatch Outpost and accept his supply request.",
        timing:
          "Not a conventional hourglass quest, but accept and finish it while you are still in the area rather than carrying supplies for the whole campaign.",
        reward:
          "400 XP, 900 gold, Dried Fruit, and Waking Powder from Markus during the quest.",
        steps: [
          "Take Geoffrey’s note north out of Borderwatch and give it to Markus, who is gathering provisions on high ground.",
          "Markus asks you to supply three Harspuds and two Salubrious Draughts.",
          "Gather Harspuds in the marked northern area. A Salubrious Draught can be crafted from one Greenwarish and one Apple; check your pawns’ inventories before gathering more.",
          "Deliver everything to Markus and receive the Waking Powder.",
          "Return to Geoffrey and report completion.",
        ],
        tips: [
          "Buying completed supplies saves time. Crafting them is the better way to learn the combining system and can preserve gold.",
        ],
      },
      {
        type: "quest",
        id: "claw-them-into-shape-detailed",
        title: "Claw Them Into Shape",
        start:
          "After early In Dragon’s Wake progress, speak to Beren at Moonglow Garden, west/southwest of Borderwatch Outpost.",
        timing:
          "No hourglass timer or required sparring victory. Losing the bout does not block completion.",
        reward: "1,200 XP and 4,500 gold.",
        steps: [
          "Speak to Beren about his recruiting problem, then travel to Vernworth’s Merchant Quarter and find Humphrey near Clovis’ Barberie.",
          "Exhaust Humphrey’s dialogue and tell him about Beren.",
          "Obtain three one-handed swords. Inexpensive vendor swords and looted swords both work.",
          "Return the swords to Beren. If the conversation does not advance, leave the immediate area and return.",
          "Spar with Beren. The intended method is to force him out of the ring, but the story continues even if you lose or step out yourself.",
          "When Eli requests help, follow Beren toward the rope bridge and defeat the enemies along the route. Continue through the wounded-soldier/Cyclops scene and speak to Beren to conclude.",
        ],
        tips: [
          "If Beren is not at his tent, check Borderwatch’s training area and advance time before returning to Moonglow Garden.",
        ],
      },
      {
        type: "quest",
        id: "berens-final-lesson-detailed",
        title: "Beren’s Final Lesson",
        start:
          "Complete Claw Them Into Shape, then return to Beren and approach him to begin the dismissal conversation.",
        timing:
          "A Cyclops attacks shortly after the conversation. The best outcome depends on keeping Beren’s recruits, especially Humphrey, alive.",
        reward:
          "1,600 XP, 4,500 gold, and the Lifetaker greatsword. Beren’s later Warrior-maister connection is separate from this immediate reward.",
        steps: [
          "Approach Beren after completing his previous quest and watch the confrontation.",
          "When the Cyclops attacks, join Beren, your pawns, and the recruits in defeating it. Do not assume the allied NPCs are indestructible.",
          "After the battle, allow approximately one in-game day to pass; the nearby campsite is convenient.",
          "Return to Beren at the same location to hear his decision and complete the quest.",
        ],
        tips: [
          "Stay near Humphrey during the fight. Losing the spar in the previous quest does not matter; losing recruits here can affect the outcome.",
        ],
      },
      {
        type: "quest",
        id: "spellbound-detailed",
        title: "Spellbound",
        start:
          "After early In Dragon’s Wake progress, speak to Trysha at Eini’s house, north of Melve and northwest of Borderwatch.",
        timing:
          "This is a multi-region book hunt, not a quick local errand. Expect to revisit it after reaching Checkpoint Rest Town, the Ancient Battleground, and later quest areas.",
        reward:
          "Full-genuine-book route: 2,000 XP, 3,000 gold, Cast Stone, Meteoron from Trysha, and Celestial Paean from Eini.",
        steps: [
          "Accept Trysha’s request for five grimoires. For the best ending, collect genuine copies rather than substituting forgeries.",
          "Find Let There Be Light in Myrddin’s Home in Checkpoint Rest Town: climb the damaged wall on the house’s right side, reach the balcony, and search the study.",
          "Buy Fulminous Shield from the camping-kit merchant near Melve’s entrance, or use the stock available in your version. It is expensive relative to the quest reward.",
          "Find Nation’s Death Knell in a second-floor room near the upward stairs in the Ancient Battleground.",
          "Open the conspicuously glowing chest on Waterfall Cave’s second floor for Howling Blizzard, but prepare for the Lich it summons first.",
          "Obtain Towering Earth from Waldhar after his relocation to the Gracious Hand’s Vaults through The Caged Magistrate.",
          "Return all five genuine books to Trysha, then allow several in-game days for her studies.",
          "Return to find Trysha casting uncontrollably. Evade her spells until she exhausts her casting, then approach and grab her rather than trying to beat her down. Return again after another day for the conclusion.",
        ],
        choices: [
          {
            label: "Give Trysha all five genuine grimoires",
            result:
              "Produces the full reward and both maister teachings: Meteoron and Celestial Paean.",
          },
          {
            label: "Use forgeries or provide an incomplete set",
            result:
              "Leads to a reduced or unfavorable outcome. Save forgeries for quests where they are explicitly useful instead.",
          },
        ],
        tips: [
          "Do not open Waterfall Cave’s glowing chest while unprepared for a Lich. Also, the book prices make this a knowledge/reward quest, not an efficient early gold farm.",
        ],
      },
      {
        type: "quest",
        id: "medicament-predicament-detailed",
        title: "Medicament Predicament",
        start:
          "Speak to Flora outside Runne’s Apothecary in Melve and accept her request for a Fruit Roborant.",
        timing:
          "No hourglass or documented branching failure. It is short enough to finish while doing the other Melve errands.",
        reward:
          "500 XP, 100 gold, and the Ring of Exultation. Flora later provides the Chirurgeon’s Tome near Auriol’s Shop in Vernworth.",
        steps: [
          "Buy a Fruit Roborant from Runne’s Apothecary, or combine Greenwarish or Morningtide with a dried-fruit ingredient.",
          "Return to Flora and hand over the medicine.",
          "After reaching Vernworth, look for Flora near Auriol’s Shop to continue the pawn-specialization connection.",
        ],
        tips: [
          "Buying the medicine is convenient but costs more than the immediate gold reward. Crafting is better if you already have the ingredients.",
        ],
      },
      {
        type: "quest",
        id: "nesting-troubles-detailed",
        title: "Nesting Troubles",
        start:
          "Speak to Lennart near the barricaded well in eastern Melve and accept his request to remove the Saurian nest.",
        timing:
          "Not a conventional hourglass quest. Make a manual save before the final poison throw in case you miss and need to retry.",
        reward:
          "400 XP, 1,250 gold, and a Stoutness Extract.",
        steps: [
          "Follow the objective toward the explosive casks near the river and Saurian nest.",
          "Pick up a cask and throw it across the river into the nest. Use another if necessary until the nest and its occupants are dealt with.",
          "Return to Lennart. He asks you to poison the site so it cannot be reused.",
          "Collect the purple poison jar near Melve’s entrance and carry it to the designated throwing position.",
          "Throw the jar at the former nest site, then return to Lennart for the reward.",
        ],
        tips: [
          "Use the designated riverbank position rather than attempting a difficult long throw. Guides disagree on how forgiving a miss is, so a manual save is sensible insurance.",
        ],
      },
      {
        type: "links",
        title: "Borderlands references",
        items: [
          {
            label: "Fextralife — One-Eyed Interloper outcomes",
            url: "https://dragonsdogma2.wiki.fextralife.com/One-Eyed_Interloper",
          },
          {
            label: "Fextralife — Brothers Brave and Timid",
            url: "https://dragonsdogma2.wiki.fextralife.com/Brothers_Brave_and_Timid",
          },
          {
            label: "Game8 — Spellbound and grimoires",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Spellbound",
          },
        ],
      },
    ],
  },
];