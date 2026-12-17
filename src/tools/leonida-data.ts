import { gtaIntegratedSections } from "../data/gta-integrated-route";

const stages = gtaIntegratedSections[0].blocks.find((b) => b.type === "itinerary")!.stages;
const source = (slug: string) => "https://www.powerpyx.com/gta-6-" + slug + "-walkthrough/";
export const weapons = "https://gta6-japan.com/en/guides/chapter-1-free-unique-weapons-checklist/";
const moses = source("steal-vehicles-for-moses");

function stop(chapter: number, index: number, place: string, url: string, tip?: string) {
  const stage = stages[chapter - 1];
  const section = stage.detour.optionalSection!.id;
  return {
    chapter,
    place,
    url,
    tip,
    section,
    quest: stage.sideQuests![index],
    key: section + "-" + (chapter - 1) + "-" + index,
  };
}

// Pin order comes from each mission chain. A node can also represent several
// destinations, e.g. the five stunt sites. No map coordinates are inferred.
export const leonidaRoutes = [
  {
    title: "Keys & Grassrivers",
    note: "Finish both of Shirley’s favors before Tourist Trap. Visit the weapon stops between calls if you have time.",
    stops: [
      stop(1, 7, "Key Lento", source("get-shirleys-rum")),
      stop(1, 8, "Shirley’s house", source("steal-the-scooter")),
      stop(1, 0, "Pelican Valley outpost", weapons),
      stop(1, 1, "Swamp cabin", weapons),
      stop(1, 2, "Wetman Bay", weapons),
      stop(1, 9, "Gambit Bay", source("catch-a-bigger-fish")),
    ],
  },
  {
    title: "Moses’s deliveries",
    note: "Wait for each request after Daily Driver. Deliver each vehicle to Moses in Port Gellhorn. Keeping it in good condition can earn a bonus.",
    stops: [
      stop(2, 5, "Bastion Street", moses, "$1,850 base payout"),
      stop(2, 6, "Draper Island Docks", moses, "$1,500 base payout"),
      stop(2, 7, "Orchard Avenue", moses, "$1,400 base payout"),
      stop(2, 8, "Buckskin Swamp", moses, "$3,350 base payout"),
      stop(2, 9, "Grayson", moses, "$4,200 base payout"),
      stop(2, 10, "Ambrosia", moses, "$6,310 base payout"),
      stop(2, 11, "Watkins Auto Parts", source("collect-moses-gift")),
    ],
  },
  {
    title: "AudaCity & car leads",
    note: "Follow Papa Audacity’s contacts in sequence. Randy’s Wish List opens independently and carries over to the next chapter.",
    stops: [
      stop(3, 21, "Ocean Beach", source("the-unknown-stuntman")),
      stop(3, 22, "La Perle", source("trial-by-tire-meet-the-audacity-engineer")),
      stop(3, 23, "Peacock Bay", source("quit-your-job-sell-your-house-help-papa-audacity")),
      stop(3, 24, "Five stunt sites", source("audacity-stunts")),
      stop(3, 25, "Waning Sands", source("catching-a-whale-help-papa-audacity")),
      stop(3, 26, "Tequesta", source("the-audacity-attend-the-launch-party")),
      stop(
        3,
        17,
        "Randy’s live map",
        source("randys-wish-list-car-locations"),
        "Guides disagree on the total. Check the live list for outstanding cars.",
      ),
    ],
  },
  {
    title: "Randy’s export jobs",
    note: "Check Randy’s calls after Wish List deliveries. A mission marker or text confirms when each target is available.",
    stops: [
      stop(4, 0, "Waxman Island", source("steal-the-coquette-d10")),
      stop(4, 1, "Leaf Links", source("dale-mamba-steal-the-declasse-mamba-gt")),
      stop(4, 2, "Dalton Island", source("mansion-thrax-steal-the-truffade-thrax")),
      stop(4, 3, "Balsero showroom", source("delivery-day-meet-randy")),
      stop(4, 4, "Balsero garage", source("collect-the-tempesta")),
    ],
  },
  {
    title: "Finale & free roam",
    note: "Keep a separate manual save before Protective Custody. The last two missions run back to back.",
    stops: [
      stop(
        5,
        0,
        "Abe’s office",
        source("protective-custody"),
        "Save first. Reported ending thresholds are uncertain.",
      ),
      stop(
        5,
        2,
        "Progress menu",
        "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
        "Open Progress → Stats → 100% Completion for your remaining targets.",
      ),
    ],
  },
];
