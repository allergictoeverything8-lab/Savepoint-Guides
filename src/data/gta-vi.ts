import type { Guide } from "../types";
import { gtaStorySections } from "./gta-vi-story";
import { gtaSystemsSections } from "./gta-vi-systems";
import { gtaPowerSections } from "./gta-power-route";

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
  edition: "PS5 / Xbox Series · Map & unlock route",
  spoilerLevel: "Full story, secret, and ending spoilers",
  introduction:
    "A map-and-unlock companion, not a leveling guide: when bank jobs, Illegal Operations, yellow unique weapons, UFO/Satan/Hyde Island/Mushroom Trip/1010 secrets, vaults, and best-ending conditions become available—and how to do them efficiently. Story missions are reference material.",
  sections: [
    ...gtaPowerSections,
    gtaBasicsSection,
    ...gtaSystemsSections,
    ...gtaStoryChapters,
  ],
};