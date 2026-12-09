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
    title: "The complete chronological route",
    summary:
      "Read this like a traditional story-first FAQ. Follow the numbered main-story checkpoints; when the route says to take a break, use the matching Optional Content chapter for equipment, money, and permanent unlocks, then return at the named story beat. Story-only players can skip every optional chapter.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "dd2-main-itinerary",
        title: "Borderwatch to the Unmoored World",
        stages: [
          {
            story: "Prologue → Tale’s Beginning → In Dragon’s Wake",
            summary:
              "Create the Arisen, then the main pawn at Borderwatch. Use the road to Vernworth to learn combat and clear the early escorts.",
            objectives: [
              "In Gaoled Awakening, follow Fiska, speak to Rook, carry a boulder back to the marked placement area, take a weapon, and survive the gorgon encounter. Jump at the cliff to finish the escape.",
              "Follow Justinn to Borderwatch for Tale’s Beginning. Create a Mage main pawn for reliable healing, hire one frontline pawn and one ranged or elemental pawn, then sleep at the inn when the guard stops you leaving.",
              "Leave by Borderwatch’s southern gate and go straight to Accardo’s harpy fight for Ordeals of a New Recruit. Return to Phill before doing any shopping or exploration.",
              "Enter Melve, follow the priority markers into the ruins, and attack the dragon during the flashback until it takes your heart. Wake in Ulrika’s house, speak to Lennart at Tristan’s Inn, then find Gregor and Dahlia near the entrance.",
              "Before accepting Gregor’s departure, find Ian near Tristan’s Inn and finish Brothers Brave and Timid. Fit the other Melve and Borderwatch errands around that escort.",
              "Accompany Gregor’s company toward Vernworth. At the rock-blocked river, reveal the Cyclops, break the upstream obstruction to release the water, and keep Gregor’s soldiers alive while damaging the eye and legs.",
              "Reach Vernworth and answer Captain Brant’s questioning to finish In Dragon’s Wake. At night, meet him in the Stardrop Inn and choose one investigation to complete Seat of the Sovran.",
            ],
            detour: {
              title: "Lifetaker and the Borderlands reward sweep",
              when:
                "After reaching Melve in In Dragon’s Wake, before you leave with Gregor’s company. The Beren follow-up is finished on the Vernworth side of the trip.",
              why:
                "These are short, local interruptions with permanent power: the Lifetaker greatsword, Ring of Exultation, Homespun Cloak, Stoutness Extract, and the opening steps of the Warrior, Mage, and Sorcerer maister routes. Ordeals of a New Recruit and Brothers Brave and Timid also protect NPC outcomes that matter later.",
              returnWhen:
                "Return to the Vernworth road when Ordeals of a New Recruit, Brothers Brave and Timid, Nesting Troubles, Medicament Predicament, and The Provisioner’s Plight are turned in and Claw Them Into Shape is underway. After the Cyclops, finish Beren’s Final Lesson before starting Brant’s investigation list.",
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
                reward: "400 XP, Lantern Oil, a small gold reward, and Accardo survives",
                timed: true,
                steps: [
                  "Accept Phill’s alarm at the southern gate and run straight south down the main road without clearing roadside camps.",
                  "Find Accardo under attack by a flock of harpies.",
                  "Ground or kill the harpies quickly with bow fire or offensive magic, letting Accardo and nearby allies join once combat starts.",
                  "Confirm Accardo is safe, then return to Borderwatch and report to Phill for the Lantern Oil.",
                ],
                tips: [
                  "Do not stop to loot on the way out. Accardo’s survival is the objective, and he can die while you are exploring.",
                ],
              },
              {
                name: "Claw Them Into Shape",
                start: "Beren at Moonglow Garden, west/southwest of Borderwatch, after early In Dragon’s Wake progress.",
                finish: "Recruit Humphrey in Vernworth, bring Beren three one-handed swords, then survive the bridge fight and Cyclops scene.",
                reward: "1,200 XP and 4,500 gold",
                steps: [
                  "Speak to Beren at Moonglow Garden about his recruiting problem and accept the request.",
                  "Travel to Vernworth’s Merchant Quarter and find Humphrey near Clovis’ Barberie; exhaust his dialogue and tell him about Beren.",
                  "Obtain three one-handed swords from vendors or loot and return them to Beren. Leave and re-enter the area if his dialogue does not advance.",
                  "Spar with Beren and try to force him out of the ring; losing or stepping out does not block completion.",
                  "When Eli calls for help, follow Beren toward the rope bridge and defeat the enemies along the route.",
                  "Continue through the wounded-soldier and Cyclops scene, then speak to Beren to conclude the quest.",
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
                start: "Trysha at Eini’s house, north of Melve and northwest of Borderwatch, after early In Dragon’s Wake progress.",
                finish: "Collect five genuine grimoires across later regions and return before A New Godsway. Do not use forgeries on Trysha.",
                reward: "2,000 XP, 3,000 gold, Cast Stone, Meteoron from Trysha, and Celestial Paean from Eini",
                steps: [
                  "Accept Trysha’s request for five grimoires and plan to supply genuine copies for the best ending.",
                  "Find Let There Be Light in Myrddin’s Home in Checkpoint Rest Town by climbing the damaged right-hand wall to the balcony and searching the study.",
                  "Buy Fulminous Shield from the camping-kit merchant near Melve’s entrance, or use the stock available in your version.",
                  "Find Nation’s Death Knell in a second-floor room near the upward stairs in the Ancient Battleground.",
                  "Prepare for a Lich, then open the glowing chest on Waterfall Cave’s second floor for Howling Blizzard.",
                  "Obtain Towering Earth from Waldhar after The Caged Magistrate relocates him to the Gracious Hand’s Vaults.",
                  "Return all five genuine books to Trysha and let several in-game days pass for her studies.",
                  "Return during her uncontrolled casting, evade spells until she tires, then grab her instead of attacking. Return after another day for the conclusion.",
                ],
                choices: [
                  {
                    label: "Give Trysha all five genuine grimoires",
                    result: "Unlocks the full reward and both maister teachings, Meteoron and Celestial Paean.",
                  },
                  {
                    label: "Use forgeries or an incomplete set",
                    result: "Produces a reduced or unfavorable outcome. Save forgeries for Myrddin’s separate appraisal.",
                  },
                ],
                tips: [
                  "Do not open Waterfall Cave’s glowing chest while unprepared for a Lich. This is a knowledge quest, not an efficient early gold farm.",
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
                  "Collect the Ring of Exultation and keep the apothecary discount in mind for later purchases.",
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
              "A balanced party, the Missive, the Lifetaker, early crafting knowledge, and the first pieces of the Beren/Trysha maister routes.",
          },
          {
            story: "Seat of the Sovran → first Brant investigations",
            summary:
              "Open the early Vernworth chains now so their waiting periods and item hunts mature while you complete Brant’s short assignments.",
            timed: ["Disa’s Plot", "Oxcart Courier", "Prey for the Pack", "Till Death Do Us Part"],
            objectives: [
              "Leave the interrogation room and decide whether to protect the fleeing young man. At night, meet Captain Brant in the Stardrop Inn, hear his plan, and choose one investigation to complete Seat of the Sovran.",
              "Return to Brant on later nights to accept Disa’s Plot, Monster Culling, and The Caged Magistrate. Do Disa’s Plot first: enter the castle at night, take the Marcher disguise from the Guardhouse, find the Torn Letter in the 2F Castle Offices, and escape over the rooftops.",
              "Start Vocation Frustration with Klaus in the Vocation Guild and Roderick at his smithy. Travel west/northwest to Trevo Mine and clear its goblins while Monster Culling is active.",
              "In Trevo Mine, take the right branch for the Two-Hander greatsword and the lower northern bridge-chamber route for the Grievous Horns archistaff. Rescue the soldiers before leaving.",
              "Return both weapons to Klaus to unlock Warrior and Sorcerer, then report the Torn Letter to Brant at night. Keep the Marcher armor for later castle infiltration.",
              "Take the Optional Content 2 break before leaving Vernworth: clear the immediate Oxcart Courier, Prey for the Pack, and Till Death Do Us Part timers, and start the longer item/masquerade chains without trying to finish Battahl-dependent steps early.",
            ],
            detour: {
              title: "Warrior, Sorcerer, and Vernworth’s long-tail quest setup",
              when:
                "After Seat of the Sovran opens Brant’s investigation list and before committing to the Monster Culling/Feast sequence.",
              why:
                "This break unlocks Warrior and Sorcerer, the archive, courtly/masquerade access, the Vernworth house, early rings, and several gold-rich outcomes. It also starts quests with waiting periods and multi-region item hunts so they are ready when their next NPC appears.",
              returnWhen:
                "Return to Brant’s story assignments when Vocation Frustration, The Ornate Box, and The Heel of History are secured; the immediate Oxcart, wolf-rescue, and Dullahan timers are resolved; and Gift of the Bow, Saint of the Slums, A Beggar’s Tale, Daphne’s requests, the sculptor, Myrddin, and the Jadeite Orb are started. Finish Battahl- and later-masquerade-dependent steps when their regions open.",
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
                  "Collect the 5,000 gold and Miner’s Hosen; completing the delivery also restores normal oxcart use at the station.",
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
              "This is the first mandatory-feeling power detour. Resolve the dragon and Harve chain before continuing Brant’s list toward the coronation.",
            objectives: [
              "Clear all three Monster Culling assignments: the goblins and soldiers in Trevo Mine, the saurians and soldiers in Harve’s Stormwind Cave, and the goblin/saurian freight attack beside the wide eastern wooden bridge.",
              "Speak to the soldiers after each encounter, then return to Brant at the Stardrop Inn at night to report all three assignments.",
              "After at least one Brant assignment and several days away, return to Melve and trigger Readvent of Calamity. Attack the dragon’s swollen pustules to force a retreat and protect villagers where practical.",
              "Find Sigurd after the battle and ask about his fighting style to unlock Mystic Spearhand. Speak to Lennart and Ulrika, leave for roughly a day, then complete the overnight scene at Ulrika’s house.",
              "Travel to Harve, confirm Ulrika is safe, and report to Lennart to finish Readvent. Complete Scaly Invaders’ two surface waves with 2–3 days away from Harve between them.",
              "After Ulrika becomes involved in Harve’s defense, enter Stormwind Cave for Trouble on the Cape, defeat the saurians attacking Zoran, and escort him back so Ulrika becomes chief.",
              "Before returning to Vernworth, resolve The Arisen’s Shadow from Optional Content 3. Choose Brant’s captured-agent route if you want the flexible Battahl border permit.",
            ],
            detour: {
              title: "Mystic Spearhand and Harve before the coronation",
              when:
                "After your first Brant assignment and a few days away from Melve, but well before Feast of Deception.",
              why:
                "Sigurd supplies the first major advanced-vocation power spike. Harve’s chain adds the Ring of Grit, a Ferrystone, Ulrika’s support and romance route, and protection against villager losses that complicate Home Is Where the Hearth Is.",
              returnWhen:
                "Return to Vernworth after Readvent of Calamity, Scaly Invaders, and Trouble on the Cape are resolved, Sigurd’s vocation is unlocked, and Bermudo has been dealt with. Do not start Feast of Deception with any of these still open.",
            },
            sideQuests: [
              quest("readvent-calamity-detailed", "Readvent of Calamity"),
              quest("scaly-invaders-detailed", "Scaly Invaders"),
              quest("trouble-on-the-cape-detailed", "Trouble on the Cape"),
              {
                name: "The Arisen’s Shadow",
                start: "After several Brant assignments, exhaust Brant’s nighttime Stardrop Inn dialogue until he mentions the stalker.",
                finish: "Draw out and grab Bermudo in Vernworth before Feast of Deception. Refuse his bribe, let Brant arrest him, then return after three days for the captured-agent report.",
                reward: "1,000 XP and 4,000 gold on the capture route; Brant’s flexible Border Entry Permit after the Feast",
                timed: true,
                steps: [
                  "Exhaust Brant’s dialogue at the Stardrop Inn at night until he asks you to roam Vernworth and draw out the stalker.",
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
            summary:
              "Finish Brant’s investigations while their linked side quests are available, then close Wilhelmina and the early-story cleanup before the Feast.",
            objectives: [
              "For The Caged Magistrate, use Brant’s Gaol Key in Vernworth Castle Gaol Tower, free Waldhar, and learn that he needs a book-filled refuge.",
              "Complete The Heel of History with Kendrick to open the Gracious Hand Vaults, show Malcolm’s archive to Waldhar, escort him out through the dungeon exit, and report to Brant at night.",
              "For The Nameless Village, travel through the Eastern Forest around the landslide, exhaust Flaude’s dialogue in the Old Noble Manor, then clear the Depths obstacle course to meet Srail. Return Darragh’s Bill of Arrest to Brant.",
              "For The Stolen Throne, obtain courtly clothes and Brant’s Eventide Mask. Enter Vernworth Hall on an eligible masquerade night, open the suspicious rear wall, follow the balcony into the Rose Chateau, and report to Brant at night.",
              "For An Unsettling Encounter, enter Allard’s Chambers between midnight and dawn, press the eastern wall’s indented section, take the Battahli-Crested Letter, escape through the window, and report to Brant.",
              "Return to occupied Melve and complete Home Is Where the Hearth Is: enter over the wall or bribe the guard, supply Lennart with four swords, repel the soldiers, then meet Ulrika at Harve’s pier by day and night.",
              "Use Optional Content 4 for Wilhelmina’s three-day investigation, Waldhar’s spectacles, and the next masquerade exchange. Then equip courtly clothes, make a save, and only then tell Brant you are ready for the coronation.",
            ],
            detour: {
              title: "Wilhelmina, court intrigue, and early-story closure",
              when:
                "Immediately after An Unsettling Encounter and the occupied-Melve return, before telling Brant you are ready for Feast of Deception.",
              why:
                "This is the last safe break for the Ring of Benevolence, Ring of Accrual, Winter’s Path, the Paragon Staff opportunity, Ulrika’s romance, and several NPC survival outcomes. Wilhelmina’s evidence quest has a real three-day failure window once started.",
              returnWhen:
                "Return to Brant only when Home Is Where the Hearth Is, Every Rose Has Its Thorn, A Magisterial Amenity, and A Noble Exchange are resolved, and the older Readvent/Harve/Arisen’s Shadow cleanup is no longer pending. Keep the courtly outfit equipped for the Feast.",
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
              quest("noble-exchange-detailed", "A Noble Exchange"),
            ],
            power:
              "Both Thief teachings, the Ring of Accrual, the Ring of Benevolence, and the last major early-story power rewards are now secured.",
          },
          {
            story: "Feast of Deception → Nation of the Lambent Flame → Bakbattahl",
            summary:
              "Cross into Battahl and immediately protect the empress and open the local chains. Do not rush the 15-Wyrmslife-Crystal turn-in until Optional Content 5 is underway.",
            timed: ["Shadowed Prayers"],
            objectives: [
              "Equip the Courtly Tunic and Courtly Breeches and tell Brant you are ready. Attend the coronation, witness the Godsway and your main pawn’s resistance, then return to the Stardrop Inn and let time pass.",
              "Meet Brant at night for the Battahl plan and Border Entry Permit. Finish Feast of Deception, travel to Checkpoint Rest Town, and cross with the correct permit, Ibrahim’s Beastren Mask, the royal-carriage infiltration, or another valid route.",
              "Enter Bakbattahl’s Rockmouse’s Burrow and speak to Menella for the Battahl Residence Permit, completing Nation of the Lambent Flame.",
              "Start Shadowed Prayers immediately and make an inn save. Attend Nadinia’s morning prayers, identify Herman by his tied-back hair and wounded right arm, and grab him before the scene ends.",
              "For Flickering Shadows, meet the Pathfinder, take a Small Blue Crystal Shard to Ambrosius on Olta’Battahl Coast, consult the Dragonforged at Bay Wayside Shrine, and speak to Oracle Luz at Reverent Shrine to unlock Trickster.",
              "Continue to Harve’s Rivage Elder and witness the Seafloor Shrine rise. For Convergence, enter the new Stormwind Cave route, follow the blue glimmers, meet Rothais, and receive the Dulled Godsbane Blade.",
              "Pause before delivering Wyrmslife Crystals. Use Optional Content 5 to resolve the empress follow-up, the Bakbattahl brawl, prisoner choices, and the region’s ring/gold quests.",
            ],
            detour: {
              title: "Bakbattahl’s empress, prison, and gold route",
              when:
                "After Menella’s introduction and Shadowed Prayers, before the Flickering Shadows/Convergence investigation carries you into the 15-crystal endgame preparation.",
              why:
                "This break protects Nadinia, opens Trickster and the empress follow-ups, and supplies the Ring of Amplification, Ring of Momentum, Ring of Purification, Frosted Edges, substantial gold, Hugo’s job options, and the route to Raghnall’s later tower encounter.",
              returnWhen:
                "Return to the Godsway investigation when Shadowed Prayers is safe, A Candle in the Storm and the prisoner route are underway or resolved, Welcome to Battahl and Tensions on the Highroad are complete, and every expiring Battahl card has been checked before A New Godsway.",
            },
            sideQuests: [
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
                  "Take Ernesto’s follow-up letter east to Barbas at the Agamen Ruins/Excavation Site.",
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
              "Reach Agamen Volcanic Island through Drabnir’s Grotto or another valid southern route. On the road west of Volcanic Island Camp, give Gautstafr three wildflowers or herbs and protect him on the escort to Geyser Hamlet.",
              "At Geyser Hamlet, speak to Cliodhna again for Spellbow’s Paradox and Martyr’s Bolt. Supply Lamond with three Newt Liqueurs to unlock Warfarer, then speak again for Grandmaster’s Path and Rearmament.",
              "For A Trial of Archery, hire a Woodland Wordsmith pawn, meet Glyndwr on the Sacred Arbor route, clear the Ancestral Chamber path, and move Doireann away from the ogre when Glyndwr’s arrow makes it release her.",
              "Advance The Ailing Arborheart through Doireann and Brokkr’s Smithy. For Out of the Forest, Into the Forge, supply a rotten apple and rotten fish, escort Doireann to Sara, and collect all six Scalecinder piles promptly.",
              "For Dulled Steel, Cold Forge, take Roman’s sword to Brokkr’s Smithy and gather at least 15 Glimmercoal in Digger’s Ruins. For Steeled Resolve, Blazing Forge, return through Sara’s waiting stages and clear Mountain Base Cave before speaking to her.",
              "Escort Sara out before the Blazehammer cools, return the Restored Regalia Sword to Roman in Vernworth Castle’s garden, and confirm Sara is free to continue the Arborheart work.",
              "Leave the island only after Magick Archer, Warfarer, the elf evacuation setup, and Dwarven enhancements are secured or consciously deferred until before A New Godsway’s crystal turn-in.",
            ],
            detour: {
              title: "Island vocations and the Regalia forge",
              when:
                "When Convergence and the Battahl investigation open Agamen Volcanic Island, before delivering the 15 Wyrmslife Crystals.",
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
            summary:
              "Treat the 15-Wyrmslife turn-in as the conservative cleanup deadline. Finish the build and Sphinx, then use the upper Moonglint Tower threshold for final preparation.",
            objectives: [
              "Before turning in crystals, use Optional Content 7 to finish the Sphinx, remaining maisters/vocation unlocks, romances, and regional quests. Reserve 15 Wyrmslife Crystals for Ambrosius.",
              "Farm two drakes if necessary: the drake northeast of the Nameless Village and the drake atop Dragonsbreath Tower are practical targets. A Thief can also use Pilfer or Plunder while a drake is down.",
              "Deliver 15 crystals to Ambrosius in the Forbidden Magick Research Lab, let a day pass, and return in the morning for the Empowered Godsbane Blade.",
              "Enhance weapons and armor, set vocation skills and augments, fill healing supplies, and make an interim save. Follow Phaesus through the Spellseal Door only when ready for Guardian Gigantus.",
              "During Guardian Gigantus, attack glowing stakes for Wakestone Shards if desired, but do not treat the construct fight as mandatory. Resolve Raghnall’s Clash and Conclusion on Moonglint Tower if its prerequisites are complete.",
              "Stop before the upper tower objective to rest and resupply. Do not petrify Talos with a Medusa Head if you want When Wills Collide; crossing the upper threshold begins the Legacy transition.",
            ],
            detour: {
              title: "Sphinx rewards and the final build check",
              when:
                "After A New Godsway begins but before delivering 15 Wyrmslife Crystals to Ambrosius; Clash and Conclusion is resolved later on Moonglint Tower.",
              why:
                "The Sphinx supplies the one-use Eternal Wakestone, 100,000 gold, the Ring of Ambition, and other unique rewards. This is also the last safe point to finish maisters, vocation unlocks, romances, and gear before the ending sequence.",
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
                  "Prepare portable Portcrystals, camping supplies, a bow-capable Archer or Warfarer, and a pawn whose Moniker is SphinxParent, SphinxFather, or SphinxMother. Note where you found your first Seeker’s Token.",
                  "At Mountain Shrine, solve Eyes by taking the Sealing Phial chest just above/behind the opened ruin’s entrance, Madness by placing your main pawn on the pedestal, and Wisdom by using the correctly monikered pawn.",
                  "For Conviction, offer an accepted item such as a Portcrystal and collect the duplicate. For Rumination, retrieve the Finder’s Token from your first Seeker’s Token location and return within seven in-game days, collecting anything left at Mountain Shrine first.",
                  "Reach Frontier Shrine by following the river west from below Checkpoint Rest Town’s bridge. Solve Reunion by finding the Sphinx there.",
                  "For Differentiation, bring the twin shown in the riddle—Dante from Checkpoint Rest Town’s Vermund side or Vergil from the Battahl side—and carry him back with a Ferrystone. For Futility, carry Maurits from Mural Byway to the amphora instead of transporting the fragile vessel.",
                  "For Recollection, place the number of statues already credited, including Reunion: 6 immediately after Reunion, then 7/8/9 after one/two/three additional Frontier riddles. For Contest, equip the Ring of Derision, defeat or throw the summoned opponent from the arena, then unequip it.",
                  "After the tenth riddle and reward conversation, switch to Archer or Warfarer and attack promptly. Weaken the Sphinx into the purple-necklace/arrow-ready phase and fire the Unmaking Arrow only after combat has properly started.",
                  "Collect the Key of Sagacity and use it on the largest chest to obtain the one-use Eternal Wakestone. Finish before the conservative A New Godsway deadline.",
                ],
                tips: [
                  "Do not attack before all ten riddles or waste the Unmaking Arrow before combat is active. Make a save before the finale.",
                  "The ‘Eternal’ Wakestone is one-use. Save it for a mass-casualty event such as terminal Dragonsplague in a populated town.",
                ],
              },
              quest("clash-conclusion-detailed", "Clash and Conclusion", {
                timed: true,
                steps: [
                  "Complete Tensions on the Highroad, then climb Moonglint Tower during The Guardian Gigantus before beginning Legacy.",
                  "Approach Raghnall and fight him alone; your pawns will not intervene.",
                  "For the nonlethal outcome, repeatedly grapple, lift, or pin him without depleting his health until he yields. For the conventional outcome, defeat him or knock him from the tower.",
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
              "If you instead defeated the Dragon normally and reached the throne, speak twice to the glowing Pathfinder beside it before taking the throne; he returns you to the flight for the self-use sequence.",
              "In Dreams Apart, enter Bakbattahl’s Forbidden Magick Research Lab and speak to Phaesus to recover your main pawn. Bring Wakestones, Allheal Elixirs, and pawn-healing supplies.",
              "For Halls of the First Dawn, cross the seabed to Seafloor Shrine, activate its Portcrystal, and speak to Rothais and Luz. Oxcarts no longer work and unnecessary rests advance destruction.",
              "Clear Bakbattahl’s red beacon for A Scholarly Pursuit and resolve Civil Unrest, then secure Sacred Arbor and the Excavation Site before the fog advances.",
              "Complete The Regentkin’s Resolve in Vernworth and The Importance of Aiding Ernesto on Volcanic Island. Handle Talos promptly and avoid petrifying him; finish any remaining exploration now.",
              "After every desired evacuation and When Wills Collide, activate the new Seafloor Shrine beacon only when exploration is finished. Use the Godsbane Blade, avoid the Dragon’s attacks, and complete the final controlled climb/encounter.",
            ],
            detour: {
              title: "The Unmoored evacuation sweep",
              when:
                "Immediately after recovering your main pawn and activating Seafloor Shrine, before excessive rests or the final beacon.",
              why:
                "Evacuations preserve settlements and their rewards, including 35 Wyrmslife Crystals from A Scholarly Pursuit and substantial crystal rewards elsewhere. The elf and forge work completed earlier makes Sacred Arbor much faster and safer.",
              returnWhen:
                "There is no return to the old world. Return to the final Seafloor Shrine beacon only after the desired settlements are evacuated, Talos’s When Wills Collide battle is watched, and every remaining exploration goal is complete. The final beacon ends Unmoored exploration.",
            },
            sideQuests: [
              {
                name: "A Scholarly Pursuit",
                start: "After entering the Unmoored World, respond to the red beacon outside Flamebearer Palace with the Godsbane Blade.",
                finish: "Protect Phaesus, destroy the artifacts, and finish the relic encounter before the fog removes the opportunity.",
                reward: "35 Wyrmslife Crystals and Bakbattahl’s relic objective",
                timed: true,
                steps: [
                  "Approach the beam outside Flamebearer Palace and present/use the Godsbane Blade to summon the small Dragon relic and begin Phaesus’s investigation.",
                  "Follow Phaesus as he searches for a route to the relic, keeping him alive when enemies appear along the approach.",
                  "Enter through the Forbidden Magick Research Lab and clear the enemies blocking the party’s path.",
                  "Destroy the artifacts or statues maintaining the obstruction while avoiding meteor markers and continuing to protect Phaesus.",
                  "Complete the relic encounter before leaving the area or advancing the fog, then collect the 35 Wyrmslife Crystals.",
                ],
                tips: [
                  "Phaesus’s survival and the relic objective matter more than clearing every nearby enemy. Keep healing ready and avoid unnecessary rests afterward.",
                ],
              },
              {
                name: "Civil Unrest",
                start: "After Halls of the First Dawn, speak to Manella near Bakbattahl’s oxcart area.",
                finish: "Resolve the northern brawl, marketplace argument, and Vocation Guild duel, then report to Nadinia or Manella before the city is lost.",
                reward: "20,000 XP, 20,000 gold, 35 Wyrmslife Crystals, Allheal Elixir, and Bakbattahl evacuation",
                timed: true,
                steps: [
                  "Speak to Manella to learn about the three conflicts preventing Bakbattahl’s evacuation.",
                  "Go to the northern brawl and take the citizens’ beating without escalating until they tire and disperse.",
                  "In the central marketplace, tell the two arguing men Neither of you are wrong, then give non-rotten fruit to the child so they can settle their dispute.",
                  "Enter the Vocation Guild and agree to bear witness to the duel; watch until the combatants stop fighting and reconcile.",
                  "Report to Nadinia in her chambers if she survived Shadowed Prayers. Otherwise, report to Manella, who takes her place.",
                ],
                tips: [
                  "Carry non-rotten fruit before starting the marketplace step. Nadinia’s presence depends on saving her during Shadowed Prayers.",
                ],
              },
              {
                name: "Wandering Roots",
                start: "After Halls of the First Dawn, speak to Glyndwr near Sacred Arbor’s entrance; hire a Woodland Wordsmith pawn if you cannot understand Elvish.",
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
                start: "After Halls of the First Dawn, travel to the Excavation Site and defeat the golem near the entrance.",
                finish: "Help Henrique free the inmates, retrieve the Diminished Godsway, and return it to him before the site is lost.",
                reward: "20,000 XP, 15,000 gold, 30 Wyrmslife Crystals, and Excavation Site evacuation",
                steps: [
                  "Defeat the golem at the Excavation Site and speak to Henrique when he asks for help evacuating the pawns.",
                  "Follow Henrique to the holding area and accept the Overseers’ Lodge Key.",
                  "Go northwest to the inmates still locked in their cells and persuade them to evacuate.",
                  "Head east from the inmates, unlock the Overseers’ Lodge with Henrique’s key, and retrieve the Diminished Godsway.",
                  "Return the Diminished Godsway to Henrique so he can complete the evacuation.",
                  "If practical, clear the nearby red beacon/lesser dragon before leaving so you do not need to backtrack during the final beacon sequence.",
                ],
                tips: [
                  "Start Halls of the First Dawn first so evacuees have the Seafloor Shrine hub available. The nearby red beacon is optional but efficient to clear now.",
                ],
              },
              {
                name: "The Regentkin’s Resolve",
                start: "After Halls of the First Dawn, speak to Captain Brant in Vernworth’s Stardrop Inn, then Sven in the castle.",
                finish: "Bring Disa to Sven and secure Allard’s oxcarts, then report back to complete Vernworth’s evacuation.",
                reward: "Vernworth evacuation and its associated completion rewards",
                steps: [
                  "Speak to Brant in the tavern and learn that Sven is organizing the evacuation, then find Sven upstairs in Vernworth Castle.",
                  "Go to Disa’s chambers down the hall, listen to her refusal, and grab/carry her to Sven so he can persuade her to leave.",
                  "Travel to the west/northwest oxcart station, where Allard has reserved the carts for his own riches.",
                  "Draw your weapon to intimidate Allard; if necessary, attack/suppress him until he flees, then claim the oxcarts for the evacuation.",
                  "Return to Sven and confirm that Disa and the transport are secured so Vernworth can evacuate.",
                ],
                tips: [
                  "The Ornate Box can provide an alternate way to handle Disa if you kept it. Intimidation is the direct oxcart solution; do not leave Allard in control of the station.",
                ],
              },
              {
                name: "The Importance of Aiding Ernesto",
                start: "After Halls of the First Dawn, speak to Ernesto near Volcanic Island Camp’s northern gate.",
                finish: "Defeat the dragon threatening Gautstafr and Cliodhna, escort the couple back, persuade Lamond, and report to Ernesto.",
                reward: "Volcanic Island Camp evacuation; completing The Sotted Sage beforehand makes Lamond easier to persuade",
                steps: [
                  "Speak to Ernesto, who agrees to evacuate but asks you to convince Gautstafr and Cliodhna at Windwalker’s Home.",
                  "Travel to their home and deal with the dragon near the red beacon; defeating it removes the couple’s immediate objection and supplies Wyrmslife Crystals.",
                  "Escort Gautstafr and Cliodhna back to camp. Carrying Gautstafr is faster, and a placed camp Portcrystal plus Ferrystone can shorten the return while Cliodhna follows.",
                  "Report to Ernesto, then intercept Lamond on his way toward the hot geysers/hot springs.",
                  "Exhaust Lamond’s dialogue and persuade him to evacuate; prior completion of The Sotted Sage and Newt Liqueur gifts help.",
                  "Return to Ernesto with all three holdouts committed to confirm Volcanic Island Camp’s evacuation.",
                ],
                tips: [
                  "Clear the dragon rather than trying to persuade the couple through ordinary dialogue alone. Prior Sotted Sage progress is the useful preparation.",
                ],
              },
              {
                name: "When Wills Collide",
                start: "After the Halls of the First Dawn objectives, speak to Ambrosius or approach Talos’s resting place north of Volcanic Island Camp.",
                finish: "Promptly after the evacuation work, before excessive rests. Watch Talos fight the Purgener Dragon and only then use the final Seafloor Shrine beacon.",
                reward: "Opens the final beacon and the true-ending sequence",
                timed: true,
                steps: [
                  "Finish the desired evacuation objectives, then approach the broken Guardian Gigantus/Talos resting place or speak to Ambrosius in the Forbidden Magick Research Lab.",
                  "Do not petrify Talos with a Medusa Head; let the Unmoored sequence transfer your main pawn’s soul into Talos.",
                  "Stand clear and watch Talos battle the Purgener Dragon until the fight ends. You do not need to defeat the dragon yourself.",
                  "Listen for the Pathfinder and confirm that the final red beacon has appeared by Seafloor Shrine. Finish any remaining exploration before touching it.",
                  "Use the Godsbane Blade on the final beacon, avoid the Dragon’s attacks, and follow the controlled climb/encounter through the true ending.",
                ],
                tips: [
                  "The final beacon is the point of no return for Unmoored exploration. Clear settlement rewards, red beacons, and any desired NG+ preparation first.",
                ],
              },
            ],
            power:
              "The true ending and the maximum post-game quest/reward retention. After this, NG+ is the efficient place for remaining builds and missed outcomes.",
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
        title: "Missable timeline: when content disappears",
        columns: ["Content", "No longer available / safe cutoff", "Consequence"],
        rows: [
          [
            "Ordeals of a New Recruit, Brothers Brave and Timid",
            "Immediately after starting Ordeals; Brothers should be completed on the first Melve visit before leaving for Vernworth.",
            "Accardo or the brothers can die; Ian’s later help can be lost.",
          ],
          [
            "Readvent of Calamity, Home Is Where the Hearth Is, The Arisen’s Shadow",
            "Before completing Feast of Deception.",
            "Ulrika’s route and captured-agent outcome can be lost; Mystic Spearhand remains recoverable later.",
          ],
          [
            "Every Rose Has Its Thorn",
            "The hidden Rolf/peephole setup should be done before the Battahl transition; once started, the evidence deadline is three days.",
            "Wilhelmina can be jailed and her romance lost.",
          ],
          [
            "Hourglass quests: Disa’s Plot, Oxcart Courier, Till Death Do Us Part, Prey for the Pack, Shadowed Prayers, Out of the Forest Into the Forge",
            "Immediately after acceptance; the game does not show a reliable exact countdown.",
            "NPCs can die and follow-up quests can close. Do not start them before a power detour or repeated rests.",
          ],
          [
            "Gift of the Bow, A Veil of Gossamer Clouds, A Game of Wits, A Beggar’s Tale, The Gift of Giving, Saint of the Slums, Spellbound, The Sotted Sage, Tolled to Rest, The Phantom Oxcart, Put a Spring in Thy Step",
            "Before starting A New Godsway, the conservative cutoff used by this guide.",
            "The quests become unavailable and their rewards/follow-ups are lost for that playthrough.",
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
          {
            label: "Powerpyx — Side-quest availability",
            url: "https://www.powerpyx.com/dragons-dogma-2-all-side-quests/",
          },
          {
            label: "Game8 — Missables and points of no return",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/447927",
          },
          {
            label: "Game8 — What to do before coronation",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/449610",
          },
          {
            label: "Game8 — Unmoored World",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/449759",
          },
          {
            label: "Game8 — The Arisen’s Shadow",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/The-Arisens-Shadow",
          },
          {
            label: "Game8 — Oxcart Courier",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/Oxcart-Courier",
          },
          {
            label: "Game8 — A Magisterial Amenity",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/A-Magisterial-Amenity",
          },
          {
            label: "Game8 — Civil Unrest",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/450312",
          },
          {
            label: "Game8 — Wandering Roots",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/450033",
          },
          {
            label: "Game8 — Shepherd of the Pawns",
            url: "https://game8.co/games/Dragons-Dogma-2/archives/450321",
          },
          {
            label: "Rock Paper Shotgun — When Wills Collide",
            url: "https://www.rockpapershotgun.com/dragons-dogma-2-when-wills-collide-quest-walkthrough",
          },
          {
            label: "GameFAQs — Classic walkthrough FAQ structure example",
            url: "https://gamefaqs.gamespot.com/wii/943732-okami/faqs/76318",
          },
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
      "The complete three-day Wilhelmina investigation, occupied-Melve resolution, Waldhar’s spectacles, and the Paragon Staff masquerade exchange.",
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
      "Separate full cards for the empress chain, Raghnall, the phantom oxcart, Coral Snake prisoners, Jarle, Isaac, and Akakios.",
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
      "Srail’s Thief teaching and the obstacle-course treasure route",
    ],
    [
      "Old Noble Manor",
      "Northern end of the Nameless Village",
      "Flaude’s Blades of the Pyre and the entrance to the Depths",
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
      "A practical drake for Wyrmslife Crystals and Sigurd’s Mystic Spearhand teaching",
    ],
    [
      "Drake northeast of the Nameless Village",
      "Eastern Vermund",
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
      "A Scholarly Pursuit and 35 Wyrmslife Crystals",
    ],
    [
      "Sacred Arbor and the Excavation Site",
      "Northern and eastern Unmoored routes",
      "Wandering Roots and Shepherd of the Pawns; prioritize them before the fog advances",
    ],
    [
      "Talos’s resting place",
      "North of Volcanic Island Camp",
      "When Wills Collide and the final beacon sequence",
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
        title: "Two ways to use the same walkthrough",
        body: "Story-only players should follow the numbered stage objectives and ignore the optional-name lists. Completionists should stop at each named detour, open its numbered Optional Content chapter for the full quest cards, and return when the stated condition is met. The regional sections repeat the same story checkpoints with local treasure notes; they are navigation aids, not separate playthrough paths.",
      },
      {
        type: "links",
        title: "Treasure and power-up route",
        items: [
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
    title: "When every missable disappears",
    summary:
      "Use this as a quick deadline check while following either the full route or the regional sections.",
    icon: "flag",
    blocks: [
      dd2MissableTimeline,
      ...(dd2IntegratedLinks ? [dd2IntegratedLinks] : []),
    ],
  },
];