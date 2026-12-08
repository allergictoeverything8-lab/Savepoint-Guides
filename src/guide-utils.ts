import type { Guide, GuideSection } from "./types";

export type ChecklistBlock = Extract<
  GuideSection["blocks"][number],
  { type: "checklist" }
>;

export function getSectionChecklists(section: GuideSection): ChecklistBlock[] {
  return section.blocks.filter(
    (block): block is ChecklistBlock => block.type === "checklist",
  );
}

export function getSectionItemIds(section: GuideSection): string[] {
  return getSectionChecklists(section).flatMap((checklist) =>
    checklist.items.map((item) => item.id),
  );
}

export function getGuideItemIds(guide: Guide): string[] {
  return guide.sections.flatMap(getSectionItemIds);
}

export function getFirstIncompleteSection(
  guide: Guide,
  isComplete: (itemId: string) => boolean,
): GuideSection {
  return (
    guide.sections.find((section) =>
      getSectionItemIds(section).some((itemId) => !isComplete(itemId)),
    ) ?? guide.sections[0]
  );
}

export function percentage(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}