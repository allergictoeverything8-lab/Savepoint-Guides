import type { Guide } from "../types";
import { dd2IntegratedSections } from "./dd2-integrated-route";
import { dd2DarkArisenIntegratedSection, dd2DarkArisenOptionalSection } from "./dd2-dark-arisen-integrated";
import { faqWalkthroughSections } from "./walkthrough-faq";
import { dd2TipsSection, dd2BuildsSection } from "./dd2-tips-builds";

export const dragonsDogmaGuide: Guide = {
  gameId: "dragons-dogma-2",
  edition: "Base game + Dark Arisen · Integrated route",
  spoilerLevel: "Full story, side-quest, and build spoilers",
  introduction:
    "One continuous integrated route from Borderwatch to the Unmoored World, plus regional sections for Borderlands, Vernworth, Battahl, the island, and the endgame. Every checkpoint combines story progress, side-quest starts, finish/no-longer-available deadlines, hourglass warnings, power gained, and regional treasure notes.",
  sections: [
    ...dd2IntegratedSections,
    dd2DarkArisenIntegratedSection,
    dd2DarkArisenOptionalSection,
    dd2TipsSection,
    dd2BuildsSection,
    ...faqWalkthroughSections,
  ],
};