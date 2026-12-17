import type { GuideSection } from "../types";
import { endgameWalkthroughSections } from "./walkthrough-endgame";

const buildsDetailed = endgameWalkthroughSections.find(
  (section) => section.id === "builds-detailed",
);

if (!buildsDetailed) {
  throw new Error(
    "dd2-tips-builds: missing builds-detailed section in walkthrough-endgame.ts",
  );
}

export const dd2TipsSection: GuideSection = {
  id: "dd2-tips",
  navLabel: "Tips & tricks",
  kicker: "Combat, pawns & exploration",
  title: "Practical habits that prevent lost progress",
  summary:
    "Twelve compact field habits for saves, timed quests, party commands, weight, stamina, travel, revivals, and build spending, plus quick fixes for the problems that most often send players searching.",
  icon: "compass",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "The three habits that save the most grief",
      body: "Make a manual save before a risky or branching quest chain, lighten the party before crossing into Heavy load, and never sleep or take a long trip just because an hourglass quest looks quiet. If an encounter is consuming revival items and camping kits, leave and return with a stronger build.",
    },
    {
      type: "steps",
      title: "12 practical tips",
      items: [
        {
          title: "Use manual saves and safe beds for different jobs",
          body: "From Title Update 3.2, use Pause → System → Save outside combat for an Interim Save before a risky choice. Each of the three adventure slots has its own Autosave, Interim Save and Last Inn Rest Save. Sleeping at an inn or your dwelling updates the inn checkpoint. Camping does not.",
        },
        {
          title: "Treat an hourglass as an immediate assignment",
          body: "The changing orange hourglass marks a quest that can resolve or fail with time, but there is no dependable countdown. Accept it only when ready to act, then go directly to the objective. Avoid resting, oxcarts, camps, and unrelated detours until it is resolved; hourglass quests can fail silently while you are elsewhere.",
        },
        {
          title: "Build the party around coverage",
          body: "Try Thief into Mystic Spearhand for the Arisen and Mage for your main pawn. A frontline hire and a ranged attacker cover gaps. If you play Mage yourself, use the extra spot for damage or crowd control. For a Sorcerer main pawn, consider hiring a Mage to keep healing available.",
        },
        {
          title: "Command pawns before fighting their pathing",
          body: "Use Help to ask a Mage for support magic before combat, Go! to send pawns toward an escort target or interaction, and Wait to keep them out of a dangerous position. Kindhearted inclination and Chirurgeon specialization are practical starting points for a support Mage. If a pawn starts ignoring orders, check for Dragonsplague instead of assuming ordinary bad AI.",
        },
        {
          title: "Respect the load-bar thresholds",
          body: "Check each character’s load. Heavy and Very Heavy slow movement and make stamina harder to manage. Distribute loot, store surplus and equip carrying rings. Fighter rank 6 offers Thew for 1,800 DCP. Consume a Golden Trove Beetle for a permanent 0.15 kg increase in carrying capacity for both you and your main pawn.",
        },
        {
          title: "Keep stamina in reserve for a retreat",
          body: "Save enough stamina to disengage before you exhaust yourself. As a Thief, use Controlled Fall to recover from knockdowns. As a Mystic Spearhand, use Thef’s Hond or Ravinour’s Hond at close range to replenish stamina. A charged barrier protects nearby allies but slows natural stamina recovery.",
        },
        {
          title: "Set up fast travel before an errand needs it",
          body: "On the June 2026 update or later, speak to Captain Brant when you reach Vernworth in Seat of the Sovran to receive the reusable Eternal Ferrystone. Activate fixed Portcrystals as you pass and place portable ones near repeated objectives. Check the map for destinations. Oxcarts cost time and stop running in the Unmoored World.",
        },
        {
          title: "Keep a revival plan for important NPCs",
          body: "Carry a Wakestone on the Arisen to revive a fallen NPC. Three Wakestone Shards form one. If the body has moved, search the regional morgue or charnel house. Paying the attendant 5,000 gold marks the chosen coffin with a candle. You still need the Wakestone.",
        },
        {
          title: "Level the character and rank the vocation separately",
          body: "XP raises character level. Earn Discipline Points while using a vocation to rank it up, then spend points at a guild. Changing vocations preserves progress. Start with your main skills, then buy transferable augments such as Mettle for physical defense or Endurance for extra stamina.",
        },
        {
          title: "Put teachings and reusable augments before completionism",
          body: "Get both Thief teachings in the Nameless Village. Ask Sigurd about his fighting style immediately after the dragon battle in Melve to unlock Mystic Spearhand. Its maister skill, Wild Furie, is a separate reward for raising his affinity. Try helping him fight at Dragonsbreath Tower.",
        },
        {
          title: "Camp, rest, and travel at night deliberately",
          body: "Sleeping advances time and may cost you a timed objective. In the Unmoored World, limit rests until you have dealt with the regional threats. Outside timed quests, plan nighttime visits around NPC schedules and look for glowing Golden Trove Beetles.",
        },
        {
          title: "Retreat while retreat is still cheap",
          body: "If a drake, boss, or dungeon repeatedly breaks the party, leave before spending the last Wakestones and camping kits. Return after a vocation unlock, maister teaching, equipment enhancement, or a few useful levels rather than grinding ordinary roadside enemies. Story thresholds are the exception: finish important preparation before the upper Moonglint Tower sequence instead of assuming you can clean up afterward.",
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not sleep through a possible Dragonsplague outbreak",
      body: "Look for flickering red eyes, headaches and unusual defiance together. A terminal case can devastate a town when you sleep there. Casual Mode allows recovery without that calamity. From Title Update 3.2, treat an infected pawn with Dragonsbaulk Draught. Check Ibrahim’s Scrap Store or combine a Wyrmslife Crystal with an Allheal Elixir.",
    },
    {
      type: "table",
      title: "Common problems and quick solutions",
      columns: ["Problem", "Solution"],
      rows: [
        [
          "The field autosave captured a death or failed objective",
          "Stop reloading into the same state. Use a manual or inn/house fallback if you have one; otherwise an earlier save may be the only way to revisit the quest or branch.",
        ],
        [
          "An hourglass quest completed while you were elsewhere",
          "Check whether the NPC is dead, missing, or on a changed schedule. Try a body revival or the regional morgue/charnel house; a permanently closed quest may require an earlier save or NG+.",
        ],
        [
          "The party keeps running out of stamina on a climb or boss",
          "Move from Heavy or Very Heavy toward Average or lighter, distribute heavy loot, then invest in Thew, carrying rings, beetles, stamina augments, and a shorter damage rotation.",
        ],
        [
          "The main pawn will not follow commands",
          "Use Help, Go!, and Wait deliberately and review inclination/specialization. If the pawn also coughs, shows red eyes, or acts aggressively, isolate and treat possible Dragonsplague before resting.",
        ],
        [
          "A quest NPC is not at the marked location",
          "Check the quest prerequisites, NPC schedule and morgue. Before you advance time at a bench or inn, check active hourglass objectives. A long wait may fail one.",
        ],
        [
          "An enemy takes too long and every attempt consumes supplies",
          "Leave and unlock a better vocation, teaching, or equipment tier. Return with a healer, stamina support, and a plan for the enemy’s weak points instead of repeating the same underpowered attempt.",
        ],
        [
          "An important item was sold",
          "Check Ibrahim’s Scrap Store in Checkpoint Rest Town under Special Finds for key items. Ordinary gear and consumables do not have a universal buyback, so use that check specifically for quest-critical objects.",
        ],
      ],
    },
    {
      type: "links",
      title: "Tips references",
      items: [
        {
          label: "Capcom — saves, resting and fast travel restrictions",
          url: "https://www.capcom-support.com/hc/en-us/articles/13194547904540-Dragon-s-Dogma-2-Frequently-Asked-Questions-All-Platforms",
        },
        {
          label: "Title Update 3.2 — save slots and changes to skills",
          url: "https://www.pushsquare.com/news/2026/09/colossal-game-changing-dragons-dogma-2-patch-3-2-out-now-on-ps5",
        },
        {
          label: "Gamer Guides — Fighter’s Thew rank and cost",
          url: "https://www.gamerguides.com/dragons-dogma-2/database/augments/fighter/thew",
        },
        {
          label: "All Things How — finding and crafting Dragonsbaulk Draught",
          url: "https://allthings.how/dragon-s-dogma-2-how-to-cure-dragonsplague/",
        },
        {
          label: "Gamer Guides — morgue candles and Wakestones",
          url: "https://www.gamerguides.com/dragons-dogma-2/guide/walkthrough/achievements/achievement-guide/",
        },
        {
          label: "PowerPyx — vocation unlocks",
          url: "https://www.powerpyx.com/dragons-dogma-2-how-to-unlock-all-vocations-character-classes/",
        },
      ],
    },
  ],
};

export const dd2BuildsSection: GuideSection = {
  ...buildsDetailed,
  id: "dd2-builds",
  navLabel: "Builds & skills",
  kicker: "Suggested vocation builds",
  title: "Vocation builds: skills, augments, and maisters",
  summary:
    "Try Thief for weak-point damage, then unlock Mystic Spearhand after the dragon battle in Melve. Use the six-slot builds and rank costs below to plan your purchases and keep a Mage pawn ready to heal.",
  blocks: buildsDetailed.blocks.map((block) => ({ ...block })),
};