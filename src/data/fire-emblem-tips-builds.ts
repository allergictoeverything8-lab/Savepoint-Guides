import type { GuideSection } from "../types";

export const feTipsSection: GuideSection = {
  id: "fe-tips",
  navLabel: "Tips & tricks",
  kicker: "Systems & decisions",
  title: "Practical Fortune’s Weave tips: spend turns, licenses, and HP wisely",
  summary:
    "Ten practical habits for Free Time, certification, class mastery, Blaze Arts, battalions, supports, and the one-save structure—plus a fast problem/solution table for the decisions that most often waste a run.",
  icon: "list",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "Buy breakpoints, not activity",
      body: "Use the free weekly actions, spend turns only on the current destination, recruit, class, or Paralogue breakpoint, and return to the story as soon as the next battle is prepared. Repetition is useful only while it unlocks something.",
    },
    {
      type: "steps",
      title: "Ten practical tips",
      items: [
        {
          title: "1. Read the calendar before spending turns",
          body: "At every Free Time, check the next battle, expiring requests, and Paralogue windows first. Only turn-consuming actions advance the schedule. Shrine prayer, Arena training or spectating, feeding the Pale Raven, gifts, and weekly inn meals are free; use them before paying turns for exploration or requests.",
        },
        {
          title: "2. Use Pale Raven Foresight before shopping or traveling",
          body: "Foresight previews the next battle’s recommended unit types. Check it before spending turns or buying equipment. If armor, fliers, undead, or fog are coming, prepare the appropriate weapons and Blessings now rather than discovering the counter at deployment.",
        },
        {
          title: "3. Confirm the destination’s green checkmark",
          body: "You do not need to be standing at the next mission site when time expires, but you must have visited it. Before spending the last turns elsewhere, confirm the green checkmark beside every required destination so the calendar cannot strand the schedule.",
        },
        {
          title: "4. Plan certification around Renown 4 and Renown 8",
          body: "Specialty classes arrive around Renown 4 and level 20; Advanced classes around Renown 8 and level 35. Buy licenses for the active core, not the whole roster, and visit the Hightown Exam Proctor during Free Time. Success depends on level and weapon/class skills; failure consumes the license and the game autosaves before the result. Use Arena training/spectating to improve the odds, aim near 100% where practical, and treat roughly 75% as a late-Free-Time compromise.",
        },
        {
          title: "5. Master before reclassing, then check the mount",
          body: "Class EXP comes from using the class in battle. Master it to bank its ability permanently, then equip that inherited ability in a later class. Recheck restrictions after every class change: infantry-only inherited abilities stop working while mounted, and mounted-only abilities stop working on foot.",
        },
        {
          title: "6. Treat Blaze Arts as an HP budget",
          body: "Blaze Arts are powerful lord abilities that cost HP. Overfilling the Blaze Gauge causes a Burst and reduces maximum HP for that combat. Use them when the flames flipped, objective swing, or knockout justifies the risk; do not spend the gauge merely because it is available.",
        },
        {
          title: "7. Build battalions around infantry",
          body: "Cavalry and fliers cannot use battalions, so keep useful infantry available on Theodora’s route. Enemy-phase tanks benefit from Gambit-centered play. A strong mounted or flying unit is still valuable, but it is not automatically the right battalion carrier.",
        },
        {
          title: "8. Turn gifts and meals into recruitment and support",
          body: "Use liked gifts and meal or activity invitations when a recruit or support threshold is close. Supports, Bless Levels, Notable Deeds, and Boons of Salvation are global across routes. On Leda’s route, keep the compact infantry core close enough to benefit from songs and support positioning instead of spreading the team across the map.",
        },
        {
          title: "9. Respect the one-save replay structure",
          body: "There is one save with chapter-start states, not a conventional New Game Plus. Replaying rolls back later progress from that point, although support progress is an important exception. Difficulty can be lowered at the Shrine of Causality; raising it again requires Descend Again and replaying the Prologue. Use replay as a fallback, not as the schedule.",
        },
        {
          title: "10. Stop grinding at the breakpoint",
          body: "Stop when the current class, recruit, or Paralogue reward is secured and the next battle is prepared. Performances, mentoring, Arena work, and skirmishes are worthwhile while Renown, class readiness, or Support is the bottleneck. Once they stop unlocking useful options, further low-level repetition is a net loss of calendar time.",
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Two mistakes that cost real power",
      body: "A failed exam consumes its license under an autosave, and a Blaze Burst reduces maximum HP for that combat. Neither means you should hoard turns: improve the exam odds first, and check the Blaze Gauge before committing to another HP-cost Art.",
    },
    {
      type: "callout",
      tone: "info",
      title: "One save does not mean zero recovery",
      body: "Chapter-start replay can recover route content, but it rolls back later progress from that point; support progress is the notable exception. Lowering difficulty at the Shrine of Causality is the easier direction. Raising it again requires Descend Again and a Prologue replay.",
    },
    {
      type: "table",
      title: "Problem / do this",
      columns: ["Problem", "Do this"],
      rows: [
        [
          "The calendar is nearly empty and a destination is unchecked",
          "Visit the required destination and confirm its green checkmark. Standing there only at expiry is not the requirement.",
        ],
        [
          "The next map brings armor, fliers, undead, or fog",
          "Read Pale Raven Foresight before spending turns; stage effective weapons and Blessings now.",
        ],
        [
          "An exam’s displayed chance is shaky",
          "Use Arena training/spectating and check level plus weapon/class skills. Do not count on retrying a failure without losing the license.",
        ],
        [
          "A planned reclass would leave class EXP unbanked",
          "Master the current class first, then equip the inherited ability and verify its mount restriction.",
        ],
        [
          "The Blaze Gauge is close to overfilling",
          "Stop adding HP-cost Arts unless the payoff is worth a Burst and its maximum-HP reduction for that combat.",
        ],
        [
          "The battalion plan depends on cavalry or a flier",
          "Use an infantry battalion user instead; reserve mounted and flying units for roles that do not require battalions.",
        ],
        [
          "A recruit or support threshold is just short",
          "Use a liked gift or a meal/activity, and keep Leda’s core within song/support range during battle.",
        ],
        [
          "Grinding no longer changes the next unlock",
          "Stop. Return to the story, the expiring request, or the next Paralogue with the prepared core.",
        ],
      ],
    },
    {
      type: "prose",
      title: "What your time investment carries",
      body: [
        "Ordinary levels and items do not transfer between separate Part I paths. Supports, Bless Levels, Notable Deeds, and Boons of Salvation are global, which is why support and account-wide unlocks are better long-term investments than repeating an easy map.",
        "Part III then combines the prepared armies, including weapon experience and available classes. Finish the four Part I paths and their fixed Paralogues before merging, and play Part II when you want control over training rather than relying on auto-prepared units.",
      ],
    },
  ],
};

export const feBuildsSection: GuideSection = {
  id: "fe-builds",
  navLabel: "Classes & units",
  kicker: "Suggested builds",
  title: "Best Fortune’s Weave classes and units for a prepared core",
  summary:
    "Direct class recommendations for all four route cores, the five source-named mastery candidates, and a Part III plan for survival, re-recruitment, merging, and Divine-class assignment.",
  icon: "sword",
  blocks: [
    {
      type: "callout",
      tone: "tip",
      title: "Best classes and units, in one answer",
      body: "For a first clear, use the named route core rather than forcing one universal team: Leda works as Hunter into Dancer or Ranger; Dietrich as Gladiator into Shido or Dreadnought; Theodora as Soldier into Guardian or Dreadnought; and Cai as Ornius Rider into Bardinger or Caladrius. Pair each lord with the route’s named healer and weapon specialists below, and prioritize unlocks that remain useful to the merged Part III army.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Scope and version uncertainty",
      body: "These recommendations use only unit and class targets named in the local base-game-plus-Wave-1 route notes. Class names, license availability, and DLC recruitment can be version-dependent. Where the notes do not name a long-term class, the tables say so instead of inventing one. Verify the in-game license list for your version, especially for Divine classes and later DLC.",
    },
    {
      type: "table",
      title: "Leda’s core — Eagle Obelisk",
      columns: [
        "Unit",
        "Early class / role",
        "Long-term class",
        "Role, equipment, and skill plan",
      ],
      rows: [
        [
          "Leda",
          "Hunter",
          "Dancer or Ranger",
          "Song/support lord. Keep a compact infantry team inside her song and support area. Unlock Dancer through Great Dancer’s Successor with Hingosh in Chapter 9; the Chapter 11 drink chain supports Ranger and Troubadour. Use drinks before difficult battles.",
        ],
        [
          "Buccar",
          "Gladiator or Ornius Rider",
          "Dreadnought",
          "Main frontline/physical attacker. Keep effective anti-armor options available for Rains of Palma and position him to benefit from Leda’s support rather than fighting a separate battle.",
        ],
        [
          "Sirocco",
          "Diviner or sword user",
          "Ovate",
          "Flexible early magic/healing slot; Sirocco has Heal in Chapter 1. Transition toward Ovate once another healer can cover the party, then keep the unit within the support formation.",
        ],
        [
          "Mu",
          "Gladiator",
          "Not named in the route notes",
          "Second early frontline. Give Mu a useful effective weapon and master worthwhile abilities before any reclass; do not detour into an invented long-term path.",
        ],
        [
          "Catania",
          "Soldier",
          "Wing Soldier",
          "Mobile physical attacker. Her Leda-route recruitment is early at Support 1 and Renown 2. Use her speed and evasion aggressively, but do not leave her alone against concentrated ranged fire.",
        ],
        [
          "Olympia",
          "Healer; exact early class not fixed",
          "Bishop",
          "Healing/magic support. Preserve the team’s Physic coverage for the Chapter 10 semifinal and let Olympia develop toward Bishop without leaving the frontline unsupported.",
        ],
      ],
    },
    {
      type: "table",
      title: "Dietrich’s core — Lion Obelisk",
      columns: [
        "Unit",
        "Early class / role",
        "Long-term class",
        "Role, equipment, and skill plan",
      ],
      rows: [
        [
          "Dietrich",
          "Gladiator",
          "Shido or Dreadnought",
          "Player-phase Combat Art lord. Begin Answerer’s Cry skirmishes and Blacksmith upgrades early; the Blacksmith later expects ten upgrades. Teach Secrets spreads learned Arts. Use Da Mina equipment and speak to Fabio at the start of Chapter 12 for the Answerer Arisen upgrade.",
        ],
        [
          "Fabio",
          "Diviner",
          "Ovate",
          "Offensive magic while Yang Jie handles healing. Keep Fabio involved in the opening battles and avoid spending his turns on a role the dedicated healer can cover.",
        ],
        [
          "Esmeralda",
          "Soldier",
          "Ranger or Forest Knight",
          "Early frontline and combat participant. Keep her involved from Chapter 1 and protect her during the Chapter 2 escort pressure; reclass only after banking useful class mastery.",
        ],
        [
          "Yang Jie",
          "Healer; exact early class not fixed",
          "Bishop",
          "Recruit him by Chapter 4’s plan and assign a healing-capable class with appropriate staff or white-magic tools. His healing frees Fabio for offensive Diviner development.",
        ],
      ],
    },
    {
      type: "table",
      title: "Theodora’s core — Wolf Obelisk",
      columns: [
        "Unit",
        "Early class / role",
        "Long-term class",
        "Role, equipment, and skill plan",
      ],
      rows: [
        [
          "Theodora",
          "Soldier",
          "Guardian or Dreadnought",
          "Enemy-phase tank. Keep her infantry-compatible for battalions, use a Gambit-centered plan, and use Mahadu’s Arm/Spear. Guardian is also tied to Il-Lara’s Dread Warrior challenge on Dietrich’s route.",
        ],
        [
          "Bonaventure",
          "Diviner",
          "Ovate",
          "Magic support and an answer to armored enemies. Keep him with the main battalion group rather than sending him alone across the map.",
        ],
        [
          "Tobias",
          "Gladiator",
          "Cataphract",
          "Frontline into the route’s mounted target. Complete Send Supplies, including the Ladon Loach chain, and use an Advanced License for Cataphract when ready.",
        ],
        [
          "Sofia",
          "Healer; exact early class not fixed",
          "Bishop",
          "Primary healing support. Keep her close enough to the infantry/battalion group that Theodora can hold the enemy phase without isolating the healer.",
        ],
        [
          "Lilian",
          "Bow user; exact early class not fixed",
          "Sniper",
          "Give Lilian a good bow and use her against fliers and exposed ranged targets. Bow coverage is especially valuable for Fort Zanbar’s mostly flying rear reinforcement waves.",
        ],
      ],
    },
    {
      type: "table",
      title: "Cai’s core — Fox Obelisk",
      columns: [
        "Unit",
        "Early class / role",
        "Long-term class",
        "Role, equipment, and skill plan",
      ],
      rows: [
        [
          "Cai",
          "Ornius Rider",
          "Bardinger or Caladrius",
          "Mobile mounted attacker; Cai becomes an Ornius Rider in Chapter 5. Obtain the Star Spear in Chapter 9 and use captured mount abilities and assignment deliberately. Kalla’s Movement blessing and Physic are valuable for the final push.",
        ],
        [
          "Peter",
          "Hunter",
          "Sniper or Charioteer",
          "Ranged physical damage. Clear Galen Fort Ruins for the Hunter’s Bow early, then develop Peter toward the preferred long-range mounted or foot option.",
        ],
        [
          "Tialla",
          "Diviner",
          "Troubadour, Bishop, or Ovate",
          "Healing and magic support. Choose Troubadour when the mounted army needs mobile support, but make sure any mounted healer can keep pace with Cai’s group.",
        ],
        [
          "Guzran",
          "Frontline; exact early class not fixed",
          "Not named in the route notes",
          "Early gift-tutorial recruit and frontline body. Use him to stabilize the opening chapters without inventing a later class target.",
        ],
        [
          "Noctula",
          "Physical/dodge unit; exact early class not fixed",
          "Not named in the route notes",
          "Recruit at Renown 4 for an early physical and dodge option. Use her mobility without isolating her, and do not force a long-term reclass the notes do not support.",
        ],
        [
          "Seteth",
          "Not fixed in the route notes",
          "Dragoon",
          "Complete Aurora’s Renown 8 request to unlock Dragoon. Treat Seteth as the mounted-class project and keep a healer mobile enough to support the resulting formation.",
        ],
      ],
    },
    {
      type: "prose",
      title: "How to read the mastery table",
      body: [
        "The local sources name Crescendo, In Shadow, Great Counter, Practiced Art, and Overtake as high-value early masteries, while also saying they are not mandatory for every unit. They do not supply verified effect text, so the guidance below is about when to schedule a mastery check—not a claim about what each ability does. Read the current in-game description before equipping one.",
      ],
    },
    {
      type: "table",
      title: "High-value class masteries to review before reclassing",
      columns: ["Mastery", "When to consider it"],
      rows: [
        [
          "Crescendo",
          "At a planned mastery stop before a core unit leaves its current class. Take it only if the unit can use the inherited slot without delaying the next important certification.",
        ],
        [
          "In Shadow",
          "When a unit has time to finish the class before reclassing. Skip the detour if it would delay Renown 4 Specialty or Renown 8 Advanced access for the main core.",
        ],
        [
          "Great Counter",
          "Review it during an enemy-phase tank’s mastery stop before reclass, but only if it is actually offered on that unit’s class path. Verify the effect and mount behavior in the current version.",
        ],
        [
          "Practiced Art",
          "Review it during Dietrich’s Combat Art and Blacksmith planning before moving a core unit on. Do not assume it improves Arts beyond what the in-game text states.",
        ],
        [
          "Overtake",
          "Review it at a mobile unit’s planned mastery stop before reclass. If inherited onto another class, confirm whether the unit will be mounted or on foot before relying on it.",
        ],
      ],
    },
    {
      type: "prose",
      title: "Part III: secure the roster before optimizing it",
      body: [
        "Aswan and Tahonia: keep both alive in War Chapter 3, Beyond the Salt Road. Their survival is required for automatic Salvation Section 5 recruitment.",
        "Creek and Nathan: complete Creek’s My Late Sister’s Accessory on Dietrich’s or Leda’s Part I path before its Oct. 15 deadline. Defeat Creek in War Chapter 2, have Creek land the finishing blow on Nathan in War Chapter 3, and speak to both again in Salvation Section 3.",
        "Klapka: keep him alive during Salvation Section 5’s Battle vs. Mahadu so his later recruitment is not lost.",
        "Paralogue-dependent recruits: in Salvation Section 2, speak to and recruit the desired Part I characters again. Orchel, Talimun, Anatolia, and Bertrand require their respective Part I Paralogues; joining in Part I does not automatically place them in the final army.",
        "Merge Causality: compare the recruited versions and take the better stats and abilities rather than assuming every stat is simply added. Merge the units who will actually deploy. Spend Karma Shards from Notable Deeds on Boons of Salvation and targeted merges before low-value Drifting Reliquary withdrawals.",
        "Divine classes: require Keys of Diadem and special license items, allow one unit per Divine class, and have returnable certification. Choose candidates by role, weapon experience, and inherited abilities instead of raw stats alone.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "No verified single best Divine assignment",
      body: "These sources do not establish one universally optimal Divine-class recipient. Inventory the available Keys and licenses, cover the final deployment’s roles, and assign one unit per Divine class. Certification can be returned, so treat the first allocation as a build decision to review—not a permanent guess you must defend.",
    },
    {
      type: "steps",
      title: "How to build a core unit",
      items: [
        {
          title: "Set the role and license timing",
          body: "Choose the role and target from the route tables before buying licenses. Beginner access starts around Renown 1 and level 5, Specialty around Renown 4 and level 20, and Advanced around Renown 8 and level 35; Master classes arrive in Part III around level 45. The first story class change is free. Buy for the active core, use the Hightown Exam Proctor during Free Time, and remember that Megaira sells Advanced Licenses on Theodora’s route. Failed exams consume the license under autosave.",
        },
        {
          title: "Master before reclassing",
          body: "Fight with the current class long enough to earn its mastery, bank the ability, and then reclass. Equip the inherited ability in the new class instead of leaving the mastery for an imaginary later replay. Do not delay a crucial Renown breakpoint just to collect a marginal mastery on a unit who will not deploy.",
        },
        {
          title: "Equip for the next map",
          body: "Use Pale Raven Foresight and bring answers to armor, fliers, undead, or fog as needed. Flyssa, Halberd, and Hammer are the named early anti-armor answers. On Dietrich’s route, use Blacksmith Combat Art upgrades and check durability because Combat Arts consume it. Keep required Physic coverage and do not enter a long map with a nearly broken primary weapon.",
        },
        {
          title: "Recheck mount and battalion restrictions",
          body: "Infantry-only inherited abilities stop working while mounted; mounted-only abilities stop working on foot. Cavalry and fliers cannot use battalions. If the build becomes mounted, make sure its healer can keep pace. If it is the battalion/Gambit tank, keep it infantry-compatible.",
        },
        {
          title: "Stop at the breakpoint",
          body: "The unit is done when its target certification is secured, the planned mastery is banked, its equipment and durability fit the next battle, and any mount restriction has been checked. Return to the story. Resume Arena, skirmishes, or exploration only when an exam, mastery, recruit, or Paralogue is the current bottleneck.",
        },
      ],
    },
    {
      type: "links",
      title: "Class references",
      items: [
        {
          label: "Game8 — Class guide",
          url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/618925",
        },
        {
          label: "RPG Site — In-depth beginner systems guide",
          url: "https://www.rpgsite.net/guide/21407-fire-emblem-fortunes-weave-walkthrough-in-depth-guides-100",
        },
      ],
    },
  ],
};