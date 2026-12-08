import type { GuideSection } from "../types";
import { darkArisenWalkthroughSections } from "./walkthrough-dark-arisen";

export const dd2DarkArisenIntegratedSection: GuideSection = {
  id: "dd2-dark-arisen-integrated",
  navLabel: "Dark Arisen",
  kicker: "Expansion · Parallel track",
  title: "Dark Arisen: Lost Rites and Norgan",
  summary:
    "Run this alongside the base-game route after Vernworth. Start Lost Rites around level 20 and Norgan around level 40, then alternate whenever one side stops yielding useful upgrades.",
  icon: "flag",
  blocks: [
    {
      type: "itinerary",
      id: "dd2-dark-arisen-itinerary",
      title: "Expansion story and optional power",
      stages: [
        {
          story: "Lost Rites: start around level 20",
          summary:
            "This is the efficient early expansion power track and can be started before Norgan.",
          timed: [],
          objectives: [
            "At night, speak to Captain Brant in Vernworth’s Stardrop Inn and choose About the uncovered ruins.",
            "Clear Devilkin Hollow to receive the Proving Ground Compass and reveal the other proving grounds.",
            "Clear the accessible Vermund dungeons first, then spend Offering Flames at the Obelisks of Benediction on your current build.",
          ],
          sideQuests: [
            {
              name: "Lost Rites dungeons",
              start: "Brant’s uncovered-ruins dialogue after reaching Vernworth.",
              finish: "Repeatable. Some final rooms require the Empowered Godsbane Blade or higher level; return later instead of forcing them.",
              reward: "Fixed first-clear weapons, enhancement materials, new skills",
              timed: false,
            },
            {
              name: "Offering Flame spending",
              start: "Obelisks of Benediction after clearing the associated trials.",
              finish: "Spend on the vocation you are actively using; there is no expiry.",
              reward: "New weapon skills and augments",
              timed: false,
            },
          ],
          power:
            "Fixed first-clear gear and Obelisk skills are a faster power increase than ordinary XP grinding and prepare you for Norgan.",
        },
        {
          story: "Norgan: Chilling Tidings → Reunion",
          summary:
            "Start around level 40 through Brant’s About the new Arisen dialogue. The Norgan campaign is the expansion’s main story.",
          timed: [],
          objectives: [
            "Complete Chilling Tidings, Rumbles in the North, Seeking the Sage and its three riddles, Sealed History, The Castle in the Ice, Soul Searching, Where There’s a Will, There’s a Way, and Reunion.",
            "Immediately after reaching the settlement, complete Relics of the Past and Hammer and Tongs to unlock appraisal and crafting.",
            "Use the detailed Norgan quest cards and tables below for the Sage’s Wisdom answers, boss preparation, Eir choices, and ending consequences.",
          ],
          sideQuests: [
            {
              name: "Relics of the Past",
              start: "Jiera in the Norgandian Settlement after Chilling Tidings.",
              finish: "Immediately; appraisal is the core Relic power system.",
              reward: "Relic appraisal",
              timed: false,
            },
            {
              name: "Hammer and Tongs",
              start: "Settlement blacksmith questline.",
              finish: "Early in Norgan to unlock crafting.",
              reward: "Norgan crafting",
              timed: false,
            },
            {
              name: "Sticks and Stones",
              start: "Norgandian Settlement request chain.",
              finish: "Before long whiteout journeys.",
              reward: "Heatstone recipes",
              timed: false,
            },
            {
              name: "In for a Hare, in for a Hound",
              start: "Settlement request chain.",
              finish: "Early; Freki helps locate Relic piles.",
              reward: "Freki and Relic discovery",
              timed: false,
            },
            {
              name: "Reaching the Far Shore",
              start: "Late Norgan questline.",
              finish: "Before post-Reunion cleanup if you want transmog.",
              reward: "Norgan armor transmog",
              timed: false,
            },
            {
              name: "Norgan side quests",
              start: "Settlement requests and exploration; see the side-quest tables below.",
              finish: "Before post-game Rancor cleanup or when their rewards are useful.",
              reward: "Relics, crafting, recruits, and lore",
              timed: false,
            },
          ],
          power:
            "Appraise Relics toward your current vocations, unlock Obelisk skills, and alternate Norgan with Lost Rites whenever one side stops producing upgrades.",
        },
        {
          story: "Into Rancor and Empowered Rancors",
          summary:
            "Post-Reunion optional endgame encounters. Prepare appraised gear and upgraded Obelisk skills first.",
          timed: [],
          objectives: [
            "Complete Into Rancor after Reunion, then use the detailed encounter guidance below for the Empowered Rancor variants.",
            "Satanachia has no elemental weakness or conventional weak point; rely on gear, augments, and sustained stamina rather than an assumed exploit.",
          ],
          sideQuests: [
            {
              name: "Empowered Rancor encounters",
              start: "Post-Reunion Norgan content.",
              finish: "Optional; repeat when you need their rewards.",
              reward: "Endgame challenge and Norgan rewards",
              timed: false,
            },
          ],
          power:
            "This is the expansion’s endgame test, not a place to arrive with an unfinished Relic or Obelisk build.",
        },
      ],
    },
    ...darkArisenWalkthroughSections.flatMap((section) => section.blocks),
  ],
};