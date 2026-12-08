const MAIN_QUEST_IDS = new Set([
  "gaoled-awakening-detailed",
  "tales-beginning-detailed",
  "in-dragons-wake-detailed",
  "one-eyed-interloper-detailed",
  "seat-of-the-sovran-detailed",
  "disas-plot-detailed",
  "monster-culling-detailed",
  "caged-magistrate-detailed",
  "nameless-village-detailed",
  "stolen-throne-detailed",
  "unsettling-encounter-detailed",
  "feast-of-deception-detailed",
  "nation-lambent-flame-detailed",
  "flickering-shadows-detailed",
  "convergence-detailed",
  "new-godsway-detailed",
  "guardian-gigantus-detailed",
  "legacy-true-ending-detailed",
  "gta-c1-route",
  "gta-c2-route",
  "gta-c3-route",
  "gta-c4-route",
  "gta-c5-route",
  "gta-tourist-trap-detailed",
  "gta-checking-out-detailed",
  "gta-cartel-heist-detailed",
  "gta-vcia-takedown-detailed",
  "gta-protective-custody-detailed",
  "gta-end-of-road-detailed",
  "da-chilling-tidings",
  "da-rumbles-north",
  "da-seeking-sage",
  "da-sealed-history",
  "da-castle-ice",
]);

export function classifyQuest(id: string): "main" | "side" {
  if (MAIN_QUEST_IDS.has(id)) return "main";
  if (id.startsWith("fe-") && id.endsWith("-full-route")) return "main";
  if (id.startsWith("ygo-")) return "main";
  return "side";
}

export function questTypeLabel(type: "main" | "side"): string {
  return type === "main" ? "Main / story" : "Side / optional";
}