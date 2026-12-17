import type {
  GuideBlock,
  GuideSection,
  SideQuestWalkthrough,
} from "../types";
import {
  makeOptionalDirectoryLinks,
  makeOptionalGuideSection,
  withOptionalSectionLinks,
  type OptionalContentSpec,
} from "./optional-content";
import { vernworthWalkthroughSections } from "./walkthrough-vernworth";
import { battahlWalkthroughSections } from "./walkthrough-battahl";
import { endgameWalkthroughSections } from "./walkthrough-endgame";
import { dd2TreasuresByStage } from "./dd2-treasure-data";
import { dd2TreasureRouteSection } from "./dd2-treasure-route";

type QuestBlock = Extract<GuideBlock, { type: "quest" }>;

const detailedQuestBlocks = new Map<string, QuestBlock>();
for (const section of [
  ...vernworthWalkthroughSections,
  ...battahlWalkthroughSections,
  ...endgameWalkthroughSections,
]) {
  for (const block of section.blocks) {
    if (block.type === "quest") detailedQuestBlocks.set(block.id, block);
  }
}

/** Reuse the established detailed walkthroughs instead of maintaining two
 * conflicting versions of the same quest. Overrides are used for route-specific
 * names, deadlines, and steps that must fit the story-stop format. */
function fromDetailedQuest(
  id: string,
  overrides: Partial<SideQuestWalkthrough> = {},
): SideQuestWalkthrough {
  const block = detailedQuestBlocks.get(id);
  if (!block) throw new Error(`Missing detailed Dragon’s Dogma 2 quest: ${id}`);
  return {
    name: block.title,
    start: block.start,
    finish: block.timing,
    reward: block.reward,
    steps: block.steps,
    choices: block.choices,
    tips: block.tips,
    timed: block.timed,
    ...overrides,
  };
}

function quest(
  id: string,
  name: string,
  overrides: Partial<SideQuestWalkthrough> = {},
): SideQuestWalkthrough {
  return fromDetailedQuest(id, { name, ...overrides });
}

const dd2IntegratedBase: GuideSection[] = [
  {
    id: "dd2-integrated-route",
    navLabel: "Integrated route",
    kicker: "Story + side quests + power",
    title: "A story route with optional power stops",
    summary:
      "Follow the eight stages in order. The numbered detours explain which rewards to aim for and when to come back. Finish active rescues before resting or traveling. Suggested cleanup points leave room for error and may be earlier than a quest’s last possible day.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "dd2-main-itinerary",
        title: "Borderwatch to the Unmoored World",
        stages: [
          {
            story: "Prologue → Tale’s Beginning → In Dragon’s Wake",
            timed: ["Ordeals of a New Recruit", "Brothers Brave and Timid"],
            summary:
              "Create the Arisen and a main pawn. Mark the exact spot where you pick up your first Seeker’s Token in this playthrough. A later Sphinx riddle sends you back there on a timer.",
            objectives: [
              "In Gaoled Awakening, follow Fiska, speak to Rook, carry a boulder back to the marked placement area, take a weapon, and survive the gorgon encounter. Jump at the cliff to finish the escape.",
              "Follow Justinn to Borderwatch for Tale’s Beginning. Create a Mage main pawn for reliable healing, hire one frontline pawn and one ranged or elemental pawn, then sleep at the inn when the guard stops you leaving.",
              "Leave by Borderwatch’s southern gate and go straight to Accardo’s harpy fight for Ordeals of a New Recruit. Return to Phill before doing any shopping or exploration.",
              "Enter Melve, follow the priority markers into the ruins, and attack the dragon during the flashback until it takes your heart. Wake in Ulrika’s house, speak to Lennart at Tristan’s Inn, then find Gregor and Dahlia near the entrance.",
              "Activate Melve’s Portcrystal on updated versions. Before leaving with Gregor, look for Ian near the inn and rescue Norbert if offered. Revisit Melve for errands whose NPCs have yet to appear.",
              "Accompany Gregor’s company toward Vernworth. At the rock-blocked river, reveal the Cyclops, break the upstream obstruction to release the water, and keep Gregor’s soldiers alive while damaging the eye and legs.",
              "Reach Vernworth and answer Captain Brant’s questions. The next stage covers his nighttime briefing and the travel item it unlocks.",
            ],
            detour: {
              title: "Early rescues and the first step toward Lifetaker",
              when:
                "After reaching Melve in In Dragon’s Wake, before you leave with Gregor’s company. The Beren follow-up is finished on the Vernworth side of the trip.",
              why:
                "The Ring of Exultation and Homespun Cloak are useful early rewards. Starting Beren’s and Trysha’s requests here lets you gather the missing pieces on later trips.",
              returnWhen:
                "Finish active rescues before setting out with Gregor. You need Humphrey in Vernworth to advance Claw Them Into Shape. Return to Beren after recruiting him, then revisit Moonglow Garden for Beren’s Final Lesson and Lifetaker.",
            },
            sideQuests: [
              {
                name: "The Provisioner’s Plight",
                start: "Geoffrey in Borderwatch’s central camp.",
                finish: "Deliver 3 Harspuds and 2 Salubrious Draughts to Markus, then report to Geoffrey. No hard timer; clear it before A New Godsway.",
                reward: "400 XP, 900 gold, Waking Powder, Dried Fruit, and crafting practice",
                steps: [
                  "Accept Geoffrey’s supply request and carry his note north out of Borderwatch to Markus on the high ground.",
                  "Gather three Harspuds in the marked northern supply area, or buy them if you want to save time.",
                  "Craft two Salubrious Draughts from Greenwarish and Apple, checking your pawns’ inventories before gathering more ingredients.",
                  "Deliver the Harspuds and draughts to Markus and collect the Waking Powder.",
                  "Return to Geoffrey in the central camp and report completion for the gold and Dried Fruit.",
                ],
                tips: [
                  "Crafting the supplies teaches the combining system; buying them is faster but costs more than the immediate reward.",
                ],
              },
              {
                name: "Ordeals of a New Recruit",
                start: "Phill at Borderwatch’s southern gate after the first night.",
                finish: "Immediately. Rescue Accardo from harpies south of the outpost before returning to Phill.",
                reward: "400 XP, 100 gold and Lantern Oil in the original release",
                timed: true,
                steps: [
                  "Accept Phill’s alarm at the southern gate and run straight south down the main road without clearing roadside camps.",
                  "Find Accardo under attack by a flock of harpies.",
                  "Ground or kill the harpies quickly with bow fire or offensive magic, letting Accardo and nearby allies join once combat starts.",
                  "Confirm Accardo is safe, then return to Borderwatch and report to Phill for the Lantern Oil.",
                ],
                tips: [
                  "Run straight to the fight once Phill asks for help. Leave roadside loot for the return trip.",
                ],
              },
              {
                name: "Claw Them Into Shape",
                start: "Beren at Moonglow Garden, west/southwest of Borderwatch, after early In Dragon’s Wake progress.",
                finish: "Send Humphrey from Vernworth and supply three swords. After the spar, follow Beren to the injured soldier.",
                reward: "1,200 XP and 4,500 gold in the original release. The June 2026 update adds a Guardian’s Tome.",
                steps: [
                  "Speak to Beren at Moonglow Garden about his recruiting problem and accept the request.",
                  "Travel to Vernworth’s Merchant Quarter and find Humphrey near Clovis’ Barberie; exhaust his dialogue and tell him about Beren.",
                  "Obtain three one-handed swords from vendors or loot and return them to Beren. Leave and re-enter the area if his dialogue does not advance.",
                  "Spar with Beren and try to force him out of the ring; losing or stepping out does not block completion.",
                  "When Eli calls for help, follow Beren toward the rope bridge and defeat the enemies along the route.",
                  "Find the injured soldier and listen to the report. The Cyclops fight itself belongs to Beren’s Final Lesson.",
                ],
                tips: [
                  "If Beren is absent from his tent, check Borderwatch’s training area and advance time before returning to Moonglow Garden.",
                ],
              },
              {
                name: "Beren’s Final Lesson",
                start: "Return to Beren at Moonglow Garden after Claw Them Into Shape and approach him for the dismissal conversation.",
                finish: "Defeat the attacking Cyclops while protecting the recruits, wait about one day, and return for Beren’s decision.",
                reward: "1,600 XP, 4,500 gold, and the Lifetaker greatsword",
                steps: [
                  "Approach Beren after the previous quest and watch the confrontation with his recruits.",
                  "When the Cyclops attacks, fight beside Beren, your pawns, and the recruits instead of assuming the NPCs are indestructible.",
                  "Stay near Humphrey and keep the recruits alive while you break the Cyclops’ stance and attack its weak points.",
                  "After the battle, rest at the nearby campsite or otherwise let approximately one in-game day pass.",
                  "Return to Beren at Moonglow Garden to hear his decision and receive the Lifetaker.",
                ],
                tips: [
                  "Losing the earlier spar does not matter. Recruit survival during this Cyclops fight is the outcome to protect.",
                ],
              },
              {
                name: "Spellbound",
                start: "Speak to Trysha alone at Eini’s Home, north of Melve. Come back when her grandparents have stepped outside.",
                finish: "Give her at least three different genuine grimoires. Keep originals for Trysha if you also want Myrddin’s teaching.",
                reward: "2,000 XP, 3,000 gold, Cast Stone, Meteoron from Trysha, and Celestial Paean from Eini",
                steps: [
                  "Trysha lists five titles. Pick three different originals from the following sources. Before handing them over, have Ibrahim copy those three for Myrddin or reserve a separate set for him.",
                  "Find Let There Be Light in Myrddin’s Home in Checkpoint Rest Town by climbing the damaged right-hand wall to the balcony and searching the study.",
                  "Buy Fulminous Shield from Dudley in Melve.",
                  "If you take Nation’s Death Knell from the Ancient Battleground, let Oskar finish ringing the bell in Tolled to Rest first.",
                  "Waterfall Cave offers a faster pair. The chest on 2F holds Howling Blizzard and Nation’s Death Knell and triggers a Wight encounter.",
                  "Obtain Towering Earth from Waldhar after The Caged Magistrate relocates him to the Gracious Hand’s Vaults.",
                  "Give Trysha three different originals and confirm that you are done collecting. Leave her to study for several days.",
                  "Return during her uncontrolled casting, evade spells until she tires, then grab her instead of attacking. Return after another day for the conclusion.",
                ],
                choices: [
                  {
                    label: "Keep the originals for Trysha",
                    result: "After you stop her safely, speak to both Trysha and Eini for their teachings. Raise affinity if needed.",
                  },
                  {
                    label: "Give Ibrahim’s copies to Myrddin",
                    result: "Myrddin accepts convincing forgeries. Giving them to Trysha risks losing her teaching.",
                  },
                ],
                tips: [
                  "Keep Trysha’s Turquoise Ring. Wearing it can help explain to Myrddin how you learned Meteoron.",
                ],
              },
              {
                name: "Medicament Predicament",
                start: "Flora outside Runne’s Apothecary in Melve.",
                finish: "Bring a Fruit Roborant. No timer; Flora later provides the Chirurgeon’s Tome in Vernworth.",
                reward: "500 XP, 100 gold, and the Ring of Exultation",
                steps: [
                  "Buy a Fruit Roborant from Runne’s Apothecary, or combine Greenwarish or Morningtide with a dried-fruit ingredient.",
                  "Return to Flora outside the apothecary and hand over the medicine.",
                  "Collect the Ring of Exultation. Auriol offers the shop discount in Vernworth.",
                  "After reaching Vernworth, look for Flora near Auriol’s Shop to continue the pawn-specialization connection.",
                ],
                tips: [
                  "Crafting is better value if you already have the ingredients; buying is faster but costs more than the immediate gold reward.",
                ],
              },
              {
                name: "Brothers Brave and Timid",
                start: "Ian near Lennart’s house/Tristan’s Inn in Melve.",
                finish: "During the first Melve visit, before leaving for Vernworth. Escort Ian and Norbert back safely.",
                reward: "400 XP, 1,500 gold, the Homespun Cloak, and Ian’s later help",
                timed: true,
                steps: [
                  "Agree to help Ian find Norbert and follow him into the woods, staying slightly behind so you can intercept attackers.",
                  "If Gregor asks about departing for the capital, decline until the brothers are safe.",
                  "At the forest campfire, speak to Ian again to resume the search.",
                  "Defeat the goblin encounter farther along the route, then hurry toward the sound of wolves attacking Norbert.",
                  "Kill the wolves quickly and escort both brothers all the way back into Melve for the concluding conversation.",
                ],
                tips: [
                  "Prioritize the brothers’ health over looting. Ian’s survival also helps during Home Is Where the Hearth Is.",
                ],
              },
              {
                name: "Nesting Troubles",
                start: "Lennart near the barricaded well in eastern Melve.",
                finish: "Destroy the nest with a cask, then throw the purple poison jar. Save before the throw; no hard timer.",
                reward: "400 XP, 1,250 gold, and a Stoutness Extract",
                steps: [
                  "Accept Lennart’s request and follow the objective to the explosive casks near the river and Saurian nest.",
                  "Pick up a cask and throw it across the river into the nest, using another if needed until the nest and occupants are dealt with.",
                  "Return to Lennart and accept the follow-up to poison the site.",
                  "Collect the purple poison jar near Melve’s entrance and carry it to the designated throwing position on the riverbank.",
                  "Save, throw the jar at the former nest site, and return to Lennart for the Stoutness Extract.",
                ],
                tips: [
                  "Use the designated riverbank position rather than attempting a long throw. Reload the manual save if the jar misses.",
                ],
              },
            ],
            power:
              "You have the party and the first steps toward the Beren and Trysha rewards. Return for Lifetaker after recruiting Humphrey in Vernworth.",
          },
          {
            story: "Seat of the Sovran → first Brant investigations",
            summary:
              "Open the early Vernworth chains now so their waiting periods and item hunts mature while you complete Brant’s short assignments.",
            timed: ["Oxcart Courier", "Prey for the Pack", "Till Death Do Us Part"],
            objectives: [
              "Decide whether to protect the fleeing young man. Meet Brant at the Stardrop Inn at night and accept an investigation. With the June 2026 update, talking to him during Seat of the Sovran gives you the reusable Eternal Ferrystone. Activate Vernworth’s Portcrystal before leaving.",
              "Ask Brant about Disa’s Plot, Monster Culling and The Caged Magistrate. You can take all three in one visit. For Disa’s Plot, enter between midnight and dawn, take the Marcher armor from the Guardhouse, find the Torn Letter in the upstairs office and escape through the window.",
              "Start Vocation Frustration with Klaus in the Vocation Guild and Roderick at his smithy. Travel west/northwest to Trevo Mine and clear its goblins while Monster Culling is active.",
              "In Trevo Mine, take the right fork for the Two-Hander. Go through the door left of its chest, descend to the bottom of the bridge chamber and follow the dark eastern passage for Grievous Horns. Rescue the soldiers before leaving.",
              "Return both weapons to Klaus to unlock Warrior and Sorcerer, then report the Torn Letter to Brant at night. Keep the Marcher armor for later castle infiltration.",
              "Recruit Humphrey while you’re in the Merchant Quarter. Plan Oxcart Courier for the Melve trip, Till Death Do Us Part for the Misty Marshes and Prey for the Pack for Checkpoint Rest Town. Finish each rescue as soon as you start it.",
            ],
            detour: {
              title: "Warrior, Sorcerer, and Vernworth’s long-tail quest setup",
              when:
                "After Seat of the Sovran opens Brant’s investigation list and before committing to the Monster Culling/Feast sequence.",
              why:
                "This break unlocks Warrior and Sorcerer, the archive, courtly/masquerade access, the Vernworth house, early rings, and several gold-rich outcomes. It also starts quests with waiting periods and multi-region item hunts so they are ready when their next NPC appears.",
              returnWhen:
                "Return to Brant after the Trevo Mine turn-ins and any active rescues. Visit Kendrick for The Heel of History when Waldhar needs a refuge. Use the remaining cards on return trips as their NPCs and prerequisites become available.",
            },
            sideQuests: [
              quest("vocation-frustration-detailed", "Vocation Frustration"),
              quest("place-home-detailed", "A Place to Call Home"),
              quest("gift-of-bow-detailed", "Gift of the Bow"),
              quest("heel-of-history-detailed", "The Heel of History"),
              quest("saint-of-slums-detailed", "Saint of the Slums"),
              quest("ornate-box-detailed", "The Ornate Box"),
              quest("masked-correspondence-detailed", "Masked Correspondence"),
              quest("beggars-tale-detailed", "A Beggar’s Tale"),
              {
                name: "Oxcart Courier",
                start: "Donovan at North Vernworth Oxcart Station in the morning after In Dragon’s Wake.",
                finish: "Immediately. Deliver Margit’s letter to Lennart in Melve, then return to Donovan in Vernworth.",
                reward: "300 XP, 5,000 gold, and Miner’s Hosen",
                timed: true,
                steps: [
                  "Speak to Donovan at North Vernworth Oxcart Station in the morning and accept the Letter to Ser Lennart plus the fare money.",
                  "Board the Melve-bound oxcart promptly and choose Doze Off. Resolve any raid without abandoning the delivery.",
                  "Find Lennart in Melve—usually near the village well in the morning—and hand him Margit’s letter.",
                  "Return to Vernworth by oxcart and report to Donovan at the northern station.",
                  "Collect Donovan’s reward. Activate the town Portcrystals so you can make future trips without waiting on a cart.",
                ],
                tips: [
                  "Do not accept this before a long detour. If Donovan is absent, pass time and check again in the morning.",
                ],
              },
              quest("gift-of-giving-detailed", "The Gift of Giving"),
              quest("house-blue-sunbright-detailed", "House of the Blue Sunbright"),
              quest("case-sculptors-block-detailed", "A Case of Sculptor’s Block"),
              quest("sorcerers-appraisal-detailed", "The Sorcerer’s Appraisal"),
              quest("jadeite-orb-detailed", "Hunt for the Jadeite Orb"),
              quest("prey-for-pack-detailed", "Prey for the Pack", { timed: true }),
              quest("tolled-to-rest-detailed", "Tolled to Rest"),
              quest("till-death-detailed", "Till Death Do Us Part", { timed: true }),
            ],
            power:
              "Warrior/Sorcerer access, courtly/masquerade access, the house, the archive, and a large set of rings and maister routes are now in motion.",
          },
          {
            story: "Monster Culling → return to Melve",
            summary:
              "Return to Melve before the coronation for the dragon encounter, then help Ulrika in Harve.",
            objectives: [
              "Check the three Monster Culling markers. Finish any outstanding Trevo Mine rescue, clear Stormwind Cave in Harve and protect the freight convoy near the eastern bridge. Speak to each group of soldiers before leaving.",
              "On the way out of the cave, help Harve with the first Scaly Invaders attack if it triggers. Report all three assignments to Brant at night. From the June 2026 update onward you also get a portable Portcrystal.",
              "After at least one Brant assignment and several days away, return to Melve and trigger Readvent of Calamity. Attack the dragon’s swollen pustules to force a retreat and protect villagers where practical.",
              "Find Sigurd after the battle and ask about his fighting style to unlock Mystic Spearhand. Speak to Lennart and Ulrika, leave for roughly a day, then complete the overnight scene at Ulrika’s house.",
              "On the return trip, clear the second Scaly Invaders attack if it has appeared. Give the village a few days between waves. Find Ulrika in Harve and make sure you report her safety to Lennart in Melve.",
              "For Ulrika’s outcome, wait for her to reach Harve before resolving Trouble on the Cape. Join her in Stormwind Cave, defeat the saurians and escort Zoran back to the village.",
              "Back in Vernworth, check for The Arisen’s Shadow. If it hasn’t triggered, advance Brant’s other investigations and check again before the coronation. Capture the spy if you want the unrestricted border permit.",
            ],
            detour: {
              title: "Mystic Spearhand and Harve before the coronation",
              when:
                "After your first Brant assignment and a few days away from Melve, but well before Feast of Deception.",
              why:
                "Sigurd supplies the first major advanced-vocation power spike. Harve’s chain adds the Ring of Grit, a Ferrystone, Ulrika’s support and romance route, and protection against villager losses that complicate Home Is Where the Hearth Is.",
              returnWhen:
                "Once you’ve helped Melve and Harve, resume Brant’s investigations in Vernworth. Review The Arisen’s Shadow there and finish the capture route before agreeing to the coronation.",
            },
            sideQuests: [
              quest("readvent-calamity-detailed", "Readvent of Calamity"),
              quest("scaly-invaders-detailed", "Scaly Invaders"),
              quest("trouble-on-the-cape-detailed", "Trouble on the Cape"),
              {
                name: "The Arisen’s Shadow",
                start: "After completing an objective for Brant, walk around Vernworth. Watch for a hooded man tailing you and a warning from your pawns.",
                finish: "Draw out and grab Bermudo in Vernworth before Feast of Deception. Refuse his bribe, let Brant arrest him, then return after three days for the captured-agent report.",
                reward: "1,000 XP and 4,000 gold on the capture route; Brant’s flexible Border Entry Permit after the Feast",
                timed: false,
                steps: [
                  "Check the Merchant Quarter after advancing Brant’s investigations. You do not need a separate assignment from him to start the pursuit.",
                  "Walk through the city, especially the Common Quarter, and watch for pawn warnings or a hooded man shadowing you.",
                  "When Bermudo approaches, grab him quickly before he can draw his weapons or escape. If he runs, chase and grab rather than attacking him.",
                  "Exhaust his dialogue and refuse to let him go. Demanding compensation instead ends the quest early for 5,000 gold but loses the captured-agent intelligence.",
                  "When Bermudo attacks, avoid killing him until Brant arrives and takes him into custody. If he dies, revive him with a Wakestone or check the morgue promptly.",
                  "Wait three days, return to Brant at the Stardrop Inn at night, and choose Tell me of the captured agent to finish the quest.",
                ],
                choices: [
                  {
                    label: "Refuse compensation and let Brant interrogate Bermudo",
                    result: "Completes the capture route and supplies the flexible border permit after Feast of Deception.",
                  },
                  {
                    label: "Accept Bermudo’s 5,000 gold",
                    result: "Ends the quest immediately but loses the captured-agent lead and flexible permit.",
                  },
                ],
                tips: [
                  "Do not assume a lethal-looking confrontation is required. Grabbing Bermudo and preserving him for Brant is the reliable route.",
                ],
              },
            ],
            power:
              "Mystic Spearhand is the first major build spike. Harve’s Ferrystone and the Ulrika chain also make the rest of Act I smoother.",
          },
          {
            story: "The Caged Magistrate → The Nameless Village → The Stolen Throne → An Unsettling Encounter",
            timed: ["Every Rose Has Its Thorn · after offering help"],
            summary:
              "Wrap up Brant’s investigations and the Melve chain. Start building Wilhelmina’s affinity and check whether her investigation is available.",
            objectives: [
              "Use Brant’s Gaol Key to speak with Waldhar in Vernworth Castle Gaol Tower. He will agree to leave if you can find him a place with plenty of books.",
              "Complete The Heel of History with Kendrick. Tell Waldhar about Malcolm’s archive and escort him out. If you want a reusable Gaol Key, have Ibrahim copy it before reporting to Brant, who takes back the original.",
              "For The Nameless Village, go around the landslide through the Eastern Forest. Speak to Flaude in the Old Noble Manor, then go outside and descend the ladder northwest of the manor. Cross the obstacles, meet Srail and return Darragh’s Bill of Arrest to Brant.",
              "For The Stolen Throne, obtain courtly clothes and Brant’s Eventide Mask. Enter Vernworth Hall on an eligible masquerade night, open the suspicious rear wall, follow the balcony into the Rose Chateau, and report to Brant at night.",
              "For An Unsettling Encounter, enter Allard’s Chambers between midnight and dawn, press the eastern wall’s indented section, take the Battahli-Crested Letter, escape through the window, and report to Brant.",
              "Return to occupied Melve and complete Home Is Where the Hearth Is: enter over the wall or bribe the guard, supply Lennart with four swords, repel the soldiers, then meet Ulrika at Harve’s pier by day and night.",
              "Finish Masked Correspondence and check on Wilhelmina. If you offer to help her, finish the evidence hunt within three days. If her scene hasn’t triggered, try again immediately after the Feast. Save before telling Brant you’re ready.",
            ],
            detour: {
              title: "Wilhelmina, court intrigue, and early-story closure",
              when:
                "Immediately after An Unsettling Encounter and the occupied-Melve return, before telling Brant you are ready for Feast of Deception.",
              why:
                "Protect Ulrika’s route and the spy investigation before the coronation. Waldhar’s spectacles can be collected on a castle visit. Wilhelmina’s three-day deadline begins when you agree to help.",
              returnWhen:
                "Check Readvent of Calamity, The Arisen’s Shadow and Sven’s letter before agreeing to the Feast. Keep your courtly outfit and mask. A Noble Exchange is a later masquerade quest in Optional Content 5.",
            },
            sideQuests: [
              quest("home-hearth-detailed", "Home Is Where the Hearth Is"),
              quest("every-rose-detailed", "Every Rose Has Its Thorn", {
                timed: true,
                steps: [
                  "Raise Wilhelmina’s affinity at the Rose Chateau Bordelrie with Bunches of Flowers until her personal ‘Here I am…’ dialogue. Leave Vernworth, return at night, and use the portrait peephole when Rolf guards her room.",
                  "Watch the scene, speak to Wilhelmina, and select Offer your assistance. The evidence phase now has a three-day deadline.",
                  "For the Murder Report, speak to Sven, visit Patrick’s Estate at night, and accept his plan to lure Allard away. Enter Allard’s Estate, go upstairs, and inspect the oval/floral painting in the first office.",
                  "For the Bribery Investigation Findings, enter the house immediately south of Clovis’ Barberie and take the document from the table.",
                  "Show Brant the Bribery Findings and choose Search for more evidence; then show the Murder Report and request all available aid. Give Wilhelmina the Murder Report and continue offering aid.",
                  "In the patron room, grab and restrain Allard rather than killing him yourself. Escape through the window and follow Brant until he clears your name if you secured his aid.",
                  "Rest until the following night and return to Wilhelmina at the Rose Chateau for the final scene and best-route reward.",
                ],
              }),
              {
                name: "A Magisterial Amenity",
                start: "After The Caged Magistrate, return to Waldhar in the Gracious Hand Vaults and exhaust his dialogue until he requests his Exquisite Spectacles.",
                finish: "Retrieve the spectacles from Vernworth Hall’s southwest storage and return them to Waldhar. No hard timer.",
                reward: "Winter’s Path and Waldhar’s continued assistance",
                steps: [
                  "Return to Waldhar below the Gracious Hand after his escape and speak repeatedly until he offers the spectacle request.",
                  "Travel to Vernworth Hall and enter the first set of double doors.",
                  "Use one of the side hallways around the second double doors to reach the rear hall and enter its southwest storage room.",
                  "Find the Exquisite Spectacles on the shelf or rack in the corner and take them without selling or combining them.",
                  "Return to Waldhar in the Gracious Hand Vaults and hand over the spectacles to receive Winter’s Path.",
                ],
                tips: [
                  "This is a separate follow-up, not part of Waldhar’s prison escape. Recheck his dialogue after time has passed if the request is not immediately offered.",
                ],
              },
            ],
            power:
              "Both Thief teachings are available. The Ring of Benevolence depends on completing Wilhelmina’s quest.",
          },
          {
            story: "Feast of Deception → Nation of the Lambent Flame → Bakbattahl",
            summary:
              "Cross into Battahl and immediately protect the empress and open the local chains. Do not rush the 15-Wyrmslife-Crystal turn-in until Optional Content 5 is underway.",
            timed: ["Shadowed Prayers"],
            objectives: [
              "Equip the Courtly Tunic and Courtly Breeches and tell Brant you are ready. Attend the coronation, witness the Godsway and your main pawn’s resistance, then return to the Stardrop Inn and let time pass.",
              "Return to Brant for the entry permit. Before going south, recheck Wilhelmina and Sven. At Checkpoint Rest Town, show the permit. A human with the Beastren Border Entry Permit must also wear a Beastren Mask from Ibrahim. An unrestricted permit works without the mask.",
              "In Bakbattahl, look for Menella by the Rockmouse’s Burrow tavern and accept the residence permit. For A Noble Exchange, revisit a Vernworth masquerade during the Battahl arc. Try again after advancing the investigation if nobody approaches.",
              "For Shadowed Prayers, meet Menella at the entrance to Flamebearer Palace. Save before the morning scene. Grab Herman, the man with tied-back hair and a wound on his right arm, before the prayer ends.",
              "For Flickering Shadows, meet the Pathfinder, take a Small Blue Crystal Shard to Ambrosius on Olta’Battahl Coast, consult the Dragonforged at Bay Wayside Shrine, and speak to Oracle Luz at Reverent Shrine to unlock Trickster.",
              "Before Convergence, check for unfinished errands, especially The Phantom Oxcart. Continue to Harve’s Rivage Elder and witness the Seafloor Shrine rise. For Convergence, enter the new Stormwind Cave route, follow the blue glimmers, meet Rothais, and receive the Dulled Godsbane Blade.",
              "A New Godsway begins after Convergence. Take the Dulled Godsbane Blade to Ambrosius in the Forbidden Magick Research Lab. Keep 15 Wyrmslife Crystals for him and finish desired detours before handing them over.",
            ],
            detour: {
              title: "Bakbattahl’s empress, prison, and gold route",
              when:
                "After Shadowed Prayers, start the local quests. Pair A Candle in the Storm and the Akakios deliveries with the Volcanic Island trip in the next chapter.",
              why:
                "This break protects Nadinia, opens Trickster and the empress follow-ups, and supplies the Ring of Amplification, Ring of Momentum, Ring of Purification, Frosted Edges, substantial gold, Hugo’s job options, and the route to Raghnall’s later tower encounter.",
              returnWhen:
                "Continue the investigation once Nadinia is safe. Resolve any urgent Hugo chase before resting. Finish The Phantom Oxcart before completing A New Godsway.",
            },
            sideQuests: [
              quest("noble-exchange-detailed", "A Noble Exchange"),
              quest("shadowed-prayers-detailed", "Shadowed Prayers", { timed: true }),
              quest("candle-in-storm-detailed", "A Candle in the Storm"),
              quest("crossing-in-shadow-detailed", "Crossing in Shadow"),
              quest("welcome-battahl-detailed", "Welcome to Battahl", {
                steps: [
                  "Walk through Wanderer’s Haven in central Bakbattahl to trigger Roger’s objection and the forced three-against-one brawl. Your pawns cannot assist.",
                  "Win the original brawl if practical. If Raghnall intervenes, continue through the one-on-one duel or the concession sequence rather than leaving the area.",
                  "Resolve the fight and collect the outcome-dependent gold and Fruit Wine reward.",
                  "Keep the Fruit Wine: it can be combined with a Saurian Tail for one of Lamond’s three Newt Liqueurs later.",
                ],
              }),
              quest("tensions-highroad-detailed", "Tensions on the Highroad"),
              quest("phantom-oxcart-detailed", "The Phantom Oxcart", {
                steps: [
                  "After Nation of the Lambent Flame, overhear Guerrero and Dagras at West Vernworth Oxcart Station. At night, observe Navil and Mansenn at the marked roadside intersection and let the cart leave before approaching.",
                  "Catch or grab Navil and obtain the Merchant’s Document. Escort him to jail, or accept 5,000 gold and release him for maximum gold; then show the document to Brant at the Stardrop Inn at night.",
                  "On another night, return without being seen. Tell your pawns to wait away from the road and remove weapons, armor, cloak, and accessories.",
                  "Walk rather than sprint toward Mansenn—approaching from behind is safest—and ask to board. During the goblin ambush, fight only unarmed and issue no pawn commands.",
                  "At Checkpoint Rest Town, allow the guards’ abuse without retaliating. At Bakbattahl’s Flamebearer Palace Spellseal Door, the disguise is exposed.",
                  "Re-equip your gear, defeat the guards, and obtain the Labor Requisition Orders.",
                  "Return the orders to Brant at the Stardrop Inn at night to complete the quest and claim the Ring of Momentum and gold.",
                ],
              }),
              quest("veil-gossamer-detailed", "A Veil of Gossamer Clouds"),
              quest("mercy-among-thieves-detailed", "Mercy Among Thieves"),
              quest("off-pilfered-path-detailed", "Off the Pilfered Path"),
              quest("poisonous-proposal-detailed", "A Poisonous Proposal"),
              quest("short-sighted-ambition-detailed", "Short-Sighted Ambition"),
              quest("twixt-rock-hard-place-detailed", "‘Twixt a Rock and a Hard Place", {
                steps: [
                  "Speak to Akakios in Bakbattahl’s Mercantile Ward and accept his Letter of Request for Ernesto.",
                  "Travel to Agamen Volcanic Island Camp and deliver Akakios’s letter to Ernesto.",
                  "Take the Letter of Request east to Barbas just inside the Excavation Site.",
                  "Deliver the second letter to Barbas to complete the quest and receive 2,500 XP, 20,000 gold, and a Ferrystone.",
                ],
                tips: [
                  "Akakios, Ernesto, and Barbas can die in the open world. If one is missing, check the relevant morgue and use a Wakestone where possible.",
                ],
              }),
            ],
            power:
              "The empress chain, Hugo’s job options, Bakbattahl’s rings and gold, and the Raghnall route are now available. Shadowed Prayers is the non-negotiable timed piece.",
          },
          {
            story: "Volcanic Island, Sacred Arbor, and the Regalia forge",
            summary:
              "Use the regional story travel to secure both island vocations, finish the elf/forge chains, and unlock Dwarven enhancements before the late-story cutoff.",
            objectives: [
              "You can reach Agamen Volcanic Island early through Drabnir’s Grotto in southern Battahl. Give Gautstafr three herbs, visit Windwalker’s Home, then escort him to the hot springs at Geyser Hamlet.",
              "At Geyser Hamlet, speak to Cliodhna again for Spellbow’s Paradox and Martyr’s Bolt. Supply Lamond with three Newt Liqueurs to unlock Warfarer, then speak again for Grandmaster’s Path and Rearmament.",
              "For A Trial of Archery, hire a Woodland Wordsmith pawn, meet Glyndwr on the Sacred Arbor route, clear the Ancestral Chamber path, and move Doireann away from the ogre when Glyndwr’s arrow makes it release her.",
              "Start The Ailing Arborheart with Doireann. If Sara is busy, finish the two Regalia Sword quests below before asking her for scalecinder.",
              "For Dulled Steel, Cold Forge, take Roman’s sword to Brokkr’s Smithy and gather at least 15 Glimmercoal in Digger’s Ruins. For Steeled Resolve, Blazing Forge, return through Sara’s waiting stages and clear Mountain Base Cave before speaking to her.",
              "Escort Sara out before the Blazehammer cools and return the sword to Roman in Vernworth. Finish the Arborheart chain by giving Doireann a rotten apple and rotten fish. Escort her to Sara, then collect the six green scalecinder piles quickly in the cave.",
              "Before the 15-crystal turn-in, check your island unlocks, the elf evacuation setup and Dwarven enhancements. The elves and Roman are back in Vermund.",
            ],
            detour: {
              title: "Island vocations and the Regalia forge",
              when:
                "Use Drabnir’s Grotto once you can handle the southern Battahl road. You can go before Convergence. The later Spellseal Door route requires the Empowered Godsbane Blade.",
              why:
                "This is the biggest midgame build break: Magick Archer and Warfarer, Martyr’s Bolt and Rearmament, the Repeller Bow/Heavenly Shot route, Dwarven enhancements, and the elf questline that makes Sacred Arbor’s later evacuation much easier.",
              returnWhen:
                "Return to Bakbattahl and the crystal objective when Put a Spring in Thy Step, The Sotted Sage, A Trial of Archery, the Arborheart chain, and both Regalia Sword quests are complete. If Sara is busy at the forge, finish Steeled Resolve before pushing the Arborheart cure.",
            },
            sideQuests: [
              quest("put-spring-step-detailed", "Put a Spring in Thy Step"),
              quest("sotted-sage-detailed", "The Sotted Sage", {
                steps: [
                  "Obtain three Newt Liqueurs: use the bottle in Windwalker’s Home, craft them from Saurian Tail plus Fruit Wine, or buy them from Higgs’s Tavern Stand.",
                  "Give Lamond the first bottle and receive the Rotten Soft-Boiled Egg.",
                  "Give him the second and third bottles; the third unlocks Warfarer.",
                  "Speak to Lamond once more to receive Grandmaster’s Path and learn Rearmament.",
                ],
              }),
              quest("trial-of-archery-detailed", "A Trial of Archery"),
              quest("ailing-arborheart-detailed", "The Ailing Arborheart"),
              quest("out-forest-forge-detailed", "Out of the Forest, Into the Forge", {
                timed: true,
                tips: [
                  "Food does not rot in storage. Carry fresh apple and fish while resting for several days, avoid Stasis, and prevent pawns from combining them if you need them rotten for nutriabh.",
                  "Move ahead of Sara and collect all six green piles promptly; the short collection window is the dangerous part of this quest.",
                ],
              }),
              quest("dulled-steel-cold-forge-detailed", "Dulled Steel, Cold Forge"),
              quest("steeled-resolve-detailed", "Steeled Resolve, Blazing Forge", { timed: true }),
            ],
            power:
              "Magick Archer, Warfarer, Dwarven upgrades, and the elf questline are the major midgame power/progression spikes.",
          },
          {
            story: "A New Godsway → The Guardian Gigantus",
            timed: ["Riddle of Rumination · seven days"],
            summary:
              "Treat the 15-Wyrmslife turn-in as the conservative cleanup deadline. Finish the build and Sphinx, then use the upper Moonglint Tower threshold for final preparation.",
            objectives: [
              "Before turning in crystals, use Optional Content 7 to finish the Sphinx, remaining maisters/vocation unlocks, romances, and regional quests. Reserve 15 Wyrmslife Crystals for Ambrosius.",
              "Check your Wyrmslife Crystal total first. Try the dragon at Dragonsbreath Tower southwest of Bakbattahl or the drake at the Ancient Battleground. A Thief can try Pilfer or Plunder. Reserve another eight crystals if buying the Dragonforged’s Unmaking Arrow for Talos.",
              "Deliver 15 crystals to Ambrosius in the Forbidden Magick Research Lab, let a day pass, and return in the morning for the Empowered Godsbane Blade.",
              "Enhance weapons and armor, set vocation skills and augments, fill healing supplies, and make an interim save. Follow Phaesus through the Spellseal Door only when ready for Guardian Gigantus.",
              "For When Wills Collide, stop Talos early by breaking all the glowing stakes. A fast option for an Archer is the Unmaking Arrow as Talos approaches the bridge. The story advances if you ignore him, but you risk losing that later quest.",
              "Stop before the upper tower objective to rest and resupply. Do not petrify Talos with a Medusa Head if you want When Wills Collide; crossing the upper threshold begins the Legacy transition.",
            ],
            detour: {
              title: "Sphinx rewards and the final build check",
              when:
                "After A New Godsway begins but before delivering 15 Wyrmslife Crystals to Ambrosius; Clash and Conclusion is resolved later on Moonglint Tower.",
              why:
                "The Sphinx offers a one-use Eternal Wakestone, 100,000 gold, the Ring of Ambition and other rewards. Treat this as a suggested cleanup stop. Individual quests have their own cutoffs.",
              returnWhen:
                "Return to Ambrosius when all ten Sphinx riddles and the Eternal Wakestone chest are complete, ‘Ware the Corrupted Beasts is resolved, 15 crystals are reserved, and the party is geared. On Moonglint Tower, resolve Raghnall before crossing the upper threshold.",
            },
            sideQuests: [
              {
                name: "A Game of Wits",
                start: "Find the Sphinx at Mountain Shrine, north of Checkpoint Rest Town, reached through Worldsend Cavern/Ancient Battleground or the Misty Marshes route.",
                finish: "Complete all ten riddles and the Unmaking Arrow finale before the A New Godsway crystal turn-in for the safest route.",
                reward: "Eternal Wakestone, 100,000 gold, Ring of Ambition, Portcrystal, Sealing Phial, duplicated item, and other riddle rewards",
                timed: true,
                steps: [
                  "Mark your first Seeker’s Token location as soon as you collect it. Bring portable Portcrystals, a Ferrystone and a Capcom pawn with the SphinxParent, SphinxFather or SphinxMother moniker. For the arrow finish, bring a physical bow and switch to Archer or Warfarer before the last riddle.",
                  "For Eyes, turn around inside the opened ruin, loot the chest above the doorway and present the Sealing Phial. For Madness, place your main pawn or beloved on the pedestal. For Wisdom, present the pawn with the Sphinx moniker.",
                  "Offer a Portcrystal for Conviction to duplicate it. For Rumination, retrieve the Finder’s Token from your first Seeker’s Token location this playthrough and return within seven in-game days. Missing this deadline costs the riddle reward and perfect run, but you can continue.",
                  "At the bridge below Checkpoint Rest Town, follow the river west to the Frontier Shrine. Finding the Sphinx solves Reunion. Put a portable Portcrystal here for the return trips. The last four riddles arrive in random order.",
                  "For Differentiation, screenshot the twin. Carry straight-haired Dante from the Vermund side or curly-haired Vergil from the Battahl side and use a Ferrystone. For Futility, bring Maurits from Bakbattahl’s Mural Byway to the fragile amphora.",
                  "For Recollection on a perfect run, count unlocked chests at both shrines including Reunion (6 to 9). Exclude the current riddle. For Contest, the Sphinx equips the Ring of Derision. Throw your opponent off the cliff, then remove the ring.",
                  "Before the last riddle, have a bow ready. If Recollection is still pending, consider buying an Unmaking Arrow from the Dragonforged for eight crystals as insurance. When the Sphinx says goodbye, immediately attack her hindquarters with ordinary shots to start combat. Once combat is active, equip the arrow and shoot her animal flank or hind leg. Firing triggers an autosave.",
                  "Collect the Key of Sagacity and use it on the largest chest to obtain the one-use Eternal Wakestone. Finish before the conservative A New Godsway deadline.",
                ],
                tips: [
                  "Do not attack before all ten riddles or waste the Unmaking Arrow before combat is active. Make a save before the finale.",
                  "The Eternal Wakestone is single-use. It can revive multiple nearby NPCs. Save it for a mass casualty event.",
                ],
              },
              quest("clash-conclusion-detailed", "Clash and Conclusion", {
                timed: true,
                steps: [
                  "Complete Tensions on the Highroad, then climb Moonglint Tower during The Guardian Gigantus before beginning Legacy.",
                  "Approach Raghnall and fight him alone; your pawns will not intervene.",
                  "To spare him, keep moving or defend until time runs out. You can also grapple him, but avoid the edge and do not deplete his health.",
                  "Take the outcome-appropriate reward—The Exalted, 20,000 gold, and the Moonglint Key on the nonlethal route—before proceeding to the upper tower objective.",
                ],
              }),
              quest("ware-corrupted-beasts-detailed", "‘Ware the Corrupted Beasts"),
            ],
            power:
              "The Eternal Wakestone, Empowered Godsbane Blade, and a finished build. This is the point to stop optional leveling and commit only when ready.",
          },
          {
            story: "Legacy → Unmoored World",
            summary:
              "Use the Empowered Godsbane Blade on yourself during the Dragon flight. In the Unmoored World, minimize rests and clear evacuations in a deliberate order.",
            objectives: [
              "During Legacy, attack the Dragon to accept the battle. While riding it, crawl toward the underside and glowing heart, open the inventory, and use the Empowered Godsbane Blade on yourself.",
              "If you defeated the Dragon normally, speak with the glowing Pathfinder by the throne during the credits and again in the crowd to replay the flight. Avoid starting New Game+ if you still want to explore the Unmoored World on this run.",
              "In Dreams Apart, enter Bakbattahl’s Forbidden Magick Research Lab and speak to Phaesus to recover your main pawn. Bring Wakestones, Allheal Elixirs, and pawn-healing supplies.",
              "For Halls of the First Dawn, cross the seabed to Seafloor Shrine, activate its Portcrystal, and speak to Rothais and Luz. Oxcarts no longer work and unnecessary rests advance destruction.",
              "Clear the trials near Vernworth, Sacred Arbor and Bakbattahl. With your pawn back, visit the fallen Talos on Agamen Volcanic Island if marked, then clear any remaining regional red beams. Leave the red beam at Seafloor Shrine alone.",
              "With Halls of the First Dawn underway, evacuate the five settlements. Complete Civil Unrest, Wandering Roots, Shepherd of the Pawns, The Regentkin’s Resolve and The Importance of Aiding Ernesto.",
              "Once you have finished the regional trials, evacuations and exploration, use the Godsbane Blade on the final red beacon at Seafloor Shrine. Avoid the Dragon’s attacks and finish the climb.",
            ],
            detour: {
              title: "The Unmoored evacuation sweep",
              when:
                "Immediately after recovering your main pawn and activating Seafloor Shrine, before excessive rests or the final beacon.",
              why:
                "Clearing trials protects regions. Evacuations save residents and earn Wyrmslife Crystals. Completing the Arborheart quests earlier gives the elves a faster evacuation route.",
              returnWhen:
                "Finish every desired evacuation, any remaining regional trials and exploration before activating the final red beacon at Seafloor Shrine. When Wills Collide is conditional on the state of Talos.",
            },
            sideQuests: [
              {
                name: "A Scholarly Pursuit",
                start: "After entering the Unmoored World, respond to the red beacon outside Flamebearer Palace with the Godsbane Blade.",
                finish: "Protect Phaesus, destroy the artifacts, and finish the relic encounter before the fog removes the opportunity.",
                reward: "Bakbattahl trial cleared and Wyrmslife Crystals. Published walkthroughs report 30 or 35.",
                timed: true,
                steps: [
                  "Approach the beam outside Flamebearer Palace and present/use the Godsbane Blade to summon the small Dragon relic and begin Phaesus’s investigation.",
                  "Follow Phaesus as he searches for a route to the relic, keeping him alive when enemies appear along the approach.",
                  "Enter through the Forbidden Magick Research Lab and clear the enemies blocking the party’s path.",
                  "Follow Phaesus around the obstruction and approach the fallen dragon statue from behind. Watch for impact markers and revive Phaesus with a Wakestone if needed.",
                  "Check the quest completion and crystal payout before leaving Bakbattahl.",
                ],
                tips: [
                  "Phaesus’s survival and the relic objective matter more than clearing every nearby enemy. Keep healing ready and avoid unnecessary rests afterward.",
                ],
              },
              {
                name: "Civil Unrest",
                start: "After starting Halls of the First Dawn, speak to Menella near Bakbattahl’s oxcart area.",
                finish: "Resolve the three disputes, report to Menella and follow the palace objective before the city is lost.",
                reward: "Bakbattahl evacuated. The peaceful route can award 20,000 XP, 20,000 gold, 35 Wyrmslife Crystals and an Allheal Elixir.",
                timed: true,
                steps: [
                  "Speak to Menella to learn about the three conflicts preventing Bakbattahl’s evacuation.",
                  "Go to the northern brawl and take the citizens’ beating without escalating until they tire and disperse.",
                  "In the central marketplace, tell the two arguing men Neither of you are wrong, then give non-rotten fruit to the child so they can settle their dispute.",
                  "Enter the Vocation Guild and agree to bear witness to the duel; watch until the combatants stop fighting and reconcile.",
                  "Report to Menella first. Follow her instructions to speak to Nadinia in the palace. If someone has died, revive them with a Wakestone where possible.",
                ],
                tips: [
                  "Carry non-rotten fruit before starting the marketplace step. Nadinia’s presence depends on saving her during Shadowed Prayers.",
                ],
              },
              {
                name: "Wandering Roots",
                start: "After starting Halls of the First Dawn, speak to Glyndwr near Sacred Arbor’s entrance; hire a Woodland Wordsmith pawn if you cannot understand Elvish.",
                finish: "Prove the Arborheart can flourish elsewhere or persuade Taliesin through repeated daily conversations before Sacred Arbor is lost.",
                reward: "20,000 XP, 25,000 gold, 30 Wyrmslife Crystals, and Sacred Arbor evacuation",
                steps: [
                  "Speak to Glyndwr and follow him to Taliesin, using a Woodland Wordsmith pawn to translate if necessary.",
                  "If The Ailing Arborheart and Out of the Forest, Into the Forge were completed, take the Arborheart cutting route to Seafloor Shrine.",
                  "Follow the shrine objective marker, plant the cutting in the indicated place, and return to Taliesin as proof that the Arborheart can survive elsewhere.",
                  "If those earlier quests were not completed, exhaust Taliesin’s dialogue, pass time, and return on following days until he relents. Use the intervening time for beacons and other evacuations rather than resting idly.",
                  "Confirm that Taliesin agrees to evacuate and return to the Seafloor Shrine evacuation structure.",
                ],
                tips: [
                  "The earlier elf/forge chain is much faster than repeated persuasion. Do not confuse the Arborheart solution with a fresh cure quest.",
                ],
              },
              {
                name: "Shepherd of the Pawns",
                start: "After starting Halls of the First Dawn, travel to the Excavation Site and defeat the golem near the entrance.",
                finish: "Help Henrique free the inmates, retrieve the Diminished Godsway, and return it to him before the site is lost.",
                reward: "20,000 XP, 15,000 gold, 30 Wyrmslife Crystals, and Excavation Site evacuation",
                steps: [
                  "Defeat the golem at the Excavation Site and speak to Henrique when he asks for help evacuating the pawns.",
                  "Follow Henrique to the holding area and accept the Overseers’ Lodge Key.",
                  "Return to the gate where you fought the golem and look for the locked hut on the hill.",
                  "Use Henrique’s key to open the lodge and take the Diminished Godsway.",
                  "Return the Diminished Godsway to Henrique so he can complete the evacuation.",
                  "Check the map for a remaining island trial. Which threats need your attention depends on what happened to Talos.",
                ],
                tips: [
                  "Speak to Rothais at Seafloor Shrine to start the evacuation effort. The final red beacon there ends exploration.",
                ],
              },
              {
                name: "The Regentkin’s Resolve",
                start: "After starting Halls of the First Dawn, speak to Captain Brant in Vernworth’s Stardrop Inn, then Sven in the castle.",
                finish: "Bring Disa to Sven and secure Allard’s oxcarts, then report back to complete Vernworth’s evacuation.",
                reward: "Vernworth evacuation and its associated completion rewards",
                steps: [
                  "Speak to Brant in the tavern and learn that Sven is organizing the evacuation, then find Sven upstairs in Vernworth Castle.",
                  "Go to Disa’s chambers down the hall, listen to her refusal, and grab/carry her to Sven so he can persuade her to leave.",
                  "Travel to the west/northwest oxcart station, where Allard has reserved the carts for his own riches.",
                  "If Allard is present, draw your weapon or tackle him until he flees. Secure the oxcarts for the evacuation.",
                  "Return to Sven and confirm that Disa and the transport are secured so Vernworth can evacuate.",
                ],
                tips: [
                  "If Allard died during Wilhelmina’s quest, check the oxcart station and speak with the driver instead of waiting for Allard.",
                ],
              },
              {
                name: "The Importance of Aiding Ernesto",
                start: "After starting Halls of the First Dawn, speak to Ernesto near Volcanic Island Camp’s northern gate.",
                finish: "Escort Gautstafr and Cliodhna to camp, speak with Lamond, then report to Ernesto.",
                reward: "Volcanic Island Camp evacuation, 20,000 XP, 15,000 gold and 40 Wyrmslife Crystals",
                steps: [
                  "Speak to Ernesto, who agrees to evacuate but asks you to convince Gautstafr and Cliodhna at Windwalker’s Home.",
                  "Enter Windwalker’s Home and speak with the couple. Clear any threats blocking their route. A separate dragon fight is not a universal requirement.",
                  "Escort the couple back. Carry Gautstafr if he lags. With the camp Portcrystal active, you can use a Ferrystone while carrying him. Check that Cliodhna arrives too.",
                  "Report to Ernesto, then intercept Lamond on his way toward the hot geysers/hot springs.",
                  "Ask Lamond to guard the couple on their way to safety.",
                  "Return to Ernesto with all three holdouts committed to confirm Volcanic Island Camp’s evacuation.",
                ],
                tips: [
                  "If the couple will not move, check your active objectives, nearby enemies and any unresolved regional trial.",
                ],
              },
              {
                name: "When Wills Collide",
                start: "After Dreams Apart, take your main pawn to the Talos marker on Agamen Volcanic Island if the construct survived. Its location depends on where you stopped it.",
                finish: "Visit promptly after recovering your pawn. You can finish evacuations afterward.",
                reward: "Talos can resolve island trials for you. Check the map for any remaining regional beams.",
                timed: true,
                steps: [
                  "Check Talos’s condition. If it was destroyed, fight the remaining regional trials yourself and continue without this quest.",
                  "Approach the fallen construct with your main pawn and follow Phaesus when the scene begins.",
                  "Stay nearby as Talos fights. How many threats it handles depends on how early you stopped it during The Guardian Gigantus.",
                  "Clear any remaining regional trials. You can still complete evacuation quests after the final red beacon appears.",
                  "When you are ready to end exploration, use the Godsbane Blade on the red beacon at Seafloor Shrine and complete the final climb.",
                ],
                tips: [
                  "The final beacon is the point of no return for Unmoored exploration. Clear settlement rewards, red beacons, and any desired NG+ preparation first.",
                ],
              },
            ],
            power:
              "The true ending and rewards from the settlements you evacuated. After this, NG+ is the efficient place for remaining builds and missed outcomes.",
          },
        ],
      },
      {
        type: "faq",
        title: "How this story-first FAQ works",
        items: [
          {
            question: "I only want the main story. What should I read?",
            answer:
              "Follow each stage’s numbered objectives and ignore its side-quest name list. The optional-content chapters are separate directory entries, so you never need to open one to understand the plot or reach the next story checkpoint.",
          },
          {
            question: "When should I take a break for equipment or money?",
            answer:
              "Use the detour box at the exact story stop. It explains why the break is worth it and links to a numbered Optional Content chapter with full quest walkthroughs. This follows the traditional FAQ pattern of a readable main route with clearly marked optional detours.",
          },
          {
            question: "Why not clear every side quest as soon as it appears?",
            answer:
              "Several quests have delayed follow-ups, region-gated steps, or long item hunts. Start them at the named break, then continue the story while they mature. Hourglass and other urgent quests are the exception: do those immediately before resting or taking another long assignment.",
          },
          {
            question: "How do I return to the story?",
            answer:
              "Every detour has an explicit Return to the story condition and the stage ends by naming the next main-story beat. Use that condition rather than trying to empty the entire optional chapter in one visit.",
          },
          {
            question: "Are the optional chapters required for completion?",
            answer:
              "No. They are the completionist route. Some rewards, vocations, romances, and evacuation outcomes are much easier with them, but a story-only reader can skip the link and continue the main objectives.",
          },
        ],
      },
      {
        type: "table",
        title: "Missable timeline and suggested cleanup",
        columns: ["Content", "When to act", "Consequence"],
        rows: [
          [
            "Ordeals of a New Recruit, Brothers Brave and Timid",
            "Immediately after starting Ordeals; Brothers should be completed on the first Melve visit before leaving for Vernworth.",
            "Rescue the recruits and escort both brothers back safely to keep Ian’s later help available.",
          ],
          [
            "Readvent of Calamity and The Arisen’s Shadow",
            "Resolve both before telling Brant you’re ready for Feast of Deception. Check the Melve follow-up on your next visit.",
            "Ulrika’s route and captured-agent outcome can be lost; Mystic Spearhand remains recoverable later.",
          ],
          [
            "Every Rose Has Its Thorn",
            "Check Wilhelmina before the Feast and again just after it. You have three days to find evidence once you offer to help.",
            "Wilhelmina can be jailed and her romance lost.",
          ],
          [
            "Oxcart Courier, Till Death Do Us Part and Prey for the Pack",
            "Prioritize the delivery or rescue once accepted. Check the quest log before sleeping.",
            "Long detours can cost you the objective or the NPC you are trying to save.",
          ],
          [
            "Disa’s Plot",
            "Enter the castle between midnight and dawn.",
            "This is an entry window. If you miss it, try the next night after resolving active rescues.",
          ],
          [
            "Shadowed Prayers, Out of the Forest, Into the Forge and Steeled Resolve, Blazing Forge",
            "Watch for short timed scenes during the prayer, the scalecinder search and the hot hammer escort.",
            "Get in position before the scene begins. The scene timer differs from a multi-day quest deadline.",
          ],
          [
            "A Game of Wits",
            "Mark your first Seeker’s Token. The seven-day clock begins when you receive Rumination.",
            "Missing it costs that riddle’s reward. For the arrow finale, equip a physical bow before the final answer.",
          ],
          [
            "Gift of the Bow, A Veil of Gossamer Clouds, A Game of Wits, A Beggar’s Tale, The Gift of Giving, Saint of the Slums, Spellbound, The Sotted Sage, Tolled to Rest, The Phantom Oxcart, Put a Spring in Thy Step",
            "Suggested cleanup before handing Ambrosius the 15 Wyrmslife Crystals in A New Godsway.",
            "This is a planning checkpoint. Some quests remain open longer. Finish The Phantom Oxcart before completing A New Godsway.",
          ],
          [
            "Clash and Conclusion",
            "On Moonglint Tower before starting Legacy.",
            "Raghnall’s tower encounter is canceled.",
          ],
          [
            "Ordinary pre-ending side content",
            "Before passing the upper Moonglint Tower objective after the tower Riftstone.",
            "The final-story sequence begins; use an interim save if attempting last-minute cleanup.",
          ],
          [
            "Unmoored World evacuations and When Wills Collide",
            "Before excessive rests and before the final Seafloor Shrine beacon.",
            "The fog can remove settlements and quest opportunities; the final beacon ends exploration.",
          ],
        ],
      },
      {
        type: "links",
        title: "Integrated-route references",
        items: [
          { label: "June 2026 update · Travel and reward changes", url: "https://www.dsogaming.com/patches/dragons-dogma-2-june-10-patch-released-fully-detailed/" },
          { label: "PowerPyx · Spellbound", url: "https://www.powerpyx.com/dragons-dogma-2-spellbound-walkthrough/" },
          { label: "PowerPyx · The Sorcerer’s Appraisal", url: "https://www.powerpyx.com/dragons-dogma-2-the-sorcerers-appraisal-walkthrough/" },
          { label: "PowerPyx · The Arisen’s Shadow", url: "https://www.powerpyx.com/dragons-dogma-2-the-arisens-shadow-walkthrough/" },
          { label: "PowerPyx · Disa’s Plot", url: "https://www.powerpyx.com/dragons-dogma-2-disas-plot-walkthrough/" },
          { label: "PowerPyx · A Noble Exchange", url: "https://www.powerpyx.com/dragons-dogma-2-a-noble-exchange-walkthrough/" },
          { label: "PowerPyx · Every Rose Has Its Thorn", url: "https://www.powerpyx.com/dragons-dogma-2-every-rose-has-its-thorn-walkthrough/" },
          { label: "Push Square · Sphinx answers and finale", url: "https://www.pushsquare.com/guides/dragons-dogma-2-all-sphinx-riddle-answers-locations-and-rewards" },
          { label: "PowerPyx · When Wills Collide", url: "https://www.powerpyx.com/dragons-dogma-2-when-wills-collide-walkthrough/" },
        ],
      },
    ],
  },
];

const dd2FullRoute = dd2IntegratedBase[0];
const dd2Itinerary = dd2FullRoute.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);
const dd2MissableTimeline = dd2FullRoute.blocks.find(
  (block) =>
    block.type === "table" &&
    block.title?.startsWith("Missable timeline") === true,
);
const dd2IntegratedLinks = dd2FullRoute.blocks.find(
  (block) => block.type === "links",
);

if (!dd2Itinerary || !dd2MissableTimeline) {
  throw new Error("The integrated Dragon’s Dogma 2 route is incomplete.");
}

const dd2ItineraryBlock = dd2Itinerary;

const dd2OptionalSpecs: OptionalContentSpec[] = [
  {
    number: 1,
    id: "dd2-optional-borderlands",
    navLabel: "Optional 1 · Borderlands",
    title: "Optional Content 1 — Borderlands power and early escorts",
    summary:
      "The complete opening side-quest directory: Beren’s greatsword route, Trysha’s grimoires, both escorts, Melve’s ring and extract, and Borderwatch’s supplies.",
    storySectionId: "dd2-borderlands",
    storyLabel: "Borderlands story",
    stageIndexes: [0],
  },
  {
    number: 2,
    id: "dd2-optional-vernworth-1",
    navLabel: "Optional 2 · Vernworth I",
    title: "Optional Content 2 — Vernworth’s early quests and long-term setups",
    summary:
      "Full walkthroughs for Warrior/Sorcerer, the archive, house, courtly quests, Daphne, the sculptor, both grimoire collectors, and the border errands.",
    storySectionId: "dd2-vernworth-early",
    storyLabel: "Vernworth I story",
    stageIndexes: [1],
  },
  {
    number: 3,
    id: "dd2-optional-vernworth-2",
    navLabel: "Optional 3 · Vernworth II",
    title: "Optional Content 3 — Melve, Harve, and the stalker",
    summary:
      "The Mystic Spearhand and Ulrika route, both Harve defense quests, and the captured-agent choice that affects Battahl access.",
    storySectionId: "dd2-vernworth-melve",
    storyLabel: "Vernworth II story",
    stageIndexes: [2],
  },
  {
    number: 4,
    id: "dd2-optional-vernworth-3",
    navLabel: "Optional 4 · Vernworth III",
    title: "Optional Content 4 — Wilhelmina and final Vernworth cleanup",
    summary:
      "Wilhelmina’s investigation, the occupied village of Melve and Waldhar’s spectacles. Recheck Wilhelmina just after the coronation if needed.",
    storySectionId: "dd2-vernworth-feast",
    storyLabel: "Vernworth III story",
    stageIndexes: [3],
  },
  {
    number: 5,
    id: "dd2-optional-battahl",
    navLabel: "Optional 5 · Battahl",
    title: "Optional Content 5 — Bakbattahl, the empress, and the prisoner routes",
    summary:
      "The post-coronation masquerade in Vernworth, the empress chain, Raghnall, the phantom oxcart, Coral Snake prisoners, Jarle, Isaac and Akakios.",
    storySectionId: "dd2-battahl",
    storyLabel: "Battahl story",
    stageIndexes: [4],
  },
  {
    number: 6,
    id: "dd2-optional-island",
    navLabel: "Optional 6 · Island & Arbor",
    title: "Optional Content 6 — Island vocations, elves, and the Regalia Sword",
    summary:
      "Magick Archer, Warfarer, the full Sacred Arbor chain, and both halves of Sara’s Regalia Sword repair.",
    storySectionId: "dd2-island-arbor",
    storyLabel: "Island & Arbor story",
    stageIndexes: [5],
  },
  {
    number: 7,
    id: "dd2-optional-endgame",
    navLabel: "Optional 7 · Endgame",
    title: "Optional Content 7 — Sphinx, corrupted beasts, and Raghnall",
    summary:
      "All ten Sphinx riddles, the corrupted-beast hunts, and the nonlethal tower duel before Legacy.",
    storySectionId: "dd2-endgame",
    storyLabel: "Endgame story",
    stageIndexes: [6],
  },
  {
    number: 8,
    id: "dd2-optional-unmoored",
    navLabel: "Optional 8 · Unmoored",
    title: "Optional Content 8 — Evacuate the Unmoored World",
    summary:
      "Full settlement-by-settlement evacuation walkthroughs, the Bakbattahl relic, and the final Talos/beacon sequence.",
    storySectionId: "dd2-unmoored",
    storyLabel: "Unmoored World story",
    stageIndexes: [7],
  },
];

const dd2ItineraryWithTreasures = {
  ...dd2ItineraryBlock,
  stages: dd2ItineraryBlock.stages.map((stage, index) => ({
    ...stage,
    treasures: dd2TreasuresByStage[index],
  })),
};

const dd2StoryItineraryBlock = withOptionalSectionLinks(
  dd2ItineraryWithTreasures,
  dd2OptionalSpecs,
);

const dd2OptionalSections = dd2OptionalSpecs.map((spec) =>
  makeOptionalGuideSection(
    spec,
    dd2ItineraryWithTreasures.stages,
    "/game/dragons-dogma-2",
    "dd2-integrated-route",
  ),
);

function makeDD2Region(
  id: string,
  navLabel: string,
  kicker: string,
  title: string,
  summary: string,
  stageIndexes: number[],
  notes: string[][],
): GuideSection {
  return {
    id,
    navLabel,
    kicker,
    title,
    summary,
    icon: "map",
    blocks: [
      {
        ...dd2StoryItineraryBlock,
        type: "itinerary" as const,
        id: `${id}-itinerary`,
        title: `${title} — story and side quests`,
        stages: stageIndexes.map(
          (index) => dd2StoryItineraryBlock.stages[index],
        ),
      },
      {
        type: "table",
        title: "Notable regional finds",
        columns: ["Find", "Where / how to get it", "Why it matters"],
        rows: notes,
      },
    ],
  };
}

const dd2BorderlandsRegion = makeDD2Region(
  "dd2-borderlands",
  "Borderlands",
  "Prologue · Melve",
  "Borderlands and Melve",
  "Create the party, clear the first escorts, and leave Melve with the early questlines intact.",
  [0],
  [
    [
      "Moonglow Garden",
      "Beren’s camp west/southwest of Borderwatch",
      "Starts Claw Them Into Shape and leads to Lifetaker and the Warrior-maister route",
    ],
    [
      "Eini’s House",
      "North of Melve",
      "Starts Spellbound and the Meteoron/Celestial Paean rewards",
    ],
    [
      "Borderwatch Riftstone",
      "Inside the outpost",
      "Create the main pawn and fill the two support-pawn slots",
    ],
    [
      "Melve’s river nest",
      "East of the village across the river",
      "Nesting Troubles; explosive cask and poison-jar throws",
    ],
    [
      "Northern supply area",
      "North of Borderwatch",
      "Harspuds and crafting ingredients for The Provisioner’s Plight",
    ],
  ],
);

const dd2VernworthEarlyRegion = makeDD2Region(
  "dd2-vernworth-early",
  "Vernworth I",
  "Seat of the Sovran",
  "Vernworth: open the early questlines",
  "Start Brant’s investigations, Trevo Mine, the house, the archive, and the timed quests that punish leaving them unattended.",
  [1],
  [
    [
      "Trevo Mine",
      "West/northwest of Vernworth",
      "Two-Hander and Grievous Horns chests, soldier rescue, fixed treasure, Seeker’s Tokens, and beetles",
    ],
    [
      "The Gracious Hand and its Vaults",
      "Vernworth slums and the ruined tower",
      "The Heel of History archive, Waldhar’s refuge, and Saint of the Slums",
    ],
    [
      "Vocation Guild and Roderick’s Smithy",
      "Central Vernworth",
      "Vocation unlocks, Vocation Frustration, Glyndwr’s bow quest, and equipment",
    ],
    [
      "Stardrop Inn and Common Quarter",
      "Central Vernworth",
      "Brant’s nighttime briefings, Mildred’s house, saves and time passage",
    ],
    [
      "Vernworth Hall and Rose Chateau Bordelrie",
      "Castle/Noble Quarter",
      "Masquerades, Sven’s correspondence, Wilhelmina’s hidden quest, and the secret passage",
    ],
  ],
);

const dd2VernworthMelveRegion = makeDD2Region(
  "dd2-vernworth-melve",
  "Vernworth II",
  "Brant & the Melve dragon",
  "Melve and the Mystic Spearhand detour",
  "Return to Melve after the first Brant assignment, unlock Mystic Spearhand, and finish Harve’s chain before the coronation.",
  [2],
  [
    [
      "Stormwind Cave",
      "Below Harve Village",
      "Monster Culling soldiers, Scaly Invaders, and Trouble on the Cape",
    ],
    [
      "Ulrika’s house and Harve’s pier",
      "Melve and Harve",
      "Readvent overnight scene and the final Home Is Where the Hearth Is meeting",
    ],
    [
      "Nameless Village Depths",
      "Beneath the Old Noble Manor",
      "Srail’s Formless Feint and the obstacle-course treasure route",
    ],
    [
      "Old Noble Manor",
      "Northern end of the Nameless Village",
      "Flaude’s Blades of the Pyre. The ladder to the Depths is outside, northwest of the manor.",
    ],
    [
      "Vermund Charnel House",
      "Vermund region",
      "Wakestone Shards for escort and rescue insurance",
    ],
  ],
);

const dd2VernworthFeastRegion = makeDD2Region(
  "dd2-vernworth-feast",
  "Vernworth III",
  "Masquerade & coronation",
  "Finish Vernworth before the Feast",
  "Complete the remaining Brant assignments, Wilhelmina’s hidden quest, and the early-story cleanup before Feast of Deception.",
  [3],
  [
    [
      "Rose Chateau Bordelrie",
      "Between the Noble Quarter and castle",
      "Wilhelmina’s affinity/peephole quest and the hidden masquerade route",
    ],
    [
      "Allard’s Estate and Patrick’s Estate",
      "Noble Quarter",
      "Murder Report and the evidence route for Every Rose Has Its Thorn",
    ],
    [
      "Checkpoint Rest Town",
      "Western Vermund near the Battahl border",
      "Myrddin’s grimoires, Ibrahim’s forgeries/Special Finds, Jadeite Orb, and Prey for the Pack",
    ],
    [
      "Ancient Battleground",
      "Northeast of Checkpoint Rest Town",
      "Oskar’s bell, the Ancient Battleground Key, and a Nation’s Death Knell source",
    ],
    [
      "Illdoers’ Resting Place",
      "Misty Marshes",
      "Gregor’s timed rescue and the Lustrous Targe",
    ],
  ],
);

const dd2BattahlRegion = makeDD2Region(
  "dd2-battahl",
  "Battahl",
  "Bakbattahl & the empress",
  "Battahl and its side-quest chains",
  "Open the border, protect Nadinia, and start the prisoner, poison, grimoire, and smuggler chains without rushing the Godsway.",
  [4],
  [
    [
      "Forbidden Magick Research Lab",
      "Flamebearer Palace/Bakbattahl",
      "A New Godsway, the Letter to Lord Phaesus, and Dreams Apart in the Unmoored World",
    ],
    [
      "Bay Wayside Shrine",
      "North of Bakbattahl",
      "The Dragonforged’s Wyrmslife-Crystal shop and Flickering Shadows lore",
    ],
    [
      "Digger’s Ruins",
      "Southwest of Bakbattahl",
      "At least 15 Glimmercoal for Sara’s Regalia Sword repair",
    ],
    [
      "Guerco Cavern",
      "Near the Tensions on the Highroad rendezvous",
      "Raghnall/Augustin encounter and route to Clash and Conclusion",
    ],
    [
      "Putrid Cave",
      "East of Checkpoint Rest Town",
      "Rodge’s timed rescue for Prey for the Pack",
    ],
    [
      "Bakbattahl Gaol",
      "Bakbattahl",
      "Herman, Hugo/Brefft, and the Off the Pilfered Path setup",
    ],
  ],
);

const dd2IslandRegion = makeDD2Region(
  "dd2-island-arbor",
  "Island & Arbor",
  "Volcanic Island & Sacred Arbor",
  "Vocation unlocks and the dwarven forge",
  "Secure Magick Archer, Warfarer, the elf questline, and Dwarven enhancements before the late-story cutoff.",
  [5],
  [
    [
      "Ancestral Chamber",
      "Near Arbor Bridge in Sacred Arbor",
      "Doireann rescue, Repeller Bow, and the Archer-maister route",
    ],
    [
      "Mountain Base Cave",
      "Agamen Volcanic Island",
      "Sara’s Blazehammer escort and Dwarven forge unlock",
    ],
    [
      "Windwalker’s Home",
      "West of Volcanic Island Camp",
      "Gautstafr/Cliodhna, a Newt Liqueur, and Dwarven enhancement services",
    ],
    [
      "Geyser Hamlet",
      "Volcanic Island Camp hot springs",
      "Lamond’s three Newt Liqueurs, Warfarer, and Rearmament",
    ],
    [
      "Drabnir’s Grotto",
      "Southern route into Agamen Volcanic Island",
      "Alternate island access and the road to Gautstafr",
    ],
    [
      "Stragglers’ Cave",
      "Outside Bakbattahl",
      "The timed Scalecinder collection for Out of the Forest, Into the Forge",
    ],
  ],
);

const dd2EndgameRegion = makeDD2Region(
  "dd2-endgame",
  "Endgame",
  "A New Godsway → Legacy",
  "Finish the build before the ending",
  "Complete the Sphinx and remaining side content, secure the Empowered Godsbane Blade, and prepare for Moonglint Tower and Legacy.",
  [6],
  [
    [
      "Mountain Shrine and Frontier Shrine",
      "Northwestern Vermund and the river route from Checkpoint Rest Town",
      "All ten Sphinx riddles, the Unmaking Arrow, Key of Sagacity, and Eternal Wakestone",
    ],
    [
      "Dragonsbreath Tower",
      "Wyrmsblood Forest",
      "A dragon fight for Wyrmslife Crystals and Sigurd’s Mystic Spearhand teaching",
    ],
    [
      "Ancient Battleground drake",
      "Northeast of Checkpoint Rest Town",
      "A second practical Wyrmslife Crystal source",
    ],
    [
      "Seafloor Shrine",
      "Reached through the Convergence route",
      "Rothais, the Dulled Godsbane Blade, and the later final beacon",
    ],
    [
      "Moonglint Tower",
      "Agamen Volcanic Island",
      "Clash and Conclusion, the final preparation threshold, and the Legacy transition",
    ],
  ],
);

const dd2UnmooredRegion = makeDD2Region(
  "dd2-unmoored",
  "Unmoored World",
  "Post-game",
  "Evacuate the Unmoored World",
  "Recover the main pawn, minimize rests, and finish every settlement and beacon before the final ending trigger.",
  [7],
  [
    [
      "Seafloor Shrine Portcrystal",
      "The drained seabed",
      "Activate it early for Unmoored fast travel and Rothais/Luz’s evacuation structure",
    ],
    [
      "Forbidden Magick Research Lab",
      "Bakbattahl",
      "Dreams Apart and recovery of the main pawn",
    ],
    [
      "Flamebearer Palace beacon",
      "Outside the palace",
      "A Scholarly Pursuit and a Wyrmslife Crystal reward",
    ],
    [
      "Sacred Arbor and the Excavation Site",
      "Northern and eastern Unmoored routes",
      "Wandering Roots and Shepherd of the Pawns; prioritize them before the fog advances",
    ],
    [
      "Talos’s resting place",
      "Look for the Talos icon on Agamen Volcanic Island",
      "When Wills Collide if the construct survived. Check for remaining island trials afterward.",
    ],
  ],
);

export const dd2IntegratedSections: GuideSection[] = [
  {
    ...dd2FullRoute,
    navLabel: "Full route",
    kicker: "Complete integrated route",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Before you advance",
        body: "These stages include optional upgrades. Watch for active rescues and story cutoffs. The 15-crystal hand-in is a suggested cleanup point. Gold amounts from older walkthroughs may differ on 2026 builds.",
      },
      {
        type: "links",
        title: "Treasure and power-up route",
        items: [
          { label: "Check off base-game milestones", url: "/game/dragons-dogma-2/start-here" },
          {
            label: "Open Treasure & power-ups — know when to leave the story for loot",
            url: "/game/dragons-dogma-2/dd2-treasure-route",
          },
        ],
      },
      makeOptionalDirectoryLinks(
        "/game/dragons-dogma-2",
        "dd2-integrated-route",
        dd2OptionalSpecs,
      ),
      ...dd2FullRoute.blocks.map((block) =>
        block.type === "itinerary" ? dd2StoryItineraryBlock : block,
      ),
    ],
  },
  dd2TreasureRouteSection,
  dd2BorderlandsRegion,
  dd2OptionalSections[0],
  dd2VernworthEarlyRegion,
  dd2OptionalSections[1],
  dd2VernworthMelveRegion,
  dd2OptionalSections[2],
  dd2VernworthFeastRegion,
  dd2OptionalSections[3],
  dd2BattahlRegion,
  dd2OptionalSections[4],
  dd2IslandRegion,
  dd2OptionalSections[5],
  dd2EndgameRegion,
  dd2OptionalSections[6],
  dd2UnmooredRegion,
  dd2OptionalSections[7],
  {
    id: "dd2-missables",
    navLabel: "Missable timeline",
    kicker: "Reference",
    title: "Quest deadlines and recommended stops",
    summary:
      "Use this as a quick deadline check while following either the full route or the regional sections.",
    icon: "flag",
    blocks: [
      dd2MissableTimeline,
      ...(dd2IntegratedLinks ? [dd2IntegratedLinks] : []),
    ],
  },
];