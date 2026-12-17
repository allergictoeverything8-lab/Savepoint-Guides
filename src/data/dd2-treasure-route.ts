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

const stageReferences: { label: string; url: string }[][] = [
  [
    {
      label: "Gamer Guides — Beetle east of Melve and capacity boost",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/implements/implements/golden-trove-beetle-1",
    },
    {
      label: "Gamer Guides — Waterfall Cave books and Wight",
      url: "https://www.gamerguides.com/dragons-dogma-2/guide/exploration/caves/waterfall-cave-walkthrough",
    },
  ],
  [
    {
      label: "June 2026 patch — Eternal Ferrystone and Portcrystal rewards",
      url: "https://www.dsogaming.com/patches/dragons-dogma-2-june-10-patch-released-fully-detailed/",
    },
    {
      label: "PowerPyx — Both Trevo Mine weapons",
      url: "https://www.powerpyx.com/dragons-dogma-2-greatsword-archistaff-location/",
    },
    {
      label: "Gamer Guides — Myfyr chest",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/weapons/bows/myfyr",
    },
    {
      label: "Gamer Guides — Ring of Awareness chest",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/armor/rings/ring-of-awareness",
    },
  ],
  [
    {
      label: "Gamer Guides — Stormwind Cave",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/dungeons/vermund-dungeons/stormwind-cave",
    },
    {
      label: "Gamer Guides — Sigurd at the Coastal Hut",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/locations/points-of-interest/coastal-hut",
    },
  ],
  [
    {
      label: "Gamer Guides — Ancient Battleground keys and Infernal Edge",
      url: "https://www.gamerguides.com/dragons-dogma-2/guide/exploration/miscellaneous/ancient-battlefield-walkthrough-rewards-quests-and-more/",
    },
    {
      label: "GamesRadar+ — How the spy changes your border permit",
      url: "https://www.gamesradar.com/dragons-dogma-2-arisens-shadow/",
    },
    {
      label: "PowerPyx — Beastren Mask and border crossing",
      url: "https://www.powerpyx.com/dragons-dogma-2-nation-of-the-lambent-flame-walkthrough/",
    },
    {
      label: "PowerPyx — Rodge’s rescue trigger",
      url: "https://www.powerpyx.com/dragons-dogma-2-prey-for-the-pack-walkthrough/",
    },
  ],
  [
    {
      label: "PowerPyx — Glimmercoal and the Regalia Sword",
      url: "https://www.powerpyx.com/dragons-dogma-2-dulled-steel-cold-forge-walkthrough/",
    },
    {
      label: "Gamer Guides — Weapon upgrade costs",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/weapons/swords/",
    },
  ],
  [
    {
      label: "GameSkinny — Cinderspine and Molten Fury locations",
      url: "https://www.gameskinny.com/tips/how-to-find-the-best-endgame-fire-weapons-in-dragons-dogma-2/",
    },
    {
      label: "PowerPyx — Sara’s cave escort and sword hand-in",
      url: "https://www.powerpyx.com/dragons-dogma-2-steeled-resolve-blazing-forge-walkthrough/",
    },
  ],
  [
    {
      label: "Push Square — Sphinx rewards and arrow autosave",
      url: "https://www.pushsquare.com/guides/dragons-dogma-2-all-sphinx-riddle-answers-locations-and-rewards",
    },
    {
      label: "PowerPyx — A New Godsway and Wyrmslife Crystals",
      url: "https://www.powerpyx.com/dragons-dogma-2-a-new-godsway-walkthrough/",
    },
    {
      label: "Gamer Guides — Dragonsbreath Tower encounter variants",
      url: "https://www.gamerguides.com/dragons-dogma-2/guide/exploration/caves/dragonsbreath-tower-walkthrough",
    },
  ],
  [
    {
      label: "Gamer Guides — Vanguarder’s Greaves map and stats",
      url: "https://www.gamerguides.com/dragons-dogma-2/database/armor/leg-armor/vanguarders-greaves/",
    },
  ],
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
      type: "treasure" as const,
      id: `dd2-treasure-stage-${stageIndex + 1}`,
      title: `${stageIndex + 1}. ${stageNames[stageIndex]}`,
      pickups,
    },
    {
      type: "links" as const,
      title: `Sources for ${stageNames[stageIndex]}`,
      items: stageReferences[stageIndex],
    },
  ],
);

export const dd2TreasureRouteSection: GuideSection = {
  id: "dd2-treasure-route",
  navLabel: "Treasure & power-ups",
  kicker: "Dragon’s Dogma 2 · Story-timed pickups",
  title: "Treasure worth leaving the story for",
  summary:
    "Selected chests, travel points, vocation unlocks and enhancements in story order. Priorities are recommendations and depend on your party.",
  icon: "gem",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "Fast travel after the June 2026 update",
      body:
        "Talk to Brant during Seat of the Sovran for the reusable Eternal Ferrystone. Activate the new fixed Portcrystals in Melve, Checkpoint Rest Town and Volcanic Island Camp. Reserve your portable crystals for other destinations. On older versions, plan around single-use Ferrystones and fewer fixed stops.",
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
  ],
};
