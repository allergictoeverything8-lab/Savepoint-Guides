import type { GuideSection } from "../types";

export const darkArisenWalkthroughSections: GuideSection[] = [
  {
    id: "dark-arisen-start",
    navLabel: "Dark Arisen",
    kicker: "Expansion · Start here",
    title: "Begin Dark Arisen without hitting the Norgan wall",
    summary:
      "Unlock both expansion tracks, reach Norgan safely, understand its travel and weather rules, and prepare for the large jump in enemy strength.",
    icon: "map",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "What the expansion adds",
        body: "Dragon’s Dogma 2: Dark Arisen launched in October 2026. It adds the Norgan story campaign, randomized Norgan Relics, new weapon skills and augments, transmog, 12 Lost Rites dungeons across the base-game map, and post-game Rancor encounters. The free title update also added Hard Mode and quality-of-life features for base-game players.",
      },
      {
        type: "steps",
        title: "Recommended unlock order",
        items: [
          {
            title: "Reach Vernworth before the endgame",
            body: "The DLC becomes available after you reach Vernworth during Seat of the Sovran. Finish Norgan before entering the Unmoored World. If you are already there, finish the base game and return to Vernworth in New Game+. Restarting from a save slot resets story progress and replaces the current run.",
          },
          {
            title: "Start Lost Rites at roughly level 20",
            body: "At night, speak to Captain Brant in Vernworth’s Stardrop Inn and choose “About the uncovered ruins…”. Clear Devilkin Hollow to receive the Proving Ground Compass, which reveals the other proving grounds.",
          },
          {
            title: "Clear the accessible Vermund Lost Rites",
            body: "Devilkin Hollow, Daemons’ Corral, and Sunken Spire provide strong fixed first-clear weapons. Some later doors and final treasure rooms require the Empowered Godsbane Blade, so do not treat every dungeon as immediately completable.",
          },
          {
            title: "Start Norgan at the recommended level 40",
            body: "Choose Brant’s “About the new Arisen…” option, complete Chilling Tidings, and alternate between Norgan and Lost Rites whenever one side stops yielding useful upgrades.",
          },
        ],
      },
      {
        type: "table",
        title: "The two level recommendations are not hard locks",
        columns: ["Content", "Recommended level", "Practical preparation"],
        rows: [
          [
            "Lost Rites",
            "20",
            "Start with Devilkin Hollow. Learn the trial condition before entering and expect corrupted enemies and fixed first-clear rewards.",
          ],
          [
            "Norgan / Forsaken Dominion",
            "40",
            "Bring enhanced equipment and a dependable healer. Collect Heatstones in Norgan before long whiteout journeys.",
          ],
          [
            "Into Rancor and Empowered Rancors",
            "Post-Reunion",
            "Use appraised Norgan gear and upgraded Obelisk skills; target Satanachia’s third eye as the red orb forms.",
          ],
        ],
      },
      {
        type: "quest",
        id: "da-chilling-tidings",
        title: "Chilling Tidings",
        start:
          "At night, speak to Captain Brant inside the Stardrop Inn in Vernworth and choose “About the new Arisen…”.",
        timing:
          "Start after reaching Vernworth during Seat of the Sovran. Do not leave this quest until you are ready for a long northern expedition; Norgan is inaccessible from the Unmoored World.",
        reward:
          "5,000 XP, 10,000 gold, and a Norgan Portcrystal. The game also supplies an Eternal Ferrystone if you do not already have one.",
        steps: [
          "Rest at Shakir’s Inn, where Brant has paid for your room. Watch the nightmare sequence, then return to Brant at the Stardrop Inn.",
          "Question the soldiers as directed. For optional background, speak to Magistrate Waldhar: he is in Vernworth’s gaol if The Caged Magistrate is unresolved, or in the Gracious Hand’s underground archives if that quest is complete.",
          "Investigate the fallen griffin southwest of Melve. The Arboreal Walkway oxcart stop provides a practical route; Pekdre waits beside the beast.",
          "Confirm that you are ready to travel. The griffin carries the party to Norgan. Press north toward the wooden fort and Norgandian Settlement rather than trying to clear every enemy on the road.",
        ],
        tips: [
          "Complete Relics of the Past and Hammer and Tongs immediately after reaching the settlement; they unlock appraisal and crafting respectively.",
          "Sticks and Stones unlocks Heatstone recipes, while In for a Hare, in for a Hound recruits Freki to help locate relic piles.",
          "Do not confuse Norgan’s regional Portcrystals with ordinary mainland crystals: Norgan Portcrystals can only be placed in Norgan, but the Eternal Ferrystone lets you travel between activated crystals without consuming one per trip.",
        ],
      },
      {
        type: "prose",
        title: "Survival rules for Norgan",
        body: [
          "Norgan is a separate northern region reached by the story route rather than by walking off the base-game map. Whiteouts obscure the minimap and block Ferrystone use; exposure to the cold applies Chilled, which reduces maximum Stamina. Heatstones protect the whole party for a time, but shelter, an inn, or a Vitalic Drench is needed to restore Stamina already lost.",
          "Thermal equipment slows the onset of Chilled, while Warming Salves treat frostbite and ice-bound rather than Chilled. The Spirit Compass continues pointing toward your objective during a whiteout. Keep the compass, Heatstones, Vitalic Drenches, and an Arctic Camping Kit available before a long journey.",
        ],
      },
      {
        type: "checklist",
        id: "da-arrival-prep",
        title: "Norgan field preparation",
        description:
          "Use this as a packing and travel check before long Norgan journeys.",
        items: [
          {
            id: "da-arrival-portcrystal",
            label: "Activate the settlement and route Portcrystals",
            detail: "The first Chilling Tidings reward supplies a Norgan Portcrystal",
          },
          {
            id: "da-arrival-eternal-ferrystone",
            label: "Confirm the Eternal Ferrystone is available",
            detail: "It enables repeat travel between activated Portcrystals",
          },
          {
            id: "da-arrival-supplies",
            label: "Pack Heatstones, Vitalic Drenches, and Warming Salves",
            detail: "Share ice-ailment cures with pawns where practical",
          },
          {
            id: "da-arrival-compass",
            label: "Keep the Spirit Compass",
            detail: "It remains useful when whiteouts hide map information",
          },
        ],
      },
      {
        type: "links",
        title: "Starting and expansion references",
        items: [
          {
            label: "Capcom — Dark Arisen launch",
            url: "https://us-store.captown.capcom.com/blogs/news/0000036",
          },
          {
            label: "PC Gamer — How to start Dark Arisen",
            url: "https://www.pcgamer.com/games/rpg/dragons-dogma-2-how-to-start-dark-arisen/",
          },
          {
            label: "Game8 — Chilling Tidings",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630461",
          },
          {
            label: "Game8 — Expansion content and release information",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/446086",
          },
          {
            label: "AllThings.how — Surviving whiteouts",
            url: "https://allthings.how/how-to-stay-warm-in-norgan-s-whiteouts-dragon-s-dogma-2-dark-arisen/",
          },
        ],
      },
    ],
  },
  {
    id: "dark-arisen-norgan",
    navLabel: "Norgan story",
    kicker: "Expansion · Act I",
    title: "The Fallen Dragon, the Sage, and the three riddles",
    summary:
      "Complete the first Norgan encounters, solve the Sage’s Wisdom quests, and establish the route into northern Norgan.",
    icon: "sword",
    blocks: [
      {
        type: "quest",
        id: "da-rumbles-north",
        title: "Rumbles in the North",
        start:
          "Speak to Jiera in the Norgandian Settlement after completing Chilling Tidings.",
        timing:
          "Prepare for a dragon encounter at the Mountain Stronghold; you do not need to exhaust its entire health bar.",
        reward: "100,000 XP.",
        steps: [
          "Follow the main path north from the settlement to Rivercave Campground. Activate the nearby Portcrystal and continue up the ruined stairs and frozen river toward the stronghold.",
          "Enter the hall prepared for battle. Concentrate on the Fallen Dragon’s two front limbs; removing roughly two to three health bars triggers the scripted conclusion.",
          "Use area damage to control the zombie adds without letting them surround your back line. Return to the settlement, leave the house, and report to Dorin.",
        ],
      },
      {
        type: "quest",
        id: "da-seeking-sage",
        title: "Seeking the Sage and the three Sage’s Wisdom riddles",
        start:
          "Speak to Dorin in the Norgandian Settlement after Rumbles in the North.",
        timing:
          "Bring a climbing hook and at least five Heatstones for the journey and blizzard fights. All three riddles must be answered before the quest concludes.",
        reward:
          "The sequential Sphinx chest rewards are a Norgan Portcrystal, 6,000 Rift Crystals, and an Eternal Wakestone. Completion opens Sealed History.",
        steps: [
          "Follow Dorin to the watchtower, climb to the top, and open the chest for the Spirit Compass. Return to him for a climbing hook and follow the compass toward the Shrine of Wisdom.",
          "For Riddle of the Body, speak to Dwayne and rest at the Norgandian Inn until you hear the giant. Follow the sighting outside the north exit. Team up with Dorin at Nival Gorge Collapse, defeat the Mournful Giant, and present its tusk to the Sage.",
          "For Riddle of the Soul, enter Beorcan Stronghold, uncover the snow-covered opening southwest of the stronghold, reach the upper courtyard, and defeat Fimbl. Present the Frozen Wyrmslife Crystal to the Sage.",
          "For Riddle of the Will, speak to Polyeidus, return to the Mountain Stronghold, and collect the Decorative Brooch in the central area. Clear the ghoul encounter, then present the brooch to the Sage.",
          "Return to Polyeidus after all three answers and open the corresponding Sphinx reward chests.",
        ],
        tips: [
          "The Eternal Ferrystone makes the repeated return trips to the Shrine of Wisdom much less costly.",
          "The riddle rewards are sequential: doing all three before opening any chest does not forfeit a reward.",
        ],
      },
      {
        type: "quest",
        id: "da-sealed-history",
        title: "Sealed History",
        start:
          "Speak to Polyeidus after completing Seeking the Sage, then meet the Vermund Commission soldiers at Rivercave Campground.",
        timing:
          "Activate the Northwall Campground and Sealed Study Portcrystals on the first visit to prevent a long repeat journey.",
        steps: [
          "Join the soldiers for the Mountain Stronghold assault. During the ambush, search west of the group, defeat the saurians, and rescue Amos before regrouping with Wash.",
          "Break the ice holding the stronghold gate, clear the enemies inside, then climb the west tower and use the mechanism in the other tower to open the next gate.",
          "Pass Northwall Campground, defeat the ogre on the icy path, and continue to the Sealed Study. Enter the archives on the left and activate the nearby Portcrystal.",
          "Let Polyeidus research the texts for one day. Rest at an inn or campsite, then return to finish the quest and open The Castle in the Ice.",
        ],
      },
      {
        type: "checklist",
        id: "da-story-act-one",
        title: "Act I completion check",
        items: [
          { id: "da-main-chilling", label: "Chilling Tidings" },
          { id: "da-main-rumbles", label: "Rumbles in the North" },
          {
            id: "da-main-seeking",
            label: "Seeking the Sage",
            detail: "Includes all three Sage’s Wisdom riddles",
          },
          {
            id: "da-main-sealed",
            label: "Sealed History",
            detail: "Mountain Stronghold, Amos rescue, and Sealed Study",
          },
        ],
      },
      {
        type: "links",
        title: "Norgan Act I references",
        items: [
          {
            label: "Into Indie Games — Ilda’s three deliveries",
            url: "https://intoindiegames.com/walkthroughs/dragons-dogma-2-dark-arisen-rumbles-in-the-north-walkthrough/",
          },
          {
            label: "Into Indie Games — the hounds and Heatstone gathering",
            url: "https://intoindiegames.com/walkthroughs/dragons-dogma-2-dark-arisen-seeking-the-sage-walkthrough/",
          },
          {
            label: "GAMES.GG — Sticks and Stones and Ryatt’s turn-in",
            url: "https://games.gg/dragon-s-dogma-2/guides/dragon-s-dogma-2-dark-arisen-sticks-and-stones-quest/",
          },
          {
            label: "Into Indie Games — Dwayne’s hunts, Village Defense and Flight in the Night",
            url: "https://intoindiegames.com/walkthroughs/dragons-dogma-2-dark-arisen-sealed-history-walkthrough/",
          },
          {
            label: "VGC — The Truant Soldier and Amos’s location",
            url: "https://www.videogameschronicle.com/guide/dd2-dark-arisen-where-to-find-amos-the-truant-soldier-quest-guide/",
          },
          {
            label: "IndiaTimes — The Snatching-Beast supply locations",
            url: "https://sportsrant.indiatimes.com/gaming/dragons-dogma-2-dark-arisen-the-snatching-beast-walkthrough-all-five-supply-pack-locations-and-rewards/articleshow/134857010.html",
          },
          {
            label: "Game8 — Rumbles in the North",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630459",
          },
          {
            label: "Game8 — Seeking the Sage and all three riddles",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630614",
          },
          {
            label: "Game8 — Sealed History",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630823",
          },
        ],
      },
    ],
  },
  {
    id: "dark-arisen-endgame",
    navLabel: "Norgan endings",
    kicker: "Expansion · Acts II & III",
    title: "Lorade Castle, Mordria Temple, and the true ending",
    summary:
      "Navigate the intertwined Soul Searching quests, preserve Eir’s best outcome, defeat the Fallen Dragon, and complete the post-game Satanachia route.",
    icon: "flag",
    blocks: [
      {
        type: "quest",
        id: "da-castle-ice",
        title: "The Castle in the Ice",
        start:
          "After Sealed History, use the elevator in the Mountain Stronghold and follow Eir into the Norgan Snowfield.",
        timing:
          "Bring Heatstones and place a Norgan Portcrystal near the ice wall before travelling to Gagana’s Grotto. The corpse choice determines whether the story can continue.",
        steps: [
          "Help Eir reach the ice wall. Prepare for the whiteout route, then travel southeast to Gagana’s Grotto and activate its Portcrystal.",
          "Place one saurian on each of the three pyres to summon Gagana. Defeat it for Firebird Tallow, return to the Mountain Stronghold, and use the treated ballista to break the ice wall.",
          "Descend through Snowfall Valley Cavity, cross the underground lake route to Lorade Castle, activate the castle Portcrystal, and follow Eir inside.",
          "Choose to spare the corpse. Destroying it fulfills the nightmare and produces the bad ending/Game Over. Return to the Sage to learn how the Fallen Dragon can be saved.",
        ],
      },
      {
        type: "quest",
        id: "da-soul-searching",
        title: "Soul Searching",
        start:
          "Speak to Polyeidus at the Sealed Study after The Castle in the Ice.",
        timing:
          "This quest alternates with Where There’s a Will, There’s a Way. Carry Heatstones in the Snowfield and be ready for an extended derelict and castletown route.",
        steps: [
          "Find the derelict beneath Norgan Snowfield and transcribe the Grotesquerie, Hero’s Blade, and Evil’s Emergence slabs. The last slab is broken, with the missing section behind a nearby hidden opening.",
          "Return the transcriptions to Polyeidus and wait one day. Travel toward Lorade Castletown, defeat the Blemmyae at Putrid Copse, and rescue Morgus and the explosives.",
          "Use four explosive casks on the castletown gate, clear the ambush, and activate Castletown Campground’s Portcrystal. Continue through the barracks ruins to Abyss Ridge and meet the Pathfinder.",
          "Advance Where There’s a Will, There’s a Way until the story returns here. At Mordria Fault, follow Rovall’s light rather than stopping to aid Eir; Eir rejoins later and the choice has no lasting story benefit.",
          "Continue beyond the gate after the Dullahan encounter, watch the settlement cutscenes, and collect the Godsbane at the end of the sequence.",
        ],
      },
      {
        type: "quest",
        id: "da-will-way",
        title: "Where There’s a Will, There’s a Way",
        start:
          "Speak to Eir at Lorade Castle after receiving the Sage’s guidance.",
        timing:
          "Progress this in tandem with Soul Searching. Prepare for elite encounters and Willan Barbatos before entering Mordria Temple.",
        reward: "220,000 XP and access to Reunion.",
        steps: [
          "Leave your main pawn guarding Rovall’s remains and accompany Eir alone. Activate both rampart statues using the climbing hook and side passages, then defeat the three Revenants at the final rift.",
          "Complete the linked Soul Searching objectives. At the Shrine of Wisdom, ask the Sphinx to carry you to Mordria Temple and defeat the Lesser Demon before departure.",
          "Inside Mordria Temple, skip the summit elevator initially. Take the right-hand opening, follow the icy outer descent, defeat the Blemmyae, and take the key from the guard’s corpse to unlock Eir’s route.",
          "Defeat the two successive Lesser Demons, use the nearby Riftstone to adjust pawns, and engage Willan Barbatos. Follow him through the portal and defeat him again alongside six Revenants and summoned enemies.",
        ],
        choices: [
          {
            label: "Stop to help Eir against the Fallen Dragon",
            result:
              "Eir becomes upset, but the story continues and she rejoins later. This is slower and provides no better ending.",
          },
          {
            label: "Follow Rovall’s light immediately",
            result:
              "The faster route recommended by the quest walkthrough; it does not lock you out of the true ending.",
          },
        ],
      },
      {
        type: "quest",
        id: "da-reunion",
        title: "Reunion",
        start:
          "Meet Eir at Mordria Temple’s elevator after completing Where There’s a Will, There’s a Way.",
        timing:
          "This is the expansion’s normal-ending boss. Equip your best gear, bring strong pawns and cooked meat, and use the firepit at the summit before committing.",
        reward:
          "450,000 XP, 100,000 gold, a Norgan Portcrystal, and access to Into Rancor and post-game Rancors.",
        steps: [
          "Ride the elevator, prepare at the summit firepit, and cross the gap outside to reach the ritual grounds.",
          "Attack the Fallen Dragon’s front limbs and other exposed fleshy areas. Ranged characters should use the glowing chest and lowered neck when those openings appear.",
          "Clear the small ghouls promptly with area attacks. When the dragon charges its devastating breath attack, take cover behind rocks at the arena edge until the blast passes.",
        ],
      },
      {
        type: "quest",
        id: "da-into-rancor",
        title: "Into Rancor",
        start:
          "After Reunion, speak to Polyeidus at Castletown Campground, then meet the Pathfinder at Abyss Ridge.",
        timing:
          "Complete four Rancor Vortexes before opening Niflhel. Visit your chosen Obelisks during Ruin-Night for Maister challenges before finishing this fight.",
        reward:
          "500,000 XP, plus additional XP, Discipline Points, and rare Spoils from Satanachia. Victory produces the true ending.",
        steps: [
          "Receive the Soulless Godsbane and use the Eye of the Sphinx from your inventory to reveal purple Rancor Vortex icons on the map.",
          "Clear four Vortex encounters. Each seals the area and sends waves of enemies and several minibosses at the party before awarding its loot.",
          "Return to the Pathfinder at Abyss Ridge. Brandish the empowered Blade of Rancor at the bridge to open Niflhel, prepare at the nearby camp, and jump from the bridge.",
          "Defeat Satanachia in Niflhel Depth. Focus attacks on the third eye during the red-orb cast to interrupt the hex. Winning restores daylight. Using the Blade of Rancor again at Abyss Ridge restarts Ruin-Night until you win another rematch.",
        ],
      },
      {
        type: "table",
        title: "All Dark Arisen endings",
        columns: ["Ending", "Requirement", "Outcome"],
        rows: [
          [
            "Normal",
            "Spare the corpse in The Castle in the Ice and defeat the Fallen Dragon in Reunion.",
            "Rovall is freed and Eir thanks you, but darkness still covers Norgan after the credits.",
          ],
          [
            "True",
            "Complete Reunion, then finish Into Rancor by defeating Satanachia.",
            "Satanachia’s plan is stopped and peace and clear skies return to Norgan.",
          ],
          [
            "Bad",
            "Destroy the corpse in The Castle in the Ice.",
            "The nightmare is fulfilled and the resulting Game Over forces a reload before the decision.",
          ],
          [
            "Secret bad cutscene",
            "Die during the Satanachia encounter after unlocking the normal ending.",
            "A special defeat cutscene plays; reload and retry the boss.",
          ],
        ],
      },
      {
        type: "checklist",
        id: "da-story-act-two",
        title: "Act II, finale, and post-game check",
        items: [
          { id: "da-main-castle", label: "The Castle in the Ice" },
          {
            id: "da-main-soul",
            label: "Soul Searching",
            detail: "Three transcriptions, Morgus rescue, and Rovall’s light",
          },
          {
            id: "da-main-will",
            label: "Where There’s a Will, There’s a Way",
            detail: "Lorade rifts and Willan Barbatos",
          },
          {
            id: "da-main-reunion",
            label: "Reunion",
            detail: "Defeat the Fallen Dragon",
          },
          {
            id: "da-main-rancor",
            label: "Into Rancor",
            detail: "Four Vortexes and Satanachia for the true ending",
          },
        ],
      },
      {
        type: "links",
        title: "Norgan finale references",
        items: [
          {
            label: "Into Indie Games — Skoll, Aymond, the Blackdog and Soul Searching",
            url: "https://intoindiegames.com/walkthroughs/dragons-dogma-2-dark-arisen-soul-searching-walkthrough-part-1/",
          },
          {
            label: "Into Indie Games — four vortexes and Satanachia’s third eye",
            url: "https://intoindiegames.com/walkthroughs/dragons-dogma-2-dark-arisen-into-rancor-walkthrough/",
          },
          {
            label: "AllThings.how — the Blade of Rancor and restarting Ruin-Night",
            url: "https://allthings.how/dragon-s-dogma-2-dark-arisen-how-to-get-the-blade-of-rancor-and-open-niflhel-into-rancor-walkthrough/",
          },
          {
            label: "Game8 — The Castle in the Ice",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630849",
          },
          {
            label: "Game8 — Soul Searching",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630954",
          },
          {
            label: "Game8 — Where There’s a Will, There’s a Way",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/631008",
          },
          {
            label: "Game8 — Reunion and the Fallen Dragon",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/631035",
          },
          {
            label: "Game8 — Into Rancor",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/631202",
          },
          {
            label: "Game8 — All Dark Arisen endings",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630999",
          },
        ],
      },
    ],
  },
  {
    id: "dark-arisen-relics",
    navLabel: "Relics & skills",
    kicker: "Expansion · Character power",
    title: "Spoils, randomized Relics, Obelisks, and the Norgan quest sweep",
    summary:
      "Turn unidentified Spoils into useful equipment, use deterministic crafting as a fallback, unlock all new skill tiers and augments, and track Norgan side quests.",
    icon: "gem",
    blocks: [
      {
        type: "steps",
        title: "The Norgan gear loop",
        items: [
          {
            title: "Loot Spoils and relic piles",
            body: "Beorcans and other Norgan enemies can drop Spoils; relic piles provide additional rolls. Stronger enemies and later regions offer better rarities. Freki can help locate piles after her unlock quest.",
          },
          {
            title: "Complete Relics of the Past, then appraise with Jiera",
            body: "Pay Jiera Rift Crystals to identify equipment. Trading Spoils for Rift Crystals is a separate option. Norgan relic equipment has randomized stats and skill enhancements and cannot be upgraded by the base-game blacksmith route.",
          },
          {
            title: "Use Hal’s crafting to fill bad-luck gaps",
            body: "Hammer and Tongs unlocks deterministic gear crafting. Treat this as the dependable baseline while you continue appraising for stronger stat and skill combinations.",
          },
          {
            title: "Invest at Obelisks of Benediction",
            body: "Buy new vocation skills with Discipline Points and use Offering Flames from Lost Rites to unlock advanced forms. The optional 7,000-DCP Spoils bonus is temporary. Buy the permanent stat boost first if you are short on Discipline.",
          },
        ],
      },
      {
        type: "table",
        title: "Spoils rarity and what to expect",
        columns: ["Rarity", "Equipment outcome", "Best source"],
        rows: [
          [
            "Level 1–2",
            "Basic stats and one special skill enhancement.",
            "Early Norgan enemies and relic piles.",
          ],
          [
            "Level 3–4",
            "Higher stats and additional special skill enhancements as rarity rises.",
            "Stronger enemies, later areas, and harder encounters.",
          ],
          [
            "Level 5",
            "High-end randomized equipment.",
            "The Fallen Dragon guarantees a reward; Empowered Rancor bosses can be farmed afterward.",
          ],
          [
            "Ultimate",
            "Special reward associated with an empowered rematch. Ordinary Ancient gear also appears at lower levels.",
            "Player reports point to Empowered Satanachia. Do not count on Ultimate Spoils from your first story clear or on repeat drops.",
          ],
        ],
      },
      {
        type: "quest",
        id: "da-relics-past",
        title: "Relics of the Past",
        start:
          "Speak to Jiera in the Norgandian Settlement after Chilling Tidings.",
        timing:
          "Do this immediately on arrival; the quest is the appraisal tutorial and a prerequisite for other Norgan side content.",
        reward:
          "3,000 XP and permanent access to Jiera’s Spoils appraisal.",
        steps: [
          "Find one unidentified Spoils item. Try the submerged debris in the second waterfall pool at Valgr Ravine.",
          "Return to Jiera with the item and choose the dialogue about relics. She supplies Rift Crystals for your first appraisal.",
          "Use Appraise for equipment or trade unneeded Spoils for Rift Crystals.",
        ],
      },
      {
        type: "quest",
        id: "da-hammer-tongs",
        title: "Hammer and Tongs",
        start: "Speak to Hal in the Norgandian Settlement.",
        timing:
          "Complete this early to establish a non-RNG equipment route. Bring or find a climbing hook for the Abandoned Village approach.",
        reward:
          "6,000 XP, Azure Ore, Snowoak Bark, and permanent gear crafting at Hal’s forge.",
        steps: [
          "Accept Hal’s request for a Winterweed Blossom.",
          "Approach the marked Abandoned Village from the north. The southern gate is locked; circle around the cliff and descend by rappel.",
          "Search the southeast part of the village for the blossom. A house chest in that area can also supply a climbing hook.",
          "Return the blossom to Hal to unlock crafting and begin filling equipment gaps while you appraise Spoils.",
        ],
      },
      {
        type: "table",
        title: "New weapon-skill structure by vocation",
        columns: ["Vocation", "New base skill", "Advanced form", "Post-story Maister skill"],
        rows: [
          ["Fighter", "Whirlwind Strike", "Hurricane Strike", "Shield Precision"],
          ["Archer", "Falcon Arrow", "Kite Arrow", "Cloudburst Shot"],
          ["Mage", "Virtuous Bolt", "Exalted Bolt", "Benediction"],
          ["Thief", "Fanged Schism", "Fanged Rift", "Combustive Caper"],
          ["Warrior", "Iron Cleave", "Steel Cleave", "Blood Pact"],
          [
            "Sorcerer",
            "Brontide",
            "High Brontide",
            "Chilling Embrace",
          ],
          [
            "Mystic Spearhand",
            "Bataille Twinne",
            "Bataille Idole",
            "Hindridge Mirke",
          ],
          [
            "Magick Archer",
            "Shadebind Bolt",
            "Shadefetter Bolt",
            "Harmonic Pentad",
          ],
          [
            "Trickster",
            "Curing Cloud + Diverting Fume",
            "Vitalising Vapor + Rousing Aroma",
            "Dream Giant’s Pommel",
          ],
          [
            "Warfarer",
            "No dedicated new skill line",
            "—",
            "Can use compatible weapons and skills from other vocations",
          ],
        ],
      },
      {
        type: "prose",
        title: "Unlocking skills and new augments",
        body: [
          "Norgan’s Obelisks sell most base skills for 2,500 DCP. Budget 5,000 each for Brontide and Shadebind Bolt. Trickster has two skill lines. Offer one Flame per Obelisk to access the advanced skill and permanent stat increase, each sold separately for 5,000 DCP. Return during Ruin-Night after Reunion to challenge the Maister spirit.",
          "Dark Arisen also adds five treatise-learned augments: Advertence helps reveal previously encountered enemies’ dropped items on the minimap; Fortuity can add chest gold and monster meat drops; Generosity partly shares healing and Stamina recovery with nearby pawns; Lupinity reduces jump and dash Stamina use while accompanied by the hound; and Proficiency reduces the Stamina cost of the highest form of a weapon skill. Read each Treatise, then equip the augment at camp. The Augmentum Scriptura sold by Dwayne for 20 Norgan Ducats raises the equipped-augment cap to seven for the Arisen and main pawn.",
        ],
      },
      {
        type: "table",
        title: "Feature unlocks worth prioritizing",
        columns: ["Feature", "Unlock", "Use"],
        rows: [
          [
            "Spoils appraisal",
            "Relics of the Past",
            "Randomized Norgan weapons and armor with skill enhancements.",
          ],
          [
            "Gear crafting",
            "Hammer and Tongs",
            "A deterministic alternative to unfavorable appraisal rolls.",
          ],
          [
            "Transmog / Tailor Equipment",
            "Reaching the Far Shore",
            "Change appraised Norgan armor’s appearance at Hal; base-game armor is not generally made transmoggable.",
          ],
          [
            "Freki’s relic tracking",
            "In for a Hare, in for a Hound",
            "Feed her meat so she can help locate relic piles.",
          ],
          [
            "Heatstone recipes",
            "Sticks and Stones",
            "Craft protection against Chilled during whiteouts.",
          ],
          [
            "Rancors and true ending",
            "Reunion, then Into Rancor",
            "Repeatable combat rewards, Empowered bosses, Ultimate Spoils, and the true ending.",
          ],
        ],
      },
      {
        type: "checklist",
        id: "da-side-quests",
        title: "Norgan side-quest checklist",
        description:
          "These are suggested times to check for quests. Some starts depend on where the Commission has moved or whether you have met an NPC. The quest log takes priority if your game shows a different objective.",
        items: [
          {
            id: "da-side-relics-past",
            label: "Relics of the Past",
            detail: "Norgandian Settlement · after Chilling Tidings · appraisal",
          },
          {
            id: "da-side-hammer-tongs",
            label: "Hammer and Tongs",
            detail: "Norgandian Settlement · speak to Hal · gear crafting",
          },
          {
            id: "da-side-hare-hound",
            label: "In for a Hare, in for a Hound",
            detail: "Norgandian Settlement · speak to Ilsa · Freki",
          },
          {
            id: "da-side-vermund",
            label: "Oh, to be in Vermund",
            detail: "Ilda after Rumbles in the North · bring a Rabbit Pelt, Noonbloom and a spare Courtly Tunic",
          },
          {
            id: "da-side-sticks-stones",
            label: "Sticks and Stones",
            detail: "Broken Bridge · start Seeking the Sage and speak to Morgus · Heatstone recipes",
          },
          {
            id: "da-side-culling",
            label: "When the Culling Gets Tough",
            detail: "Norgandian Settlement · after Seeking the Sage · opens Bout of Passage",
          },
          {
            id: "da-side-truant",
            label: "The Truant Soldier",
            detail: "Chrona at Mountain Stronghold · rescue Amos northeast of the east exit and check in at Northwall Campground",
          },
          {
            id: "da-side-direwolf",
            label: "A Direwolf Delicacy",
            detail: "Norgandian Settlement · after In for a Hare, in for a Hound",
          },
          {
            id: "da-side-far-shore",
            label: "Reaching the Far Shore",
            detail: "Jiera · fight Fimbl and retrieve the tailoring treatise from Lakeside Grotto",
          },
          {
            id: "da-side-flight-night",
            label: "Flight in the Night",
            detail: "Ilda after Oh, to Be in Vermund · escort her to the Sealed Study at night and return the letter to Dorin",
          },
          {
            id: "da-side-bout-passage",
            label: "Bout of Passage",
            detail: "Norgandian Settlement · after When the Culling Gets Tough",
          },
          {
            id: "da-side-howl-dark",
            label: "A Howl in the Dark",
            detail: "Morgus at Northwall Campground after Sticks and Stones · hunt at night with holy damage",
          },
          {
            id: "da-side-quilt-feather",
            label: "Quilt Me Down With a Feather",
            detail: "Aymond after The Castle in the Ice · bring intact plumes from Gagana’s nest",
          },
          {
            id: "da-side-snatching-beast",
            label: "The Snatching-Beast",
            detail: "Wash at Mountain Stronghold · deliver all five unopened packs at Northwall Campground",
          },
          {
            id: "da-side-hals-treasure",
            label: "Hal’s Treasure Hunt",
            detail: "Hal · check after The Castle in the Ice and Village Defense · Frostbright Ring",
          },
          {
            id: "da-side-keepsake",
            label: "A Keepsake, for Your Sake",
            detail: "Consult Polyeidus about the northern tremor · possible Treatise on Proficiency",
          },
          {
            id: "da-side-temple",
            label: "Back to the Temple",
            detail: "Meet Aymond at Castletown Campground after Quilt Me Down with a Feather · protect him at Mordria Temple",
          },
          {
            id: "da-side-beyond",
            label: "Beyond Ruin-Night",
            detail: "Norgandian Inn · look for Eir’s letter after daylight returns",
          },
          {
            id: "da-side-hound-bone",
            label: "A Hound and His Bone",
            detail: "After A Direwolf Delicacy · track Skoll with Freki and carry him safely home to Ilsa",
          },
          {
            id: "da-side-obelisks",
            label: "The Obelisks of Benediction",
            detail: "Find an Obelisk in Norgan · Offering Flames unlock more purchases",
          },
          {
            id: "da-side-village-defense",
            label: "Village Defense",
            detail: "Check with Dorin by the settlement bonfire · defend the village overnight",
          },
          {
            id: "da-side-stranger-snowfield",
            label: "The Stranger in the Snowfield",
            detail: "Check with Amos after The Truant Soldier · look for Aymond at camps and on the road",
          },
          {
            id: "da-side-no-spoils",
            label: "No Spoils Get Left Behind",
            detail: "Chrona after The Castle in the Ice · recover lost loot in Putrid Copse",
          },
        ],
      },
      {
        type: "links",
        title: "Relic, skill, and quest references",
        items: [
          {
            label: "TheClick — Norgan quest index and alternate rewards",
            url: "https://www.theclick.gg/dragons-dogma-2-norgan-side-quests/",
          },
          {
            label: "AllThings.how — Jiera’s first appraisal",
            url: "https://allthings.how/dragon-s-dogma-2-dark-arisen-relics-of-the-past-walkthrough-spoils-and-jiera-s-appraisal/",
          },
          {
            label: "VGC — Hal’s Treasure Hunt",
            url: "https://www.videogameschronicle.com/guide/dd2-dark-arisen-hals-treasure-hunt-quest-guide/",
          },
          {
            label: "VGC — Reaching the Far Shore and tailoring",
            url: "https://www.videogameschronicle.com/guide/dd2-dark-arisen-transmog-how-to-change-armor-appearance/",
          },
          {
            label: "Push Square — Obelisk map and permanent upgrades",
            url: "https://www.pushsquare.com/guides/dragons-dogma-2-dark-arisen-all-obelisk-locations-and-vocation-skill-unlocks",
          },
          {
            label: "KeenGamer — Obelisk costs and skill exceptions",
            url: "https://www.keengamer.com/articles/guides/dragons-dogma-2-dark-arisen-all-obelisk-locations/",
          },
          {
            label: "DD2 field guide — Maister spirits during Ruin-Night",
            url: "https://dragonsdogma2.org/maister-skills/",
          },
          {
            label: "Game8 — Spoils explained",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/631338",
          },
          {
            label: "Game8 — All new weapon skills",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630456",
          },
          {
            label: "Game8 — Reaching the Far Shore and transmog",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630931",
          },
          {
            label: "Game8 — All Dark Arisen quests",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/629113",
          },
          {
            label: "AllThings.how — New augments and seventh slot",
            url: "https://allthings.how/dragon-s-dogma-2-dark-arisen-the-five-new-augments-and-a-seventh-augment-slot/",
          },
        ],
      },
    ],
  },
  {
    id: "dark-arisen-lost-rites",
    navLabel: "Lost Rites",
    kicker: "Expansion · Dungeons & Hard Mode",
    title: "All 12 Lost Rites, one-time rewards, and repeat farming",
    summary:
      "Start the proving-ground track, prepare for each dungeon’s special condition, collect every first-clear reward, and understand what actually respawns.",
    icon: "list",
    blocks: [
      {
        type: "steps",
        title: "Start and route the Lost Rites",
        items: [
          {
            title: "Begin with Captain Brant",
            body: "At night in the Stardrop Inn, choose “About the uncovered ruins…”. This directs you to Darkhorde Cave southwest of Malachite Forest and the first proving ground, Devilkin Hollow.",
          },
          {
            title: "Claim the Proving Ground Compass",
            body: "Clear Devilkin Hollow to receive the compass. Use it from your inventory to reveal the other Lost Rites on the world map.",
          },
          {
            title: "Clear the weapon dungeons first",
            body: "Devilkin Hollow, Daemons’ Corral, and Sunken Spire supply fixed first-clear weapons. Match the second and third dungeons to your vocation for the biggest immediate upgrade.",
          },
          {
            title: "Return with the Empowered Godsbane Blade",
            body: "Interminable Corridor and most Battahl dungeons require it for entry; bring it to open sealed rooms inside Daemons’ Corral and Sunken Spire as well. Other dungeons impose party-weight, vocation, loadout, or weapon-skill restrictions.",
          },
          {
            title: "Finish the Unmoored trio during the endgame",
            body: "Molten Gauntlet, Seafloor Sepulcher, and Final Proving Ground only appear in the Unmoored World. Complete them before activating the final Seafloor Shrine beacon.",
          },
        ],
      },
      {
        type: "table",
        title: "All 12 Lost Rites and their first-clear rewards",
        columns: ["Dungeon", "Region / rule", "Notable first-clear loot"],
        rows: [
          [
            "Devilkin Hollow",
            "Vermund · introductory proving ground",
            "Hexfinger, Dread Tusk, Calycate Scepter, Proving Ground Compass, Offering Flame",
          ],
          [
            "Daemons’ Corral",
            "Vermund · bring the Empowered Godsbane Blade for sealed rooms",
            "Scarbrand, Prickled Pomander, Nerodia, Mystic Eye, Offering Flame",
          ],
          [
            "Sunken Spire",
            "Vermund · bring the Empowered Godsbane Blade for sealed rooms",
            "Memento Draco, Iridian Sigils, Kinslayer, Cavicorn Bow, Staunch Sabatons, Offering Flame",
          ],
          [
            "Interminable Corridor",
            "Vermund · party must be Very Light; blade required for entry",
            "Ophidian Diadem, Ring of Imperception, Fleetstride Cuisses, Kibisis Coat, Band of Dunscaith, two capes, Offering Flame",
          ],
          [
            "Mired Conduit",
            "Battahl · complete four Lost Rites first",
            "Allegoric Plate, Meteoric Cuisses, Offering Flame",
          ],
          [
            "Embersand Mine",
            "Battahl · remove grimoires, enchanted weapons and elemental weapon skills from the whole party",
            "Glory Laurel, Eldritch Threnody, Canopy of Plenty, Padarn’s Wrap, Offering Flame",
          ],
          [
            "Shrouded Warren",
            "Battahl · only the Arisen and main pawn may enter",
            "Lex Talionis, Insidiator’s Boots, 100,000 gold, Rings of Dragonsbane and Exorcism, Offering Flame",
          ],
          [
            "Precipitous Catacombs",
            "Battahl · Arisen must be Archer or Magick Archer",
            "Portcrystal and Offering Flame below the Drake arena, plus Catamount Jacket and Glasrew Galea",
          ],
          [
            "Wyrmsblood Arena",
            "Battahl · Arisen can equip at most two weapon skills",
            "Wildskirl Breeches, Chimeric Cloak, Crown of Blades, Wyrmscale Cuirass, Steelsilk Sabatons, Offering Flame",
          ],
          [
            "Molten Gauntlet",
            "Unmoored World · available only after reaching that endgame state",
            "Reaper’s Tread, Triumpher’s Guerdon, Treatise on Generosity, Horns of Moloch and Thorns of Agony",
          ],
          [
            "Seafloor Sepulcher",
            "Unmoored World · complete before the final beacon",
            "Pyrolytic Cloth, Circumventor’s Burthen and a choice of vocation weapon. Each Ephemeral Key opens one chest.",
          ],
          [
            "Final Proving Ground",
            "Unmoored World · final challenge and achievement-related encounters",
            "Two Dragonslayer’s Mantles, Dogma Demolisher pawn badge, rings and upgrade materials; requires both other Unmoored trials",
          ],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "First-clear loot is one-time; dungeons are repeatable",
        body: "Each regular-world trial contains a single Offering Flame. The seabed trials have none. Store unique gear you might want later. When a cleared trial’s map icon signals a reset, inspect its entry conditions and revisit it for materials. Reports differ on Devilkin Hollow’s reset behavior.",
      },
      {
        type: "table",
        title: "Hard Mode at a glance",
        columns: ["Topic", "How it works"],
        rows: [
          [
            "Availability",
            "Added in free Title Update 4.0 for base-game and expansion players; select it for a new save or change from the title-screen Options → Game Settings menu.",
          ],
          [
            "Combat effect",
            "Enemies hit harder and have stronger resistances, making ordinary encounters and bosses substantially more dangerous.",
          ],
          [
            "Reward effect",
            "Defeated enemies grant increased XP and Discipline Points, accelerating character and vocation growth.",
          ],
          [
            "Changing back",
            "Once Hard Mode is enabled, the standard restriction is to reach an ending before returning to Normal or Casual. Decide before switching an established save.",
          ],
        ],
      },
      {
        type: "checklist",
        id: "da-lost-rites-checklist",
        title: "Lost Rites completion checklist",
        description:
          "Track first-clear unique loot and Offering Flames separately from repeat-farming runs.",
        items: [
          {
            id: "da-lr-devilkin",
            label: "Devilkin Hollow",
            detail: "Vermund · Proving Ground Compass and three weapon rewards",
          },
          {
            id: "da-lr-daemon",
            label: "Daemons’ Corral",
            detail: "Vermund · Scarbrand, Prickled Pomander, Nerodia",
          },
          {
            id: "da-lr-sunken",
            label: "Sunken Spire",
            detail: "Vermund · Memento Draco, Iridian Sigils, Kinslayer, Cavicorn Bow",
          },
          {
            id: "da-lr-interminable",
            label: "Interminable Corridor",
            detail: "Vermund · Very Light party condition",
          },
          {
            id: "da-lr-mired",
            label: "Mired Conduit",
            detail: "Battahl · requires four completed Lost Rites",
          },
          {
            id: "da-lr-embersand",
            label: "Embersand Mine",
            detail: "Battahl · remove grimoires, enchanted weapons and elemental weapon skills from the whole party",
          },
          {
            id: "da-lr-shrouded",
            label: "Shrouded Warren",
            detail: "Battahl · Arisen and main pawn only. Search the hidden Lich chamber for the Flame.",
          },
          {
            id: "da-lr-precipitous",
            label: "Precipitous Catacombs",
            detail: "Battahl · Archer or Magick Archer required",
          },
          {
            id: "da-lr-wyrmsblood",
            label: "Wyrmsblood Arena",
            detail: "Battahl · maximum two equipped weapon skills",
          },
          {
            id: "da-lr-molten",
            label: "Molten Gauntlet",
            detail: "Unmoored World",
          },
          {
            id: "da-lr-seafloor",
            label: "Seafloor Sepulcher",
            detail: "Unmoored World",
          },
          {
            id: "da-lr-final",
            label: "Final Proving Ground",
            detail: "Unmoored World · finish before the last beacon",
          },
        ],
      },
      {
        type: "links",
        title: "Lost Rites and Hard Mode references",
        items: [
          {
            label: "AllThings.how — the Corral’s three pens and Cyclops chamber",
            url: "https://allthings.how/daemons-corral-walkthrough-in-dragon-s-dogma-2-dark-arisen-cyclops-and-rewards/",
          },
          {
            label: "AllThings.how — Seafloor Sepulcher, Ephemeral Key and weapon enhancement",
            url: "https://allthings.how/how-to-get-and-upgrade-the-evil-eye-weapon-in-dragon-s-dogma-2-dark-arisen/",
          },
          {
            label: "KeenGamer — trial restrictions and hidden Offering Flames",
            url: "https://www.keengamer.com/articles/guides/dragons-dogma-2-dark-arisen-all-12-lost-rites-dungeon-locations-and-rewards/",
          },
          {
            label: "Game8 — Lost Rites locations and rewards",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/625530",
          },
          {
            label: "Game8 — All Lost Rites gear",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630930",
          },
          {
            label: "Game8 — Norgan or Lost Rites first",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630463",
          },
          {
            label: "Game8 — Hard Mode rules",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630394",
          },
        ],
      },
    ],
  },
];