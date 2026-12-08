import type { GuideSection } from "../types";

export const vernworthWalkthroughSections: GuideSection[] = [
  {
    id: "vernworth-main-detailed",
    navLabel: "Vernworth main",
    kicker: "Act I · Brant’s investigation",
    title: "Captain Brant’s quests, step by step",
    summary:
      "The full route from Seat of the Sovran through Feast of Deception, including the palace infiltrations, Trevo Mine, Waldhar’s escape, the Nameless Village, and the masquerade.",
    icon: "sword",
    blocks: [
      {
        type: "callout",
        tone: "tip",
        title: "Recommended order",
        body: "Seat of the Sovran → Disa’s Plot → Monster Culling + Vocation Frustration → The Caged Magistrate → The Nameless Village → The Stolen Throne → An Unsettling Encounter → Feast of Deception. The first three Brant tasks are flexible, but this order front-loads the short infiltration and combines the Trevo objectives.",
      },
      {
        type: "quest",
        id: "seat-of-the-sovran-detailed",
        title: "Seat of the Sovran",
        start:
          "After In Dragon’s Wake and the Vernworth interrogation, leave the interrogation room. At night, speak to Captain Brant inside the Stardrop Inn.",
        timing:
          "Brant is available at night. The young man’s dialogue choice changes the immediate scene, but the guard catches him either way.",
        reward:
          "No separate item reward; opens Brant’s three initial investigations and the route toward the coronation.",
        steps: [
          "Leave the interrogation room. When a young man runs past while fleeing a guard, decide whether to lie or tell the truth when questioned. Lying protects him and connects naturally to The Ornate Box.",
          "Go to the Stardrop Inn at night and follow Brant to the private conversation area.",
          "Listen to his plan to build public support and gather evidence against the false Sovran.",
          "Choose one of the three initial topics: monster culling, the queen regent, or the magistrate. Accepting any one completes Seat of the Sovran.",
          "Return to Brant on later nights to accept the other investigations. The Arisen’s Shadow becomes available as you make progress and should also be completed before Feast of Deception.",
        ],
        tips: [
          "Use benches or the inn to advance time when Brant or another quest NPC is not present. Many ‘missing NPC’ problems are schedule problems, not broken quests.",
        ],
      },
      {
        type: "quest",
        id: "vocation-frustration-detailed",
        title: "Vocation Frustration and Trevo Mine",
        start:
          "After reaching Vernworth, speak to Klaus in the Vocation Guild below Shakir’s Inn and choose Talk. Then speak to Roderick at Roderick’s Smithy to learn where the goblins went.",
        timing:
          "Best completed alongside Monster Culling’s Trevo assignment. It is much more efficient to clear the mine and collect both weapons in one trip.",
        reward:
          "1,200 XP, 7,500 gold, and the Warrior and Sorcerer vocation unlocks.",
        steps: [
          "Travel to Trevo Mine, west/northwest of Vernworth, recognizable by its scaffolding. Enter and clear the goblins as you search for the weapon chests.",
          "For the Two-Hander greatsword, take the right-hand branch when the route divides. A short distance beyond the narrow passage is a room with the gilded chest containing the Two-Hander.",
          "For the Grievous Horns archistaff, backtrack and take the left/northern route into the large multi-level bridge chamber. Descend to its lowest level and follow the narrow eastern/northeastern side path or alcove to the chest.",
          "Rescue the soldiers deeper in the mine if Monster Culling is active. This completes the mine portion of that quest at the same time.",
          "Loot the side passages for treasure, Seeker’s Tokens, and beetles before leaving. Return both requested weapons to Klaus at the Vocation Guild.",
        ],
        tips: [
          "Do not sell or enhance the quest weapons before turning them in. If you already own another greatsword or archistaff, the underlying unlock requirement is the weapon type, but the Trevo chests are the intended early route.",
          "Unlocking Warrior and Sorcerer does not require switching immediately. Keep developing your current vocation while you decide which advanced style suits you.",
        ],
      },
      {
        type: "quest",
        id: "disas-plot-detailed",
        title: "Disa’s Plot",
        start:
          "At the Stardrop Inn at night, choose Tell me of the queen regent. The intended infiltration window is between midnight and dawn.",
        timing:
          "Short and time-sensitive compared with the other initial assignments. Do it first if you want the simplest route.",
        reward: "1,200 XP, 6,500 gold, and a Wakestone.",
        steps: [
          "Go to Vernworth Castle at night. Sonia, a guard allied with Brant, approaches and escorts you to the Guardhouse.",
          "Open the Guardhouse chest and collect the Marcher’s Helm, Marcher’s Armor, and Marcher’s Cuisses. Equip the set for the intended guard disguise.",
          "Enter the castle and reach 2F, then the Castle Offices.",
          "Take the glowing Torn Letter from the office table.",
          "Sven arrives and covers for you. Exit through the nearby window and descend across the rooftops.",
          "Return to Brant at the Stardrop Inn at night and present the Torn Letter through the queen-regent dialogue.",
        ],
        tips: [
          "Keep the Marcher equipment. It is useful again for palace and gaol infiltration.",
          "If you lose the intended disguise, guards may still tolerate you as long as you do not attack, but the supplied route is cleaner and safer.",
        ],
      },
      {
        type: "quest",
        id: "monster-culling-detailed",
        title: "Monster Culling",
        start:
          "Choose Tell me of monster culling during Brant’s nighttime conversation. The three field assignments can be completed in any order.",
        timing:
          "No individual assignment order is mandatory. Combine Trevo with Vocation Frustration and Harve with Scaly Invaders to avoid repeated travel.",
        reward:
          "3,000 XP, 7,000 gold, and the Expeditioner’s Cloak. Also sets up The Arisen’s Shadow.",
        steps: [
          "Trevo Mine: travel west/northwest of Vernworth, clear the goblins, rescue the soldiers deeper inside, and collect the greatsword and archistaff chests for Vocation Frustration.",
          "Harve Village: travel west of Vernworth and find Dylan on the shore beside Stormwind Cave. Enter the cave, defeat the saurians, rescue the surviving soldiers, and lead them back toward the entrance. Speak to Dylan again.",
          "Eastern Vermund freight attack: go to the eastern marker near a wide wooden bridge. Defeat the goblins and saurians attacking the soldiers, then speak with the surviving soldiers afterward.",
          "After all three assignments, return to Brant at the Stardrop Inn at night to complete the quest.",
        ],
        tips: [
          "In Harve, accept Scaly Invaders when Fyoran approaches after the cave rescue. Doing the surface saurian fight in the correct sequence supports Harve’s rebuilding and Ulrika’s later appearances.",
          "Before Harve, consider collecting Wakestone Shards from Vermund Charnel House if you want extra insurance for escort NPCs.",
        ],
      },
      {
        type: "quest",
        id: "caged-magistrate-detailed",
        title: "The Caged Magistrate",
        start:
          "Choose Tell me of the magistrate at the Stardrop Inn. Brant supplies the Gaol Key.",
        timing:
          "Not a conventional hourglass quest, but it opens Waldhar’s later quests and the Towering Earth grimoire. Do it early.",
        reward: "1,200 XP, 7,000 gold, and a Ferrystone.",
        steps: [
          "Enter Vernworth Castle Gaol Tower. Approach from the castle’s south side and meet Otto, or use the cliffside route from the slums. Use the Gaol Key where required.",
          "Open Magistrate Waldhar’s cell, exhaust his dialogue, and select Urge him to escape. He refuses to leave without a refuge containing books.",
          "Go to The Gracious Hand in the Vernworth slums and speak to Kendrick outside. Provide food and a 1,000-gold donation; a Dried Spud can be found inside if you need one.",
          "Kendrick starts The Heel of History. Speak to Harvey and Rick outside and Aimee inside, then follow Kendrick to the ruined tower and enter the Gracious Hand’s Vaults.",
          "Find Malcolm and follow him to the underground library. Return to Waldhar and tell him about the archive.",
          "Escort Waldhar out through the dungeon exit, using the Gaol Key where required. Grabbing and carrying him can speed up the escort.",
          "After the exterior scene, report to Brant at night.",
        ],
        tips: [
          "Keep the Gaol Key. It can help if you are arrested during later palace/masquerade content.",
          "The Heel of History is mandatory here, not an unrelated side errand. Its archive is the answer to Waldhar’s condition.",
        ],
      },
      {
        type: "quest",
        id: "nameless-village-detailed",
        title: "The Nameless Village",
        start:
          "Once the False Sovran topic appears in Brant’s nighttime dialogue, choose Tell me of the False Sovran.",
        timing:
          "No special time pressure, but completing it supplies a Thief maister, a second Thief teaching, and important false-Sovran evidence.",
        reward:
          "1,200 XP, 7,500 gold, Dragon’s Gaze, Blades of the Pyre from Flaude, and Formless Feint from Srail.",
        steps: [
          "Travel east/northeast toward the Nameless Village on Vermund’s eastern edge. A landslide blocks the direct road, so detour through the Eastern Forest; the Minotaur can be fought or avoided.",
          "Investigate village houses and residents. Arthur’s house on the northeastern side contains a folded letter mentioning brass; it adds dialogue but is not essential for completion.",
          "Enter the Old Noble Manor at the northern/top end of the village and exhaust Flaude’s dialogue. He claims to be the Thief-Maister and gives the Legend’s Opus for Blades of the Pyre.",
          "Exit the manor and find the nearby hole or ladder into the Nameless Village Depths.",
          "Complete the obstacle course: seesaw platforms first, then seesaws with swinging weights. Falls return you to retry ladders. Lower the rope ladders with levers to make subsequent attempts easier.",
          "Meet Srail, the genuine Thief-Maister. He explains Arthur’s real identity and provides Darragh’s Bill of Arrest and the Pilferer’s Handbook for Formless Feint.",
          "Return to Brant in Vernworth and hand over the warrant. The road obstruction is cleared for an easier return.",
        ],
        tips: [
          "You do not need to be a Thief to complete the obstacle course, but Thief mobility makes exploration easier. The two teachings also benefit a Thief main pawn.",
        ],
      },
      {
        type: "quest",
        id: "stolen-throne-detailed",
        title: "The Stolen Throne",
        start:
          "Choose Tell me of the masquerade at the Stardrop Inn. Brant gives you the Eventide Mask.",
        timing:
          "The masquerade occurs every other night, and the infiltration is nighttime-dependent. Missing the window can mean waiting for another event.",
        reward:
          "900 XP, 6,500 gold, a Wakestone Shard, and access to the Rose Chateau Bordelrie.",
        steps: [
          "Obtain the Courtly Tunic and Courtly Breeches. The Comptroller’s Home in the Noble Quarter has pieces upstairs; another set is associated with the castle Guest Chambers. The Ornate Box can also supply formal attire.",
          "Equip the Eventide Mask, Courtly Tunic, and Courtly Breeches. At night, enter Vernworth Hall on the western side of the castle complex.",
          "If no masquerade is occurring, advance time and return on an eligible night.",
          "Entering with the complete outfit triggers a cutscene showing the false Sovran leaving. Follow the rear hallway and push against the suspicious rear/northeastern wall section to open the hidden passage.",
          "Follow the balcony route down and around into the Rose Chateau Bordelrie. Wilhelmina hides you from the pursuing guards.",
          "Watch the subsequent scenes involving the false Sovran, Disa, and Phaesus. Wilhelmina supplies the Myrmecoleon Card if you do not already have it.",
          "Return to Brant at night and report through the masquerade dialogue.",
        ],
        tips: [
          "The hidden passage becomes unusable once morning arrives, even if you already opened it. Do not wander off after entering.",
          "If you are arrested, the Gaol Key from The Caged Magistrate can help you free yourself and retrieve confiscated equipment.",
        ],
      },
      {
        type: "quest",
        id: "unsettling-encounter-detailed",
        title: "An Unsettling Encounter",
        start:
          "After The Stolen Throne, choose Tell me of rumors about Allard at the Stardrop Inn. Enter Allard’s chambers during the midnight-to-dawn window.",
        timing:
          "Night-gated. This quest is the documented direct unlock for Feast of Deception.",
        reward:
          "1,200 XP, 5,500 gold, and the Ring of Accrual.",
        steps: [
          "Enter Vernworth Castle at night. Sonia again meets you and escorts you toward the Guardhouse entrance.",
          "Reach 2F and approach Allard’s Chambers, triggering the conversation involving Allard and the guard. Enter after Allard leaves.",
          "Search the eastern wall of the chamber. Press against the indented or suspicious section to reveal the hidden room.",
          "Take the Battahli-Crested Letter from the desk.",
          "Leave the secret room and watch the Sven/Allard confrontation, then escape through the window.",
          "Wilhelmina encounters you outside and covers for you when a guard questions her. She supplies the Myrmecoleon Card if you still lack it.",
          "Return to Brant at night and report the Allard findings. He then directs you toward the coronation and tells you to check on Melve.",
        ],
        tips: [
          "Before accepting Feast of Deception, clear Readvent of Calamity, Home Is Where the Hearth Is, The Arisen’s Shadow, and any other time-sensitive cleanup.",
        ],
      },
      {
        type: "quest",
        id: "feast-of-deception-detailed",
        title: "Feast of Deception",
        start:
          "Complete An Unsettling Encounter and speak to Brant at night. Equip the Courtly Tunic and Courtly Breeches before telling him you are ready.",
        timing:
          "Brant explicitly warns you to settle unfinished business. Treat this as the early-game cutoff for the Melve and Arisen’s Shadow content.",
        reward: "5,000 XP and a Portcrystal.",
        steps: [
          "Formally dressed, tell Brant you are ready to attend the coronation.",
          "At the palace, the false Sovran’s Godsway prevents the planned confrontation, and your main pawn resists an external controlling influence.",
          "Return to the Stardrop Inn with Brant and let time pass.",
          "Meet Brant again at night. He explains the plan to seek answers in Battahl and supplies the appropriate Border Entry Permit.",
          "Completion leads into Nation of the Lambent Flame.",
        ],
        tips: [
          "The Arisen’s Shadow affects Brant’s information and dialogue. Handing Bermudo over to Brant provides the captured-agent lead; releasing him changes that outcome.",
          "The story does not immediately lock the entire map, but time-sensitive and story-locked quests are much safer to finish before this point.",
        ],
      },
      {
        type: "links",
        title: "Brant quest references",
        items: [
          {
            label: "Game8 — Recommended Vernworth order",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448671",
          },
          {
            label: "Rock Paper Shotgun — The Caged Magistrate",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-the-caged-magistrate-quest-walkthrough",
          },
          {
            label: "VG247 — The Nameless Village",
            url: "https://www.vg247.com/dragons-dogma-2-nameless-village-quest-walkthrough",
          },
        ],
      },
    ],
  },
  {
    id: "melve-ulrika-detailed",
    navLabel: "Melve & Ulrika",
    kicker: "Act I · Hidden quest chain",
    title: "The dragon attack, Harve, and Ulrika’s questline",
    summary:
      "Exactly when to return to Melve, how to unlock Mystic Spearhand, how to rebuild Harve, and how to finish Ulrika’s route before the coronation transition.",
    icon: "flag",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "Do not leave this until after Feast of Deception",
        body: "After at least one Brant assignment, spend time away and return to Melve to trigger Readvent of Calamity. Complete the chain through Trouble on the Cape and Home Is Where the Hearth Is before Feast. If the dragon does not appear, complete another Brant objective, spend more time away, and try again.",
      },
      {
        type: "quest",
        id: "readvent-calamity-detailed",
        title: "Readvent of Calamity",
        start:
          "Reach Vernworth, complete at least one Captain Brant assignment, then return to Melve after several in-game days. A lesser dragon attacks as you arrive.",
        timing:
          "Treat Feast of Deception as the practical deadline. The quest also begins Ulrika’s route and the early Mystic Spearhand opportunity.",
        reward:
          "2,000 XP, 4,500 gold, and the Ring of Grit. Speaking to Sigurd unlocks Mystic Spearhand.",
        steps: [
          "Defend Melve. Attack the dragon’s swollen pustules or blisters to force its retreat quickly; killing it is optional.",
          "Protect villagers where practical. Ian or Norbert can die, which affects later events in Home Is Where the Hearth Is.",
          "After the battle, find Sigurd, the hooded duospear fighter, and speak to him before leaving Melve. Ask about his fighting style to unlock Mystic Spearhand.",
          "Speak with Lennart and Ulrika, then leave Melve for roughly a day and return to Ulrika’s house, west of the village beside the potion shop.",
          "Enter the indicated room and accept Ulrika’s invitation to stay overnight.",
          "The next morning, Ulrika is gone. Travel to Harve Village, find her near the village center, and confirm that she is safe.",
          "Return to Lennart in Ulrika’s old house in Melve and report her whereabouts to finish the quest.",
        ],
        tips: [
          "Killing the dragon is not the important safeguard; speaking to Sigurd before leaving is. If missed, he appears later near Harve or at Dragonsbreath Tower, so the vocation is recoverable even though this quest route is not.",
          "Carry a Wakestone if attempting a no-loss village defense, and prioritize threats near Ian and Norbert.",
        ],
      },
      {
        type: "quest",
        id: "scaly-invaders-detailed",
        title: "Scaly Invaders",
        start:
          "Have Monster Culling active and rescue the soldiers inside Harve’s Stormwind Cave. Fyoran asks for help when you leave or return through Harve.",
        timing:
          "No conventional hourglass, but its sequence supports Harve’s rebuilding and Ulrika’s later appearances. Complete it promptly.",
        reward:
          "1,800 XP, 5,000 gold, and saurian materials. Material type varies between guide listings.",
        steps: [
          "Clear the saurians on Harve’s surface and report to Fyoran.",
          "Leave the immediate area and let about two to three in-game days pass. Do not merely stand beside the nearby campfire and assume it counts as leaving.",
          "Return to Harve and defeat the larger second saurian wave. Kill them promptly to reduce villager casualties.",
          "Report to Fyoran again. The subsequent confrontation involving Fyoran, Jonas, and Ulrika sets up Trouble on the Cape.",
        ],
        tips: [
          "The efficient route is to have Monster Culling active before clearing Harve. Starting the surface fight without the cave objective can stall the rebuilding sequence.",
        ],
      },
      {
        type: "quest",
        id: "trouble-on-the-cape-detailed",
        title: "Trouble on the Cape",
        start:
          "Finish Scaly Invaders and advance Readvent until Ulrika has moved to Harve. Enter Harve to trigger the argument among Jonas, Fyoran, and Ulrika.",
        timing:
          "Required for the clean Ulrika route and for Home Is Where the Hearth Is. No separate hourglass is documented.",
        reward: "1,800 XP, 6,500 gold, and a Ferrystone.",
        steps: [
          "Go to Stormwind Cave, south/below Harve—the same cave used for Monster Culling.",
          "Join Ulrika and the guards just inside, then proceed to the deeper eastern or round chamber.",
          "Defeat the saurians attacking Zoran.",
          "Escort Zoran back to Harve. The closing scene makes Ulrika chief of Harve and completes the quest.",
        ],
        tips: [
          "Ensure Ulrika is present and leading the rescue. If Readvent was skipped or she failed to appear in Harve, the favorable setup can be lost.",
        ],
      },
      {
        type: "quest",
        id: "home-hearth-detailed",
        title: "Home Is Where the Hearth Is",
        start:
          "Complete Trouble on the Cape and An Unsettling Encounter. Brant then urges you to check on occupied Melve.",
        timing:
          "Return immediately after An Unsettling Encounter and before completing Feast of Deception. This is the final major step in Ulrika’s route.",
        reward:
          "2,200 XP, 12,000 gold, the Ring of Reassurance, and completion of Ulrika’s romance route.",
        steps: [
          "At Melve’s gate, either bribe the guard for 5,000 gold or enter stealthily over an unguarded section of wall.",
          "Enter Ulrika’s house and speak to Lennart. He needs four swords.",
          "Bring or buy four swords yourself, or recover the confiscated swords from the storeroom just west of the town entrance.",
          "If Brothers Brave and Timid was completed and Ian survived Readvent, Ian can distract the storeroom guard. Without that setup, use stealth, another entry method, or your own swords.",
          "Return the swords to Lennart, then leave the house. Soldiers attack and your pawns are unavailable, but Lennart and the villagers assist. Repel the troops until the scene ends.",
          "Leave the area and let a few days pass. Go to Harve’s docks or pier and tell Ulrika what happened.",
          "Return to the same pier at night for the final conversation and implied romance scene.",
        ],
        tips: [
          "If Ian or Norbert died during Readvent, the distraction shortcut is unavailable, but the quest remains completable with swords obtained another way.",
        ],
      },
      {
        type: "links",
        title: "Melve and Ulrika references",
        items: [
          {
            label: "Rock Paper Shotgun — Unlock Mystic Spearhand",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-how-to-unlock-mystic-spearhand",
          },
          {
            label: "Game8 — Readvent of Calamity",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Readvent-of-Calamity",
          },
          {
            label: "Game8 — Home Is Where the Hearth Is",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Home-is-Where-the-Hearth-is",
          },
        ],
      },
    ],
  },
  {
    id: "vernworth-side-detailed",
    navLabel: "Vernworth side quests",
    kicker: "Act I · Hidden and optional",
    title: "The quests around Vernworth you should not overlook",
    summary:
      "Detailed starts and resolutions for the Ornate Box, masquerade follow-ups, Wilhelmina’s hidden investigation, the archer questline, housing, and other quests with delayed or easy-to-break triggers.",
    icon: "map",
    blocks: [
      {
        type: "quest",
        id: "ornate-box-detailed",
        title: "The Ornate Box",
        start:
          "After Seat of the Sovran, spend a few days around Vernworth, then visit the Merchant Quarter during the daytime to trigger Sven’s argument with Auriol.",
        timing:
          "Complete it immediately. Exact cutoff reports conflict, but it is consistently associated with early Act I and can be lost as the story advances.",
        reward:
          "Box route: 900 XP, 4,000 gold, Jasper, Ring of Accrual, Ferrystone, Courtly Tunic, and Courtly Breeches.",
        steps: [
          "Watch Sven’s argument with Auriol. Sven wants the Ornate Box but cannot afford the 1,000-gold price.",
          "Either give Sven 1,000 gold or buy the box yourself and give it to him. Buying it yourself is cheaper and better rewarded.",
          "If you completed Medicament Predicament, Auriol’s 20% discount reduces the box to 800 gold.",
          "On later days, meet Sven beside the Dragon Fountain in the Merchant Quarter during the daytime. Published schedules describe three to four visits.",
          "The box route’s documented reward sequence is Jasper, Ring of Accrual, Ferrystone, and finally the courtly clothes. Keep the clothes for masquerades.",
        ],
        choices: [
          {
            label: "Buy and deliver the box",
            result:
              "Produces the best-documented sequence of items and the courtly outfit.",
          },
          {
            label: "Give Sven gold instead",
            result:
              "Also resolves the quest and supplies the courtly outfit, but repayment and total gold are less consistently documented.",
          },
        ],
        tips: [
          "Lying for the fleeing young man during Seat of the Sovran is safe for Sven’s friendship, but guides disagree on whether it is a hard prerequisite. The quest can appear either way.",
        ],
      },
      {
        type: "quest",
        id: "masked-correspondence-detailed",
        title: "Masked Correspondence",
        start:
          "After The Ornate Box and Sven’s relocation, speak to him in Sven’s Chambers on Vernworth Castle’s second floor.",
        timing:
          "Not hourglass-timed, but it feeds later masquerade content. Complete it early and attend the next available masquerade.",
        reward: "900 XP, 6,000 gold, and an Onyx.",
        steps: [
          "Accept Sven’s letter for Lord Patrick.",
          "Equip the Courtly Tunic, Courtly Breeches, and Eventide Mask. The mask comes from Brant during The Stolen Throne.",
          "Go to Vernworth Hall on a night when a masquerade is occurring—approximately every second night. If there are no guests, rest and try another night.",
          "Find Patrick, identifiable by his black-and-gold eye mask and blue cape, and deliver the letter.",
          "Return to Sven’s Chambers and report success.",
        ],
        tips: [
          "If clothes were sold, replacements can be obtained in the castle or through Ibrahim’s Scrap Store. Treat The Ornate Box as the reliable prerequisite even though some guides describe exceptions.",
        ],
      },
      {
        type: "quest",
        id: "noble-exchange-detailed",
        title: "A Noble Exchange",
        start:
          "After Masked Correspondence, attend another Vernworth Hall masquerade at night with the courtly outfit and Eventide Mask.",
        timing:
          "Reports place it in a limited story window from Nation of the Lambent Flame through A New Godsway. Do not postpone it until the endgame.",
        reward:
          "900 XP and a choice-dependent gold reward; the later Paragon Staff purchase opportunity can also be preserved.",
        steps: [
          "Speak to the masked man near the entrance. He gives you a Paragon Staff as part of the gift exchange.",
          "Approach other guests so the automatic exchange conversations occur, then move through the hall until Olven announces that the staff was stolen and guests will be searched.",
          "The original donor—the man in the black-and-gold mask with combed-back medium hair—is the thief.",
          "For the recommended combined route, discard the staff behind the changing-room privacy screen before returning to catch the thief.",
          "Return and grab or restrain the thief. Submit to the search if required, then leave without attempting to carry the staff out openly.",
          "After several days, check Ibrahim’s Scrap Store for the Paragon Staff purchase opportunity if you preserved it.",
        ],
        choices: [
          {
            label: "Catch the thief while carrying the staff",
            result:
              "900 XP and 7,500 gold, but you lose the staff permanently and cannot use the later Ibrahim purchase route.",
          },
          {
            label: "Discard the staff and submit to the search",
            result:
              "900 XP and 3,000 gold; the thief escapes, but the staff later appears at Ibrahim’s for 60,000 gold.",
          },
          {
            label: "Discard the staff, then catch the thief",
            result:
              "Recommended route: catch the thief while preserving the later staff purchase opportunity. Exact combined payout is not consistently listed.",
          },
        ],
      },
      {
        type: "quest",
        id: "every-rose-detailed",
        title: "Every Rose Has Its Thorn",
        start:
          "Complete The Stolen Throne and An Unsettling Encounter. Visit Wilhelmina’s upstairs room in the Rose Chateau Bordelrie and raise her affinity with Bunches of Flowers until her dialogue becomes personal and ends with ‘Here I am…’. Leave Vernworth, let time pass, return at night, and use the portrait peephole when Rolf says she is occupied.",
        timing:
          "Once you offer assistance, the investigation has a three-day deadline. The exact late-story cutoff for the peephole setup is uncertain, so start it early and finish immediately.",
        reward:
          "Best route: 1,200 XP, 8,500 gold, Ring of Benevolence, and Wilhelmina’s romance scene.",
        steps: [
          "Give Wilhelmina flowers and exhaust her dialogue until the personal lament. One bunch is in her room’s chest; more can be crafted or earned. Spacing gifts with rest or days is more reliable than giving many at once.",
          "Leave Vernworth, spend time outside the city, and return at night. If Rolf is not guarding the patron room, recheck affinity and spend more time away.",
          "Enter Wilhelmina’s room and inspect the small or oval portrait on the right-hand wall. Watch the scene, speak to her, and select Offer your assistance.",
          "For the Murder Report, speak to Sven in Vernworth Castle, then visit Patrick’s Estate in the Noble Quarter at night. Accept Patrick’s plan to lure Allard away.",
          "Go to Allard’s Estate and wait until Allard and his guard leave. Enter, go upstairs to the first office, and inspect the oval or floral painting on the left wall to dislodge the Murder Report.",
          "For the second document, enter the house immediately south of Clovis’s Barberie and take the Bribery Investigation Findings from the table.",
          "Return to Brant with both documents. Show the Bribery Investigation Findings first, choose Search for more evidence, then show the Murder Report. Finally choose I’ll have any aid you can give.",
          "Return to Wilhelmina and give her the Murder Report, not merely the Bribery document. Select Continue offering your aid.",
          "In the patron room, use R2/RT to grab and restrain Allard. Do not kill him yourself. Wilhelmina kills him, and you escape through the window.",
          "With Brant’s aid, follow him until he clears your name. Without it, flee the guard pursuit and leave the city briefly.",
          "Rest until the following night and return to Wilhelmina at the Rose Chateau for the final scene and best-route rewards.",
        ],
        choices: [
          {
            label: "Help Wilhelmina and restrain Allard",
            result:
              "Best-documented outcome: 1,200 XP, 8,500 gold, Ring of Benevolence, and the romance scene.",
          },
          {
            label: "Tell Allard about the plot",
            result:
              "Wilhelmina is arrested, the romance is lost, and the reward is substantially reduced.",
          },
          {
            label: "Kill Allard yourself",
            result:
              "Wilhelmina becomes implicated and the favorable outcome is lost.",
          },
          {
            label: "Miss the three-day deadline",
            result:
              "The quest fails, Wilhelmina goes to jail, and the romance is lost.",
          },
        ],
        tips: [
          "There is no visible affinity meter. Use her changed dialogue and Rolf’s appearance as the practical checks. If Rolf never appears, leave the city again and recheck at night.",
          "Owning the Vernworth house adds a letter or convenient scene but is not required for the romance.",
        ],
      },
      {
        type: "quest",
        id: "veil-gossamer-detailed",
        title: "A Veil of Gossamer Clouds",
        start:
          "Complete Feast of Deception and speak to Sven in his chambers. Complete Masked Correspondence first for the reliable route.",
        timing:
          "No hourglass, but it is listed as unavailable after A New Godsway. Complete it during the Battahl opening.",
        reward:
          "Full investigation: 4,000 XP, 20,000 gold, and a Ferrystone. Waldhar shortcut: 4,000 XP and 14,000 gold.",
        steps: [
          "Accept Disa’s Unfinished Letter from Sven.",
          "For the full route, travel into Battahl. A human using a Beastren permit needs Ibrahim’s 8,700-gold Beastren Mask; other valid permits avoid that requirement.",
          "Reach Bakbattahl and go east to Flamebearer Palace and the Forbidden Magick Research Lab.",
          "Enter the lab and listen for Yglie and Jerome discussing a letter from Vermund.",
          "Enter Workshop #2 or the Laboratorium and take the Letter to Lord Phaesus from the table.",
          "Return to Sven in Vernworth and show him the delivered letter.",
        ],
        choices: [
          {
            label: "Retrieve the delivered letter",
            result:
              "Produces the full 20,000-gold reward and Ferrystone.",
          },
          {
            label: "Show the Unfinished Letter to Waldhar in the Gracious Hand Vaults",
            result:
              "Establishes that it is a love letter and allows a shorter conclusion worth 14,000 gold, without the Battahl investigation.",
          },
        ],
      },
      {
        type: "quest",
        id: "gift-of-bow-detailed",
        title: "Gift of the Bow",
        start:
          "Find Glyndwr near Roderick’s Smithy in Vernworth and give him a human-made bow.",
        timing:
          "No hourglass, but it unlocks A Trial of Archery and is listed for completion before A New Godsway.",
        reward:
          "1,600 XP, 8,500 gold, and the Ring of Proximity.",
        steps: [
          "Buy or provide an inexpensive human-made bow. Do not give him a valuable elven bow; nonhuman bows are rejected.",
          "Travel to the Mountain Ruins north of Trevo Mine, northwest of Vernworth.",
          "Equip Archer or another bow-capable vocation before speaking to Glyndwr.",
          "Shoot one of the hanging wooden targets so Glyndwr can successfully imitate the technique.",
        ],
        tips: [
          "This is a good time to unlock Archer at the Vocation Guild if you have not already done so. Do not make the trip without a bow-capable vocation.",
        ],
      },
      {
        type: "quest",
        id: "trial-of-archery-detailed",
        title: "A Trial of Archery",
        start:
          "After Gift of the Bow, return to Vernworth. Glyndwr appears again outside Roderick’s Smithy; allow a couple of days if necessary.",
        timing:
          "No consistently documented exact timer, but Doireann can die during the escort. Bring a Woodland Wordsmith pawn for Elvish translation.",
        reward:
          "2,800 XP, 16,000 gold, Repeller Bow, and a Portcrystal. Also advances the Archer-maister connection.",
        steps: [
          "Meet Glyndwr at the marked woodland campsite on the Sacred Arbor route and escort him to Sacred Arbor. The quest marker is more reliable than the differing landmark descriptions.",
          "After the village scene, go to the Ancestral Chamber east of or near Arbor Bridge.",
          "Clear the wolves, goblins, and other enemies along the linear path before the ogre encounter. White-painted torches mark the route.",
          "When the ogre grabs Doireann, wait for Glyndwr’s arrow to make it release her.",
          "Grab Doireann and move her away from danger. Defeating the ogre opens a shorter exit; otherwise carry her back along the longer route.",
          "Carry her outside and speak with Taliesin to complete the quest.",
        ],
        tips: [
          "Clearing the path first makes the carry much safer. Protect Doireann throughout the fight and make a save before entering the chamber.",
        ],
      },
      {
        type: "quest",
        id: "place-home-detailed",
        title: "A Place to Call Home",
        start:
          "Encounter Mildred near or behind the Stardrop Inn, toward the Common Quarter. If she does not appear, advance the story and pass time on a nearby bench.",
        timing:
          "No auto-fail timer, but the house-sitting week advances through resting or normal adventures. Avoid combining it with active rescue quests if you plan to sleep repeatedly.",
        reward:
          "500 XP, the Vernworth private dwelling, and the housing achievement/trophy. The house costs 20,000 gold.",
        steps: [
          "Speak to Mildred and agree to house-sit. Meet her at the nearby Common Quarter house and accept the arrangement.",
          "Let one in-game week pass. You can continue adventuring or use Rest till Morning inside the house.",
          "Continue until the objective updates to say Mildred’s week of wandering is over; do not rely only on a sleep count.",
          "Leave and speak to Mildred outside. Pay 20,000 gold to purchase the house.",
          "Use the house for free resting, full recovery, an inn-rest save, shared storage and combining, and letters or gifts from NPCs.",
        ],
        tips: [
          "The house is required for ‘Ware the Corrupted Beasts and Crossing in Shadow, and it adds a convenience to Wilhelmina’s route.",
        ],
      },
      {
        type: "quest",
        id: "ware-corrupted-beasts-detailed",
        title: "‘Ware the Corrupted Beasts",
        start:
          "Own the Vernworth house through A Place to Call Home. After a few days, read the Warning Notice Issued by Vernworthian Guard on the table near your bed.",
        timing:
          "A later post-launch quest with multiple stages and nighttime combat. Use a current patch and read follow-up notices at the house.",
        reward:
          "Listed rewards include 15,000 XP, 25,000 gold, and additional drops or containers. Exact follow-up rewards have changed across updates.",
        steps: [
          "Travel via the River Bridge–Eastern Vernworth oxcart stop, then continue southeast to the marked ruins.",
          "Return at night when the corrupted enemies are active.",
          "Defeat the corrupted beast and its accompanying enemies. Loot the area afterward, including the Wakestone Shard and Rift Crystal reward described by current guides.",
          "Return home and read the follow-up warning to advance the quest sequence. Consult your journal for the next destination rather than assuming the first hunt is the entire quest.",
        ],
        tips: [
          "This quest is a good example of why old walkthroughs can disagree: it was added after launch and later patched. Follow the in-game notice if its steps differ from an older guide.",
        ],
      },
      {
        type: "links",
        title: "Vernworth side-quest references",
        items: [
          {
            label: "PowerPyx — Every Rose Has Its Thorn",
            url: "https://www.powerpyx.com/dragons-dogma-2-every-rose-has-its-thorn-walkthrough/",
          },
          {
            label: "RPG Site — Wilhelmina’s hidden quest",
            url: "https://www.rpgsite.net/guide/15670-dragons-dogma-2-every-rose-has-its-thorn-how-to-romance-wilhelmina-complete-her-quest",
          },
          {
            label: "Game8 — A Trial of Archery",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/A-Trial-of-Archery",
          },
          {
            label: "Game8 — Missables and story locks",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/447927",
          },
        ],
      },
    ],
  },
  {
    id: "vernworth-errands-detailed",
    navLabel: "Vernworth errands",
    kicker: "Act I · Smaller side quests",
    title: "Slums, nobles, and the quests between the main beats",
    summary:
      "The smaller quests that still have schedules, choices, or follow-ups: Albert’s double life, the sculptor, Daphne’s gifts, Kendrick’s archive, Elena’s investigation, and the timed Dullahan rescue.",
    icon: "list",
    blocks: [
      {
        type: "quest",
        id: "beggars-tale-detailed",
        title: "A Beggar’s Tale",
        start:
          "During the day, find Albert telling stories by the Merchant Quarter fountain and speak to Benton, one of the listeners.",
        timing:
          "Not hourglass-timed, but some outcomes require returning after several days. Finish before A New Godsway.",
        reward:
          "Choice-dependent: 900 XP plus Onyx, gold, or other outcome rewards.",
        steps: [
          "If following Albert’s schedule, watch him leave the fountain, spend time near Walter’s Tavern, and eventually go to a house in the southeastern Common Quarter.",
          "Wait until Albert leaves the house, enter, and take the Beggar’s Garb. You do not need to complete the full surveillance sequence first.",
          "Deliver the garb to Hilda outside Baldwin’s estate, Celina at Walter’s Tavern, or return it to Albert.",
          "Leave and allow a few days to pass, then return to the relevant location for the outcome scene.",
        ],
        choices: [
          {
            label: "Give the garb to Hilda",
            result:
              "Generally treated as the best outcome: Albert abandons begging and attempts honest work. Reward includes Onyx.",
          },
          {
            label: "Give it to Celina",
            result:
              "Leads to a grim outcome involving Celina and Albert. Reward includes gold and Noonbloom.",
          },
          {
            label: "Return it to Albert",
            result:
              "He pays for silence and continues his double life. This is the quickest, neutral resolution and pays gold.",
          },
        ],
      },
      {
        type: "quest",
        id: "case-sculptors-block-detailed",
        title: "A Case of Sculptor’s Block",
        start:
          "Speak to Klark outside his estate in Vernworth’s Noble Quarter. The next stage requires access to Bakbattahl.",
        timing:
          "No hourglass. The sculpture requires several days of waiting, so start it when you are already planning other activities.",
        reward:
          "4,500 XP and a quality-dependent gold reward. Petrification is the safest route to the best-documented result.",
        steps: [
          "Visit Fulvio’s Workshop in Bakbattahl.",
          "Meet Fulvio at Wasteland Griffin’s Nest, south of Checkpoint Rest Town.",
          "Help him observe the griffin long enough to complete a good sketch. Keep Fulvio alive during the encounter.",
          "For the reliable best-quality method, order your pawns to Wait and use a Medusa Head or Preserved Medusa Head to petrify the griffin without letting them shatter it.",
          "Wait several days and visit Fulvio’s Workshop.",
          "Return to Klark’s estate in Vernworth and enter the upstairs room on the left for the unveiling.",
        ],
        tips: [
          "The alternative is deliberately prolonging the fight without letting the griffin flee too early, but it is less reliable. Fulvio’s dialogue tells you whether he captured enough detail.",
        ],
      },
      {
        type: "quest",
        id: "gift-of-giving-detailed",
        title: "The Gift of Giving",
        start:
          "Speak to Daphne, the girl roaming the Slums near the Gracious Hand, and agree to help.",
        timing:
          "Not failure-timed, but each request advances after waiting. Finish before A New Godsway.",
        reward:
          "900 XP, 100 gold, and a Golden Trove Beetle. Unlocks House of the Blue Sunbright.",
        steps: [
          "Bring Daphne a Bunch of Flowers.",
          "Bring her one Silver Ore.",
          "Wait approximately one or two days and speak to her again, then bring two Gold Ore.",
          "After the next request and wait, supply medicine capable of curing Blight: Detoxifying Decoctions or Panaceas.",
          "Because guide quantities conflict, carry five Blight-curing items to cover the higher documented requirement. Philbert’s Sundries sells Detoxifying Decoctions, and they can also be crafted.",
        ],
        tips: [
          "Consume the Golden Trove Beetle rather than selling it. It permanently increases carrying capacity for you and your main pawn.",
        ],
      },
      {
        type: "quest",
        id: "house-blue-sunbright-detailed",
        title: "House of the Blue Sunbright",
        start:
          "Complete The Gift of Giving, then return to the stairs between the Slums and Common Quarter until Diana approaches and asks you to visit Townsend’s estate.",
        timing:
          "No hourglass. Supplying the correct items avoids the later rescue branch.",
        reward:
          "900 XP, 3,000 gold, and two Fine Harspud Roborants.",
        steps: [
          "Enter Townsend’s Estate and speak with Diana and Sebastian.",
          "Find Sebastian’s look-alike, Daphne, near the Gracious Hand and escort her to the estate. Carrying her is a practical workaround if her following behavior is troublesome.",
          "Speak with Daphne and Diana for hints about Sebastian’s journey.",
          "Give Sebastian a Misshapen Eye, a Detoxifying Decoction, and Waking Powder.",
          "Wait about a day and return to the manor for the resolution.",
        ],
        choices: [
          {
            label: "Provide the correct supplies",
            result:
              "Sebastian completes the trip and returns on his own.",
          },
          {
            label: "Provide missing or incorrect supplies",
            result:
              "Sebastian goes missing, adding a rescue on the road near Melve. A failed rescue can result in his death.",
          },
        ],
        tips: [
          "A few days later, Diana can be found in the Slums and reveals additional family context.",
        ],
      },
      {
        type: "quest",
        id: "heel-of-history-detailed",
        title: "The Heel of History",
        start:
          "Speak to Kendrick outside the Gracious Hand. It is also a mandatory step during The Caged Magistrate.",
        timing:
          "Not time-limited. Do it early because the archive is needed for Waldhar’s escape and several later quests.",
        reward:
          "900 XP, 3,000 gold, and a Panacea.",
        steps: [
          "Donate food and 1,000 gold to Kendrick. Guides differ on the exact minimum, but this combination satisfies the requirement reliably.",
          "Ask Harvey, near the ruined house or cooking area north of the Gracious Hand, about Malcolm.",
          "Ask Rick, east of the building overlooking the water.",
          "Ask Aimee inside the Gracious Hand. She may not appear until the two boys have been questioned.",
          "Report to Kendrick and follow him to the ruined tower, where he opens the Gracious Hand Vaults.",
          "Navigate the vault, find Malcolm, and follow him to the hidden archive.",
        ],
        tips: [
          "This archive is the ‘place with plenty of books’ needed by Waldhar in The Caged Magistrate. It also opens access to Saint of the Slums.",
        ],
      },
      {
        type: "quest",
        id: "saint-of-slums-detailed",
        title: "Saint of the Slums",
        start:
          "After The Heel of History, witness Vlasiy and Elena’s confrontation outside the Gracious Hand, then offer Elena help.",
        timing:
          "Not hourglass-timed, but several scenes require night and it is listed as lost after A New Godsway.",
        reward:
          "1,600 XP and 11,000 gold. An optional 3,000-gold donation is separate.",
        steps: [
          "Collect three Miasmite from Phantoms at night and give them to Elena. Drops are not guaranteed from every Phantom.",
          "Follow Elena’s tour, then speak with Lubomir. Speak to Lottie outside and return to Lubomir to receive the investigation objective.",
          "Enter the Gracious Hand basement at night during the correct objective. Collect the Records of Treatment and Unlabeled Medicine.",
          "Speak to Bruno and Jehan, associated with Walter’s Tavern. They can wander and are sometimes easier to find during the day.",
          "Go to the Common Quarter square at night and witness Elena’s meeting with Alois. Approach normally rather than attacking or dropping directly into the scene.",
          "Return to Lubomir, then take the Unlabeled Medicine to Radcliff in Checkpoint Rest Town. Wait roughly a day and speak to him again.",
          "Return to the Gracious Hand basement and grab Elena rather than attacking her. The guards then arrest her.",
          "Speak to Lottie afterward. Optionally contribute 3,000 gold toward medical help and revisit the Gracious Hand for additional closure.",
        ],
        tips: [
          "Do not attempt to apprehend Elena before assembling the evidence; doing so can result in your own arrest.",
        ],
      },
      {
        type: "quest",
        id: "till-death-detailed",
        title: "Till Death Do Us Part",
        start:
          "Hear Oswald’s rumor about Ser Ludolph and Margit, then speak to Margit at Watchhead’s Home and accept the rescue. Oswald is commonly near the Noble Quarter fountain or Stardrop Inn.",
        timing:
          "Hourglass quest. Gregor can die if you arrive late or delay afterward. Travel to the Misty Marshes and return immediately.",
        reward:
          "Success: 2,800 XP, 5,000 gold, Steeled Virtue, and Lustrous Targe. Failure still awards some XP and gold but not the shield.",
        steps: [
          "Immediately travel to Illdoers’ Resting Place in the Misty Marshes, northwest of Vernworth.",
          "Follow the route marked by fire baskets through the fog.",
          "Help Gregor’s group against the Dullahan. Focus on keeping Gregor alive and damaging the creature—particularly its carried head or weak point—until it flees. A full kill is not required.",
          "Speak to Gregor, then return directly to Margit in Vernworth.",
        ],
        tips: [
          "Do not accept this and then sleep, camp, or start another long quest. The sources do not establish a dependable exact hour count.",
        ],
      },
      {
        type: "links",
        title: "Smaller Vernworth quest references",
        items: [
          {
            label: "Game8 — Timed quests",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/448919",
          },
          {
            label: "Game8 — The Gift of Giving",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/The-Gift-of-Giving",
          },
          {
            label: "Game8 — Saint of the Slums",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Saint-of-the-Slums",
          },
          {
            label: "Game8 — A Case of Sculptor’s Block",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/A-Case-of-Sculptors-Block",
          },
        ],
      },
    ],
  },
  {
    id: "checkpoint-quest-detailed",
    navLabel: "Checkpoint & ruins",
    kicker: "Vermund–Battahl border",
    title: "Checkpoint Rest Town and the Ancient Battleground",
    summary:
      "The border quests with meaningful time limits or shared items: Rodge’s rescue, the Jadeite Orb, both grimoire collectors, and Oskar’s bell.",
    icon: "map",
    blocks: [
      {
        type: "quest",
        id: "prey-for-pack-detailed",
        title: "Prey for the Pack",
        start:
          "Approach Morris at his apothecary in Checkpoint Rest Town and pledge assistance after the conversation about Rodge.",
        timing:
          "Hourglass quest. Approximately two in-game days are reported, but treat that as an upper-bound warning rather than a target. Avoid triggering it until ready.",
        reward:
          "Rodge saved: 4,000 XP, 11,000 gold, and Miracle Roborants. If he dies, only a reduced reward is available.",
        steps: [
          "Question townspeople. Jacint is the important roaming NPC, moving between the eastern residential area and locations near Ibrahim’s store. Timothy and Alsa provide additional clues.",
          "Leave town toward the eastern road and cenotaph, then continue past the graveyard marker toward Putrid Cave. Watch for wolves, glowing flowers, and route markers.",
          "Defeat the wolves and find Rodge inside the cave.",
          "Escort Rodge back to Checkpoint Rest Town on foot and without diversions. Watch his pathing; carrying him is a practical workaround.",
          "Deliver him to Morris.",
        ],
        choices: [
          {
            label: "Rescue Rodge promptly",
            result:
              "Produces the full rescue reward and keeps the apothecary storyline intact.",
          },
          {
            label: "Let too much time pass",
            result:
              "Rodge dies and only a Scrap of Cloth remains. Return it to Morris to close the quest for a reduced reward.",
          },
        ],
        tips: [
          "Avoid resting, oxcarts, and long fast-travel chains during the escort. Reports describe oxcart use as a way to break the sequence.",
        ],
      },
      {
        type: "quest",
        id: "jadeite-orb-detailed",
        title: "Hunt for the Jadeite Orb",
        start:
          "Speak to Offulve near the Sword and Staff and Everard near Celeste’s Smithy in Checkpoint Rest Town. Either can initiate the hunt.",
        timing:
          "Not time-limited. It is safe to postpone until you have enough gold for the maximum-reward route.",
        reward:
          "Everard: 12,000 gold and Ring of Skullduggery. Offulve: 3,000 gold and an Elite Camping Kit. Combined gross gold is 15,000.",
        steps: [
          "Visit Ibrahim’s Scrap Store and buy the genuine Jadeite Orb for 7,500 gold.",
          "Commission a forgery for 2,000 gold and wait until it is ready.",
          "Give the genuine orb to Everard, who has it authenticated, and wait for his return.",
          "Give the forgery to Offulve, who does not immediately authenticate it.",
          "Collect both rewards. After the 9,500-gold purchase and forgery cost, the net gold gain is 5,500 before any optional tip.",
        ],
        tips: [
          "Do not give Everard the forgery; he has it checked and may call the guards. The Sphinx’s Conviction riddle can instead duplicate a genuine orb if you want two real turn-ins.",
        ],
      },
      {
        type: "quest",
        id: "sorcerers-appraisal-detailed",
        title: "The Sorcerer’s Appraisal",
        start:
          "Wear both the Courtly Tunic and Courtly Breeches, then visit Myrddin’s home in Checkpoint Rest Town. He turns away characters not dressed appropriately.",
        timing:
          "No hourglass, but several books require travel and Ibrahim’s forgeries take time. Prepare it alongside Spellbound.",
        reward:
          "2,100 XP, 11,000 gold, Ares Morpho Robe, and Myrddin’s Chronicle, which teaches Maelstrom.",
        steps: [
          "Speak to Myrddin inside to receive the request for five grimoires.",
          "Find Let There Be Light on the upstairs desk in Myrddin’s own house, using the balcony route or another access method.",
          "Buy Fulminous Shield from Dudley, the wandering trader near Melve’s northern entrance, for about 5,000 gold. Buy anything else you need from him before he moves on.",
          "Find Nation’s Death Knell in the Ancient Battleground castle or the special Waterfall Cave chest. Another copy is associated with Tolled to Rest’s bell room.",
          "Find Howling Blizzard in the Waterfall Cave chest, preparing for its powerful undead encounter. Wendy in the Nameless Village offers a trade alternative, but be careful not to consume a book you still need.",
          "Obtain Towering Earth from Waldhar in the Gracious Hand Vaults after The Caged Magistrate.",
          "Return the books to Myrddin. For the safest combined rewards, give forgeries to Myrddin and the five originals to Trysha.",
        ],
        choices: [
          {
            label: "Give Myrddin forgeries and Trysha the originals",
            result:
              "Best-documented route for preserving both magical questlines and their rewards.",
          },
          {
            label: "Give Trysha forgeries",
            result:
              "Can end her magical ambitions and forfeit her rewards. Avoid this if you want Meteoron and Celestial Paean.",
          },
        ],
        tips: [
          "If Trysha was completed first and Myrddin becomes doubtful, the documented workaround is to obtain and equip her Turquoise Ring, allow time to pass, and return.",
        ],
      },
      {
        type: "quest",
        id: "tolled-to-rest-detailed",
        title: "Tolled to Rest",
        start:
          "Reach the Ancient Battleground northeast of Checkpoint Rest Town. Near the eastern approach, hear Oskar calling for help, rescue him, and accept the escort.",
        timing:
          "No hourglass, but Oskar is vulnerable and the escort has reported bugs. Finish before A New Godsway.",
        reward:
          "3,000 XP, 9,000 gold, and the Ancient Battleground Key, which opens a nearby room with additional treasure.",
        steps: [
          "Escort Oskar into the Ancient Battleground castle ruins and protect him through the skeleton encounters.",
          "Follow his route through the upper structure. Drop through the opening that puts you behind the earlier locked gate; it can be opened from the other side if Oskar lags behind.",
          "Reach the bell chamber and allow Oskar to arrive and ring the bell.",
          "Take the reward key and, if desired, open the nearby locked room for additional chests.",
          "Only retrieve Nation’s Death Knell after Oskar has completed the rite.",
        ],
        tips: [
          "Do not loot Nation’s Death Knell before Oskar arrives. If you did, return or place it at the required spot when he asks, then retrieve it after completion.",
        ],
      },
      {
        type: "links",
        title: "Checkpoint and ruins references",
        items: [
          {
            label: "Fextralife — Prey for the Pack",
            url: "https://dragonsdogma2.wiki.fextralife.com/Prey_for_the_Pack",
          },
          {
            label: "Game8 — Hunt for the Jadeite Orb",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Hunt-for-the-Jadeite-Orb",
          },
          {
            label: "Game8 — The Sorcerer’s Appraisal",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/The-Sorcerers-Appraisal",
          },
          {
            label: "Game8 — Tolled to Rest",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Tolled-to-Rest",
          },
        ],
      },
    ],
  },
];