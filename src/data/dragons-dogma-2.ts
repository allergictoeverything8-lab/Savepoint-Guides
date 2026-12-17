import { dd2Start } from "./dd2-start";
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
    "Plan your base-game route, track each region and check what to finish before advancing. Dark Arisen has a separate walkthrough and checklist. Some reward values come from earlier versions.",
  sections: [
    dd2Start,
    ...dd2IntegratedSections,
    dd2DarkArisenIntegratedSection,
    dd2DarkArisenOptionalSection,
    dd2TipsSection,
    dd2BuildsSection,
    ...faqWalkthroughSections,
  ],
};