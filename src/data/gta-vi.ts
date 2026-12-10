import type { Guide } from "../types";
import { gtaIntegratedSections } from "./gta-integrated-route";
import { gtaPowerSections } from "./gta-power-route";
import { gtaSystemsSections } from "./gta-vi-systems";
import { gtaTipsSection, gtaBuildsSection } from "./gta-tips-builds";

const mapReference = gtaPowerSections.find(
  (section) => section.id === "gta-map-opportunities",
);
const easterEggReference = gtaPowerSections.find(
  (section) => section.id === "gta-easter-eggs",
);
const moneyReference = gtaSystemsSections.find(
  (section) => section.id === "gta-money-vehicles",
);
const policeReference = gtaSystemsSections.find(
  (section) => section.id === "gta-police-combat",
);
const completionReference = gtaSystemsSections.find(
  (section) => section.id === "gta-100-missables",
);
const faqSection = gtaSystemsSections.find(
  (section) => section.id === "gta-faq",
);

if (
  !mapReference ||
  !easterEggReference ||
  !moneyReference ||
  !policeReference ||
  !completionReference ||
  !faqSection
) {
  throw new Error("A GTA VI reference section is missing.");
}

export const gtaViGuide: Guide = {
  gameId: "gta-vi",
  edition: "PS5 / Xbox Series · Integrated map route",
  spoilerLevel: "Full story, side-content, and ending spoilers",
  introduction:
    "One continuous Leonida route and chapter sections that combine every main mission with newly available side missions, bank jobs, Illegal Operations, yellow weapons, easter eggs, and the cash/power gained before the next story step.",
  sections: [
    ...gtaIntegratedSections,
    gtaTipsSection,
    gtaBuildsSection,
    mapReference,
    easterEggReference,
    moneyReference,
    policeReference,
    completionReference,
    faqSection,
  ],
};