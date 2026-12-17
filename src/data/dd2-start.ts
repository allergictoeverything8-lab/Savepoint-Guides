import type { GuideSection } from "../types";

export const dd2Start: GuideSection = {
  id: "start-here",
  navLabel: "Start here",
  title: "Before you leave Melve",
  kicker: "Base game · Route planner",
  summary:
    "Mark your first Seeker’s Token on the map. A later riddle sends you back to that exact spot within seven in-game days. If you want the Homespun Cloak, help Ian rescue Norbert before you set off for Vernworth.",
  icon: "compass",
  blocks: [
    {
      type: "links",
      title: "Choose your next stop",
      items: [
        { label: "Open the full route", url: "/game/dragons-dogma-2/dd2-integrated-route" },
        { label: "Check deadlines before advancing", url: "/game/dragons-dogma-2/dd2-missables" },
        { label: "Plan skills and augments", url: "/game/dragons-dogma-2/dd2-builds" },
        { label: "Find gear on your current route", url: "/game/dragons-dogma-2/dd2-treasure-route" },
        { label: "Open Dark Arisen (expansion required)", url: "/game/dragons-dogma-2/dd2-dark-arisen-integrated" },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Save a trip to Trevo Mine",
      body: "Accept Monster Culling from Brant and Vocation Frustration from Klaus before going west. Bring back the Two-Hander and Grievous Horns in the same trip. Turn them in to unlock Warrior and Sorcerer.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Playing with the 2026 updates?",
      body: "Brant gives you the Eternal Ferrystone during Seat of the Sovran. Monster Culling adds a portable Portcrystal. Activate the fixed ones in Melve, Checkpoint Rest Town and Volcanic Island Camp. The June update also changed some quest payouts and chest contents, so treat older gold and loot figures as estimates. Update 3.2 expands weapon skills from four to six.",
    },
    {
      type: "checklist",
      id: "dd2-base-route",
      title: "Base-game progress",
      description: "Tick each stage as you finish it. These are planning reminders. Optional rewards can be skipped. The overall guide counter also includes the separate expansion checklist.",
      items: [
        { id: "dd2-base-borderlands", label: "Borderwatch and Melve", detail: "Record your first token location and finish any active rescues." },
        { id: "dd2-base-vernworth-1", label: "First Vernworth visit", detail: "Speak to Brant, visit the guild and collect both Trevo Mine weapons if you want the vocations." },
        { id: "dd2-base-vernworth-2", label: "Melve and Harve", detail: "Check Melve after a Brant assignment. Speak with Sigurd after the dragon fight for Mystic Spearhand." },
        { id: "dd2-base-vernworth-3", label: "Coronation preparation", detail: "Check Readvent of Calamity and The Arisen’s Shadow before telling Brant you’re ready." },
        { id: "dd2-base-battahl", label: "Battahl", detail: "Check the permit type, protect the empress and revisit any pending masquerade quests." },
        { id: "dd2-base-island", label: "Volcanic Island and Sacred Arbor", detail: "Review Magick Archer, Warfarer and Dwarven enhancements before the late story." },
        { id: "dd2-base-tower", label: "Final preparations", detail: "Finish desired side quests and save before committing to the tower finale." },
        { id: "dd2-base-ending", label: "Ending of your choice", detail: "On the Unmoored route, finish evacuations and exploration before the Seafloor Shrine beacon." },
      ],
    },
    {
      type: "links",
      title: "Patch and route references",
      items: [
        { label: "Capcom · Update history", url: "https://www.dragonsdogma.com/2/en-us/topics/update/" },
        { label: "DSOGaming · June travel, chest and quest changes", url: "https://www.dsogaming.com/patches/dragons-dogma-2-june-10-patch-released-fully-detailed/" },
        { label: "Push Square · Update 3.2 skills and saves", url: "https://www.pushsquare.com/news/2026/09/colossal-game-changing-dragons-dogma-2-patch-3-2-out-now-on-ps5" },
        { label: "PowerPyx · Vocation Frustration", url: "https://www.powerpyx.com/dragons-dogma-2-vocation-frustration-walkthrough/" },
        { label: "PowerPyx · Sphinx and first token (spoilers)", url: "https://www.powerpyx.com/dragons-dogma-2-all-sphinx-riddles-solutions/" },
      ],
    },
  ],
};
