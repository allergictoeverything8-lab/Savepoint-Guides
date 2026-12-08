import type { GuideSection } from "../types";

export const fireEmblemPowerSections: GuideSection[] = [
  {
    id: "fe-power-route",
    navLabel: "Power route",
    kicker: "Min-max schedule",
    title: "When to stop the story and build a stronger army",
    summary:
      "A power-first Fortune’s Weave route: Leda opens for efficient Renown and support, then each route gets a short list of high-value detours, class breakpoints, Paralogue deadlines, and return conditions.",
    icon: "compass",
    blocks: [
      {
        type: "callout",
        tone: "tip",
        title: "Powergaming order",
        body: "Leda → Dietrich → Theodora → Cai. Finish one Part I path before starting another so exploration and generic subquest completion carry over. The goal is not to do every activity; it is to hit Renown 4 and 8 on time, master useful class abilities, secure Paralogue units/items, and avoid spending turns on low-value repetition.",
      },
      {
        type: "detour",
        id: "fe-detour-weekly-routine",
        title: "The weekly power routine on every route",
        when: "As soon as Free Time opens, and then at the start of every in-game week.",
        goal: "Turn Free Time into Renown, class readiness, support, and resources instead of losing turns to unfocused exploration.",
        steps: [
          "Check Pale Raven Foresight before spending turns. Buy or prepare the weapons and Blessings that counter the next map’s armor, fliers, undead, or fog.",
          "Use the weekly Arena, shrine, Pale Raven, gift, and meal opportunities. These are efficient recurring value; do not skip them for a low-level random dungeon.",
          "Complete expiring quests before optional exploration. Visit required destinations and confirm the green checkmark so the schedule does not strand you.",
          "Push Renown 4 for Specialty exams and Renown 8 for Advanced exams. Buy licenses before the calendar tightens, and use Arena training/spectating to raise success odds.",
          "Master useful class abilities before reclassing. Crescendo, In Shadow, Great Counter, Practiced Art, and Overtake are examples of high-value early masteries, not mandatory picks for every unit.",
        ],
        payoff: [
          "On-time Specialty and Advanced class access",
          "Fewer failed exams and wasted licenses",
          "A stronger army without repeating low-level maps",
        ],
        returnWhen:
          "The next battle is prepared and all expiring objectives are checked. Further Arena repetition is only worthwhile when an exam or class mastery is the current bottleneck.",
      },
      {
        type: "detour",
        id: "fe-detour-leda-opening",
        title: "Leda: Renown, drinks, and the early infantry core",
        when: "At the start of Leda’s route and again around Chapters 4–6.",
        goal: "Use performances and drinks to accelerate Renown/Gold while building a compact infantry team that benefits from Leda’s support.",
        steps: [
          "Prioritize performances and Perform Quests during early Free Time. They are the route’s efficient Renown/Gold engine; do not treat them as optional flavor.",
          "Build around Leda → Hunter, Buccar → Gladiator/Ornius Rider, Sirocco → Diviner or sword user, Mu → Gladiator, and Catania → Soldier. Keep the core close enough to benefit from support and songs.",
          "Before Chapter 5, buy Flyssa, Halberd, or Hammer for the armored-heavy Rains of Palma. Save before Dagsion’s Monster in the Night Event Clash.",
          "Use Chapter 9’s long window to explore the desert and complete Great Dancer’s Successor with Hingosh from Baina Oasis, unlocking the Dancer path.",
          "In Chapter 10, complete Kalla’s unmarked level-30 Trial Clash for Kalla’s Bow. Bring at least one Physic user into the semifinal.",
          "In Chapter 11, use Wonder Leaves from Benetnasch to support the drink chain that unlocks Ranger and Troubadour.",
        ],
        payoff: [
          "Faster Renown and class access than an unfocused route",
          "Dancer, Ranger, and Troubadour progression",
          "Kalla’s Bow and a support-oriented core that scales into Part III",
        ],
        returnWhen:
          "The current class/drink/Dancer unlock is secured and the next battle has its effective weapons. Do not chase every performance once Renown is no longer the bottleneck.",
      },
      {
        type: "detour",
        id: "fe-detour-dietrich-power",
        title: "Dietrich: Combat Arts, Dread Warriors, and the one-day Paralogue",
        when: "From Dietrich Chapter 4 through Chapter 9; the critical hard stop is Sept. 17 in Chapter 9.",
        goal: "Front-load the systems that make Dietrich’s army stronger: Combat Art upgrades, Dread Warrior unlocks, and Bertrand’s Paralogue.",
        steps: [
          "Begin Answerer’s Cry skirmishes and Combat Art upgrades early. The Blacksmith later expects ten upgrades, so do not leave them all until the final chapters.",
          "Start Dread Warrior challenges. Il-Lara’s challenge unlocks Guardian; other challenges supply useful class and build options.",
          "Before Cetus in Chapter 8, clear Uncharted Isle and place Magic Traps where Cetus is or is about to jump. Reward: Grasitha.",
          "Be in Dagsion on Sept. 17 in Chapter 9 with Bertrand’s support/Renown requirements ready. Friendly Match with Brigid’s King is available only that day on this route.",
          "Use Chapter 10’s short window for Advanced classes and Anna’s Paralogue rather than new exploration.",
          "At the start of Chapter 12, speak to Fabio to trigger the Answerer Arisen upgrade scene.",
        ],
        payoff: [
          "A Combat Art-enabled player-phase army",
          "Guardian and other Dread Warrior options",
          "Grasitha, Paralogue rewards, and the Answerer Arisen upgrade",
        ],
        returnWhen:
          "The current Dread Warrior/Combat Art breakpoint and Bertrand’s Paralogue are complete. Do not grind skirmishes after they stop unlocking useful options.",
      },
      {
        type: "detour",
        id: "fe-detour-theodora-power",
        title: "Theodora: exhibition, Advanced licenses, and Trafalgar",
        when: "From Theodora Chapter 6 through the Chapter 10 ship decision.",
        goal: "Use the route’s sea access and battalion systems to reach class and recruitment breakpoints earlier.",
        steps: [
          "Attend the April 6, 18:00 exhibition against Bertrand in Chapter 6. You only need to damage him enough.",
          "After ship travel opens, explore the Lir and Danann seas and buy Advanced Licenses in Megaira instead of assuming Dagsion is the only source.",
          "Use Send Supplies for battalion and class progression. Ladon Loach unlocks Cataphract; Caltrop Flowers and White Trout start the chain.",
          "Keep infantry available for battalions because cavalry and fliers cannot use them. Enemy-phase tanks benefit from Gambit-centered play.",
          "In Chapter 10, lend Anatolia the ship. It restores later and secures Anatolia/Sha Lan assistance in Chapter 12.",
          "Treat Oct. 24 as the practical late-Paralogue deadline on this route even if a UI window suggests a later date.",
        ],
        payoff: [
          "Earlier Advanced-class access and better battalion tools",
          "Cataphract and other route-specific class options",
          "Anatolia’s Chapter 12 assistance",
        ],
        returnWhen:
          "The ship decision, license purchases, and current Send Supplies breakpoint are done. Do not sail indefinitely after those unlocks.",
      },
      {
        type: "detour",
        id: "fe-detour-cai-power",
        title: "Cai: recruit, mount, and carriage breakpoints",
        when: "From Cai Chapter 3 through Chapter 10, with particular attention to the short Chapter 4 and Chapter 9 windows.",
        goal: "Secure the recruits, mounts, and travel infrastructure that make Cai’s army and later routes faster.",
        steps: [
          "Complete Yang Jie’s Bond early and finish recruitment for a second magic user. In Chapter 4, prioritize Renown over exhaustive exploration.",
          "At Renown 4, recruit Noctula for an early physical/dodge unit. At Renown 6, Nydine is an easy recruit if you can supply two Bronze Axes.",
          "Complete Artisans of Megaira early to unlock carriages. This is a time-efficiency upgrade for every later route, not just Cai’s.",
          "At Renown 8, complete Aurora’s request to unlock Dragoon. Keep mounted healers able to keep pace.",
          "In Chapter 10, complete Bertrand’s Renown 10 request for Troubadour and an Advanced License.",
          "In Chapter 11, accept Orchel’s Paralogue during Oct. 18–20; do not leave it until the effective Oct. 21 deadline.",
        ],
        payoff: [
          "Carriages and better Free Time efficiency",
          "Dragoon, Troubadour, and a stronger mounted core",
          "Advanced License and Orchel’s Paralogue rewards",
        ],
        returnWhen:
          "The current recruit/class/travel unlock is complete. Cai is the final route in this guide’s order, but the same breakpoints apply if you play it earlier.",
      },
      {
        type: "detour",
        id: "fe-detour-war-salvation-power",
        title: "War and Salvation: merge for power, not merely progression",
        when: "Before entering Part II and again when Part III’s Merge Causality and Divine classes unlock.",
        goal: "Turn four routes of preparation into one optimized army instead of relying on auto-prepared units.",
        steps: [
          "Play Part II for control over training even if skipping is allowed. Keep Aswan and Tahonia alive in Chapter 3.",
          "In Part III, Section 2, speak to and recruit the Part I characters again. Orchel, Talimun, Anatolia, and Bertrand require their respective Paralogues.",
          "Use Merge Causality to take the better stats and abilities from recruited versions rather than assuming every stat is simply added.",
          "Spend Karma Shards on Boons of Salvation and targeted merges before spending them on low-value reliquary withdrawals.",
          "Assign Divine classes only after checking Keys of Diadem and the unit’s role. Keep Klapka alive in the Battle vs. Mahadu.",
        ],
        payoff: [
          "A stronger merged army than auto-preparation provides",
          "Correct survivor recruits and Divine-class assignments",
          "Better use of Karma Shards and limited Divine licenses",
        ],
        returnWhen:
          "The current merge, recruitment, and Divine-class decisions are complete. Do not endlessly replay old maps for marginal stat gains when the finale is ready.",
      },
      {
        type: "table",
        title: "Power breakpoints and stop conditions",
        columns: ["Breakpoint", "What to do", "When to stop"],
        rows: [
          [
            "Renown 4",
            "Buy Specialty licenses and certify the core team.",
            "Stop when the main combat units are certified; do not certify the entire roster immediately.",
          ],
          [
            "Renown 8",
            "Buy Advanced licenses and master useful Specialty abilities first.",
            "Stop when the core has its Advanced classes and key inherited abilities.",
          ],
          [
            "Paralogue windows",
            "Accept and complete within the listed dates, using the earlier safe deadline.",
            "Stop after the unique unit/item is secured. Do not repeat the map for ordinary loot.",
          ],
          [
            "Performance / mentoring / Arena",
            "Use while Renown, class readiness, or support is the limiting factor.",
            "Stop when the next class or recruitment requirement is met.",
          ],
          [
            "Part III merging",
            "Merge the units you will actually deploy and spend Karma on Boons/merges first.",
            "Stop when the core is merged and equipped; do not chase every possible merge before the finale.",
          ],
        ],
      },
      {
        type: "links",
        title: "Power-route references",
        items: [
          {
            label: "Game8 — Renown guide",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/620477",
          },
          {
            label: "Game8 — Class guide",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/618925",
          },
          {
            label: "Game8 — Paralogue calendar",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624240",
          },
          {
            label: "RPG Site — Beginner systems guide",
            url: "https://www.rpgsite.net/guide/21407-fire-emblem-fortunes-weave-walkthrough-in-depth-guides-100",
          },
        ],
      },
    ],
  },
];