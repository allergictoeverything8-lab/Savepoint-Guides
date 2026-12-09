import type { GuideBlock, GuideSection } from "../types";
import { dd2TreasuresByStage } from "./dd2-treasure-data";

const stageNames = [
  "Borderlands and Melve",
  "Vernworth I",
  "Melve and Harve",
  "Vernworth III and Checkpoint Rest Town",
  "Battahl",
  "Island & Arbor",
  "Endgame",
  "Unmoored World",
];

const priorityLabel = {
  now: "Detour now",
  "on-the-way": "On the way",
  later: "Come back later",
};

const summaryRows = dd2TreasuresByStage.flatMap((pickups, stageIndex) =>
  pickups.map((pickup) => [
    priorityLabel[pickup.priority],
    `${stageNames[stageIndex]} — ${pickup.timing}`,
    pickup.name,
    pickup.payoff,
  ]),
);

const treasureBlocks: GuideBlock[] = dd2TreasuresByStage.flatMap(
  (pickups, stageIndex) => [
    {
      type: "prose" as const,
      title: `${stageIndex + 1}. ${stageNames[stageIndex]}`,
      body: [
        `Take these pickups when the route reaches ${stageNames[stageIndex]}. “Detour now” means the power is worth interrupting the story; “On the way” means loot it only while the nearby quest already takes you there; “Come back later” means the reward is not worth forcing at the first opportunity.`,
      ],
    },
    {
      type: "treasure" as const,
      id: `dd2-treasure-stage-${stageIndex + 1}`,
      title: `${stageNames[stageIndex]}: treasure and power-up pickups`,
      summary:
        "A curated power route, not an exhaustive chest list. Each entry explains the exact pickup, when to make the detour, and why the reward matters.",
      pickups,
    },
  ],
);

export const dd2TreasureRouteSection: GuideSection = {
  id: "dd2-treasure-route",
  navLabel: "Treasure & power-ups",
  kicker: "Dragon’s Dogma 2 · Story-timed pickups",
  title: "Treasure worth leaving the story for",
  summary:
    "A chronological treasure and power-up route: which chests, fixed crystals, capacity upgrades, vocation unlocks, and enhancement materials are worth a detour, exactly where they are, and when to go get them.",
  icon: "gem",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "Not every chest deserves a detour",
      body:
        "Use this section at each story break. Detour now marks build-changing pickups; On the way marks loot to collect while a quest is already taking you there; Come back later marks rewards that are inefficient or dangerous to force early. The main story route links back here so you can decide before wandering off.",
    },
    {
      type: "links",
      title: "Return to the story",
      items: [
        {
          label: "Return to the full story route",
          url: "/game/dragons-dogma-2/dd2-integrated-route",
        },
        {
          label: "Open Optional Content 1 — Borderlands",
          url: "/game/dragons-dogma-2/dd2-optional-borderlands",
        },
        {
          label: "Open Optional Content 6 — Island & Arbor",
          url: "/game/dragons-dogma-2/dd2-optional-island",
        },
      ],
    },
    {
      type: "table",
      title: "When is each treasure worth the detour?",
      columns: ["Priority", "Story window", "Pickup", "Power gained"],
      rows: summaryRows,
    },
    ...treasureBlocks,
    {
      type: "links",
      title: "Treasure and location references",
      items: [
        {
          label: "Game8 — Golden Trove Beetles",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/448466",
        },
        {
          label: "Game8 — Portcrystals",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/Portcrystals",
        },
        {
          label: "IGN — Myfyr in Forgotten Tunnel",
          url: "https://www.ign.com/wikis/dragons-dogma-2/Myfyr_(Forgotten_Tunnel)",
        },
        {
          label: "Windows Central — Vernworth Castle Vault",
          url: "https://www.windowscentral.com/gaming/dont-miss-this-dragons-dogma-2-vernworth-castle-vault-with-lots-of-early-game-loot-heres-how-to-get-in",
        },
        {
          label: "Game8 — Stormwind Cave",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/451163",
        },
        {
          label: "Game8 — Mountain Base Cave",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/450947",
        },
        {
          label: "IGN — Weapons and Wyrmfire",
          url: "https://www.ign.com/wikis/dragons-dogma-2/Weapons",
        },
        {
          label: "Game8 — A New Godsway",
          url: "https://game8.co/games/Dragons-Dogma-2/archives/A-New-Godsway",
        },
      ],
    },
  ],
};