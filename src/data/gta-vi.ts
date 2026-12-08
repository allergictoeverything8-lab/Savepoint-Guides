import type { Guide } from "../types";
import { gtaStorySections } from "./gta-vi-story";
import { gtaSystemsSections } from "./gta-vi-systems";
import { gtaPowerSections } from "./gta-power-route";
import { gtaIntegratedSections } from "./gta-integrated-route";

const gtaBasicsSection = gtaStorySections.find(
  (section) => section.id === "gta-start",
);
const gtaStoryChapters = gtaStorySections.filter(
  (section) => section.id !== "gta-start",
);

if (!gtaBasicsSection) {
  throw new Error("The GTA VI basics section is missing.");
}

export const gtaViGuide: Guide = {
  gameId: "gta-vi",
  edition: "PS5 / Xbox Series · Integrated map route",
  spoilerLevel: "Full story, side-content, and ending spoilers",
  introduction:
    "A chronological Leonida route that combines every core story chapter with newly available side missions, bank jobs, Illegal Operations, yellow weapons, easter eggs, and the power/cash/unlocks gained at each checkpoint. No XP-level framing.",
  sections: [
    ...gtaIntegratedSections,
    ...gtaPowerSections,
    gtaBasicsSection,
    ...gtaSystemsSections,
    ...gtaStoryChapters,
  ],
};