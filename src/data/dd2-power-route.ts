import type { GuideSection } from "../types";

export const dd2PowerSections: GuideSection[] = [
  {
    id: "dd2-power-route",
    navLabel: "Power route",
    kicker: "Optional power, on schedule",
    title: "When to leave the main story and come back stronger",
    summary:
      "A power-first route through Dragon’s Dogma 2 and Dark Arisen. Each detour tells you the exact story window, the fastest path to the reward, what power it adds, and when further farming stops being efficient.",
    icon: "compass",
    blocks: [
      {
        type: "callout",
        tone: "tip",
        title: "The rule for this guide",
        body: "Do not grind ordinary roadside enemies just to see a bigger level number. The best early returns come from vocation unlocks, maister skills, quest-exclusive rings and travel items, fixed dungeon first-clears, and a small number of targeted farms. Use the story only as a clock for when those rewards become available.",
      },
      {
        type: "detour",
        id: "dd2-detour-trevo",
        title: "Trevo Mine and both advanced vocations",
        when: "After Seat of the Sovran opens the Vocation Guild, before spending time on the longer Brant investigations.",
        goal: "Unlock Warrior and Sorcerer while clearing a dense early mine for gear, Discipline, Seeker’s Tokens, and beetles.",
        steps: [
          "Speak to Klaus in the Vocation Guild, then Roderick at Roderick’s Smithy to start Vocation Frustration.",
          "Enter Trevo Mine west/northwest of Vernworth. Take the right-hand branch for the Two-Hander greatsword and the northern/left bridge chamber for the Grievous Horns archistaff.",
          "While there, rescue the soldiers for Monster Culling and clear side passages rather than making a second trip later.",
          "Return the weapons to Klaus, then stop. Do not buy every Warrior and Sorcerer skill immediately; your current Thief/Mage setup benefits more from focused purchases.",
        ],
        payoff: [
          "Warrior and Sorcerer unlocked for both Arisen and main pawn",
          "Fast early Discipline and equipment without a dedicated XP farm",
          "Progress on Monster Culling and The Arisen’s Shadow",
        ],
        returnWhen:
          "Both weapons are turned in, the mine’s fixed loot is collected, and you have only the skills you will actually use.",
      },
      {
        type: "detour",
        id: "dd2-detour-melve",
        title: "Melve dragon and Mystic Spearhand",
        when: "After at least one Brant assignment, before Feast of Deception. Spend a little time away from Melve, then return.",
        goal: "Unlock Mystic Spearhand early and secure Ulrika’s rewards instead of treating the dragon as optional scenery.",
        steps: [
          "Return to Melve to trigger Readvent of Calamity. Attack the dragon’s swollen pustules to force a retreat; killing it is optional.",
          "Protect Ian and Norbert where practical, then find Sigurd immediately after the battle and ask about his fighting style before leaving.",
          "Finish Readvent’s Ulrika steps, complete Scaly Invaders in Harve, then do Trouble on the Cape.",
          "After An Unsettling Encounter, return to occupied Melve for Home Is Where the Hearth Is. Bring four swords or use the storeroom route, then meet Ulrika at Harve’s pier at night.",
        ],
        payoff: [
          "Mystic Spearhand unlocked without a late trip to Dragonsbreath Tower",
          "Ring of Grit, Ring of Reassurance, Ferrystone, and a strong mobile melee build",
          "A smooth route into one of the best Arisen vocations",
        ],
        returnWhen:
          "Sigurd has been spoken to and the Ulrika chain is complete. Do not leave this detour sitting while you advance the coronation.",
      },
      {
        type: "detour",
        id: "dd2-detour-nameless",
        title: "Nameless Village and both Thief teachings",
        when: "When Brant offers Tell me of the False Sovran, ideally before the masquerade quests.",
        goal: "Get two Thief maister skills and Dragon’s Gaze in one trip, even if you are not currently playing Thief.",
        steps: [
          "Travel to the Nameless Village via the Eastern Forest detour; avoid or fight the Minotaur rather than treating it as a required wall.",
          "Exhaust Flaude’s dialogue in the Old Noble Manor for Legend’s Opus and Blades of the Pyre.",
          "Enter the Depths, clear the seesaw/weight obstacle course, and meet Srail for the Pilferer’s Handbook and Formless Feint.",
          "Return Darragh’s Bill of Arrest to Brant for Dragon’s Gaze and the quest reward.",
        ],
        payoff: [
          "Two Thief teachings that also benefit a Thief main pawn",
          "Dragon’s Gaze for locating Wakestone Shards",
          "A major false-Sovran objective completed without a later backtrack",
        ],
        returnWhen:
          "Both maisters are spoken to and the warrant is delivered. Skip repeated obstacle-course attempts only if your current build truly cannot handle them; return later with better mobility.",
      },
      {
        type: "detour",
        id: "dd2-detour-checkpoint",
        title: "Checkpoint Rest Town’s build-enabling errands",
        when: "When you can reach Checkpoint Rest Town safely, before the Battahl transition.",
        goal: "Pick up the ring, camping kit, and Sorcerer teaching without starting a timed rescue you are not ready to finish.",
        steps: [
          "For Hunt for the Jadeite Orb, buy the genuine orb for 7,500 gold and commission a 2,000-gold forgery. Give the real orb to Everard and the forgery to Offulve.",
          "Wear courtly clothes and visit Myrddin for The Sorcerer’s Appraisal. Coordinate its grimoires with Spellbound: originals to Trysha, forgeries to Myrddin.",
          "Do not accept Prey for the Pack until you can go directly to Putrid Cave and escort Rodge back without sleeping or taking an oxcart.",
          "Complete Tolled to Rest while you are in the Ancient Battleground, but leave Nation’s Death Knell until Oskar finishes the bell rite.",
        ],
        payoff: [
          "Ring of Skullduggery and Elite Camping Kit",
          "Maelstrom for a Sorcerer, plus a clean route to Trysha’s Meteoron and Celestial Paean",
          "Ancient Battleground Key and extra dungeon treasure",
        ],
        returnWhen:
          "The orb, grimoire setup, and Oskar’s escort are complete. Leave Rodge’s quest untouched until it is the only timed objective you are carrying.",
      },
      {
        type: "detour",
        id: "dd2-detour-archer-forge",
        title: "Archer maister and Dwarven forge upgrades",
        when: "After Gift of the Bow is available, and once Dulled Steel, Cold Forge can be advanced in Battahl.",
        goal: "Turn two side chains into permanent power: an Archer teaching and Sara’s Dwarven enhancement services.",
        steps: [
          "Give Glyndwr an inexpensive human bow, then complete the Mountain Ruins target demonstration. Return with a Woodland Wordsmith pawn for A Trial of Archery.",
          "Clear the Ancestral Chamber path before the ogre, rescue Doireann, and speak to Taliesin. This supports Heavenly Shot and the Archer build.",
          "Take the Dulled Regalia Sword to Brokkr’s Smithy, gather at least 15 Glimmercoal in Digger’s Ruins, and give it to Sara.",
          "For Steeled Resolve, Blazing Forge, clear Mountain Base Cave before speaking to Sara at the forge, then escort her out before the Blazehammer cools.",
          "Return the restored sword to Roman for the better-documented 35,000-gold outcome rather than the forgery route.",
        ],
        payoff: [
          "Repeller Bow, Portcrystal, and Heavenly Shot access",
          "Dwarven enhancements for knockdown-focused equipment",
          "A large gold injection and progress toward The Ailing Arborheart",
        ],
        returnWhen:
          "Taliesin’s teaching is secured, Sara’s forge services are unlocked, and Roman has the genuine sword.",
      },
      {
        type: "detour",
        id: "dd2-detour-sphinx-wlc",
        title: "Sphinx rewards and the 15-Wyrmslife turn-in",
        when: "Before turning in the 15 Wyrmslife Crystals for A New Godsway, while all side content is still safely available.",
        goal: "Secure the Eternal Wakestone and Empowered Godsbane Blade without wasting time on low-value Wyrmslife farming.",
        steps: [
          "Prepare two Portcrystals if possible, several Ferrystones, a SphinxParent-Moniker pawn, and a bow-capable Archer or Warfarer.",
          "Complete all ten Sphinx riddles. Use the main pawn for Madness, the Moniker pawn for Wisdom, Maurits for Futility, and count completed riddles for Recollection.",
          "After the final riddle, switch to Archer/Warfarer, attack promptly, weaken the Sphinx into the arrow phase, and fire the Unmaking Arrow. Open the large chest with the Key of Sagacity.",
          "Farm roughly two drake kills for the 15 Wyrmslife Crystals. The drakes northeast of Nameless Village and atop Dragonsbreath Tower are practical targets; a Thief can also steal crystals.",
          "Reserve 15 crystals before spending any at the Dragonforged. Deliver them to Ambrosius and return after a day for the Empowered Godsbane Blade.",
        ],
        payoff: [
          "Eternal Wakestone, 100,000 gold from Reunion, Ring of Ambition, and other riddle rewards",
          "The blade required for the true ending",
          "A clean side-content checkpoint before the late-story locks",
        ],
        returnWhen:
          "All ten riddles and the Sphinx chest are complete, and the Empowered Godsbane Blade is secured. Stop farming extra Wyrmslife unless you have a specific purchase.",
      },
      {
        type: "detour",
        id: "dd2-detour-lost-rites",
        title: "Dark Arisen: early Lost Rites power",
        when: "At roughly level 20, after reaching Vernworth and before Norgan. This is a separate, level-appropriate power track.",
        goal: "Use fixed first-clear rewards to outgear the base game instead of grinding random enemies.",
        steps: [
          "At night, speak to Captain Brant in the Stardrop Inn and choose About the uncovered ruins to start Lost Rites.",
          "Clear Devilkin Hollow to receive the Proving Ground Compass, which reveals the other proving grounds.",
          "Clear the accessible Vermund dungeons first—Devilkin Hollow, Daemon’s Corral, and Sunken Spire—for fixed first-clear weapons.",
          "Read each trial condition before entering. Some later doors and final treasure rooms require the Empowered Godsbane Blade, so do not treat every dungeon as immediately completable.",
          "Spend Offering Flames at the Obelisks of Benediction on skills that fit your current vocation rather than spreading them evenly.",
        ],
        payoff: [
          "Fixed weapons and enhancement materials that scale into Norgan",
          "New weapon skills and augments without waiting for the expansion’s late game",
          "A repeatable source of targeted upgrades when Norgan progress stalls",
        ],
        returnWhen:
          "The accessible first-clears and immediately useful Obelisk skills are done. Save locked or over-level dungeons for the appropriate story/gear stage.",
      },
      {
        type: "detour",
        id: "dd2-detour-norgan",
        title: "Dark Arisen: Norgan Relic targeting",
        when: "At roughly level 40, when you choose Brant’s About the new Arisen option and complete Chilling Tidings.",
        goal: "Turn Norgan’s randomized Relics into targeted build power instead of appraising everything blindly.",
        steps: [
          "Immediately complete Relics of the Past and Hammer and Tongs to unlock appraisal and crafting.",
          "Do Sticks and Stones for Heatstone recipes and In for a Hare, in for a Hound to recruit Freki for relic-pile locating.",
          "Clear the Norgan story until appraisal and Obelisk progression are stable, then alternate Norgan and Lost Rites whenever one side stops yielding useful upgrades.",
          "Use buffs and the Arisen/main-pawn vocation weighting to target Spoils toward the equipment you actually use before spending Rift Crystals on appraisal.",
          "Do not enter long whiteout journeys without Heatstones, Vitalic Drenches, Warming Salves, and the Spirit Compass.",
        ],
        payoff: [
          "Targeted high-end weapons and armor rather than random inventory clutter",
          "New Obelisk skills and augments that materially change a build",
          "Transmog and post-Reunion Rancor preparation",
        ],
        returnWhen:
          "Your current weapon and armor slots have meaningful upgrades and the next Relic tier is no longer worth the appraisal cost. Resume the story or Lost Rites for a better return.",
      },
      {
        type: "detour",
        id: "dd2-detour-final-build",
        title: "Final build check before Legacy",
        when: "Before passing the upper Moonglint Tower objective and committing to Legacy.",
        goal: "Convert exploration into a finished endgame build rather than entering the final sequence with unused systems.",
        steps: [
          "Reach a high rank in your main vocation and secure its maister teaching. Unlock only the cross-vocation augments that support the final build.",
          "Enhance the equipped weapon and armor, then check whether Dwarven enhancements or Norgan Relics offer a better base.",
          "Equip stamina and role-appropriate augments. Mystic Spearhand wants stamina sustain for Mirour Shelde and Ravinour’s Hond; Mage wants support duration, stamina, and survivability.",
          "Fill all available weapon-skill slots for the current version, including new Dark Arisen skills if owned.",
          "Bring healing supplies, a camping kit, and the Eternal Wakestone. Make an interim save before the final story sequence.",
        ],
        payoff: [
          "A completed build instead of a high-level character with unfinished systems",
          "Better stamina uptime, survivability, and boss damage for Legacy and the Unmoored World",
          "A safe fallback before the ending branch",
        ],
        returnWhen:
          "The build is functional and supplied. Do not delay the ending merely to max every vocation; NG+ is the efficient place for completionist leveling.",
      },
      {
        type: "table",
        title: "What not to farm",
        columns: ["Low-value habit", "Better use of the same time"],
        rows: [
          [
            "Repeatedly killing roadside enemies for XP",
            "Clear the fixed Trevo/Lost Rites rewards, complete vocation unlocks, or fight a drake with a defined Wyrmslife goal.",
          ],
          [
            "Buying every vocation and every skill",
            "Fund the current build and a small set of cross-vocation augments. Switch later when you can use the new weapon properly.",
          ],
          [
            "Opening every Lost Rites door immediately",
            "Take accessible first-clears and return when the Empowered Godsbane Blade or your level makes the rest efficient.",
          ],
          [
            "Appraising every Norgan Relic",
            "Target your current vocations and equipment slots; sell or ignore low-relevance drops.",
          ],
          [
            "Starting timed quests during a power detour",
            "Finish the detour first. Rodge, Gregor, Nadinia, and Wilhelmina all punish ‘I will just do one more thing.’",
          ],
        ],
      },
      {
        type: "links",
        title: "Power-route references",
        items: [
          {
            label: "Game8 — Vocation unlocks",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/446002",
          },
          {
            label: "Game8 — Mystic Spearhand build",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Mystic-Spearhand",
          },
          {
            label: "Game8 — A New Godsway",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/A-New-Godsway",
          },
          {
            label: "Game8 — Dark Arisen overview",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/630464",
          },
        ],
      },
    ],
  },
];