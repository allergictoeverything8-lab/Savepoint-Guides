import { dd2TreasureRouteSection } from "../data/dd2-treasure-route";
import type { TreasurePickup } from "../types";

// Original schematic coordinates. Each stop shares one marker across revisits.
export const places = {
  melve: ["Melve", 480, 123],
  crossing: ["East crossing", 566, 133],
  waterfall: ["Waterfall Cave", 619, 53],
  garden: ["Moonglow Garden", 396, 53],
  arbor: ["Sacred Arbor", 298, 109],
  tunnel: ["Forgotten Tunnel", 265, 191],
  trevo: ["Trevo Mine", 444, 235],
  vernworth: ["Vernworth", 582, 283],
  harve: ["Harve Village", 442, 323],
  nameless: ["Nameless Village", 691, 189],
  border: ["Checkpoint Rest Town", 151, 247],
  mountain: ["Mountain Shrine", 137, 83],
  battleground: ["Ancient Battleground", 183, 157],
  frontier: ["Frontier Shrine", 65, 247],
  reverent: ["Reverent Shrine", 144, 369],
  bakbattahl: ["Bakbattahl", 225, 475],
  tower: ["Dragonsbreath Tower", 60, 562],
  ruins: ["Digger’s Ruins", 145, 538],
  bay: ["Bay Wayside Shrine", 274, 401],
  basin: ["Drained basin", 342, 348],
  seafloor: ["Seafloor Shrine", 404, 427],
  gautstafr: ["West island road", 316, 599],
  camp: ["Volcanic Island Camp", 490, 593],
  talos: ["Talos route", 581, 548],
  cave: ["Mountain Base Cave", 405, 662],
} as const;

export type Place = keyof typeof places;
export const categories = ["Treasure", "Travel", "Boss", "Vocation"] as const;
export type Category = (typeof categories)[number];
export type AtlasStop = TreasurePickup & {
  id: string;
  stage: number;
  place: Place;
  category: Category;
  sources: { label: string; url: string }[];
};

const sections = dd2TreasureRouteSection.blocks.filter(b => b.type === "treasure");
export const stages = sections.map(section => section.title);
const sources = dd2TreasureRouteSection.blocks.flatMap(block =>
  block.type === "links" && block.title.startsWith("Sources for ") ? [block.items] : []
);

const walkthrough = (quest: string) => ({
  label: "PowerPyx · Quest walkthrough",
  url: `https://www.powerpyx.com/dragons-dogma-2-${quest}-walkthrough/`,
});
const teachers = {
  label: "PowerPyx · Maister locations",
  url: "https://www.powerpyx.com/dragons-dogma-2-all-maisters-teachings-locations/",
};
const crystals = {
  label: "Travel network",
  url: "https://dragonsdogma2.net/map/portcrystals/",
};
const update = sources[1][0];

// Share the treasure guide's exact steps and patch notes with the map.
function pickup(stage: number, index: number, id: string, place: Place, category: Category,
  ...refs: AtlasStop["sources"]): AtlasStop {
  return { ...sections[stage].pickups[index], id, stage, place, category, sources: refs };
}

export const atlasStops: AtlasStop[] = [
  pickup(0, 2, "melve-crystal", "melve", "Travel", update),
  pickup(0, 0, "beetle", "crossing", "Treasure", sources[0][0]),
  pickup(0, 1, "grimoires", "waterfall", "Boss", sources[0][1]),

  pickup(1, 3, "eternal-ferrystone", "vernworth", "Travel", update, crystals),
  pickup(1, 2, "disguise", "vernworth", "Treasure", walkthrough("disas-plot"), {
    ...walkthrough("the-stolen-throne"), label: "PowerPyx · Formal clothing",
  }),
  pickup(1, 0, "trevo-weapons", "trevo", "Vocation", sources[1][1]),
  pickup(1, 1, "myfyr", "tunnel", "Treasure", sources[1][2], sources[1][3]),

  pickup(2, 2, "spearhand", "melve", "Vocation", teachers, sources[2][1]),
  {
    id: "beren", stage: 2, place: "garden", category: "Boss", priority: "on-the-way",
    name: "Beren’s Final Lesson · Cyclops",
    location: "Beren’s training ground at Moonglow Garden, west of Borderwatch Outpost.",
    timing: "Return after Claw Them Into Shape and Seat of the Sovran.",
    payoff: "Earn Lifetaker for your Warrior and skip buying the same sword at Checkpoint Rest Town.",
    steps: [
      "Visit Beren in the garden. Help him defeat the Cyclops.",
      "Leave and come back the following day to speak with him again and collect the reward.",
    ],
    sources: [walkthrough("berens-final-lesson")],
  },
  pickup(2, 1, "harve-crystal", "harve", "Travel", crystals),
  pickup(2, 0, "stormwind", "harve", "Treasure", sources[2][0]),

  {
    id: "thief", stage: 3, place: "nameless", category: "Vocation", priority: "now",
    name: "Two Thief teachings",
    location: "The Nameless Village, east of Vernworth. Check both the manor and the underground course.",
    timing: "Visit during Brant’s investigation of the false Sovran, before Feast of Deception.",
    payoff: "Learn Blades of the Pyre and Formless Feint on the same trip.",
    steps: [
      "Meet Flaude in the Old Noble Manor for the first scroll.",
      "Find the ladder outside near the manor, descend into the depths and clear the obstacle course.",
      "Speak with Srail about the false Sovran and collect the second teaching.",
    ],
    sources: [teachers, walkthrough("the-nameless-village")],
  },
  pickup(3, 2, "border-crystal", "border", "Travel", update, sources[3][3]),
  pickup(3, 1, "lifetaker", "border", "Treasure", {
    label: "Gamer Guides · Lifetaker",
    url: "https://www.gamerguides.com/dragons-dogma-2/database/weapons/greatswords/lifetaker/",
  }, walkthrough("berens-final-lesson")),
  pickup(3, 0, "vault-key", "battleground", "Treasure", sources[3][0]),
  pickup(3, 3, "beastren-mask", "border", "Travel", sources[3][1], sources[3][2]),

  {
    id: "trickster", stage: 4, place: "reverent", category: "Vocation", priority: "on-the-way",
    name: "Trickster and Dragon’s Delusion",
    location: "Reverent Shrine in Battahl, northwest of Bakbattahl.",
    timing: "Stop here on your way through Battahl or when the story sends you to Luz.",
    payoff: "Unlock Trickster and pick up its maister teaching without a second visit.",
    steps: [
      "Speak to the apparition of Luz inside the shrine to unlock the vocation.",
      "Find the ladder outside. Climb up and look for Luz on the roof to obtain the teaching.",
    ],
    sources: [teachers],
  },
  pickup(4, 0, "bakbattahl-crystal", "bakbattahl", "Travel", crystals),
  pickup(4, 1, "glimmercoal", "ruins", "Treasure", sources[4][0]),
  pickup(4, 2, "wyrmfire", "bay", "Treasure", sources[4][1]),

  {
    id: "archer", stage: 5, place: "arbor", category: "Vocation", priority: "on-the-way",
    name: "Heavenly Shot for Archer",
    location: "Taliesin in Sacred Arbor, northwest of Vernworth.",
    timing: "Pair this with Glyndwr’s quests. You can do it earlier if you already use Archer.",
    payoff: "Taliesin’s teaching unlocks a powerful shot that spends all remaining stamina.",
    steps: [
      "Finish Gift of the Bow and A Trial of Archery. Rescue Doireann.",
      "Speak to Taliesin in Sacred Arbor. If he does not give you the scroll yet, raise his affinity and try again.",
    ],
    sources: [teachers],
  },
  {
    id: "magick-archer", stage: 5, place: "gautstafr", category: "Vocation", priority: "now",
    name: "Magick Archer · Gautstafr’s escort",
    location: "The western road on Agamen Volcanic Island, near the exit of Drabnir’s Grotto.",
    timing: "Bring three herbs or wildflowers for Put a Spring in Thy Step.",
    payoff: "Unlock Magick Archer as you reach the hot springs.",
    steps: [
      "Give Gautstafr the herbs and visit his home.",
      "Escort him to Geyser Hamlet at the island camp. Speak with Cliodhna there.",
    ],
    sources: [walkthrough("put-a-spring-in-thy-step"), teachers],
  },
  pickup(5, 0, "island-crystal", "camp", "Travel", update),
  {
    id: "warfarer", stage: 5, place: "camp", category: "Vocation", priority: "on-the-way",
    name: "Warfarer and Rearmament",
    location: "Lamond at Geyser Hamlet, by the entrance to the hot springs.",
    timing: "Bring three bottles of Newt Liqueur when escorting Gautstafr.",
    payoff: "Unlock Warfarer and learn how to switch weapons during combat.",
    steps: [
      "Speak to Lamond and give him three Newt Liqueurs to finish The Sotted Sage.",
      "Check for Grandmaster’s Path. Speak to him again if it is missing. Use the scroll to learn Rearmament.",
    ],
    sources: [walkthrough("the-sotted-sage"), teachers],
  },
  pickup(5, 1, "forge", "cave", "Treasure", sources[5][0], sources[5][1]),

  {
    id: "riddles", stage: 6, place: "mountain", category: "Boss", priority: "now",
    name: "Sphinx · First five riddles",
    location: "Mountain Shrine, beyond the Ancient Battleground north of Checkpoint Rest Town.",
    timing: "Prepare before accepting the Riddle of Rumination. It starts a seven-day timer.",
    payoff: "Complete the first shrine and follow the Sphinx to the second one for the remaining rewards.",
    steps: [
      "Bring a portable Portcrystal to simplify return trips. Save at an inn before tackling the riddles.",
      "For Rumination, return to the spot where you found your first Seeker’s Token and look for a Finder’s Token.",
      "Claim your rewards before leaving for the Frontier Shrine west of Checkpoint Rest Town.",
    ],
    sources: [sources[6][0]],
  },
  pickup(6, 0, "sphinx", "frontier", "Boss", sources[6][0]),
  pickup(6, 1, "dragon", "tower", "Boss", sources[6][1], sources[6][2]),
  pickup(6, 2, "gigantus", "talos", "Boss", walkthrough("the-guardian-gigantus"), {
    label: "Talos drops",
    url: "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3ATalos",
  }),

  {
    id: "dreams-apart", stage: 7, place: "bakbattahl", category: "Travel", priority: "now",
    name: "Dreams Apart · Recover your pawn",
    location: "Forbidden Magick Research Lab in Bakbattahl.",
    timing: "Prioritize this when you enter the Unmoored World.",
    payoff: "Restore your main pawn before tackling beacon fights and evacuations.",
    steps: [
      "Travel to the lab where you delivered the Wyrmslife Crystals for A New Godsway.",
      "Head upstairs and speak with Phaesus to reunite with your pawn.",
    ],
    sources: [walkthrough("dreams-apart")],
  },
  pickup(7, 0, "seafloor-crystal", "seafloor", "Travel", crystals, walkthrough("halls-of-the-first-dawn")),
  {
    id: "talos", stage: 7, place: "talos", category: "Boss", priority: "now",
    name: "When Wills Collide · Check Talos",
    location: "Use your in-game Talos icon on Agamen Volcanic Island. Its location depends on where you stopped the Gigantus.",
    timing: "After Dreams Apart, check whether an intact Talos remains.",
    payoff: "If available, this event can resolve island threats for you.",
    steps: [
      "Look for the Talos icon on your world map. Skip this stop if the construct was destroyed.",
      "Approach the fallen Gigantus with your main pawn and watch the event. Check which red beams still need attention.",
    ],
    sources: [walkthrough("when-wills-collide")],
  },
  pickup(7, 1, "greaves", "basin", "Treasure", sources[7][0]),
];
