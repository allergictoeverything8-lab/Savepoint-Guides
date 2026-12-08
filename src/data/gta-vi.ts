import type { Guide } from "../types";
import { gtaStorySections } from "./gta-vi-story";
import { gtaSystemsSections } from "./gta-vi-systems";

export const gtaViGuide: Guide = {
  gameId: "gta-vi",
  edition: "PS5 / Xbox Series · Post-release",
  spoilerLevel: "Full story and ending spoilers",
  introduction:
    "A post-release Leonida companion: all 91 core story missions in order, detailed coverage of the choices and points of no return, money and vehicle systems, every major side-activity family, 100% requirements, missables, and an FAQ. Researched as of December 8, 2026.",
  sections: [...gtaStorySections, ...gtaSystemsSections],
};