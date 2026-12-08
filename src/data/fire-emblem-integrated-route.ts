import type {
  GuideBlock,
  GuideSection,
  SideQuestWalkthrough,
} from "../types";
import { withOptionalSectionLinks } from "./optional-content";

type Itinerary = Extract<GuideBlock, { type: "itinerary" }>;
type ItineraryStage = Itinerary["stages"][number];

function makeSideQuest(
  quest: SideQuestWalkthrough,
): SideQuestWalkthrough {
  return quest;
}

function weeklyRoutine(route: string): SideQuestWalkthrough {
  return makeSideQuest({
    name: `Weekly Free Time routine — ${route}`,
    start:
      "As soon as Free Time opens, and again at the start of each in-game week.",
    finish:
      "Before the next story battle; check expiring requests and required destinations first.",
    reward: "Renown, class readiness, Support, and reliable preparation",
    steps: [
      "Open the calendar before spending turns. Write down the next battle, any expiring request, and the current Paralogue window.",
      "Use Pale Raven Foresight to identify the next map’s recommended unit types, then buy or equip counters for armor, fliers, undead, or fog.",
      "Use the free weekly opportunities: Arena training or spectating, shrine prayer, Pale Raven care, gifts, and inn meals.",
      "Complete expiring objectives before optional exploration. Visit every required destination and confirm its green checkmark before time runs out.",
      "Spend turn-consuming actions only on the current recruit, class, or exploration breakpoint; avoid repeating low-level dungeons for marginal EXP.",
      "Before returning to the story, handle Blessings, class changes, licenses, equipment, and any final support scene. Then select the next story battle.",
    ],
    tips: [
      "Shrine prayer, Arena training, feeding the Pale Raven, gifts, and weekly inn meals do not consume turns.",
      "Stop when the current breakpoint is secured rather than treating every free activity as mandatory every week.",
    ],
  });
}

function diversionaryTactics(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Diversionary Tactics — Leda",
    start,
    finish,
    reward: "Silver Shield, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      "Speak to Leda in Temple Row during Sept. 2–8. The battle is fought on Sept. 8; starting early can consume turns automatically until that date.",
      "Prepare a balanced force with a healer and enough ranged damage to avoid bunching every unit in poison.",
      "Deploy together, destroy obstacles that block the advance, and clear nearby enemies before moving the whole group forward.",
      "Keep poisoned or weakened units behind the frontline. Let the enemy come into your attack ranges instead of chasing across the map.",
      "Defeat the remaining foes to complete the Paralogue, then check the reward and Leda’s later availability.",
      "If Buccar is a goal on Dietrich or Theodora’s route, use this clear toward his 3S/8R Paralogue-based recruitment requirements.",
    ],
    tips: [
      "This is the simplest Paralogue, but poison can turn an otherwise easy clear into a resource drain.",
    ],
  });
}

function missingStatue(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Missing Brave-Warrior Statue — Theodora",
    start,
    finish,
    reward: "Pilum, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      "Accept the Paralogue from Bonaventure in Temple Row during Sept. 3–12 and finish by Sept. 15.",
      "Prepare three mobile units for the southeast, southwest, and northwest mechanisms; keep fragile units in the rear.",
      "On entry, locate all three mechanisms through the fog before committing the main force.",
      "Send one group toward each mechanism while a compact guard stays close enough to protect healers and ranged units.",
      "Stand on all three mechanisms to complete the objective. Do not leave a fragile unit alone on a flank simply to rush a switch.",
      "Finish the map, collect the Pilum, and confirm the Paralogue clear before returning to Dietrich’s story schedule.",
    ],
    tips: [
      "Fog-of-war makes unsupported advances dangerous; the mechanisms, not enemy count, are the priority.",
    ],
  });
}

function bertrandParalogue(
  start: string,
  finish: string,
  dietrichOneDay = false,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Friendly Match with Brigid’s King — Bertrand",
    start,
    finish,
    reward: "Extra Large Bullion, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      `Speak to Gabriel in Arena Square and accept within this route’s window.${dietrichOneDay ? " On Dietrich’s route this is Sept. 17 only, so arrive in Dagsion the day before and keep that date free." : ""}`,
      "Prepare a team that can split between giant targets without leaving one group unable to damage its assigned giant.",
      "Deploy with the nearest giant as the first priority. The victory condition is to defeat four giants before Peppe’s group, not to clear every yellow allied unit.",
      "Use bait on a contested giant to stop Peppe’s group from damaging it for a turn. If Peppe’s units are beside your target, knock them away first.",
      "Move to the next nearest giant after each takedown. Ignore the yellow-colored allies when possible; they disappear when their giant falls.",
      "Secure the fourth giant, collect the Extra Large Bullion, and verify the Paralogue clear for Bertrand/Peppe’s later requirements.",
    ],
    tips: [
      "Choose targets by travel time. A slightly weaker giant that is closer is usually better than crossing the whole map.",
    ],
  });
}

function talimunParalogue(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Secret of the Vanished Carriage — Talimun",
    start,
    finish,
    reward: "Cleansing Blade, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      "Find Talimun near the Port during Sept. 17–22 or Oct. 1–10 and accept before the Oct. 12 deadline.",
      "Prepare one fast interceptor for the north exit and a main force that can handle both giant birds and thieves.",
      "Deploy the interceptor behind the main group, then advance far enough to engage without abandoning the cargo route.",
      "Let birds and thieves fight each other when it helps, but do not assume they will solve the map for you. Prioritize whichever side threatens the cargo.",
      "When a thief takes cargo, it moves toward the north exit. Intercept that thief before it escapes; do not send the interceptor on an unrelated chase.",
      "Finish the encounter, collect the Cleansing Blade, and confirm the clear. Ursula’s later recruitment also requires this Paralogue, her route’s Support/Renown, and three Yes answers.",
    ],
    tips: [
      "The north exit is the real failure point. Keep a unit in position even if the main battle seems under control.",
    ],
  });
}

function annaParalogue(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Golden Secret — Anna",
    start,
    finish,
    reward: "Orichalcum, 20,000 Gold, 150 Renown, and Anna’s Summit shop",
    timed: true,
    steps: [
      "Accept from Anna at Dagsion Summit during this route’s window. The Paralogue can be fought from Dagsion on any day before the deadline.",
      "Because deployment is limited, bring a healer with Physic and reliable armor-breaking damage. Leave units that cannot contribute to either job behind.",
      "Deploy as a compact group. Clear ordinary enemies and ore deposits while keeping the healer in range of the frontline.",
      "When Solel engages the giant, have Solel retreat rather than trying to win that duel. Preserve the giant for last.",
      "Leave the final ore deposit untouched until the army is healed, positioned, and ready. Destroying it lowers the giant’s armor and stuns it for a turn.",
      "Use that stun turn to focus the giant, then finish the map and collect the Orichalcum. Check Anna’s Summit shop before leaving.",
    ],
    tips: [
      "The final ore deposit is a setup tool, not incidental treasure. Breaking it early wastes the safest damage window.",
    ],
  });
}

function anatoliaParalogue(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Queen of the Erased — Anatolia",
    start,
    finish,
    reward:
      "Electron Agitator, 20,000 Gold, and 150 Renown; all villagers surviving adds Spellshard and Dew of Peace",
    timed: true,
    steps: [
      "Speak to Anatolia in City Streets during Oct. 5–14 and complete the Paralogue by Oct. 17.",
      "Prepare mobile escorts, healing, and a way to handle villager Confusion. Kalla’s Avoid-oriented blessing is especially useful here.",
      "Deploy with protection around the villager route rather than charging the central pentkehydra. Fragile units should not cross its attack range alone.",
      "Clear Confusion from every villager first, then move them east and north along the counterclockwise route toward the exit.",
      "Attack the differently animated worms to stun the pentkehydra. Use each stun window to advance villagers instead of taking an unnecessary boss fight.",
      "Keep every villager alive for the bonus rewards. Defeating the boss is optional and ends the battle immediately; otherwise escort the villagers to safety and collect the rewards.",
    ],
    tips: [
      "The full reward depends on villager survival, not on killing the pentkehydra. Treat the boss as a timing obstacle.",
      "All villagers surviving also supports Sha Lan’s later Paralogue-dependent recruitment setup.",
    ],
  });
}

function greatEscape(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Great Escape — Cai",
    start,
    finish,
    reward: "Gem Box, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      "Speak to Cai in City Streets during Oct. 16–22. The Dagsion battle occurs on Oct. 22, so accept and prepare before that date.",
      "Prepare a fast strike team for Centurio plus one durable unit that can delay enemies at the destination.",
      "Deploy with the destination guard close enough to intercept runners and the strike team pointed directly at Centurio.",
      "Rush Centurio with the main force rather than clearing the entire map. Use ranged attacks and movement tools to shorten the approach.",
      "If an enemy breaks toward the destination, stop it immediately. Do not assume defeating Centurio will erase enemies that have already escaped.",
      "Defeat Centurio and secure the destination, collect the Gem Box, and confirm the clear. This Paralogue also feeds Cai-route character recruitment later.",
    ],
    tips: [
      "Speed is safer than a methodical clear here; the destination is the real failure condition.",
    ],
  });
}

function sealedOffPast(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Sealed-Off Past — Dietrich",
    start,
    finish,
    reward: "Two Salamanders, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      "Find Fabio near the Arena during the route’s acceptance window and check the safe route-specific deadline before spending turns.",
      "Prepare a ten-turn defense team with one or two archers for the east and a durable main force for the other approach.",
      "Deploy the archers east specifically to answer Pegasus Knights. Keep healers behind the defensive line.",
      "Hold the main force near the defense area instead of chasing kills. Let enemies come to your weapons and healing.",
      "Use the archers to remove Pegasus Knights before they can bypass the line or threaten fragile units.",
      "Survive all ten turns, collect the two Salamanders, and confirm the Paralogue clear before returning to the story.",
    ],
    tips: [
      "On Theodora’s route, Oct. 24 is the practical cutoff even if the quest display suggests Nov. 1.",
    ],
  });
}

function orchelParalogue(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "Orchel’s Regret — Orchel",
    start,
    finish,
    reward: "Healing Staff, 20,000 Gold, and 150 Renown",
    timed: true,
    steps: [
      "Speak to Orchel in Lower Temple Row during this route’s acceptance window and complete the map before its effective deadline.",
      "Prepare two balanced switch teams and a rear guard. Pegasus Knight reinforcements arrive on the east side.",
      "Split the army toward the two switches rather than sending the whole force to one side. Leave no healer or archer isolated behind the line.",
      "Coordinate the switch activations so both are hit together. The Onager then damages the boss and surrounding units.",
      "Use the Onager opening to defeat the boss and its escort. Do not detour to the two early chests; they contain only Pure Water and can overextend the team.",
      "Defeat the boss, collect the Healing Staff, and confirm the clear. Diego’s route-specific Support/Renown recruitment also requires this Paralogue.",
    ],
    tips: [
      "Cai’s Oct. 18–20 acceptance window is the tightest; Theodora should finish by Oct. 24.",
    ],
  });
}

function myLateSistersAccessory(
  start: string,
  finish: string,
): SideQuestWalkthrough {
  return makeSideQuest({
    name: "My Late Sister’s Accessory",
    start,
    finish,
    reward:
      "Violet Brooch turned in, 3,000 Gold and 100 Renown; preserves Creek and Nathan’s recruitment chain",
    timed: true,
    steps: [
      "Accept Creek’s request on Dietrich or Leda’s Part I path and track its Oct. 15 deadline before spending the week’s turns.",
      "Travel to Axion Forge in Saveilon, south of Dagsion, with a team ready for a bandit skirmish.",
      "Defeat the bandits at Axion Forge and obtain the Violet Brooch. Do not leave the area assuming the request updates automatically.",
      "Return to Creek in Dagsion and report the request before the deadline to complete it.",
      "In Part II War Chapter 2, defeat Creek on the battlefield so he can join the Part II recruitment chain.",
      "In War Chapter 3, have Creek land the finishing blow on Nathan to preserve Nathan’s recruitment chain.",
    ],
    tips: [
      "This ordinary-looking request controls two later recruits; it is more important than its immediate reward suggests.",
    ],
  });
}

const fireEmblemIntegratedBase: GuideSection[] = [
  {
    id: "fe-integrated-route",
    navLabel: "Integrated route",
    kicker: "Story + Paralogues + builds",
    title: "The Leda-first campaign, integrated",
    summary:
      "Read the story first, then take clearly marked breaks for Paralogues, recruits, and class power. Each stop explains when to leave, what to do, and exactly when to return to the next story battle.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "fe-main-itinerary",
        title: "Prologue through Salvation",
        stages: [
          {
            story: "Prologue: Descent → Interlude: The Weaver of Causality",
            summary:
              "Learn the calendar and the two battle formats before choosing the Leda-first power route.",
            objectives: [
              "Begin with The White Bird and The Ruined Land. Use these opening matches to learn deployment, attack ranges, and the objective display before worrying about optimization.",
              "Customize Eshmel, then choose Normal/Casual for learning or Normal/Classic for permanent losses. Normal provides unlimited Fortuna’s Blessing rewinds.",
              "In Matches, inspect with ZL before committing: check Effective weapons, follow-up thresholds, terrain Avoid, and the enemy’s combined threat.",
              "In Clashes, use the party-based encounters to build support and learn Link Attacks; do not confuse them with the grid-based story Matches.",
              "Complete the Interlude, then use the Pale Raven’s Perch and Obelisk Chamber to understand route switching. For this guide, choose Leda at the Eagle Obelisk.",
              "When Free Time opens, check the calendar before spending turns. Only turn-consuming actions advance it, and required destinations need a green checkmark.",
              "Return to the story after the first weekly routine is complete and the next destination is secured.",
            ],
            detour: {
              title: "Take a break: learn the calendar before spending turns",
              when: "At the first Free Time window, before selecting Leda’s opening battle.",
              why: "A short systems stop prevents missed destinations and wasted turns. The same weekly routine is reused in every optional-content section.",
              returnWhen: "The calendar, next destination, and basic weekly routine are understood. Open Optional Content 1 later for the full Leda side-quest directory.",
            },
            sideQuests: [weeklyRoutine("Prologue")],
            power:
              "The route order, calendar discipline, Renown, classes, and Paralogues supply the power. There is no need to replay the Prologue for a build advantage.",
          },
          {
            story: "Leda Ch. 1–3: The Vengeful Dancer → Battle at Coris Mine → The Rose of Caelus",
            summary:
              "Open with Leda, establish the infantry core, and start the performance/Renown engine immediately.",
            objectives: [
              "Ch. 1 — The Vengeful Dancer: defeat every enemy and Bjor. Keep Sirocco’s Heal available and let Leda learn Song of Passion on her first turn.",
              "Use ZL range inspection to avoid feeding one unit at a time to the enemy. Rewinds become available after turn 1; finish the map cleanly.",
              "Ch. 2 — Battle at Coris Mine: clear the mine before confronting Balboa. Defeat the archer near the chest for its key and open the Mini Bow chest before the boss dies.",
              "Collect Coris Mine’s Vulnerary, Archer’s Ring, and Large Coin, then defeat Balboa for Lakshashi’s Iron Fan.",
              "Ch. 3 — The Rose of Caelus: the Olympia battle lasts ten turns. Finish with more blue flames than red rather than fighting every enemy.",
              "Prioritize outer flames because they chain inward. Position Leda so Blaze Arts can flip several flames in one action.",
              "After the battle, begin Catania’s tutorial recruitment and use performances to turn the next Free Time window into Renown and Gold.",
            ],
            detour: {
              title: "Take a break: recruit Catania and start the Renown engine",
              when: "After Chapter 3, before the Chapter 4–6 armor and difficulty checks.",
              why: "Catania gives the early team a mobile physical unit, while performances make later class and recruitment requirements arrive sooner.",
              returnWhen: "Catania’s tutorial requirements are met or on track, the next performance is complete, and the army has basic anti-armor equipment. Use Optional Content 1 for the detailed cards.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Performances — Leda",
                start:
                  "Leda’s route-specific performance activity during Free Time after the opening chapters.",
                finish:
                  "Use while Renown and Gold are limiting class or recruitment progress.",
                reward: "Renown and Gold",
                steps: [
                  "At the start of Free Time, check expiring quests and Paralogue dates before choosing a performance.",
                  "Select the performance that fits the available turns and the next class or recruit requirement.",
                  "Complete the performance and collect its Renown and Gold.",
                  "Spend the proceeds on the next license, recruit, or equipment breakpoint rather than saving them indefinitely.",
                  "Keep the compact infantry core together in battle so Leda’s songs and support positioning remain useful.",
                  "Stop repeating performances when Renown is no longer the bottleneck and return to the story.",
                ],
              }),
              makeSideQuest({
                name: "Perform Quests — Leda",
                start:
                  "Leda’s Perform Quest list during Free Time; destinations unlock as the route progresses.",
                finish:
                  "Complete the quest whose reward is currently useful, then return to the story schedule.",
                reward: "Perform Quest rewards, drink options, and route unlocks",
                steps: [
                  "Open the Perform Quest list and compare each destination’s turn cost with the current calendar deadline.",
                  "Choose a quest that supports the current class, drink, or Renown plan instead of clearing destinations in a fixed order.",
                  "Travel to the performance destination and complete the quest.",
                  "Claim the quest reward and any newly unlocked Dagsion Tavern Drink Vendor or world-map search option.",
                  "Use the reward immediately on the planned breakpoint, such as Wonder Leaves for Elegant Drink Recipes in Chapter 11.",
                  "Return to the story once the useful reward is secured; do not clear every performance destination automatically.",
                ],
              }),
              makeSideQuest({
                name: "Catania recruitment — Leda",
                start:
                  "The recruitment tutorial after Leda Chapter 3; Catania becomes available in Chapter 4.",
                finish:
                  "Before Chapter 5’s armored-heavy Rains of Palma if possible.",
                reward: "Catania, an early mobile physical unit with a Soldier path",
                timed: true,
                steps: [
                  "Follow the tutorial marker and speak to Catania after Chapter 3 to begin her recruitment rather than waiting for her to join automatically.",
                  "Reach Support 1 and Renown 2. Use a liked gift or a meal/activity to build the required Support efficiently.",
                  "Check the Recruit requirements and complete the final recruitment prompt when both thresholds are met.",
                  "Give Catania a useful early class and equipment; her speed and evasion make her a strong mobile attacker.",
                  "Deploy her with the early flier/physical role in mind, but do not leave her alone against concentrated ranged fire.",
                  "Confirm she appears in the roster before returning to Chapter 4 and the armored battles ahead.",
                ],
                tips: [
                  "Catania’s Leda-route requirements are 1S/2R, much earlier than on the other routes.",
                ],
              }),
              weeklyRoutine("Leda’s opening"),
            ],
            power:
              "Leda → Hunter, Buccar → Gladiator/Ornius Rider, Sirocco → Diviner or sword user, Mu → Gladiator, and Catania → Soldier form the early core.",
          },
          {
            story: "Leda Ch. 4–6: The Indelible Past → Women at Battle → The Soaring Maiden",
            summary:
              "Handle armor and the first difficulty spikes, then open the systems that support Dancer, drinks, and the seventh deployment slot.",
            objectives: [
              "Ch. 4 — The Indelible Past: defeat Lechner, then escape to the northeast corner. Use trees for Avoid and magic against armored enemies.",
              "Before leaving the city, check the missable Mikaela and Talimun scenes. Complete Catania’s tutorial if it was not finished earlier.",
              "Before Ch. 5, buy Flyssa, Halberd, or Hammer for Rains of Palma. Save before Dagsion’s Monster in the Night Event Clash.",
              "Ch. 5 — Women at Battle: Leda becomes a Hunter. Defeat Jasmine, split north and east, and hit the switches that nullify Pure Water effects.",
              "Ch. 6 — The Soaring Maiden: let Alexandra and the Silver Knights approach instead of charging into their combined ranges.",
              "After the battle, use Vandahl trading and the Blacksmith. Add a seventh recruit because the next deployment permits seven units.",
              "Return to the story with armor answers, a healer, and the Free Time calendar checked; Chapter 8 will be short, while Chapter 9 is the long desert window.",
            ],
            detour: {
              title: "Take a break: prepare armor answers and preview the long Chapter 9 detour",
              when: "After Chapter 6, once Vandahl trading and the Blacksmith are open.",
              why: "This is the equipment and recruitment stop before Rains of Palma, the short Chapter 8, and the desert/Dancer window.",
              returnWhen: "The core has effective anti-armor weapons, a seventh deployable unit is ready, and the Chapter 9 Dancer plan is understood. Optional Content 1 holds the full Dancer and drink walkthroughs.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Rains of Palma preparation",
                start:
                  "After Chapter 4 or before entering Chapter 5’s Rains of Palma.",
                finish:
                  "Before defeating Jasmine and completing Chapter 5.",
                reward: "A safer armor clear and a seventh-unit-ready roster",
                steps: [
                  "Inspect the enemy armor and buy a Flyssa, Halberd, or Hammer for a unit that can use it effectively.",
                  "Assign magic damage to another armored target so the physical answer is not the only source of damage.",
                  "Plan a north/east split before deployment, with a healer able to reach both groups.",
                  "During the battle, hit the switches to nullify Pure Water rather than trying to brute-force the protected enemies.",
                  "After Alexandra’s Chapter 6 battle, use the opened trading and Blacksmith systems to consolidate the equipment plan.",
                  "Recruit or train a seventh useful unit before the next deployment, then return to the story.",
                ],
              }),
              makeSideQuest({
                name: "Specialty preparation — Leda",
                start:
                  "After Vandahl trading and the Blacksmith open in Leda Chapter 6.",
                finish:
                  "Before the Chapter 9 desert window and before Renown 4 class requirements become urgent.",
                reward: "Specialty-class readiness and funds reserved for Dancer",
                steps: [
                  "Check which core units are approaching Renown 4 and roughly level 20; do not buy licenses for the entire roster at once.",
                  "Use performances and expiring quests to reach Renown 4 while keeping the next story battle prepared.",
                  "Buy the Specialty Licenses needed by the active core and use Arena training or spectating to improve exam readiness.",
                  "Visit the Hightown Exam Proctor during Free Time. Aim for a high displayed success chance because failure consumes the license.",
                  "Master useful Specialty abilities before reclassing so the next class retains the important inherited skills.",
                  "Reserve 1,500 Gold for Hingosh and leave enough turns for Great Dancer’s Successor in Chapter 9, then return to the story.",
                ],
              }),
              weeklyRoutine("Leda’s early route"),
            ],
            power:
              "Anti-armor equipment, a seventh deployment slot, and preparation for Dancer keep the route on schedule. Leda’s compact infantry core should remain within song/support range.",
          },
          {
            story: "Leda Ch. 7–9: Rose of Retribution → Shape of the Conspiracy → Discordance",
            summary:
              "Survive the carriage and short Chapter 8 window, then use Chapter 9’s long desert stop for Dancer and Creek’s recruitment setup.",
            objectives: [
              "Ch. 7 — Rose of Retribution: defeat Lechner in Taking the Carriage. Use the starting onagers and bring Cleansing or armor-piercing equipment.",
              "Maria periodically summons enemies. Defeating her is optional EXP and does not change the outcome, so do not abandon the main objective for her.",
              "Ch. 8 — Shape of the Conspiracy: defeat Inyoni while tracking ballistae with ZL and respecting her long-range arrow every third turn.",
              "Keep HP high and use Talimun/Tialla’s healing. Prioritize expiring quests because this Free Time window is short.",
              "Ch. 9 — Discordance: use the long window for Baina Oasis and Great Dancer’s Successor before the Oct. 15 cutoff.",
              "Accept My Late Sister’s Accessory from Creek by Oct. 15; retrieve the Violet Brooch from Axion Forge and report back.",
              "In Cai’s battle, expect Buccar to defect on turn 1 and return afterward. Keep the army grouped rather than overextending around his temporary absence.",
              "On turn 3, Maria summons undead and turns the Demonic Beast hostile. Use explosives and focus the beast when it becomes a threat.",
              "Return to the story after Dancer and Creek’s request are secure; the next stop contains the fixed Paralogues and Kalla’s Bow.",
            ],
            detour: {
              title: "Take a break: the desert, Dancer, and one easy-to-miss recruit request",
              when: "At the start of Chapter 9’s long Free Time window.",
              why: "This is the best early equipment/class break: Baina Oasis unlocks Dancer and a permanent desert pass, while Creek’s request protects two later recruits.",
              returnWhen: "Great Dancer’s Successor is complete, My Late Sister’s Accessory is turned in, and the Chapter 9 Cai battle is prepared. Use Optional Content 1 for the step-by-step route.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Great Dancer’s Successor — Baina Oasis",
                start:
                  "Vallejo’s request during Leda Chapter 9’s long exploration window.",
                finish:
                  "Complete by Oct. 15; do not postpone it past the desert window.",
                reward: "Dancer’s Necklace, Dancer for Leda, and the Baina Oasis pass",
                timed: true,
                steps: [
                  "Accept Great Dancer’s Successor and reserve 1,500 Gold for Hingosh plus enough turns for the round trip.",
                  "Take a carriage from West Amalthea Posthouse to Aragona Posthouse, then go southwest to Gorbea Stronghold Ruins.",
                  "Move to Tarvo North Road. Desert paths are temporary after use, so follow the Baina Oasis route without wandering onto dead ends.",
                  "Enter Dragonbone Tangle and leave through the uncharted exit to emerge near Baina Oasis. Arriving unlocks the permanent north-to-south pass.",
                  "Buy Hingosh at Baina Oasis Market for 1,500 Gold, then return to Dagsion and deliver it to Vallejo for the Dancer’s Necklace.",
                  "Visit the Exam Proctor and unlock Dancer for Leda. This special unlock bypasses the usual Advanced level/Renown requirements.",
                  "Return to the story calendar and verify the next battle’s preparation before spending more turns.",
                ],
                tips: [
                  "The Dance for Mahon Castle Town Perform Quest is near the Gorbea approach, so it can be combined with this trip.",
                ],
              }),
              myLateSistersAccessory(
                "Creek’s request on Leda’s route, available during the Chapter 9 window and due Oct. 15.",
                "Turn in the Violet Brooch before Oct. 15; the consequences arrive in Part II War Chapters 2–3.",
              ),
              weeklyRoutine("Leda’s desert window"),
            ],
            power:
              "Dancer is the major early class spike. Creek’s request protects later recruitment, and the permanent Baina Oasis pass makes desert travel less wasteful.",
          },
          {
            story: "Leda Ch. 10–12: A Father’s Request → Banquet of the Risen Dead → Revenge’s End",
            summary:
              "Finish the fixed Paralogue set, Kalla’s Bow, and the drink chain before Chapter 12’s fire and the route finale.",
            objectives: [
              "Ch. 10 — Anatolia’s Queen of the Erased is Leda’s only Paralogue this chapter. Complete it before the Oct. 17 safe deadline and protect every villager for the full reward.",
              "At Kalla’s Main Temple, enter the unmarked level-30 Trial Clash and earn Kalla’s Bow before finishing Leda’s Part I. This is separate from Part III’s Kalla trial.",
              "In Theodora’s semifinal, flip the lever when she threatens Earthen Hurl. Bring at least one Physic user so the army survives the semifinal.",
              "Ch. 11 — Stay grouped against Martila and Guillermo. Use Song of Icewater on acid and kill Guillermo first; this is the route’s major difficulty spike.",
              "Complete Dance for Benetnasch, then turn in Elegant Drink Recipes with Wonder Leaves to unlock Ranger, Troubadour, and Song of Angels.",
              "Use the Oct. 16–25 windows to clear Great Escape, Sealed-Off Past, and Orchel’s Regret. Respect each route-specific safe deadline rather than relying on the last UI date.",
              "Ch. 12 — Pull Gaitz out early and destroy the southwest and southeast artillery before committing to the final push.",
              "Split the army east and west only after the artillery is gone. Fire begins spreading from the starting area on turn 7.",
              "Open map chests for Luxury Weapon Crates, defeat the remaining objective, and return to the story after every Paralogue and class unlock is confirmed.",
            ],
            detour: {
              title: "Take a break: clear every Leda Paralogue and secure Kalla’s Bow",
              when: "At the start of Chapter 10, before the Oct. 17 Anatolia deadline and the October Paralogue windows close.",
              why: "This is the route’s largest power-and-recruitment stop. Kalla’s Bow, four Paralogue clears, and Ranger/Troubadour are all easy to lose by rushing Chapter 12.",
              returnWhen: "Kalla’s Bow, the available Paralogue rewards/recruits, Dance for Benetnasch, and Elegant Drink Recipes are complete. Then resume at the next unfinished story battle. Optional Content 1 separates each activity into its own card.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Kalla’s Bow — Level-30 Trial Clash",
                start:
                  "An unmarked Trial Clash at Kalla’s Main Temple during Leda Chapter 10.",
                finish:
                  "Before finishing Leda’s Part I; it cannot be completed later in that route.",
                reward: "Kalla’s Bow",
                timed: true,
                steps: [
                  "Bring a level-30-ready Trial team to Kalla’s Main Temple during Chapter 10; the trial does not appear as a normal Paralogue card.",
                  "Check the party’s healing and survival tools before starting. Treat this as a dedicated Trial encounter, not a routine errand.",
                  "Start the Trial Clash and focus on keeping the required party functional through the encounter.",
                  "Use the battle’s mechanics and the prepared team to complete the level-30 Trial rather than attempting it with an underleveled story squad.",
                  "Collect Kalla’s Bow and confirm it is in the inventory before leaving the temple.",
                  "Return to the October Paralogue schedule. This Part I trial is separate from the later Part III Kalla trial.",
                ],
              }),
              anatoliaParalogue(
                "Anatolia in City Streets on Leda’s route, Oct. 5–14; battle by Oct. 17.",
                "Complete by Oct. 17, with every villager alive for the full reward.",
              ),
              greatEscape(
                "Cai in City Streets on Leda’s route, Oct. 16–22; Dagsion battle Oct. 22.",
                "Accept by Oct. 22 and complete the escape battle that day.",
              ),
              sealedOffPast(
                "Fabio near the Arena on Leda’s route, Oct. 16–22; the quest display can run to Nov. 1.",
                "Complete the ten-turn defense within the route window rather than relying on the last displayed day.",
              ),
              orchelParalogue(
                "Orchel in Lower Temple Row on Leda’s route, Oct. 18–25; safe deadline Oct. 27.",
                "Activate both switches and defeat the boss by Oct. 27.",
              ),
              makeSideQuest({
                name: "Dance for Benetnasch",
                start:
                  "Leda’s Chapter 11 Perform Quest after progressing the performance/drink chain.",
                finish:
                  "Complete during Chapter 11 before leaving the drink-class window.",
                reward:
                  "Wonder Leaves, access to new drinks, and the hidden Maharipa Garden search node",
                timed: true,
                steps: [
                  "Check the Perform Quest list during Chapter 11 and select Dance for Benetnasch before spending turns on unrelated exploration.",
                  "Travel to the performance destination and prepare Leda’s performance party for the quest.",
                  "Complete the performance and claim Wonder Leaves; these are the key ingredient for Elegant Drink Recipes.",
                  "After completion, note the newly revealed Maharipa Garden search node, which can provide additional Wonder Leaves and Bitter Leaves.",
                  "Visit the Dagsion Tavern Drink Vendor to use the newly unlocked drink options. Drink effects last for a full battle, so time their use.",
                  "Return to Elegant Drink Recipes and then the story’s Martila/Guillermo preparation.",
                ],
              }),
              makeSideQuest({
                name: "Elegant Drink Recipes — Ranger and Troubadour",
                start:
                  "The Lowtown Tavern Owner’s drink-recipe chain on Leda’s route; requires Renown 10, Popular Drink Recipes, and Wonder Leaves.",
                finish:
                  "Complete in Chapter 11 after Dance for Benetnasch.",
                reward:
                  "Ranger, Troubadour, and Leda’s Song of Angels Blaze Art",
                timed: true,
                steps: [
                  "Reach Renown 10 and complete Popular Drink Recipes before checking the Lowtown Tavern for the Elegant request.",
                  "Accept Elegant Drink Recipes from the Tavern Owner and confirm that Wonder Leaves are the requested delivery.",
                  "Complete Dance for Benetnasch to obtain Wonder Leaves. Maharipa Garden is the follow-up search source if more are needed.",
                  "Return to the Tavern Owner and deliver the Wonder Leaves to complete the recipe quest.",
                  "Visit the Exam Proctor and unlock Ranger and Troubadour for the route. Confirm Leda also has Song of Angels.",
                  "Test the new drink options before a difficult battle, then return to the story schedule.",
                ],
              }),
            ],
            power:
              "Kalla’s Bow, Dancer/Ranger/Troubadour options, Song of Angels, and the Paralogue recruits are now secured. Finish Leda’s Part I before starting Dietrich.",
          },
          {
            story: "Dietrich Ch. 1–3: A Stranger Comes to Dagda → Sacrifice and Strife → The Grand Megalith",
            summary:
              "Start the Combat Art route and establish a player-phase core before the systems open.",
            objectives: [
              "Ch. 1 — A Stranger Comes to Dagda: defeat all bandits while keeping Dietrich, Fabio, and later Esmeralda involved so all three gain experience.",
              "Ch. 2 — Sacrifice and Strife: defeat Redears while protecting Dietrich and Esmeralda. Use their support conversations and remember Fortuna’s Blessing unlocks on turn 2.",
              "Before Ch. 3, clear Heretics’ Cave and collect the Dew of Protection and Vulnerary. Fully explore fixed chests before exiting the dungeon.",
              "Ch. 3 — The Grand Megalith: in the Saint Katarina battle, avoid sand and let the enemy cross it rather than moving the whole army onto poor terrain.",
              "Defeat Anatolia to finish the battle, then check the roster for the early Dietrich/Fabio/Esmeralda/Yang Jie class plan.",
              "Return to the story after starting Combat Art progression and the weekly routine; Chapters 4–8 contain the major system unlocks.",
            ],
            detour: {
              title: "Take a break: start Answerer’s Cry and Combat Art investment early",
              when: "After Dietrich’s opening battles, before the Chapter 4–8 system-unlock window.",
              why: "Dietrich’s power comes from upgrading and teaching Combat Arts, not from treating them as incidental loot.",
              returnWhen: "Answerer’s Cry skirmishes and the first useful Combat Art upgrades are underway, with a healer planned so Fabio can focus on offense. Optional Content 2 has the separate activity cards.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Answerer’s Cry skirmishes — Dietrich",
                start:
                  "Dietrich’s Answerer’s Cry activity after the opening battles and at the required sea locations in Chapter 8.",
                finish:
                  "Use while the skirmishes unlock useful rewards; stop when they no longer support the current build.",
                reward: "Skirmish rewards and the Cetus hunt setup",
                steps: [
                  "Use Answerer’s Cry at its required locations and skirmish opportunities rather than treating the route system as optional flavor.",
                  "Check the reward and enemy composition before starting so the party can use the skirmish for a current weapon or class goal.",
                  "Before the Chapter 8 Cetus hunt, clear Uncharted Isle and then use Answerer’s Cry at every required sea location.",
                  "Use the unlocked hunt to obtain the Cetus reward, including Grasitha, while keeping the Magic Trap plan ready.",
                  "Return to the story when the current useful skirmish reward is secured; do not grind after the rewards stop mattering.",
                ],
              }),
              makeSideQuest({
                name: "Combat Art setup and teaching — Dietrich",
                start:
                  "Dietrich’s Combat Art systems after the opening battles; expand after the Blacksmith opens in Chapter 6.",
                finish:
                  "Build the first useful upgrades immediately and continue toward ten before Chapter 9 ends.",
                reward:
                  "Stronger player-phase Combat Arts and the foundation for the ten-upgrade breakpoint",
                steps: [
                  "Identify the Combat Arts your main player-phase units actually use, then prioritize upgrades that improve those weapons and roles.",
                  "After the Blacksmith opens, begin upgrading and teaching useful Combat Arts instead of waiting for the final chapters.",
                  "Remember that using an Art consumes weapon durability; equip improved Arts and check durability before deployment.",
                  "Keep a healer available so Fabio can develop as an offensive Diviner rather than being forced into every healing role.",
                  "Use Teach Secrets so learned Arts can spread through the party rather than remaining on one character.",
                  "Return to the story once the current useful upgrade is complete and the next battle’s Arts are equipped.",
                ],
              }),
              weeklyRoutine("Dietrich’s opening"),
            ],
            power:
              "Dietrich → Gladiator, Fabio → Diviner, Esmeralda → Soldier, and Yang Jie as healer is the early core. Keep the Combat Art plan moving from the start.",
          },
          {
            story: "Dietrich Ch. 4–8: Brute Force → Cetus, the Sea Tyrant",
            summary:
              "The route’s main system-unlock window: recruitment, Dread Warriors, Blacksmith, Guardian, and Cetus.",
            objectives: [
              "Ch. 4 — Brute Force: complete the Lowtown Event Clash and the missable Talimun scenes before committing to the Thundercloud Knights battle.",
              "Defeat Benditz using the same pillar, armor, and chest logic as Cai’s version. Mikaela joins; make Yang Jie the healer so Fabio can focus on offense.",
              "Ch. 5 — The Essence of a Warrior: Dietrich becomes a Gladiator. In Hannibal’s Trial, use all levers within ten turns before defeating Hannibal.",
              "Hit both switches so the Elephant Riders can be damaged; defeating them weakens Hannibal. Loot Shadowy Cave’s Coin, Killing Edge, both magic manuals, and second Coin.",
              "Ch. 6 — Instinct and Reason: let Alexandra and the Silver Knights approach. The Blacksmith opens, so buy Specialty Licenses and Halberd/Flyssa/Ji/Hammer answers.",
              "Ch. 7 — Gazing at the Rose Moon: defeat Nathan and Creek with cavalry-effective weapons and protect fragile units. Teach Secrets lets Dietrich spread learned Combat Arts.",
              "Do not destroy the Bell Tower casually: doing so turns the Elephant Riders into a third army hostile to everyone.",
              "Ch. 8 — Clear Uncharted Isle before the Cetus hunt. Use Answerer’s Cry at the required sea locations, then place Magic Traps where Cetus is or is about to jump to stun him.",
              "Complete Il-Lara’s Dread Warrior challenge for Guardian, then return to the story with Grasitha and the Combat Art upgrade count on track.",
            ],
            detour: {
              title: "Take a break: unlock Guardian and bank ten Combat Art upgrades",
              when: "From Chapter 4 through the Chapter 8 Cetus hunt, with the two September Paralogue windows handled as they open.",
              why: "This is Dietrich’s biggest power stop: Dread Warrior classes, Combat Art teaching, and the only route with Theodora’s statue Paralogue.",
              returnWhen: "The current Dread Warrior/Combat Art breakpoint is complete, Cetus is stunned and defeated with Magic Traps, and both September Paralogue windows are cleared. Optional Content 2 contains each card separately.",
            },
            sideQuests: [
              diversionaryTactics(
                "Leda in Temple Row on Dietrich’s route, Sept. 2–8; battle Sept. 8.",
                "Accept by Sept. 8 and defeat the enemies/obstacles that day.",
              ),
              missingStatue(
                "Bonaventure in Temple Row on Dietrich’s route only, Sept. 3–12; finish by Sept. 15.",
                "Stand on all three mechanisms and finish by Sept. 15.",
              ),
              makeSideQuest({
                name: "Dread Warrior Challenge — Il-Lara and Guardian",
                start:
                  "Dietrich’s Dread Warrior challenges as the system unlocks; Il-Lara is the key early class unlock.",
                finish:
                  "Complete during Chapters 4–9 while the class option is immediately useful.",
                reward: "Guardian class access and additional Dread Warrior build options",
                steps: [
                  "Open the Dread Warrior challenge list and select Il-Lara’s challenge when it becomes available.",
                  "Read the challenge condition before deployment and build a team around satisfying it rather than treating it as an ordinary skirmish.",
                  "Use appropriate weapons, terrain, and Combat Arts to complete the encounter while keeping fragile units protected.",
                  "Claim Guardian after the clear and check its certification requirements at the Exam Proctor.",
                  "Master useful class abilities before reclassing; Guardian is one option, not a reason to abandon every other build.",
                  "Return to the story once the desired class option is unlocked and the main team is equipped for the next map.",
                ],
              }),
              makeSideQuest({
                name: "Ten Combat Art upgrades — Blacksmith breakpoint",
                start:
                  "After Dietrich’s Blacksmith opens in Chapter 6; spread the work through Chapter 9.",
                finish:
                  "Ten useful upgrades before the late-route breakpoint; do not leave all ten for the final chapters.",
                reward: "Blacksmith progression and stronger player-phase units",
                steps: [
                  "Track the number of Combat Arts upgraded and taught, not merely the number of battles completed.",
                  "Prioritize Arts on weapons and units that will be deployed in the next story battle.",
                  "Use Answerer’s Cry and route rewards to feed the upgrade plan instead of spending resources on unused Arts.",
                  "After each upgrade session, equip the improved Art and check its durability cost before deployment.",
                  "Use Teach Secrets so Dietrich’s learned Arts can spread rather than remaining trapped on one character.",
                  "Confirm the ten-upgrade breakpoint is complete, then stop grinding and return to the story.",
                ],
              }),
              makeSideQuest({
                name: "Yang Jie tutorial recruitment — Dietrich",
                start:
                  "Dietrich’s Chapter 4 recruitment tutorial.",
                finish:
                  "Complete during Chapter 4 so the team has a healer before the harder system-unlock battles.",
                reward: "Yang Jie as the route’s early healer",
                steps: [
                  "Follow the Chapter 4 recruitment tutorial and speak to Yang Jie when the prompt appears.",
                  "Reach the listed 1S/2R requirements through gifts, meals, and normal quest/story Renown.",
                  "Complete the tutorial recruitment prompt. Dietrich’s version does not require the beverage-question sequence used on other routes.",
                  "Assign Yang Jie a healing-capable class and give him the staff or white-magic tools needed for the next map.",
                  "Use him to free Fabio for offensive Diviner development.",
                  "Confirm Yang Jie is recruited and equipped, then return to Chapter 4’s remaining battles.",
                ],
              }),
            ],
            power:
              "Guardian, Combat Art teaching, Blacksmith upgrades, and Grasitha from Cetus are the key spikes. Yang Jie → healer and Fabio → Diviner keep the core functional.",
          },
          {
            story: "Dietrich Ch. 9–12: The Legend of the White Egg → Mars, Bringer of War",
            summary:
              "The Paralogue-heavy half of the route, including the one-day Bertrand window, Advanced classes, and the two-stage Mars battle.",
            objectives: [
              "Ch. 9 — Be in Dagsion on Sept. 17 with Bertrand’s requirements ready. Friendly Match with Brigid’s King is available only that day on Dietrich’s route.",
              "Clear Southern Passage for the Salamander and Archive Z. At Kunlun, stay grouped while moving north through the sandstorm.",
              "Accept My Late Sister’s Accessory by Oct. 15 and complete it before its deadline to preserve Creek and Nathan for Part II.",
              "Ch. 10 — Anatolia’s Lesser and Greater Titanus summons become hostile to everyone once activated. Avoid wasteland tiles and do not stand inside the golem threat.",
              "Use the very short Chapter 10 window for Advanced classes and Anna’s Golden Secret rather than starting new exploration.",
              "Ch. 11 — On Bertrand’s map, entering his range removes trap tiles. Use that carefully while advancing through the traps and artillery.",
              "Schedule Queen of the Erased, Great Escape, and Orchel’s Regret before their safe deadlines. Sealed-Off Past is not available on Dietrich’s own route.",
              "Ch. 12 — At the very start, speak to Fabio for Answerer Arisen. In the two-stage Mars battle, use healing tiles and Physic.",
              "Do not hit Brandisher with artillery, or it summons reinforcements. Finish Dietrich’s solo duel and confirm all Paralogue/recruit clears before Part II.",
            ],
            detour: {
              title: "Take a break: one-day Bertrand, six fixed Paralogues, and Advanced power",
              when: "Before Sept. 17 in Chapter 9; the stop continues through the October Paralogue windows and Chapter 10’s short schedule.",
              why: "Dietrich can access eight total Paralogues, more than any other lord. Missing the one-day Bertrand window also damages later recruitment.",
              returnWhen: "Bertrand, Talimun, Anna, Anatolia, Cai, and Orchel’s Paralogues are handled; Creek’s request is turned in; Advanced classes and Answerer Arisen are secured. Then resume the story. Optional Content 2 is the standalone checklist.",
            },
            sideQuests: [
              bertrandParalogue(
                "Gabriel in Arena Square on Dietrich’s route; Sept. 17 only in Chapter 9.",
                "Accept and defeat four giants on Sept. 17. Do not leave Dagsion on that date.",
                true,
              ),
              talimunParalogue(
                "Talimun near the Port on Dietrich’s route, Sept. 17–22 or Oct. 1–10; deadline Oct. 12.",
                "Intercept the cargo thieves and complete the map by Oct. 12.",
              ),
              annaParalogue(
                "Anna at Dagsion Summit on Dietrich’s route, Sept. 29–Oct. 5.",
                "Defeat the giant and collect the Orichalcum by Oct. 5.",
              ),
              anatoliaParalogue(
                "Anatolia in City Streets on Dietrich’s route, Oct. 5–14; safe deadline Oct. 17.",
                "Escort all villagers to safety by Oct. 17.",
              ),
              greatEscape(
                "Cai in City Streets on Dietrich’s route, Oct. 16–22; battle Oct. 22.",
                "Rush Centurio and secure the destination on Oct. 22.",
              ),
              orchelParalogue(
                "Orchel in Lower Temple Row on Dietrich’s route, Oct. 18–25; safe deadline Oct. 27.",
                "Hit both switches together and defeat the boss by Oct. 27.",
              ),
              myLateSistersAccessory(
                "Creek’s request on Dietrich’s route, available by the Chapter 9 window and due Oct. 15.",
                "Deliver the Violet Brooch before Oct. 15; finish the Creek/Nathan chain in Part II.",
              ),
              makeSideQuest({
                name: "Answerer Arisen",
                start:
                  "Speak to Fabio at the very start of Dietrich Chapter 12, before advancing the opening scene.",
                finish:
                  "Trigger and complete the upgrade scene before the Mars battle begins.",
                reward: "Answerer’s Arisen upgrade",
                timed: true,
                steps: [
                  "When Chapter 12 begins, do not immediately select the next battle or advance the story text.",
                  "Speak to Fabio to trigger the Answerer Arisen scene.",
                  "Complete the scene and confirm the Answerer upgrade before deployment.",
                  "Equip the upgraded weapon and review the two-stage Mars preparation, including healing tiles and Physic.",
                  "Proceed to the Mars battle once the upgrade is confirmed.",
                ],
              }),
            ],
            power:
              "Advanced classes, Da Mina equipment, ten Combat Art upgrades, eight-Paralogue access, Paralogue recruits, and Answerer Arisen complete Dietrich’s contribution to the combined army.",
          },
          {
            story: "Theodora Ch. 1–8: The Iron Bastion → Rendezvous with Troy",
            summary:
              "Use battalions and sea travel while keeping the exhibition, Send Supplies, and Trafalgar prerequisites on schedule.",
            objectives: [
              "Ch. 1 — The Iron Bastion: reach the destination, then defeat all enemies. Tobias and Bonaventure join on turn 2; use Earthen Throw on the Bullion carrier or maneuver around the boss.",
              "Ch. 2 — Dyan’s Uprising: defeat Dyan and use Avoid tiles aggressively. Fortuna’s Blessing unlocks on turn 2.",
              "Ch. 3 — Tumult at the Imperial Capital: defeat Idi with the guest units. Theodora’s Blaze Art can reach the Bullion carrier, and the post-battle dialogue grants a small Support bonus.",
              "Ch. 4 — Unlikely Allegiances: defeat Zarcone by approaching over the bridge rather than the slow shoals. Receive Novice Hunters and change Theodora into a Soldier.",
              "Ch. 5 — An Ominous Clash: defeat Bartholome, splitting left and right while respecting ballista ranges. Rain disables them from turns 5–9; see Anatolia’s optional inn scene.",
              "Ch. 6 — Attend the April 6, 18:00 exhibition against Bertrand; only damage him enough. In Bahr Vahn, handle undead, trap floors, and boss-triggered adds. Ship travel then opens.",
              "Ch. 7 — Let Alexandra and the Silver Knights approach. See her optional scenes, respect Theodora’s scripted max-HP loss, and begin collecting fish for Send Supplies.",
              "Ch. 8 — Defeat Nuzzuo at Har Hali within 20 turns. The safer eastern/counterclockwise route is slower; use the Wandering Wood butterfly sequence 1-3-2-1-3.",
              "Visit Tritopater Corridor so the end-of-chapter transport check is satisfied. After ship travel opens, explore Lir/Danann and buy Advanced Licenses in Megaira.",
            ],
            detour: {
              title: "Take a break: exhibition, sea licenses, battalions, and Send Supplies",
              when: "At the April 6 exhibition in Chapter 6 and again through Chapter 8, before the late-Paralogue calendar tightens.",
              why: "Megaira sells Advanced Licenses early, battalions reward infantry planning, and the Steelfish/Ladon Loach supply chain unlocks Cataphract.",
              returnWhen: "The exhibition is complete, key licenses are purchased, the active Send Supplies requests are delivered, and the Chapter 8 transport check is done. Optional Content 3 separates each activity.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Exhibition vs. Bertrand",
                start:
                  "Theodora Chapter 6; the exhibition is scheduled for April 6 at 18:00.",
                finish:
                  "Attend and damage Bertrand enough during Chapter 6.",
                reward: "Exhibition completion and continued access to the Chapter 6 unlocks",
                timed: true,
                steps: [
                  "Before April 6, check the time of day and keep 18:00 available rather than spending the final turns elsewhere.",
                  "Prepare a team that can reliably damage Bertrand; defeating him outright is not required.",
                  "Enter the exhibition and focus attacks on Bertrand rather than chasing incidental enemies.",
                  "Deal enough damage to satisfy the exhibition condition, then finish the encounter cleanly.",
                  "Confirm the event is complete before continuing Bahr Vahn and the ship-travel unlock.",
                ],
              }),
              makeSideQuest({
                name: "Megaira Advanced License run",
                start:
                  "After Theodora’s Chapter 6 ship travel opens.",
                finish:
                  "Buy the core team’s needed Advanced Licenses before the late-route schedule tightens.",
                reward: "Earlier Advanced-class access and better battalion planning",
                steps: [
                  "After the ship opens, review which core units need Advanced Licenses and how many can be afforded.",
                  "Explore the Lir and Danann sea route toward Megaira instead of assuming Dagsion is the only license source.",
                  "Buy the priority Advanced Licenses in Megaira for units that will actually be deployed.",
                  "Keep infantry available for battalion assignments; cavalry and fliers cannot use battalions.",
                  "Return to the story and certify the core at the Exam Proctor before Chapter 10’s Paralogue window.",
                ],
              }),
              diversionaryTactics(
                "Leda in Temple Row on Theodora’s route, Sept. 2–8; battle Sept. 8.",
                "Accept by Sept. 8 and clear the poison/obstacle map that day.",
              ),
              bertrandParalogue(
                "Gabriel in Arena Square on Theodora’s route, Sept. 17–25.",
                "Defeat four giants before Peppe’s group by Sept. 25.",
              ),
              talimunParalogue(
                "Talimun near the Port on Theodora’s route, Sept. 17–22 or Oct. 1–10; deadline Oct. 12.",
                "Intercept the cargo thieves by Oct. 12.",
              ),
              annaParalogue(
                "Anna at Dagsion Summit on Theodora’s route, Sept. 24–Oct. 5.",
                "Break the final ore only when ready and defeat the giant by Oct. 5.",
              ),
              makeSideQuest({
                name: "Send Supplies: Steelfish",
                start:
                  "Bonaventure’s Send Supplies interaction during Theodora’s Free Time, once the supply requests are active.",
                finish:
                  "Deliver the request before the route’s supply window ends and combine it with the Ladon Loach request for Cataphract.",
                reward: "Gold, Renown, and progress toward the Cataphract supply chain",
                timed: true,
                steps: [
                  "Speak to Bonaventure during Free Time and open Send Supplies. Accept Send Supplies: Steelfish and inspect the required quantity.",
                  "Travel to Socie Bay, south of Dagsion. Use Callisto Posthouse if unlocked to shorten the trip.",
                  "Search the fishing spots for Steelfish, preferably during Spring Tide, or assign a battalion with useful search proficiency.",
                  "Collect the full requested amount without spending turns after the quota is met.",
                  "Return to Bonaventure and turn in the Steelfish request, then check whether Ladon Loach is also complete.",
                  "Complete the paired supply chain and visit the Exam Proctor for the Cataphract certification path.",
                ],
              }),
              makeSideQuest({
                name: "Send Supplies: Ladon Loach",
                start:
                  "Accept from Bonaventure in front of the Saramis Guesthouse in Dagsion during Theodora Chapter 8.",
                finish:
                  "Deliver 35 Ladon Loach by Oct. 24 and complete the supply chain for Cataphract.",
                reward:
                  "5,500 Gold and 320 Renown; Cataphract unlock with the paired supply request",
                timed: true,
                steps: [
                  "Accept Send Supplies: Ladon Loach from Bonaventure and note the 35-fish requirement before leaving Dagsion.",
                  "Take a carriage toward Callisto Posthouse, then travel to Ladon Lake south of Dagsion.",
                  "Search at the lake, especially during Spring Tide. Higher-rank battalions or battalions proficient at this search can gather more efficiently.",
                  "Continue until 35 Ladon Loach are secured; do not turn in a partial delivery by accident.",
                  "Return to Bonaventure and deliver the fish for 5,500 Gold and 320 Renown.",
                  "Verify the Steelfish request is also complete, then use the Exam Proctor to pursue Cataphract with an appropriate unit and Advanced License.",
                ],
              }),
            ],
            power:
              "Theodora → Soldier, Bonaventure → Diviner, Tobias → Gladiator, Sofia as healer, and Lilian with a bow form the core. Infantry battalions, Megaira licenses, and Cataphract add the route’s power.",
          },
          {
            story: "Theodora Ch. 9–12: To the Forbidden Land → The War of Zanbar",
            summary:
              "Make the Trafalgar decision and treat Oct. 24 as the practical late-Paralogue deadline.",
            objectives: [
              "Ch. 9 — Collect Southern Passage’s Salamander/Archive Z and Northern Passage’s Dew of Peace before the Digamma battle.",
              "Bring Antitoxins. Seizing Epimenium effectively means defeating the three-health-bar Digamma; target the animated worms to trigger surrounding kills.",
              "Ch. 10 — Speak to Anatolia and lend her the ship. This secures Anatolia and Sha Lan’s assistance in Chapter 12; refusing removes sea travel temporarily.",
              "Leda’s is the only Paralogue this chapter. In Talimun’s 12-turn orb contest, hold the center artillery and exploit the enemy’s missing twelfth turn.",
              "Ch. 11 — In Cai’s semifinal, use the slower but safer approach of hitting switches one at a time. Collect the sewer’s Talisman Shield and Vulnerary.",
              "Use Chapter 11’s long Free Time to finish recruitment and all late Paralogues because Chapter 12 has only 32 turns.",
              "Complete Great Escape, Sealed-Off Past, and Orchel’s Regret by the practical Oct. 24 cutoff, even if a quest display suggests later.",
              "Ch. 12 — At Fort Zanbar, dismount cavalry before stairs, bring bows for the two rear reinforcement waves of mostly fliers, and use the supplied artillery.",
              "Anatolia and Sha Lan arrive if the ship was lent. Finish the route and verify every Paralogue and recruit before moving on.",
            ],
            detour: {
              title: "Take a break: the Trafalgar decision and the Oct. 24 Paralogue cutoff",
              when: "At Anatolia’s Chapter 10 conversation and throughout Chapter 11’s long Free Time.",
              why: "The ship decision controls Chapter 12 assistance, and Theodora’s short Chapter 12 makes Oct. 24 the real deadline for Cai, Dietrich, and Orchel’s Paralogues.",
              returnWhen: "The ship is lent, all three late Paralogues are complete, and recruitment is finished before Chapter 12’s 32 turns. Optional Content 3 has the individual Paralogue battle plans.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Trafalgar / Anatolia ship request",
                start:
                  "Anatolia’s Chapter 10 conversation on Theodora’s route.",
                finish:
                  "Lend the ship during Chapter 10 and confirm the Chapter 12 assistance.",
                reward: "Anatolia and Sha Lan’s Chapter 12 assistance",
                choices: [
                  {
                    label: "Lend Anatolia the ship",
                    result:
                      "The ship returns later and Anatolia/Sha Lan assist in Chapter 12.",
                  },
                  {
                    label: "Refuse",
                    result:
                      "Sea travel is removed temporarily and the Chapter 12 assistance is not secured.",
                  },
                ],
                steps: [
                  "Speak to Anatolia in Chapter 10 before spending the chapter’s Free Time turns.",
                  "Review the Trafalgar request and choose to lend the ship for the completionist route.",
                  "Confirm the conversation and note that temporary loss of sea travel is expected.",
                  "Continue Chapter 10’s story and Paralogue schedule without treating the ship as permanently lost.",
                  "In Chapter 12, verify that Anatolia and Sha Lan appear as assistance during the Fort Zanbar battle.",
                  "Use their arrival to help answer the flier reinforcements and complete the route.",
                ],
              }),
              greatEscape(
                "Cai in City Streets on Theodora’s route, Oct. 16–22; Dagsion battle Oct. 22.",
                "Complete by Oct. 22, well before Theodora’s practical Oct. 24 route cutoff.",
              ),
              sealedOffPast(
                "Fabio near the Arena on Theodora’s route, Oct. 16–24; the UI can misleadingly show Nov. 1.",
                "Finish the ten-turn defense by Oct. 24, the actual end of Theodora’s available route time.",
              ),
              orchelParalogue(
                "Orchel in Lower Temple Row on Theodora’s route, Oct. 18–24; treat Oct. 24 as the deadline.",
                "Activate both switches and defeat the boss by Oct. 24.",
              ),
            ],
            power:
              "Cataphract, Advanced classes from Megaira, and Anatolia/Sha Lan’s Fort Zanbar assistance are the major additions. Recruitment and Paralogues must be finished before Chapter 12’s 32-turn window.",
          },
          {
            story: "Cai Ch. 1–8: Uproar in Ribeira → Unyielding Feelings",
            summary:
              "The final route in this powergaming order supplies carriages, mounts, and important recruits for the combined army.",
            objectives: [
              "Ch. 1 — Uproar in Ribeira: seize the red jewel, then defeat Nero. Collect settlement pickups, use Tialla’s healing, and speak to Tialla/Peter for early Support.",
              "Ch. 2 — Road to the Capital: clear Galen Fort Ruins for the Hunter’s Bow and Vulnerary. Protect the caravan, with Castor north and Cai’s group south; search Dagsion’s sewers and see Castor/Centurio.",
              "Ch. 3 — Partings and Hopes: clear Niraga Mine for the White Magic Manual, Miracle Gem, and Coins, then defeat Goliath. Guzran joins through the tutorial; begin Yang Jie’s Bond.",
              "Ch. 4 — Festival of the Strong: defeat Zarcone over the bridge rather than the slow shoals. Collect Centurio’s Archer’s Ring mentoring and Bertrand’s jail Sword EXP, then finish Yang Jie in this 24-turn window.",
              "Ch. 5 — Cai’s Battle: split clockwise and counterclockwise, topple pillars, and use magic against armor. Collect the southeast Zanbato and northwest Iron Shield; Cai becomes an Ornius Rider.",
              "Ch. 6 — To the Land of Cybele: defeat Nuzzuo at Har Hali by grouping, using high-Avoid tiles, and moving clockwise. Take the northwest Bullion and clear Temple of Balor.",
              "Ch. 7 — Opposed Agendas: defeat Inyoni while tracking ballistae and her third-turn arrow. Pick up the Cleansing Blade and begin Specialty preparation.",
              "Ch. 8 — Unyielding Feelings: lure and focus the Demonic Beast with explosives and armor-piercing weapons; Buccar arrives on turn 3. Complete Beasts Blocking the Path Home for Idyia access.",
              "Return to the story after the recruit, carriage, mount, and Renown breakpoints are complete. Chapter 9 has only 32 turns and Ultand is unavailable.",
            ],
            detour: {
              title: "Take a break: recruit the magic core, unlock carriages, and secure mounts",
              when: "From Chapter 3 through Chapter 8, with special attention to Chapter 4’s 24 turns.",
              why: "Yang Jie provides a second magic user, Nydine/Noctula add easy recruits, Artisans of Megaira unlocks account-wide travel efficiency, and Idyia opens later content.",
              returnWhen: "Yang Jie is recruited, the available Renown recruits are handled, carriages are unlocked, and Beasts Blocking the Path Home is complete. Optional Content 4 has each request in full.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Yang Jie recruitment — Cai",
                start:
                  "After Cai Chapter 3’s gift/Bond tutorial; target Support 2 and Renown 3.",
                finish:
                  "Complete during Chapter 4’s short 24-turn window if possible.",
                reward: "Yang Jie, a second magic user and healer option",
                timed: true,
                steps: [
                  "Begin Yang Jie’s Bond after Chapter 3 and reach Support 2 through gifts, meals, or other support activities.",
                  "Raise Renown to 3 through story battles and efficient quests rather than repeating low-level dungeons.",
                  "Speak to Yang Jie when the recruitment requirements are met and begin his three beverage questions.",
                  "For the first answer, choose cheese. For the second, say the moon is full; any answer is accepted for the final question.",
                  "Complete the recruitment and assign a healing/magic class plus appropriate equipment.",
                  "Confirm the second magic user is ready before Chapter 5, then return to the short schedule.",
                ],
                tips: [
                  "Dietrich’s tutorial version is different; these question answers apply to Cai and the other non-Dietrich routes.",
                ],
              }),
              makeSideQuest({
                name: "Noctula recruitment — Cai",
                start:
                  "Cai’s route when Noctula is available; requires Support 1 and Renown 4.",
                finish:
                  "Recruit as soon as the requirements are met during the early route.",
                reward: "Noctula, an early physical/dodge unit",
                steps: [
                  "Find Noctula and begin building Support through the normal gift, meal, and support-activity options.",
                  "Reach Support 1 and Renown 4 while completing the current story and class objectives.",
                  "Return to Noctula and complete the recruitment prompt; she has no extra item quest on Cai’s route.",
                  "Equip her for a physical frontline role, using her axe/brawling strengths and evasive ability.",
                  "Confirm the recruit before returning to the story and the next Renown breakpoint.",
                ],
              }),
              makeSideQuest({
                name: "Nydine recruitment — Cai",
                start:
                  "Cai’s route at Renown 6; requires Support 1 and two Bronze Axes.",
                finish:
                  "Supply the axes and recruit during the current Free Time window.",
                reward: "Nydine",
                steps: [
                  "Reach Support 1 with Nydine through gifts, meals, or support activities.",
                  "Raise Renown to 6 and keep two Bronze Axes in the inventory before speaking to her.",
                  "Complete the recruitment request by handing over the two Bronze Axes.",
                  "Review Nydine’s class options and equip her for the role needed by the mounted/physical core.",
                  "Confirm the recruit and return to the story without spending extra turns on low-value repetition.",
                ],
              }),
              makeSideQuest({
                name: "The Artisans of Megaira",
                start:
                  "The Carriage Driver’s Kindness Quest near the Arena, available from Cai Chapter 7.",
                finish:
                  "Complete early for carriage access; the late route deadline is Nov. 27.",
                reward: "5,000 Gold, 130 Renown, and carriage access",
                timed: true,
                steps: [
                  "Accept The Artisans of Megaira from the Carriage Driver near the Arena. The request is one Custom Axle from Megaira.",
                  "Travel to Megaira. The Gate of the Gods can teleport to Aurora’s Temple, saving one turn each way if no other stops are needed.",
                  "Use Megaira’s Market and buy the Custom Axle for 500 Gold.",
                  "Return to the Carriage Driver in Dagsion and deliver the axle.",
                  "Collect 5,000 Gold and 130 Renown, then confirm carriage travel is unlocked.",
                  "Use carriages to reduce travel turns on Cai and later routes before resuming the story.",
                ],
              }),
              makeSideQuest({
                name: "Aurora’s Renown 8 request",
                start:
                  "Cai’s route-specific Aurora activity at Renown 8. Do not confuse it with the separate Part III Aurora’s Request.",
                finish:
                  "Complete during the current Cai Free Time window while the mounted class plan is being built.",
                reward: "Dragoon access for the route’s class plan",
                steps: [
                  "Reach Renown 8 through the main story, Paralogues, and efficient side requests.",
                  "Open the route’s Aurora activity and read its tracked request before spending turns.",
                  "Prepare a mounted-capable unit and a healer who can keep pace with the planned Dragoon user.",
                  "Complete the request’s tracked objective, using its quest marker rather than starting unrelated exploration.",
                  "Return to Aurora, turn in the request, and verify Dragoon is available in the class plan.",
                  "Assign the appropriate license and certification, then return to the story with the mounted core ready.",
                ],
              }),
              makeSideQuest({
                name: "Beasts Blocking the Path Home",
                start:
                  "The Idyian Merchant near Midtown’s Bulletin Board; available from Cai Chapter 8.",
                finish:
                  "Clear Libertas Stronghold and report back during Chapter 8.",
                reward: "4,000 Gold, 100 Renown, and Idyia access",
                timed: true,
                steps: [
                  "Accept the Kindness Quest from the Idyian Merchant near the Bulletin Board in Midtown.",
                  "Travel to Libertas Stronghold near Horizon’s Crossing Feast. A carriage from East Amalthea Posthouse to Feronia Posthouse makes the trip short.",
                  "Prepare bows and wind magic: the skirmish contains a Rukh and a pack of Vouivre, all fliers.",
                  "Defeat Unmoving Wings and clear the beast skirmish, using effective damage rather than a generic frontline-only team.",
                  "Return to the Idyian Merchant in Dagsion and claim 4,000 Gold and 100 Renown.",
                  "Confirm Idyia access and its later exploration/Paralogue benefits before returning to the story.",
                ],
              }),
            ],
            power:
              "Cai → Ornius Rider, Peter → Hunter, Tialla → Diviner, Guzran frontline, and Noctula physical/dodge form the core. Carriages are the biggest account-wide efficiency unlock.",
          },
          {
            story: "Cai Ch. 9–12: Mystery at Aurora’s Temple → Just One Wish",
            summary:
              "Use the short windows carefully and finish Cai’s Paralogue set and Renown 10 class request before the final battle.",
            objectives: [
              "Ch. 9 — Mystery at Aurora’s Temple: only 32 turns are available and Ultand is unavailable. Obtain the Star Spear and use Aurora’s Heal, Recover, Fortify, and Warp support.",
              "In Zenzele’s fog, remain grouped and expect attacks from several directions rather than sending a lone unit after objectives.",
              "Ch. 10 — Three Paralogues become available. In Theodora’s semifinal, lure her away from bonus tiles and take the field Hammer and Levin Sword.",
              "At Renown 10, accept White-Maned Demon’s Request from Bertrand in the Arena Underground. Clear Galen Fort Ruins and return for Troubadour and an Advanced License.",
              "Ch. 11 — Accept Orchel’s Paralogue during Oct. 18–20; this is Cai’s tightest window. Handle it before the effective Oct. 21 deadline.",
              "In the sewer battle, use patterned tiles and lure enemies off the southeastern +40 Avoid tile rather than attacking into its bonus.",
              "Clear Friendly Match, Secret of the Vanished Carriage, and Golden Secret within their own windows before the final chapter.",
              "Ch. 12 — Just One Wish: defeat Bertrand and Castor. Drop their barrier by hitting both switches or by having Cai defeat Castor.",
              "Use Kalla’s Movement blessing and Physic for the final push, then verify all Cai Paralogue and recruit clears before Part II.",
            ],
            detour: {
              title: "Take a break: Cai’s four Paralogues and the Renown 10 Troubadour request",
              when: "At Chapter 10’s Paralogue opening, with Orchel’s Oct. 18–20 acceptance treated as the hard stop.",
              why: "Cai’s short late windows combine recruit/item rewards with Troubadour and an Advanced License. Orchel’s Paralogue is the easiest to lose.",
              returnWhen: "Bertrand, Talimun, Anna, and Orchel’s Paralogues plus White-Maned Demon’s Request are complete, and the Chapter 11 sewer/Chapter 12 barrier plans are ready. Optional Content 4 contains the standalone cards.",
            },
            sideQuests: [
              bertrandParalogue(
                "Gabriel in Arena Square on Cai’s route, Sept. 17–25.",
                "Defeat four giants before Peppe’s group by Sept. 25.",
              ),
              talimunParalogue(
                "Talimun near the Port on Cai’s route, Sept. 17–22 or Oct. 1–10; deadline Oct. 12.",
                "Intercept the cargo thieves by Oct. 12.",
              ),
              annaParalogue(
                "Anna at Dagsion Summit on Cai’s route, Sept. 24–Oct. 5.",
                "Use the final ore stun and defeat the giant by Oct. 5.",
              ),
              orchelParalogue(
                "Orchel in Lower Temple Row on Cai’s route, Oct. 18–20 only; effective deadline Oct. 21.",
                "Accept by Oct. 20, hit both switches together, and finish by Oct. 21.",
              ),
              makeSideQuest({
                name: "White-Maned Demon’s Request — Bertrand",
                start:
                  "Bertrand in the Arena Underground on Cai’s route at Renown 10; available from Chapter 7 onward.",
                finish:
                  "Clear Galen Fort Ruins and report to Bertrand before the route ends.",
                reward: "Troubadour and an Advanced License",
                timed: true,
                steps: [
                  "Reach Renown 10 and speak to Bertrand in the Arena Underground to accept White-Maned Demon’s Request.",
                  "Prepare a physical tank for a brigand skirmish containing axe and bow enemies, with healing for the bait unit.",
                  "Travel to Galen Fort Ruins east of Dagsion. If Urka Posthouse is unlocked, use a carriage to shorten the trip.",
                  "Defeat the thieves, using the physical tank to draw the axe/bow group instead of spreading the party into every attack range.",
                  "Return to Bertrand and turn in the request to receive Troubadour and an Advanced License.",
                  "Use the license on a unit suited to the mounted magic/spellsong role and return to the story.",
                ],
              }),
            ],
            power:
              "Troubadour, Advanced License, Kalla support, carriages, and Cai’s Paralogue recruits complete the route’s contribution to the combined army.",
          },
          {
            story: "Part II: War → Part III: Salvation",
            summary:
              "Now combine the routes. Play Part II for training control, then re-recruit and merge the combined army for Salvation.",
            objectives: [
              "Enter Part II only after the four Part I paths and their fixed Paralogues are complete. Play all six War chapters for control over training rather than relying on auto-prepared units.",
              "War 1 — The Battle of Klytius Plains: re-establish a balanced core and review carried weapon experience and classes before deployment.",
              "War 2 — Showdown at Agris Stronghold: defeat Creek on the battlefield if My Late Sister’s Accessory was completed, setting up his recruitment.",
              "War 3 — Beyond the Salt Road: keep Aswan and Tahonia alive for automatic Salvation Section 5 recruitment. Have Creek land the finishing blow on Nathan.",
              "War 4 — The Storming of Dagsion/Alcineus Span: bring anti-armor and anti-flier answers and protect units whose later recruitment depends on survival.",
              "War 5–6 — Divine Emperor Dagda and The Underworld Incarnate: finish the War Arc, including Flight from Dagsion. Then use the Drifting Reliquary and Salvation systems selectively.",
              "Salvation 1–2 — Begin with Battle vs. Dagda, then True Strength vs. Breza. In Section 2, speak to and recruit the Part I characters again; Orchel, Talimun, Anatolia, and Bertrand require their Paralogues.",
              "Salvation 3–5 — In The Inheritors, speak to Creek and Nathan again. Clear Baozi/Hanno, then Drake/Cohen/Mahadu while keeping Klapka alive in the Mahadu battle.",
              "Salvation 6 — Use targeted Merge Causality, Boons of Salvation, and Divine classes before Showdown vs. Lyrah, Balor’s Last Stand, and Malice’s End. Eshmel’s level-5 support determines the eligible ending partner.",
            ],
            detour: {
              title: "Take a break: re-recruit, merge, and assign Divine power",
              when: "Before Part II for the Creek/Nathan check, at Salvation Section 2 for re-recruitment, and before the final Section 6 encounters.",
              why: "Part I recruits are not automatically in the final army. Targeted merges, Boons, and Divine assignments turn four routes of preparation into a stronger combined force.",
              returnWhen: "Creek/Nathan and all Part I recruits are secured, survivor conditions are met, the deployed core is merged and equipped, and Divine assignments are complete. Optional Content 5 is the standalone endgame directory.",
            },
            sideQuests: [
              makeSideQuest({
                name: "Creek and Nathan — Part II follow-through",
                start:
                  "Part II War Chapter 2 if My Late Sister’s Accessory was completed on Dietrich or Leda’s Part I path.",
                finish:
                  "Defeat Creek in War 2 and have Creek finish Nathan in War 3; speak to both again in Salvation Section 3.",
                reward: "Creek and Nathan’s later recruitment chain",
                timed: true,
                steps: [
                  "Before Part II, confirm My Late Sister’s Accessory was completed. If it was not, Creek and Nathan cannot be recovered through ordinary Part II recruitment.",
                  "In War Chapter 2, defeat Creek on the battlefield so the recruitment chain can advance.",
                  "In War Chapter 3, preserve the battlefield setup and have Creek land the finishing blow on Nathan.",
                  "Keep Aswan and Tahonia alive in the same chapter so their separate automatic Salvation recruitment is not lost.",
                  "In Salvation Section 3, speak to Creek and Nathan again and complete their recruitment prompts.",
                  "Confirm both are in the combined army before moving on to the later Salvation sections.",
                ],
              }),
              makeSideQuest({
                name: "Part III re-recruitment",
                start:
                  "Salvation Section 2’s True Strength sequence after the four Part I routes.",
                finish:
                  "Speak to and recruit every desired Part I character again before leaving Section 2.",
                reward: "A combined army built from the prepared Part I versions",
                timed: true,
                steps: [
                  "Review the Part I roster and list the characters who must be recruited again; do not assume they carried over automatically.",
                  "Speak to each desired Part I character in Salvation Section 2 and complete the recruitment interaction.",
                  "Confirm Paralogue-dependent availability for Orchel, Talimun, Anatolia, and Bertrand. Their Part I Paralogues are required setup.",
                  "Check Cai-route and other route-specific recruit requirements before finalizing the combined roster.",
                  "Review carried weapon experience and class options so the newly recruited versions are deployed appropriately.",
                  "Leave Section 2 only after the core army and the Paralogue-dependent recruits are confirmed.",
                ],
              }),
              makeSideQuest({
                name: "Merge Causality",
                start:
                  "Part III’s Merge Causality system after the Part I characters have been re-recruited.",
                finish:
                  "Merge the units who will actually deploy before Salvation Section 6.",
                reward: "Better combined stats and abilities on the final core",
                steps: [
                  "Review Notable Deeds and the available Karma Shard budget before committing to merges.",
                  "Select the core units who will actually be deployed rather than merging the entire roster.",
                  "Compare the recruited versions of each selected character, including stats, abilities, weapon experience, and class access.",
                  "Use Merge Causality to take the better stats and abilities from those versions; do not assume every stat is simply added.",
                  "Confirm the merged unit’s equipped abilities and class before leaving the system.",
                  "Stop when the deployed core is merged and equipped; old-map replays for marginal gains are optional.",
                ],
              }),
              makeSideQuest({
                name: "Boons of Salvation",
                start:
                  "Part III’s Boons of Salvation, funded by Karma Shards from Notable Deeds.",
                finish:
                  "Spend on the final deployment before low-value Drifting Reliquary withdrawals.",
                reward: "Targeted final-army power and useful Salvation resources",
                steps: [
                  "Review the Notable Deeds that supply Karma Shards and the current shard balance.",
                  "Identify which final-army roles need a Boon rather than spending on units who will not deploy.",
                  "Purchase the Boons of Salvation that support those roles and confirm the resulting bonuses.",
                  "Use the Drifting Reliquary only for targeted item retrieval that the final team actually needs.",
                  "Keep enough resources for planned merges and Divine preparation, then return to the story.",
                ],
              }),
              makeSideQuest({
                name: "Keys of Diadem",
                start:
                  "Part III’s Divine-class preparation after reviewing the available Keys and special license items.",
                finish:
                  "Allocate the available Keys before Salvation Section 6.",
                reward: "A valid one-unit-per-class Divine assignment plan",
                timed: true,
                steps: [
                  "Inventory the available Keys of Diadem and special Divine license items.",
                  "Review the final team’s roles and choose one candidate for each available Divine class rather than assigning by raw stats alone.",
                  "Check the candidate’s weapon experience and inherited abilities before spending a Key.",
                  "Reserve each Key for its chosen unit and respect the one-unit-per-Divine-class restriction.",
                  "Confirm the allocation leaves the rest of the final deployment covered, then proceed to certification.",
                ],
              }),
              makeSideQuest({
                name: "Divine Licenses",
                start:
                  "The Part III Divine certification system after Keys of Diadem and special license items are allocated.",
                finish:
                  "Certify and equip the chosen units before Salvation Section 6.",
                reward: "Divine-class power on the final deployment",
                timed: true,
                steps: [
                  "Bring each selected unit to the Divine certification process with the required Key and special license item.",
                  "Check weapon experience and inherited abilities one more time so the Divine class fits the unit’s role.",
                  "Certify one unit per Divine class and confirm the assignment.",
                  "Equip the resulting Combat Arts and abilities for the Section 6 encounter order.",
                  "Return to the final battles when the Divine assignments are complete and the core is equipped.",
                ],
              }),
            ],
            power:
              "The combined army is now stronger than any auto-prepared version. Recruit, merge, and equip the deployed core; remaining class mastery can wait for replay or cleanup.",
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "About generic subquests",
        body: "Fortune’s Weave also generates bulletin-board/subquest content semi-randomly, and there is no verified universal list that behaves identically for every save. This route lists every fixed Paralogue and named route activity; for generated requests, check the requester, expiry, and reward before spending turns.",
      },
      {
        type: "table",
        title: "Missable timeline: when content disappears",
        columns: ["Content", "No longer available / safe cutoff", "Consequence"],
        rows: [
          [
            "Friendly Match with Brigid’s King — Dietrich",
            "September 17 in Dietrich Chapter 9 only.",
            "The Paralogue and its Bertrand/Part III setup are lost on that route unless recovered through replay/another route.",
          ],
          [
            "Orchel’s Regret — Cai",
            "Accept Oct. 18–20; effective deadline Oct. 21.",
            "Orchel’s Paralogue and later recruitment setup are lost on that route.",
          ],
          [
            "Sealed-Off Past and late Paralogues — Theodora",
            "Treat Oct. 24 as the practical cutoff, even if a UI date appears later.",
            "The Paralogue and associated later availability are lost on that route.",
          ],
          [
            "Kalla’s Bow",
            "Leda Chapter 10, before finishing Leda’s Part I.",
            "The unmarked Kalla trial and bow cannot be completed later in that Part I route.",
          ],
          [
            "My Late Sister’s Accessory / Creek and Nathan",
            "Complete Creek’s request on Dietrich or Leda’s Part I path before Part II.",
            "Creek and consequently Nathan can be lost from the Part II recruitment chain.",
          ],
          [
            "Timed route activities and generic subquests",
            "Their listed calendar expiry or when the Free Time window ends; the clock does not expire for non-turn actions.",
            "The request/reward disappears even if it was not labeled a Paralogue.",
          ],
          [
            "Aswan and Tahonia",
            "Keep both alive during War Chapter 3.",
            "Their automatic Salvation Section 5 recruitment is lost.",
          ],
          [
            "Klapka",
            "Keep him alive during the Salvation Battle vs. Mahadu.",
            "His later recruitment is lost.",
          ],
          [
            "Part I recruits in Salvation",
            "Speak to and recruit them again in Section 2; Paralogue-dependent characters also need their Part I Paralogue.",
            "They are not automatically in the final army merely because they joined in Part I.",
          ],
        ],
      },
      {
        type: "links",
        title: "Integrated-route references",
        items: [
          {
            label: "RPG Site — Leda route",
            url: "https://www.rpgsite.net/guide/21210-fire-emblem-fortunes-weave-part-i-ledas-path-walkthrough",
          },
          {
            label: "RPG Site — Dietrich route",
            url: "https://www.rpgsite.net/guide/21212-fire-emblem-fortunes-weave-part-i-dietrichs-path-walkthrough",
          },
          {
            label: "RPG Site — Theodora route",
            url: "https://www.rpgsite.net/guide/21211-fire-emblem-fortunes-weave-part-i-theodoras-path-walkthrough",
          },
          {
            label: "RPG Site — Cai route",
            url: "https://www.rpgsite.net/guide/21213-fire-emblem-fortunes-weave-part-i-cais-path-walkthrough",
          },
          {
            label: "Game8 — Paralogue calendar",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624240",
          },
          {
            label: "RPG Site — Paralogue access and tactics",
            url: "https://www.rpgsite.net/guide/21387-fire-emblem-fortunes-weave-paralogues-how-to-access-all-paralogue-battles-where-to-find-them",
          },
          {
            label: "RPG Site — Recruitment requirements",
            url: "https://www.rpgsite.net/guide/21391-fire-emblem-fortunes-weave-recruitment-guide-all-characters-in-game-how-to-recruit-them",
          },
          {
            label: "Game8 — Great Dancer’s Successor",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/625697",
          },
          {
            label: "Game8 — My Late Sister’s Accessory",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/624679",
          },
          {
            label: "Game8 — The Artisans of Megaira",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/625377",
          },
          {
            label: "Game8 — Send Supplies: Ladon Loach",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/625271",
          },
          {
            label: "Game8 — White-Maned Demon’s Request",
            url: "https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/626035",
          },
        ],
      },
    ],
  },
];

const feFullRoute = fireEmblemIntegratedBase[0];
const feItinerary = feFullRoute.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);
const feMissableTimeline = feFullRoute.blocks.find(
  (block) =>
    block.type === "table" &&
    block.title?.startsWith("Missable timeline") === true,
);
const feIntegratedLinks = feFullRoute.blocks.find(
  (block) => block.type === "links",
);

if (!feItinerary || !feMissableTimeline) {
  throw new Error("The integrated Fortune’s Weave route is incomplete.");
}

const feItineraryBlock = feItinerary;
const gameGuidePath = "/game/fire-emblem-fortunes-weave";

interface OptionalContentSpec {
  number: number;
  id: string;
  navLabel: string;
  title: string;
  summary: string;
  storySectionId: string;
  storyLabel: string;
  stageIndexes: number[];
}

const optionalContentSpecs: OptionalContentSpec[] = [
  {
    number: 1,
    id: "fe-optional-leda",
    navLabel: "Optional 1 · Leda",
    title: "Optional Content 1 — Leda Paralogues, recruits, and class power",
    summary:
      "A story-break directory for Leda: performances, Catania, the desert/Dancer route, Creek’s request, Kalla’s Bow, every available Paralogue, and the drink-class chain.",
    storySectionId: "fe-leda-integrated",
    storyLabel: "Leda’s story",
    stageIndexes: [0, 1, 2, 3, 4],
  },
  {
    number: 2,
    id: "fe-optional-dietrich",
    navLabel: "Optional 2 · Dietrich",
    title: "Optional Content 2 — Dietrich Paralogues, Combat Arts, and Dread Warriors",
    summary:
      "A story-break directory for Dietrich: Combat Art upgrades, Dread Warrior classes, recruitment, and all eight Paralogues available on his route.",
    storySectionId: "fe-dietrich-integrated",
    storyLabel: "Dietrich’s story",
    stageIndexes: [5, 6, 7],
  },
  {
    number: 3,
    id: "fe-optional-theodora",
    navLabel: "Optional 3 · Theodora",
    title: "Optional Content 3 — Theodora Paralogues, battalions, and sea requests",
    summary:
      "A story-break directory for Theodora: the exhibition, Megaira licenses, Send Supplies, fixed Paralogues, and the Trafalgar ship decision.",
    storySectionId: "fe-theodora-integrated",
    storyLabel: "Theodora’s story",
    stageIndexes: [8, 9],
  },
  {
    number: 4,
    id: "fe-optional-cai",
    navLabel: "Optional 4 · Cai",
    title: "Optional Content 4 — Cai Paralogues, recruits, mounts, and carriages",
    summary:
      "A story-break directory for Cai: recruitment, Artisans of Megaira, Idyia, Aurora’s Renown 8 request, all four Paralogues, and Bertrand’s Renown 10 class request.",
    storySectionId: "fe-cai-integrated",
    storyLabel: "Cai’s story",
    stageIndexes: [10, 11],
  },
  {
    number: 5,
    id: "fe-optional-endgame",
    navLabel: "Optional 5 · Endgame",
    title: "Optional Content 5 — War and Salvation recruitment and power",
    summary:
      "A story-break directory for Parts II and III: Creek and Nathan, Part III re-recruitment, Merge Causality, Boons, and Divine-class assignments.",
    storySectionId: "fe-war-integrated",
    storyLabel: "War & Salvation story",
    stageIndexes: [12],
  },
];

const feStoryItineraryBlock = withOptionalSectionLinks(
  feItineraryBlock,
  optionalContentSpecs,
);

function sideQuestToBlock(
  sideQuest: SideQuestWalkthrough,
  id: string,
): GuideBlock {
  return {
    type: "quest",
    id,
    title: sideQuest.name,
    questType: "side",
    timed: sideQuest.timed,
    start: sideQuest.start,
    timing: sideQuest.finish,
    reward: sideQuest.reward,
    steps: sideQuest.steps,
    choices: sideQuest.choices,
    tips: sideQuest.tips,
  };
}

function makeOptionalSection(spec: OptionalContentSpec): GuideSection {
  const stages = spec.stageIndexes.map(
    (index) => feItineraryBlock.stages[index],
  );
  const blocks: GuideBlock[] = [
    {
      type: "callout",
      tone: "info",
      title: `Optional Content ${spec.number} — leave the story only when ready`,
      body: `This is the standalone optional-content directory for ${spec.storyLabel}. Story-only readers can skip it and continue the main walkthrough. Completionists should use the linked story section’s detour timing, finish the desired cards here, and then follow that stage’s Return to the story instruction.`,
    },
    {
      type: "links",
      title: "Return to the main story",
      items: [
        {
          label: `Return to ${spec.storyLabel}`,
          url: `${gameGuidePath}/${spec.storySectionId}`,
        },
        {
          label: "Open the full-route optional-content directory",
          url: `${gameGuidePath}/fe-integrated-route`,
        },
      ],
    },
    {
      type: "table",
      title: "When to take each story break",
      columns: ["Story stop", "Leave the story", "Return when"],
      rows: stages.map((stage) => [
        stage.story,
        stage.detour.when,
        stage.detour.returnWhen,
      ]),
    },
  ];

  stages.forEach((stage, stageOffset) => {
    blocks.push({
      type: "prose",
      title: stage.story,
      body: [
        `Break from the story: ${stage.detour.when}`,
        `Why take this break: ${stage.detour.why}`,
        `Return to the story: ${stage.detour.returnWhen}`,
      ],
    });
    (stage.sideQuests ?? []).forEach((sideQuest, questIndex) => {
      blocks.push(
        sideQuestToBlock(
          sideQuest,
          `${spec.id}-${spec.stageIndexes[stageOffset]}-${questIndex}`,
        ),
      );
    });
  });

  return {
    id: spec.id,
    navLabel: spec.navLabel,
    kicker: "Optional content · story breaks",
    title: spec.title,
    summary: spec.summary,
    icon: "gem",
    blocks,
  };
}

function makeFESection(
  id: string,
  navLabel: string,
  kicker: string,
  title: string,
  summary: string,
  stageIndexes: number[],
  notes: string[][],
  optionalContent?: OptionalContentSpec,
): GuideSection {
  const blocks: GuideBlock[] = [];
  if (optionalContent) {
    blocks.push({
      type: "links",
      title: "Take a break from the story",
      items: [
        {
          label: `Go to Optional Content ${optionalContent.number} — ${optionalContent.storyLabel}`,
          url: `${gameGuidePath}/${optionalContent.id}`,
        },
        {
          label: "Open the full-route optional-content directory",
          url: `${gameGuidePath}/fe-integrated-route`,
        },
      ],
    });
  }
  blocks.push(
    {
      ...feStoryItineraryBlock,
      type: "itinerary" as const,
      id: `${id}-itinerary`,
      title: `${title} — story and side content`,
      stages: stageIndexes.map((index) => feStoryItineraryBlock.stages[index]),
    },
    {
      type: "table",
      title: "Notable regional finds",
      columns: ["Find", "Where / how to get it", "Why it matters"],
      rows: notes,
    },
  );

  return {
    id,
    navLabel,
    kicker,
    title,
    summary,
    icon: "map",
    blocks,
  };
}

const feLedaSection = makeFESection(
  "fe-leda-integrated",
  "Leda’s path",
  "Part I · Eagle Obelisk",
  "Leda: performances, Dancer, and Kalla’s Bow",
  "The powergaming opener: use performances/drinks for Renown and build a support-backed infantry core.",
  [1, 2, 3, 4],
  [
    [
      "Coris Mine",
      "Leda Chapter 2",
      "Mini Bow chest, Vulnerary, Archer’s Ring, Large Coin, and Lakshashi’s Iron Fan from Balboa",
    ],
    [
      "Baina Oasis",
      "Leda Chapter 9 desert exploration",
      "Hingosh for Great Dancer’s Successor and the Dancer path",
    ],
    [
      "Kalla’s Main Temple",
      "Leda Chapter 10",
      "Unmarked level-30 Trial Clash for Kalla’s Bow",
    ],
    [
      "Wonder Leaves",
      "Benetnasch during Leda’s route",
      "Drink chain that unlocks Ranger and Troubadour",
    ],
    [
      "Martila/Guillermo encounter",
      "Leda Chapter 11",
      "Major difficulty spike; Song of Icewater and Guillermo-first tactics",
    ],
  ],
  optionalContentSpecs[0],
);

const feDietrichSection = makeFESection(
  "fe-dietrich-integrated",
  "Dietrich’s path",
  "Part I · Lion Obelisk",
  "Dietrich: Combat Arts and Dread Warriors",
  "Use Answerer’s Cry, Combat Art teaching, Dread Warriors, and the one-day Bertrand Paralogue for player-phase power.",
  [5, 6, 7],
  [
    [
      "Heretics’ Cave",
      "Dietrich Chapter 3",
      "Dew of Protection, Vulnerary, and dungeon chest practice",
    ],
    [
      "Shadowy Cave",
      "Dietrich Chapter 5",
      "Coin, Killing Edge, both magic manuals, and another Coin",
    ],
    [
      "Uncharted Isle",
      "Before the Cetus hunt in Chapter 8",
      "Clear it before Answerer’s Cry; Grasitha reward follows Cetus",
    ],
    [
      "Southern Passage",
      "Dietrich Chapter 9",
      "Salamander and Archive Z",
    ],
    [
      "Kunlun",
      "Dietrich Chapter 9",
      "Sandstorm map; stay grouped while moving north",
    ],
  ],
  optionalContentSpecs[1],
);

const feTheodoraSection = makeFESection(
  "fe-theodora-integrated",
  "Theodora’s path",
  "Part I · Wolf Obelisk",
  "Theodora: battalions, sea travel, and Trafalgar",
  "Use the exhibition, Megaira licenses, Send Supplies, and the Trafalgar decision to accelerate the army.",
  [8, 9],
  [
    [
      "Exhibition vs. Bertrand",
      "April 6, 18:00 in Chapter 6",
      "Only damage him enough; missing it is a calendar mistake",
    ],
    [
      "Megaira",
      "Reachable through Theodora’s sea travel",
      "Advanced Licenses before Dagsion stocks them",
    ],
    [
      "Wandering Wood",
      "Chapter 8",
      "Butterfly sequence 1-3-2-1-3 and the route to Tritopater Corridor",
    ],
    [
      "Southern/Northern Passage",
      "Chapter 9",
      "Salamander/Archive Z and Dew of Peace",
    ],
    [
      "Fort Zanbar",
      "Chapter 12",
      "Dismount before stairs, bring bows for flier reinforcements, and use artillery",
    ],
  ],
  optionalContentSpecs[2],
);

const feCaiSection = makeFESection(
  "fe-cai-integrated",
  "Cai’s path",
  "Part I · Fox Obelisk",
  "Cai: mounts, farming, and carriages",
  "The final route in this powergaming order, supplying carriages, mounts, and recruits for the combined army.",
  [10, 11],
  [
    [
      "Niraga Mine",
      "Cai Chapter 3",
      "White Magic Manual, Miracle Gem, two Coins, and the Goliath objective",
    ],
    [
      "Temple of Balor",
      "After Har Hali in Chapter 6",
      "Lashing Rapture and Elixir",
    ],
    [
      "Idyia",
      "Unlocked through Beasts Blocking the Path Home",
      "Route/exploration support and later Paralogue access",
    ],
    [
      "Zenzele fog map",
      "Cai Chapter 9",
      "Credna’s visibility blessing and grouped movement are valuable",
    ],
    [
      "Orchel’s Paralogue",
      "Cai Chapter 11, Oct. 18–20",
      "The tightest Cai window; activate both switches for the Onager shot",
    ],
  ],
  optionalContentSpecs[3],
);

const feWarSection = makeFESection(
  "fe-war-integrated",
  "War & Salvation",
  "Parts II and III",
  "Combine the routes and finish the army",
  "Play Part II for control, then merge and recruit the combined army for Salvation.",
  [12],
  [
    [
      "Drifting Reliquary",
      "After the War Arc",
      "Spend Karma Shards on targeted item retrieval for Salvation",
    ],
    [
      "Merge Causality",
      "Part III",
      "Combine recruited versions for better stats/abilities rather than simple stat addition",
    ],
    [
      "Divine Licenses and Keys of Diadem",
      "Part III",
      "One unit per Divine class; assign based on final team needs",
    ],
    [
      "Battle vs. Mahadu",
      "Salvation Section 5",
      "Keep Klapka alive for later recruitment",
    ],
  ],
  optionalContentSpecs[4],
);

const optionalSections = optionalContentSpecs.map(makeOptionalSection);
const optionalSectionById = new Map(
  optionalSections.map((section) => [section.id, section]),
);

function getOptionalSection(index: number): GuideSection {
  const section = optionalSectionById.get(optionalContentSpecs[index].id);
  if (!section) {
    throw new Error("The Fortune’s Weave optional-content directory is incomplete.");
  }
  return section;
}

const optionalDirectoryLinks: GuideBlock = {
  type: "links",
  title: "Story and optional-content directory",
  items: [
    {
      label: "Stay on the main story — Full route",
      url: `${gameGuidePath}/fe-integrated-route`,
    },
    ...optionalContentSpecs.map((spec) => ({
      label: `Go to Optional Content ${spec.number} — ${spec.storyLabel}`,
      url: `${gameGuidePath}/${spec.id}`,
    })),
  ],
};

const routeFaqBlock: GuideBlock = {
  type: "faq",
  title: "How to use this story-break FAQ",
  items: [
    {
      question: "I only want the main story. What should I skip?",
      answer:
        "Follow each stage’s ordered story objectives and ignore its optional-content link and side-quest cards. The optional sections repeat those side quests in a separate directory so story-only readers do not need to clear them.",
    },
    {
      question: "When should I stop for Paralogues, recruits, or class power?",
      answer:
        "Stop at the stage’s marked Take a break from the story point. Its Leave the story here text gives the chapter/date, and its optional-content link opens the matching standalone directory.",
    },
    {
      question: "How do I get back to the story?",
      answer:
        "Use the stage’s Return to the story instruction. It lists the exact unlocks, Paralogue clears, and recruitment checks to finish before resuming the next ordered story objective.",
    },
    {
      question: "Why do the optional sections repeat the side-quest cards?",
      answer:
        "The full route keeps the detailed cards at the moment they are useful. The optional sections are a second reading mode: a standalone directory for completionists who want to finish side content without rereading the story battles.",
    },
    {
      question: "What if I miss a Paralogue window?",
      answer:
        "Use chapter replay or another route as a fallback, not as the schedule. Replay rolls back later progress from that point, and some characters’ Part III availability depends on completing the relevant Part I Paralogue.",
    },
  ],
};

export const fireEmblemIntegratedSections: GuideSection[] = [
  {
    ...feFullRoute,
    navLabel: "Full route",
    kicker: "Complete integrated route",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Two ways to use the same walkthrough",
        body: "Read this page straight through for the complete Leda-first campaign, or use the route sections below to jump to a specific lord. Story objectives stay on the main route; full Paralogue, recruit, and class walkthroughs live in the numbered Optional Content sections.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "How the story-break FAQ works",
        body: "Each stage first walks through the main story in order. At the marked break, stop and use the optional-content directory only if you want the Paralogues, recruits, and class power; then follow the stage’s Return to the story instruction. Story-only readers can ignore that directory and continue with the next objective.",
      },
      optionalDirectoryLinks,
      routeFaqBlock,
      ...feFullRoute.blocks.map((block) =>
        block.type === "itinerary" ? feStoryItineraryBlock : block,
      ),
    ],
  },
  makeFESection(
    "fe-prologue",
    "Prologue",
    "Opening",
    "Prologue and systems",
    "Create Eshmel, learn Matches/Clashes, and set the Leda-first powergaming order before Part I.",
    [0],
    [
      [
        "Pale Raven’s Perch",
        "Free Time hub",
        "Route switching, Foresight, and the weekly preparation routine",
      ],
      [
        "Arena and shrine",
        "Free Time facilities",
        "Class-exam readiness, Support, and efficient weekly progression",
      ],
      [
        "Hightown Exam Proctor",
        "Dagsion/Free Time",
        "Specialty and Advanced Certification Exams",
      ],
    ],
  ),
  feLedaSection,
  getOptionalSection(0),
  feDietrichSection,
  getOptionalSection(1),
  feTheodoraSection,
  getOptionalSection(2),
  feCaiSection,
  getOptionalSection(3),
  feWarSection,
  getOptionalSection(4),
  {
    id: "fe-missables",
    navLabel: "Missable timeline",
    kicker: "Reference",
    title: "When every missable disappears",
    summary:
      "Use this as a quick deadline check while following either the full route or the individual lord sections.",
    icon: "flag",
    blocks: [
      feMissableTimeline,
      ...(feIntegratedLinks ? [feIntegratedLinks] : []),
    ],
  },
];