import type { GuideBlock, GuideSection } from "../types";
import {
  makeOptionalGuideSection,
  withOptionalSectionLinks,
  type OptionalContentSpec,
} from "./optional-content";
import { darkArisenWalkthroughSections } from "./walkthrough-dark-arisen";

const dd2DarkArisenBaseSection: GuideSection = {
  id: "dd2-dark-arisen-integrated",
  navLabel: "Dark Arisen",
  kicker: "Expansion · Story and power route",
  title: "Dark Arisen: story progress, power breaks, and the road back",
  summary:
    "Read this like a chapter-by-chapter FAQ. Follow the story to each marked stopping point, take the suggested break for weapons, appraisal, crafting, or skills, then use the return instruction to resume the campaign without losing the thread.",
  icon: "flag",
  blocks: [
    {
      type: "itinerary",
      id: "dd2-dark-arisen-itinerary",
      title: "Dark Arisen FAQ: when to push ahead and when to gear up",
      stages: [
        {
          story: "Chapter 1 — Early break: get fixed Lost Rites weapons",
          summary:
            "After Vernworth opens the expansion, pause ordinary progression long enough to claim the early proving-ground rewards. This is the first deliberate equipment break, not a requirement to finish all 12 dungeons immediately.",
          timed: [],
          objectives: [
            "Reach Vernworth during Seat of the Sovran. Finish the Norgan campaign before entering the Unmoored World. The three seabed Lost Rites belong to the Unmoored World itself.",
            "At night, find Captain Brant in Vernworth’s Stardrop Inn and choose About the uncovered ruins. He directs you toward Darkhorde Cave, southwest of Malachite Forest.",
            "Enter Devilkin Hollow, clear its introductory trial, and claim the Proving Ground Compass, Offering Flame, and fixed weapon rewards.",
            "Use the compass from your inventory to mark the proving grounds. Use it again in the Unmoored World for the seabed trials. Clear Daemons’ Corral and Sunken Spire when their weapon rewards suit your vocations.",
            "Save your Offering Flames for Norgan. The Obelisks of Benediction are in that region, so you can only spend Flames once you have traveled there.",
            "Return to Brant when you are roughly level 40 and ready for the northern expedition. Choose About the new Arisen to begin Norgan; leave blade-locked rooms and Unmoored trials for their proper chapters.",
          ],
          detour: {
            title: "Power break 1 — fixed weapons before the Norgan jump",
            when: "After Devilkin Hollow, with a short return after Daemons’ Corral and Sunken Spire.",
            why: "The first-clear chests provide deterministic weapons and Offering Flames, making this a faster and more reliable upgrade than ordinary early XP grinding.",
            returnWhen:
              "Once you have equipped the useful loot, resume the base game or start Chilling Tidings with Brant. Save locked chests for a return trip with the Empowered Godsbane Blade.",
          },
          sideQuests: [
            {
              name: "Devilkin Hollow and the Proving Ground Compass",
              start:
                "Captain Brant’s About the uncovered ruins dialogue at night in Vernworth’s Stardrop Inn.",
              finish:
                "Clear the introductory trial once to get the compass. Do not count on repeat clears for another Offering Flame.",
              reward:
                "Hexfinger, Dread Tusk, Calycate Scepter, Proving Ground Compass, and an Offering Flame.",
              timed: false,
              steps: [
                "Accept Brant’s ruins lead, then travel to Darkhorde Cave southwest of Malachite Forest and locate the Devilkin Hollow entrance.",
                "Before committing the party, read the trial condition and prepare healing, stamina recovery, and a ranged answer for corrupted enemies.",
                "Work through the proving ground and defeat its final encounter instead of leaving after the first treasure room.",
                "Open the first-clear rewards and take the Proving Ground Compass, fixed weapons, and Offering Flame.",
                "Open the compass from your inventory so the remaining Lost Rites appear on the world map.",
                "Equip the best fixed weapon for your current vocation, then return to the story route or continue to the other Vermund weapon dungeons.",
              ],
              tips: [
                "Store unique equipment you might want later. A repeat clear does not guarantee another copy.",
              ],
            },
            {
              name: "Daemons’ Corral",
              start: "Use the Proving Ground Compass and enter through Timeworn Shaft near Vernworth.",
              finish: "Clear the three pens, check the spiral door and return with the Empowered Godsbane Blade if a seal blocks you.",
              reward: "Mystic Eye, Scarbrand, Prickled Pomander, Nerodia and an Offering Flame.",
              timed: false,
              steps: [
                "Break each pen’s barrier and defeat the enemies. The first run is reported to include two Serpents, a Minotaur and two Garms in successive pens.",
                "Check the chests to the right of the spiral door for the Mystic Eye. Examine the door to continue.",
                "Defeat the Cyclops and open the stone chest between the two kneeling statues for the Flame and weapons.",
              ],
            },
            {
              name: "Sunken Spire",
              start:
                "Use the Proving Ground Compass after Devilkin Hollow to reveal the Vermund dungeon.",
              finish:
                "Return with the Empowered Godsbane Blade for any sealed treasure room you skip.",
              reward:
                "Memento Draco, Iridian Sigils, Kinslayer, Cavicorn Bow, Staunch Sabatons, and an Offering Flame.",
              timed: false,
              steps: [
                "Travel to Sunken Spire from its compass-revealed marker and prepare for corrupted encounters and a longer dungeon route.",
                "Read the trial condition, then enter with a party that can handle both the enemies and the reward’s intended vocation.",
                "Advance through the spire, clearing encounters and checking side treasure rooms as you go.",
                "At the Empowered Godsbane Blade gate, either use the blade to continue or record the room for a later return.",
                "Claim the first-clear chest, including the Offering Flame and any weapon or armor that improves the current build.",
                "Keep the Flame until you can reach the Norgan Obelisk for the vocation you want to improve.",
              ],
            },
            {
              name: "Interminable Corridor and the Battahl proving grounds",
              start:
                "Compass-revealed Lost Rites. Interminable Corridor needs the Empowered Godsbane Blade for entry and a Very Light party; the Battahl set is late-game content.",
              finish:
                "Clear each dungeon’s first-clear route under its entry rule, then return for the fixed rewards and Offering Flames.",
              reward:
                "Interminable Corridor supplies jewelry, armor, capes, and an Offering Flame; Mired Conduit, Embersand Mine, Shrouded Warren, Precipitous Catacombs, and Wyrmsblood Arena each add their own fixed loot and Flame.",
              timed: false,
              steps: [
                "Obtain the Empowered Godsbane Blade before planning the restricted route. For Interminable Corridor, reduce the whole party to Very Light so the entry condition is satisfied.",
                "Clear Interminable Corridor and claim rewards including the Ophidian Diadem, Ring of Imperception, Fleetstride Cuisses, Kibisis Coat, Band of Dunscaith, capes, and Offering Flame.",
                "For Mired Conduit, finish four Lost Rites first. Enter through the Coral Snakes’ Hideout in Battahl, defeat the Evil Eye and collect the Allegoric Plate, Meteoric Cuisses and Offering Flame.",
                "For Embersand Mine, remove grimoires, enchanted weapons and elemental weapon skills from the whole party. Check for fire, ice, lightning and holy skills if the door stays shut.",
                "Bring only your main pawn to Shrouded Warren. The 100,000-gold chest is easy to mistake for the end. Search the hidden Lich chamber for the Offering Flame.",
                "Enter Precipitous Catacombs as an Archer or Magick Archer. Search below the Drake arena for an Offering Flame and a Portcrystal.",
                "For Wyrmsblood Arena, equip no more than two weapon skills on the Arisen, defeat the arena encounters, and claim the fixed armor, Crown of Blades, and Flame.",
                "Take every Offering Flame to an Obelisk of Benediction. Later repeat runs generally drop their entry restrictions, but first-clear unique chests do not replenish.",
              ],
              tips: [
                "Prepare loadouts before travelling. Vocation, party-size, weight, and skill restrictions can invalidate an otherwise ready party at the entrance.",
              ],
            },
            {
              name: "Molten Gauntlet, Seafloor Sepulcher, and Final Proving Ground",
              start:
                "Reach the Unmoored World. These three trials only appear in that endgame state.",
              finish:
                "Finish all three before activating the final Seafloor Shrine beacon; the point-of-no-return warning matters more than dungeon order.",
              reward:
                "Unmoored equipment, Treatise on Generosity, an Ephemeral Key for a chosen vocation weapon, Dragonslayer’s Mantles, the Dogma Demolisher pawn badge, rings, and upgrade materials.",
              timed: true,
              steps: [
                "Enter the Unmoored World with enough time and resources to finish the expansion trials before the last Seafloor Shrine beacon.",
                "Try Seafloor Sepulcher first. Defeat the Evil Eye and inspect the weapon vault. Each Ephemeral Key opens just one chest, so check the vocation before you spend it.",
                "Enhance the weapon and apply Wyrmfire if you have the materials. Equip it at the next fallen Evil Eye and check for the absorption prompt. Search Molten Gauntlet for the Treatise on Generosity, Reaper’s Tread and Triumpher’s Guerdon.",
                "Clearing both dungeons unlocks the Final Proving Ground. Prepare supplies before starting its sequence of ten fights. You cannot leave midway.",
                "Defeat Final Proving Ground and claim the two Dragonslayer’s Mantles, Dogma Demolisher badge, rings, and enhancement materials.",
                "Leave the Unmoored route only after the trio is complete, then resume the endgame story before the final beacon is activated.",
              ],
              tips: [
                "The seabed trials grant no Offering Flames. The Seafloor Sepulcher vault is the place to look for an Ephemeral Key.",
              ],
            },
            {
              name: "The Obelisks of Benediction",
              start: "Find an Obelisk of Benediction in Norgan after Chilling Tidings. There are nine, one per vocation except Warfarer.",
              finish: "Buy the base skill when you discover the monument. Return during Ruin-Night after Reunion for the Maister challenge.",
              reward: "Weapon skills, a permanent stat increase and a temporary bonus to Spoils drops.",
              timed: false,
              steps: [
                "Budget 2,500 DCP for most base skills. Brontide and Shadebind Bolt are listed at 5,000 each. Trickster has two skill lines.",
                "Offer one Flame at the chosen Obelisk to unlock the rest of its menu. Purchases still cost Discipline Points.",
                "Learn the base skill before its upgrade. Budget 5,000 DCP for the upgrade and 5,000 for the one-time stat boost.",
                "Prioritize lasting upgrades before spending 7,000 DCP on a temporary Spoils bonus.",
                "During Ruin-Night, return to the Obelisk and defeat its Maister spirit. Plan this visit before beating Satanachia to avoid needing a second Ruin-Night.",
              ],
            },
          ],
          power:
            "Equip the early weapons now. Save the Flames for Norgan and the sealed rooms for your return with the Empowered Godsbane Blade.",
        },
        {
          story: "Chapter 2 — Norgan Act I: Chilling Tidings to Sealed History",
          summary:
            "Begin the northern campaign around level 40. Reach the settlement, unlock its essential services between story quests, and use the detailed cards below instead of treating every request as an unnamed checklist item.",
          timed: [],
          objectives: [
            "Choose Brant’s About the new Arisen dialogue at night. Rest at Shakir’s Inn for the nightmare, return to Brant, and question the soldiers; Waldhar is optional background in the gaol or Gracious Hand archives depending on The Caged Magistrate.",
            "Investigate the fallen griffin southwest of Melve. The Arboreal Walkway oxcart is the practical approach; meet Pekdre and stock up on stamina recovery items. Gather Heatstones after reaching Norgan.",
            "After landing, push north toward the wooden fort and Norgandian Settlement rather than fighting everything on the road. Activate the settlement Portcrystal and confirm the Eternal Ferrystone is available.",
            "Take the settlement power break below. Relics of the Past and Hammer and Tongs are the priority unlocks; Sticks and Stones and In for a Hare, in for a Hound make subsequent travel and Relic hunting safer and more productive.",
            "Resume with Jiera’s Rumbles in the North. Activate Rivercave Campground’s Portcrystal, climb the ruined stairs and frozen river, and damage the Fallen Dragon’s front limbs until roughly two to three health bars trigger the scripted finish. Report to Dorin afterward.",
            "For Seeking the Sage, obtain the Spirit Compass and climbing hook, then finish all three riddles: the Mournful Giant’s tusk at Nival Gorge Collapse, Fimbl’s Frozen Wyrmslife Crystal through Beorcan Stronghold, and the Decorative Brooch at Mountain Stronghold. Return to Polyeidus and open the Sphinx chests.",
            "Complete Sealed History with the Vermund Commission: rescue Amos during the ambush, open the stronghold gate and tower route, pass Northwall Campground, defeat the ogre, and activate the Sealed Study Portcrystal.",
            "Let Polyeidus research for one day, rest, and return to close Act I. Keep the detailed Norgan cards below available for request turn-ins, then resume the main story at the Sealed Study when the Castle in the Ice route opens.",
          ],
          detour: {
            title: "Power break 2 — turn the settlement into a working base",
            when:
              "Immediately after Chilling Tidings, with another short pass after Seeking the Sage and Sealed History unlock more requests.",
            why: "Appraisal converts Spoils into equipment, Hal supplies deterministic crafting, Heatstones blunt whiteout attrition, and Freki improves Relic-pile searches. These unlocks matter more than rushing north undergeared.",
            returnWhen:
              "Once you have appraisal and crafting, continue with Rumbles in the North. Start Seeking the Sage and get the Spirit Compass before taking the Heatstone detour.",
          },
          sideQuests: [
            {
              name: "Relics of the Past",
              start: "Talk to Jiera near the settlement bonfire after Chilling Tidings.",
              finish: "Complete this before spending time farming Spoils.",
              reward: "3,000 XP and access to appraisal.",
              timed: false,
              steps: [
                "Bring Jiera one unidentified Spoils item. A pickup is in the wreckage in the second waterfall pool at Valgr Ravine.",
                "Ask Jiera about relics and use the Rift Crystals she gives you to appraise the item.",
                "Use her separate trade option to exchange unwanted Spoils for Rift Crystals.",
              ],
            },
            {
              name: "Hammer and Tongs",
              start: "Speak to Hal in the Norgandian Settlement.",
              finish:
                "Complete early to establish a non-random equipment route; bring or find a climbing hook for the Abandoned Village approach.",
              reward:
                "6,000 XP, Azure Ore, Snowoak Bark, and permanent gear crafting at Hal’s forge.",
              timed: false,
              steps: [
                "Accept Hal’s request for a Winterweed Blossom and mark the Abandoned Village objective.",
                "Approach the village from the north. The southern gate is locked, so circle around the cliff and descend by rappel.",
                "Search the southeast part of the village for the blossom. Check the house chest in that area if you still need a climbing hook.",
                "Return the blossom to Hal and confirm that his forge now offers Norgan gear crafting.",
                "Use crafted pieces to fill weak slots while continuing to appraise Spoils for better randomized stats and skill enhancements.",
              ],
              tips: [
                "Crafting is the dependable fallback when appraisal rolls poorly; it does not replace appraisal, but it prevents a bad streak from stalling the route.",
              ],
            },
            {
              name: "Sticks and Stones",
              start: "During Seeking the Sage, collect the Spirit Compass and Climbing Hook. Find Morgus at the broken bridge northwest of the settlement.",
              finish: "Do this before a long expedition into the snowfields.",
              reward: "Two Heatstone recipes, 3,000 XP and 10,000 gold.",
              timed: false,
              steps: [
                "Accompany Morgus to the first abandoned firepit or ask for the locations and go alone.",
                "Clear nearby enemies, then hit the abandoned firepit until it breaks. Pick up the Heatstone. Repeat until you have three in your inventory.",
                "Deliver all three Heatstones to Ryatt in the Norgandian Settlement.",
                "Craft spares for the next whiteout. Heatstones prevent further loss of maximum Stamina. Use shelter or a Vitalic Drench to recover what you already lost.",
              ],
            },
            {
              name: "In for a Hare, in for a Hound",
              start: "Look for Ilsa near the northern exit of the settlement after Chilling Tidings.",
              finish: "If Ilsa has no request yet, return after exploring outside the village.",
              reward: "Freki can track hidden Relic piles.",
              timed: false,
              steps: [
                "Hunt an alpine hare in one of the indicated areas and bring Ilsa the Alpine Hare Meat.",
                "After she feeds Freki, follow the hound to the coastal chest. Loot it and report to Ilsa.",
                "Give Freki a Scrag of Beast when you want help locating more Spoils.",
              ],
            },
            {
              name: "Oh, to be in Vermund",
              start: "Check with Ilda at her handcart in the settlement after Rumbles in the North.",
              finish: "Complete before Flight in the Night.",
              reward: "Materials, Rift Crystals and access to Ilda’s escort quest.",
              timed: false,
              steps: [
                "Check inn storage first. Gather a Rabbit Pelt, a Noonbloom and a spare Courtly Tunic on one trip to Vermund.",
                "A rabbit outside Vernworth can supply the pelt. Gather the flower at the marked patch or buy one at Aella’s Flower Stand.",
                "Keep a court outfit for any unfinished Vernworth quests. Deliver the three items to Ilda one at a time in that order.",
              ],
            },
            {
              name: "When the Culling Gets Tough",
              start: "Check with Dwayne in the Norgandian Settlement as you finish Seeking the Sage.",
              finish: "Finish both hunts and help Ilsa before moving on to Bout of Passage.",
              reward: "Ring of Brawling and access to Bout of Passage.",
              timed: false,
              steps: [
                "Take Dwayne outside the settlement and clear a group of monsters with him. Let him train for a day or two, then return for a second hunt.",
                "After the second outing, speak to Dwayne at the inn. Come back the next day and talk to Dorin.",
                "Follow Dwayne east to Ilsa. Clear the attackers, including the griffin, and speak to Dwayne.",
              ],
            },
            {
              name: "Bout of Passage",
              start: "Ask Dwayne in the settlement about the contest after When the Culling Gets Tough.",
              finish: "Prepare for an unarmed bout.",
              reward: "The outcome affects the XP and Rift Crystals awarded.",
              timed: false,
              steps: [
                "Talk to Dwayne about the rite and review the contest conditions.",
                "Participate in the fistfight and check the result with Dwayne.",
              ],
            },
            {
              name: "A Direwolf Delicacy",
              start: "Return to Ilsa after In for a Hare, in for a Hound and Rumbles in the North.",
              finish: "Finish this before looking for the missing pup.",
              reward: "Hound’s Scent Pouch and access to A Hound and His Bone.",
              timed: false,
              steps: [
                "Ask Dorin what treat Freki likes. You need a Snowdeer Bone.",
                "Hunt a Snowdeer in northeastern Norgan and bring the bone to Ilsa. Check back with her later.",
              ],
            },
            {
              name: "A Hound and His Bone",
              start: "After A Direwolf Delicacy, check back with Ilsa about the missing pup Skoll.",
              finish: "Bring Skoll back safely for the Lupinity route.",
              reward: "The successful rescue can grant the Treatise on Lupinity.",
              timed: false,
              steps: [
                "Ask Hal to show you where Skoll plays. Search between the rocks for Skoll’s Snowdeer Bone.",
                "Show the bone to Ilsa, then give it to Freki. Follow her to a cave southwest of the village.",
                "Carry the injured pup back to Ilsa on foot. Set him down to fight if necessary and pick him up again.",
                "Use the Treatise on Lupinity to learn the Arisen augment that saves Stamina while traveling with a hound.",
              ],
            },
            {
              name: "The Truant Soldier",
              start: "Once the Commission clears the east exit of Mountain Stronghold, speak to Chrona near Wash in the stronghold hall.",
              finish: "Rescue Amos promptly and check the quest log for the camp follow-up.",
              reward: "35,000 XP and 25,000 gold. Ask Amos about the Ancient Map of Derelict Passage for Soul Searching.",
              timed: false,
              steps: [
                "Take the east elevator out of Mountain Stronghold and head northeast into the snowfield. Listen for Amos near the ruined tower.",
                "Fight off the attackers on the ledge and speak to Amos. He can return to camp on his own.",
                "If the log asks you to check in with Amos, find him at Northwall Campground. Look for his follow-up, The Stranger in the Snowfield.",
              ],
            },
            {
              name: "Village Defense",
              start: "Check with Dorin beside the settlement bonfire after Rumbles in the North, especially after helping Dwayne.",
              finish: "Commit to the night watch when you are ready to stay for the fight.",
              reward: "Ring of Toppling and more crafting options at Hal’s forge. The XP and Rift Crystals vary.",
              timed: false,
              steps: [
                "Agree to guard the settlement while Dorin looks after Hal.",
                "Stay with the defenders, repel the attackers and defeat the Snowfoot. Check Hal’s forge after the watch.",
              ],
            },
            {
              name: "The Stranger in the Snowfield",
              start: "After rescuing Amos, check Northwall Campground or the Sealed Study for his request.",
              finish: "Locate the merchant Aymond before tackling the rest of his requests.",
              reward: "Introduces Aymond and his shop.",
              timed: false,
              steps: [
                "Speak to Amos about the stranger even if you have already met Aymond.",
                "Look for the traveling merchant with a lantern and a large pack around campsites, the settlement and the snowfield roads.",
                "Check in with Amos and Aymond as directed. Ask Amos about the old passage map for Soul Searching.",
              ],
            },
          ],
          power:
            "Appraisal, deterministic crafting, Heatstones, and Freki form the Norgan power loop. Alternate these unlocks with Act I story quests whenever enemy durability or whiteout attrition starts slowing the campaign.",
        },
        {
          story: "Chapter 3 — Norgan Acts II & III: Lorade Castle to Reunion",
          summary:
            "Resume the campaign at the Sealed Study. Clear the castle and transcription route, take one planned request break before the finale, and then return to Mordria Temple for Reunion.",
          timed: [],
          objectives: [
            "After Sealed History, use the Mountain Stronghold elevator and follow Eir into Norgan Snowfield. Pack Heatstones and place a Norgan Portcrystal near the ice wall before committing to the trip.",
            "Travel southeast to Gagana’s Grotto, activate its Portcrystal, and place one saurian on each of three pyres. Defeat Gagana for Firebird Tallow, return to Mountain Stronghold, and use the treated ballista to break the wall.",
            "Descend through Snowfall Valley Cavity, cross the underground lake route to Lorade Castle, and activate the castle Portcrystal. Spare the corpse: destroying it fulfills the nightmare and causes the bad-ending Game Over.",
            "Return to the Sage for guidance, then use the request break below for transmog, augments, and other unlocked rewards before the finale. Keep post-Reunion requests for Chapter 4.",
            "In Soul Searching, transcribe Grotesquerie, Hero’s Blade, and Evil’s Emergence in the Snowfield derelict, find the missing slab section behind the nearby hidden opening, and give Polyeidus a day to research. Rescue Morgus and the explosives at Putrid Copse, breach Lorade Castletown with four casks, activate its campground Portcrystal, and meet the Pathfinder at Abyss Ridge.",
            "In Where There’s a Will, There’s a Way, leave the main pawn guarding Rovall’s remains and accompany Eir. Activate both rampart statues, defeat the three Revenants, ask the Sphinx for Mordria Temple, and beat the Lesser Demon before departure.",
            "Inside Mordria Temple, skip the summit elevator initially. Take the right-hand opening and icy outer descent, defeat the Blemmyae, and use the guard corpse’s key to open Eir’s route. Defeat both Lesser Demons, adjust pawns at the Riftstone, and beat Willan Barbatos before and after his portal.",
            "At Mordria Fault, follow Rovall’s light to continue efficiently, then collect the Godsbane after the Dullahan sequence. Meet Eir at Mordria Temple’s elevator for Reunion: use the summit firepit, attack exposed dragon flesh, clear ghouls with area damage, and shelter behind edge rocks during the charged breath.",
          ],
          detour: {
            title: "Power break 3 — spend Norgan progress before Reunion",
            when:
              "After The Castle in the Ice, while Soul Searching and Where There’s a Will, There’s a Way are opening the mid-to-late request chain.",
            why: "This is the last comfortable pause before the final boss. Prioritize the Frostbright Ring and appraised upgrades for combat. Tailoring only changes appearance.",
            returnWhen:
              "Reaching the Far Shore is complete if available, the useful unlocked requests are turned in, and the best appraised equipment is equipped. Finish both intertwined story quests and defeat the Fallen Dragon before starting post-Reunion cleanup.",
          },
          sideQuests: [
            {
              name: "Reaching the Far Shore",
              start: "Check with Jiera in the settlement after The Castle in the Ice. Ask Ryatt how to cross Lake Norgan.",
              finish: "Recover the treatise and hand it to Hal to enable tailoring.",
              reward: "Tailor Equipment at Hal’s forge. Changing appearance is cosmetic.",
              timed: false,
              steps: [
                "Fight Fimbl north of Mountain Stronghold, inside the stronghold, then over the lake. Use the ballistae on the western shore in the last fight.",
                "Once Fimbl falls, rest a day and cross the frozen lake to Lakeside Grotto. Open the chest there for the tailoring treatise.",
                "Visit Jiera and take the book to Hal. Choose Tailor Equipment and check which armor can receive an appearance you have collected.",
              ],
            },
            {
              name: "Flight in the Night",
              start: "After Oh, to Be in Vermund, speak to Ilda once Polyeidus has moved to the Sealed Study.",
              finish: "Begin at nightfall. Aim to reach the scholar before dawn and return the letter immediately.",
              reward: "Ilda’s shop with Heatstones and other supplies.",
              timed: false,
              steps: [
                "Activate the Sealed Study Portcrystal in advance. Meet Ilda while Dorin is on patrol.",
                "Lead her to the fishing spot for salmon, the Winterweed Blossom and the coldstools beside the bones near the ruins. Defend her when enemies ambush the party.",
                "Escort her into Polyeidus’s chamber at the Sealed Study. Return to Dorin by the settlement bonfire and deliver her letter.",
              ],
            },
            {
              name: "A Howl in the Dark",
              start: "After Sticks and Stones, check with Morgus inside Northwall Campground when you can explore the snowfield.",
              finish: "Hunt at night and bring a source of holy damage.",
              reward: "Reward for retrieving Morgus’s pendant.",
              timed: false,
              steps: [
                "Use the Spirit Compass to track the Blackdog in the snowfield near Gagana’s Grotto.",
                "Dispel its protective aura with a holy weapon or a Mage’s Empyrean. Attack while it is vulnerable.",
                "Loot the Fallen Pendant and give it to Morgus at Northwall Campground.",
              ],
            },
            {
              name: "The Snatching-Beast",
              start: "Find Wash at Mountain Stronghold once the eastern path to Norgan Snowfield opens.",
              finish: "Return all five packs unopened for the best reward.",
              reward: "A full delivery can earn 40,000 XP, 30,000 gold and three level 3 Ancient Spoils, plus supplies.",
              timed: false,
              steps: [
                "Track the Snowfoot to its cave in the snowfield. Pick up two supply packs in the entrance passages.",
                "Fight the Snowfoot and search the chamber for three more packs. Check the rear ledge and cave wall.",
                "Bring the five unopened packs to Wash at Northwall Campground. Choose to keep searching if you are short.",
              ],
            },
            {
              name: "No Spoils Get Left Behind",
              start: "Look for Chrona after The Castle in the Ice. Her missing loot is in Putrid Copse.",
              finish: "Recover the lost haul while exploring the area for Soul Searching.",
              reward: "50,000 gold and 80,000 XP are reported for completion.",
              timed: false,
              steps: [
                "Ask Chrona about the ambush and the Spoils she left behind.",
                "Search Putrid Copse for the missing haul. Check the quest log for the recovery objective before returning to Chrona.",
              ],
            },
            {
              name: "Quilt Me Down With a Feather",
              start: "Check with the traveling merchant Aymond after The Castle in the Ice. Complete The Stranger in the Snowfield if you have yet to meet him.",
              finish: "Finish the plume request before looking for Back to the Temple.",
              reward: "Opens Aymond’s follow-up escort quest.",
              timed: false,
              steps: [
                "Visit Gagana’s nest and collect intact firebird plumes for Aymond’s blanket.",
                "Return the plumes to Aymond and look for his next request near the castletown campground once you have access to the temple.",
              ],
            },
            {
              name: "Hal’s Treasure Hunt",
              start: "Look for Hal after The Castle in the Ice. Complete Village Defense if he still has no request.",
              finish: "Do this before long snowfield journeys to benefit from the ring.",
              reward: "Frostbright Ring and 20,000 gold.",
              timed: false,
              steps: [
                "Approach each of the four wooden posts in the snowfield until it registers on the map.",
                "Connect the west and east posts, then the north and south posts. The treasure is below the intersection.",
                "Break through the soft snow or enter Snowslide Pass from the north. Collect the Rusted Ring and bring it back to Hal for restoration.",
              ],
            },
          ],
          power:
            "This break converts mid-story unlocks into a finished pre-finale loadout: appraised Relic gear, transmog, useful settlement rewards, and Obelisk skills. Reunion is the checkpoint that opens the post-game route.",
        },
        {
          story: "Chapter 4 — Post-story: Into Rancor, Empowered Rancors, and the true ending",
          summary:
            "Reunion is not the end of the build. Seal the Rancor Vortexes, prepare for a stat-and-stamina boss rather than an elemental trick, defeat Satanachia, and then clean up the post-game requests and rematches.",
          timed: [],
          objectives: [
            "After Reunion, speak to Polyeidus at Castletown Campground, then meet the Pathfinder at Abyss Ridge to begin Into Rancor and receive the Soulless Godsbane.",
            "During Ruin-Night, defeat the Maister spirits at the Obelisks you want to complete. Use the Eye of the Sphinx from inventory to reveal purple Rancor Vortex icons. Mark four encounters and prepare appraised equipment, advanced Obelisk skills, healing, and stamina support.",
            "Clear each Vortex’s sealed waves and minibosses, collect the rewards, and return to the Pathfinder after four are complete.",
            "Brandish the empowered Blade of Rancor at the bridge to open Niflhel. Use the nearby camp to finalize gear, augments, food, and pawn composition before jumping.",
            "Defeat Satanachia in Niflhel Depth. Aim for the third eye on the head, especially when the red orb appears. Carry Wakestones and curatives for a long fight.",
            "Use Empowered Rancor encounters and repeat Vortex clears to farm high-tier Spoils and refine the build. Appraise level-5 rewards and keep the deterministic crafting fallback for weak slots.",
            "Check for A Keepsake, for Your Sake, Back to the Temple and Beyond Ruin-Night. Finish other base-game goals before New Game+. Using the Blade of Rancor again at Abyss Ridge restarts Ruin-Night until you beat Satanachia again.",
          ],
          detour: {
            title: "Final power check — build for Rancors, not the credits",
            when:
              "Immediately after Reunion and again after the first four Vortex clears if Satanachia is outlasting the party.",
            why: "Satanachia is an endurance and stat check. More appraisal rolls, advanced skills, and a stable sustain setup provide real progress where searching for an elemental exploit does not.",
            returnWhen:
              "Four Vortexes are sealed, the best appraised gear and advanced skills are equipped, and the party can sustain the Satanachia attempt. After victory, switch to post-game request cleanup and repeatable reward farming.",
          },
          sideQuests: [
            {
              name: "Into Rancor: the four Rancor Vortexes",
              start:
                "After Reunion, speak to Polyeidus at Castletown Campground and then the Pathfinder at Abyss Ridge.",
              finish:
                "Seal four Vortexes and return to the Pathfinder to open the route to Niflhel.",
              reward:
                "Vortex loot and access to Satanachia, the 500,000 XP Into Rancor completion reward, and the true-ending route.",
              timed: false,
              steps: [
                "Complete Reunion, then start Into Rancor through Polyeidus and the Pathfinder.",
                "Receive the Soulless Godsbane and activate the Eye of the Sphinx from inventory to reveal purple Vortex icons.",
                "Choose four icons and prepare for sealed arena fights with area damage, healing, and enough stamina sustain for multiple waves.",
                "Enter a Vortex, defeat the incoming waves and minibosses, and collect the reward before the area is considered secure.",
                "Repeat the process at three more Vortexes, returning to camp or an inn between attempts if supplies run low.",
                "Track the four completions in the quest log and avoid starting the Niflhel sequence with objectives still unresolved.",
                "Check that you have received the Blade of Rancor. Return to the Pathfinder at Abyss Ridge and choose Proffer the blade when ready.",
                "Prepare at the nearby camp, then jump from the bridge to continue Into Rancor in Niflhel Depth.",
              ],
              tips: [
                "Each Vortex seals its area and sends several minibosses as well as ordinary waves. Treat it as a sustained encounter, not a single boss pull.",
              ],
            },
            {
              name: "Empowered Rancor encounters",
              start:
                "Post-Reunion Norgan Rancor content; use the Into Rancor route and later repeat clears to access and farm the harder encounters.",
              finish:
                "Optional and repeatable. Return when high-tier Spoils or encounter rewards justify the preparation and supply cost.",
              reward:
                "Endgame encounter loot and farmable high-tier Spoils, including level-5 equipment rolls from Empowered Rancor bosses.",
              timed: false,
              steps: [
                "Finish Reunion before treating Empowered Rancors as a farming route; appraised Norgan gear and advanced Obelisk skills are the expected baseline.",
                "Appraise recent Spoils at Jiera, craft any missing baseline pieces with Hal, and equip the best combination for the active vocation.",
                "Buy the relevant advanced skill forms with DCP and Offering Flames, then equip augments and a healer that can sustain a long fight.",
                "Stock Heatstones, healing, and stamina supplies before travelling, and activate nearby Portcrystals to shorten repeat attempts.",
                "Select an Empowered Rancor encounter and clear its supporting waves or minions first so the party is not surrounded during the boss phase.",
                "During the boss phase, preserve stamina for sustained damage and recovery rather than spending the entire bar on one opening.",
                "Adapt your target to the boss. For Satanachia, aim for the third eye when it starts casting.",
                "Claim the Spoils and repeat only while the rewards improve the build or complete the post-game request cleanup.",
              ],
              tips: [
                "Fallen Dragon guarantees a high-tier reward, while Empowered Rancor bosses are the documented repeatable source for level-5 Spoils after the story.",
                "If attempts become supply-heavy, return to deterministic crafting and Obelisk upgrades instead of repeatedly entering underprepared.",
              ],
            },
            {
              name: "Satanachia in Niflhel Depth",
              start:
                "Into Rancor after four Rancor Vortexes and the Pathfinder’s bridge sequence.",
              finish:
                "Defeat Satanachia for the true ending. Death after the normal ending can show a special defeat cutscene; reload and retry.",
              reward:
                "500,000 XP for Into Rancor, additional XP, Discipline Points, and rare Spoils from Satanachia, plus Norgan’s restored skies.",
              timed: false,
              steps: [
                "Seal four Rancor Vortexes and return to the Pathfinder at Abyss Ridge.",
                "Brandish the empowered Blade of Rancor at the bridge, then stop at the nearby camp before opening the fight.",
                "Equip the best appraised weapons and armor, advanced Obelisk skills, augments, cooked meat, and a dependable healer. Bring a ranged option for the third eye if your party allows it.",
                "Jump from the bridge into Niflhel Depth and engage Satanachia with a plan for a direct endurance fight.",
                "Maintain damage only while the party can sustain it; preserve enough stamina and healing to survive the full encounter rather than relying on a short burst.",
                "Defeat Satanachia to restore daylight and see Norgan’s true ending. Treat the empowered rematch as a separate goal.",
              ],
              tips: [
                "Use ranged attacks on the third eye when Satanachia channels the red orb. Interrupting the cast can prevent a dangerous hex.",
              ],
            },
            {
              name: "A Keepsake, for Your Sake",
              start: "After Reunion, check for the northern tremor and consult Polyeidus. Recheck once daylight returns if the quest has not appeared.",
              finish: "Finish the investigation and check the reward before moving on.",
              reward: "Reported outcomes include either a Treatise on Proficiency or ten Norgan Ducats.",
              timed: false,
              steps: [
                "Ask Polyeidus about the tremor to the north and track the investigation in the quest log.",
                "If you receive the Treatise on Proficiency, use it to unlock the Arisen augment that reduces Stamina use for top-level weapon skills.",
              ],
              tips: [
                "The precise condition for receiving the treatise instead of Ducats is unconfirmed.",
              ],
            },
            {
              name: "Back to the Temple",
              start: "After Quilt Me Down with a Feather, check with Aymond at Castletown Campground once Mordria Temple is accessible.",
              finish: "Protect Aymond during the trip through the temple.",
              reward: "Rewards depend on the outcome. The best reported results include three level 4 Ancient armor Spoils.",
              timed: false,
              steps: [
                "Meet Aymond to begin his expedition for his grandfather’s journal.",
                "Stay near him in Mordria Temple, clear enemies along the way and make sure he reaches each stop safely.",
              ],
            },
            {
              name: "Beyond Ruin-Night",
              start: "After restoring daylight, look for a letter at the Norgandian Inn.",
              finish: "Read Eir’s letter before triggering another Ruin-Night.",
              reward: "100,000 XP and 8,000 Rift Crystals are reported.",
              timed: false,
              steps: [
                "Check the spare bed in the Norgandian Inn and read the letter.",
                "Track Eir’s follow-up in the quest log. This guide has not verified the later steps.",
              ],
            },
          ],
          power:
            "The post-game loop is appraisal, advanced skills, Vortex clears, and repeatable Empowered Rancor rewards. Satanachia is the true-ending checkpoint; afterward, only optional optimization and request cleanup remain.",
        },
      ],
    },
    ...darkArisenWalkthroughSections.flatMap((section) => section.blocks),
  ],
};

const dd2DarkArisenItinerary = dd2DarkArisenBaseSection.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);

if (!dd2DarkArisenItinerary) {
  throw new Error("The Dark Arisen route is missing its itinerary.");
}

const dd2DarkArisenOptionalSpec: OptionalContentSpec = {
  number: 9,
  id: "dd2-optional-dark-arisen",
  navLabel: "Optional 9 · Dark Arisen",
  title: "Optional Content 9 — Dark Arisen dungeons, Relics, and crafting",
  summary:
    "This directory covers Lost Rites gear, Obelisk skills, randomized Relics, Norgan appraisal and crafting unlocks, and post-Reunion Rancors. Story-only readers can skip this section and resume at the return checkpoint in each chapter.",
  storySectionId: "dd2-dark-arisen-integrated",
  storyLabel: "Dark Arisen story",
  stageIndexes: [0, 1, 2, 3],
};

const dd2DarkArisenOptionalSpecs = [dd2DarkArisenOptionalSpec];

export const dd2DarkArisenIntegratedSection: GuideSection = {
  ...dd2DarkArisenBaseSection,
  blocks: dd2DarkArisenBaseSection.blocks.map((block) =>
    block === dd2DarkArisenItinerary
      ? withOptionalSectionLinks(
          dd2DarkArisenItinerary,
          dd2DarkArisenOptionalSpecs,
        )
      : block,
  ),
};

export const dd2DarkArisenOptionalSection = makeOptionalGuideSection(
  dd2DarkArisenOptionalSpec,
  dd2DarkArisenItinerary.stages,
  "/game/dragons-dogma-2",
  "dd2-dark-arisen-integrated",
);