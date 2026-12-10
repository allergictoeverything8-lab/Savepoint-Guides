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
          body: "Make a pause-menu manual save before timed quests, major choices, or anything that can kill a quest NPC. Inns and houses provide safer fallback saves. A field autosave can preserve a failed state or an awkward encounter, so reloading alone may not undo it; current versions also offer more save-slot flexibility than launch-era guides describe.",
        },
        {
          title: "Treat an hourglass as an immediate assignment",
          body: "The changing orange hourglass marks a quest that can resolve or fail with time, but there is no dependable countdown. Accept it only when ready to act, then go directly to the objective. Avoid resting, oxcarts, camps, and unrelated detours until it is resolved; hourglass quests can fail silently while you are elsewhere.",
        },
        {
          title: "Build the party around coverage",
          body: "Thief into Mystic Spearhand is a smooth Arisen opener, while a Mage main pawn supplies healing, cleansing, boons, and elemental coverage. Hire one frontline pawn and one ranged or elemental pawn rather than four copies of your own role. If you play the healer yourself, bring a Mage from the Rift; do not move the main pawn to Sorcerer unless another reliable healer covers the party.",
        },
        {
          title: "Command pawns before fighting their pathing",
          body: "Use Help to ask a Mage for support magic before combat, Go! to send pawns toward an escort target or interaction, and Wait to keep them out of a dangerous position. Kindhearted inclination and Chirurgeon specialization are practical starting points for a support Mage. If a pawn starts ignoring orders, check for Dragonsplague instead of assuming ordinary bad AI.",
        },
        {
          title: "Respect the load-bar thresholds",
          body: "Each party member has a separate load state: Very Light, Light, Average, Heavy, Very Heavy, and Overencumbered. Heavy and Very Heavy slow movement and put more pressure on stamina; Overencumbered removes dashing and jumping. Spread loot across the party, store or sell surplus, and use the Fighter’s Thews augment, carrying rings, and Golden Trove Beetles. Use each beetle from the inventory for a permanent 0.15 kg increase for both the Arisen and main pawn.",
        },
        {
          title: "Budget stamina before sprinting, dodging, or climbing",
          body: "Sprinting, dodging, weapon skills, and clinging all compete for the same stamina pool, and complete exhaustion leaves you exposed. Start climbs and boss attempts at a lighter load, keep a reserve for dismounting or evasion, and use recovery tools such as Controlled Fall and Mystic Spearhand’s Ravinour’s Hond instead of spending the whole bar on offense.",
        },
        {
          title: "Set up fast travel before an errand needs it",
          body: "Activate fixed town Portcrystals on arrival, place portable Portcrystals where repeated objectives converge, and use Ferrystones from the map when walking would consume an in-game day. Oxcarts advance time, can be ambushed, and stop working in the Unmoored World. Use the travel options in your version rather than hoarding every Ferrystone for a theoretical emergency.",
        },
        {
          title: "Keep a revival plan for important NPCs",
          body: "Use a Wakestone directly on a fallen NPC, or find the body through the regional morgue or charnel house; Game8 lists a 5,000-gold body-location fee in the relevant interface. Three Wakestone Shards combine into one Wakestone. Act promptly because bodies can eventually be buried, and save the one-use Eternal Wakestone for a mass-casualty emergency rather than an ordinary mistake.",
        },
        {
          title: "Level the character and rank the vocation separately",
          body: "XP raises character level and stats; Discipline Points raise the currently selected vocation and unlock its skills and augments. Switching at a Vocation Guild does not reset either track. Buy the core weapon skills for the role you are actually playing, then favor augments such as Thews, Endurance, Exaltation, Mettle, or Vitality that remain useful after the next vocation swap.",
        },
        {
          title: "Put teachings and reusable augments before completionism",
          body: "A maister teaching and a small set of cross-vocation augments usually improve a build more than buying every skill in the guild. Prioritize the current route’s teachings: Thief techniques in the Nameless Village, Sigurd’s Mystic Spearhand connection after Readvent of Calamity, and vocation-specific maisters as their questlines become available. Fund the next build only when you can equip its weapon and use its core skills.",
        },
        {
          title: "Camp, rest, and travel at night deliberately",
          body: "Sleeping at an inn, house, or camp can overwrite an interim save, and Unmoored World destruction is primarily rest-driven. Before resting, check pawns for red or flickering eyes, coughing, headaches, lethargy, or ignored orders; current patches include a direct cure. Night also matters for NPC schedules and exploration: many characters appear only at night, benches or inns advance time, and Golden Trove Beetles glow after dark.",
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
      body: "The plague can incubate before its symptoms are obvious. Red or flickering eyes, headaches, coughing, lethargy, altered or aggressive dialogue, and ignored commands are warning signs; a terminal case can cause a massacre when you rest in town. Current patches provide a direct cure. On older versions, forfeit or dismiss the affected pawn safely, or kill and revive/re-summon them as appropriate.",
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
          "Move from Heavy or Very Heavy toward Average or lighter, distribute heavy loot, then invest in Thews, carrying rings, beetles, stamina augments, and a shorter damage rotation.",
        ],
        [
          "The main pawn will not follow commands",
          "Use Help, Go!, and Wait deliberately and review inclination/specialization. If the pawn also coughs, shows red eyes, or acts aggressively, isolate and treat possible Dragonsplague before resting.",
        ],
        [
          "A quest NPC is not at the marked location",
          "Check the time of day, quest prerequisites, and whether an earlier choice changed the schedule. Advance time with a bench or inn, revisit at night if appropriate, and check the morgue before assuming the quest is broken.",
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
          label: "Game8 — Weight and carrying capacity",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/448650",
        },
        {
          label: "RPS — Dragonsplague identification and removal",
          url: "https://www.rockpapershotgun.com/dragons-dogma-2-dragonsplague-identify-get-rid-of",
        },
        {
          label: "Game8 — NPC revival and morgues",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/448867",
        },
        {
          label: "PC Invasion — Recovering sold key items",
          url: "https://www.pcinvasion.com/CAN-YOU-RECOVER-SOLD-ITEMS-IN-DRAGONS-DOGMA-2-ANSWERED/",
        },
        {
          label: "Game8 — Vocation unlocks",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/446002",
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
    "Start with Thief for mobility and weak-point damage, unlock Mystic Spearhand after Readvent of Calamity and switch once its core skills are affordable, and keep a Mage main pawn covering healing and support. The existing build tables, skill priorities, maister routes, prose, and references are preserved; prioritize augments that remain useful across vocation swaps.",
  blocks: buildsDetailed.blocks.map((block) => ({ ...block })),
};