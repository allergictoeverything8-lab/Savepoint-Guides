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
            "Reach Vernworth during Seat of the Sovran. The expansion is not available from the Unmoored World, so start it before committing to that endgame state.",
            "At night, find Captain Brant in Vernworth’s Stardrop Inn and choose About the uncovered ruins. He directs you toward Darkhorde Cave, southwest of Malachite Forest.",
            "Enter Devilkin Hollow, clear its introductory trial, and claim the Proving Ground Compass, Offering Flame, and fixed weapon rewards.",
            "Use the compass from your inventory to reveal the other proving grounds. Clear Daemon’s Corral and Sunken Spire when their weapon rewards suit your vocations.",
            "Take the first Offering Flames and new weapon skills to the Obelisks of Benediction. Spend on the party you actually field instead of saving every unlock for later.",
            "Return to Brant when you are roughly level 40 and ready for the northern expedition. Choose About the new Arisen to begin Norgan; leave blade-locked rooms and Unmoored trials for their proper chapters.",
          ],
          detour: {
            title: "Power break 1 — fixed weapons before the Norgan jump",
            when: "After Devilkin Hollow, with a short return after Daemon’s Corral and Sunken Spire.",
            why: "The first-clear chests provide deterministic weapons and Offering Flames, making this a faster and more reliable upgrade than ordinary early XP grinding.",
            returnWhen:
              "The accessible Vermund first-clear chests are looted, the best weapon is equipped, and your initial Obelisk purchases are made. Resume with Brant’s new-Arisen dialogue rather than attempting locked final rooms.",
          },
          sideQuests: [
            {
              name: "Devilkin Hollow and the Proving Ground Compass",
              start:
                "Captain Brant’s About the uncovered ruins dialogue at night in Vernworth’s Stardrop Inn.",
              finish:
                "Clear the introductory proving ground once; unlike most Lost Rites, Devilkin Hollow remains completed rather than becoming a routine respawn farm.",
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
                "The unique first-clear loot is not replaced if sold or dismantled. Repeat-clear chests generally downgrade to gold and Ferrystones.",
              ],
            },
            {
              name: "Daemon’s Corral",
              start:
                "Reveal the proving ground with the Proving Ground Compass after Devilkin Hollow.",
              finish:
                "Clear the accessible route now. Its final treasure room requires the Empowered Godsbane Blade, so return later if the party lacks it.",
              reward:
                "Scarbrand, Prickled Pomander, Nerodia, Mystic Eye, and an Offering Flame on the first clear.",
              timed: false,
              steps: [
                "Select Daemon’s Corral from the revealed map markers and travel there with equipment suited to the reward you want.",
                "Check the entry and trial rules before entering; do not assume a later restriction has already been lifted on this first run.",
                "Clear the enemies and encounters along the main route while preserving enough resources for the final room.",
                "If the Empowered Godsbane Blade is unavailable, note the locked final-room objective and leave rather than treating the dungeon as incomplete forever.",
                "Return with the empowered blade when available, open the final room, and claim the fixed first-clear equipment and Offering Flame.",
                "Compare the rewards with your equipped gear immediately; a fixed weapon is only a power spike if the party can actually use it.",
              ],
              tips: [
                "Match this dungeon and Sunken Spire to your vocations. There is little value in rushing both if neither reward improves the active party.",
              ],
            },
            {
              name: "Sunken Spire",
              start:
                "Use the Proving Ground Compass after Devilkin Hollow to reveal the Vermund dungeon.",
              finish:
                "Complete the first-clear route and return with the Empowered Godsbane Blade for the final room if necessary.",
              reward:
                "Memento Draco, Iridian Sigils, Kinslayer, Cavicorn Bow, Staunch Sabatons, and an Offering Flame.",
              timed: false,
              steps: [
                "Travel to Sunken Spire from its compass-revealed marker and prepare for corrupted encounters and a longer dungeon route.",
                "Read the trial condition, then enter with a party that can handle both the enemies and the reward’s intended vocation.",
                "Advance through the spire, clearing encounters and checking side treasure rooms as you go.",
                "At the Empowered Godsbane Blade gate, either use the blade to continue or record the room for a later return.",
                "Claim the first-clear chest, including the Offering Flame and any weapon or armor that improves the current build.",
                "Spend the new Flame at an Obelisk before resuming Norgan preparation; do not leave the upgrade sitting unused in inventory.",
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
                "At Mired Conduit in Battahl, treat it as a late-game trial, clear the route, and collect the Allegoric Plate, Meteoric Cuisses, and Offering Flame.",
                "Before Embersand Mine, remove grimoires and enchanted weapons; enter within that restriction and claim the Glory Laurel, Eldritch Threnody, Canopy of Plenty, Padarn’s Wrap, and Flame.",
                "For Shrouded Warren, bring only the Arisen and main pawn. Clear it as a duo for Lex Talionis, Insidiator’s Boots, gold, Dragonsbane and Exorcism rings, and the Flame.",
                "For Precipitous Catacombs, switch the Arisen to Archer or Magick Archer before entry and use that vocation to complete the trial.",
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
                "Unmoored equipment, Treatise on Generosity, Ephemeral Keys and a chosen vocation weapon, Dragonslayer’s Mantles, the Dogma Demolisher pawn badge, rings, and upgrade materials.",
              timed: true,
              steps: [
                "Enter the Unmoored World with enough time and resources to finish the expansion trials before the last Seafloor Shrine beacon.",
                "Clear Molten Gauntlet and search its rewards for Reaper’s Tread, Triumpher’s Guerdon, Treatise on Generosity, Evil Eye drops, and an Ephemeral Key instead of a normal Offering Flame.",
                "Clear Seafloor Sepulcher and use its single-use Ephemeral Key deliberately on the vocation weapon you most need.",
                "Complete both other Unmoored trials to satisfy Final Proving Ground’s prerequisites, then prepare for its achievement-related encounters.",
                "Defeat Final Proving Ground and claim the two Dragonslayer’s Mantles, Dogma Demolisher badge, rings, and enhancement materials.",
                "Leave the Unmoored route only after the trio is complete, then resume the endgame story before the final beacon is activated.",
              ],
              tips: [
                "The Unmoored trials use Ephemeral Keys rather than the regular-world Offering Flame economy.",
              ],
            },
            {
              name: "Offering Flames, Obelisk skills, and advanced forms",
              start:
                "Claim an Offering Flame from a regular-world Lost Rites first clear and visit an Obelisk of Benediction.",
              finish:
                "Repeatable and untimed. Buy for the active party now, then return after the Norgan story for Maister skills.",
              reward:
                "New vocation weapon skills, advanced forms, and post-story Maister skills.",
              timed: false,
              steps: [
                "Finish a regular-world proving ground and take its Offering Flame from the first-clear rewards.",
                "At the relevant Obelisk, spend 2,500 Discipline Points on the new base skill for a vocation you actively use.",
                "Earn the advanced form by meeting its normal requirement: generally 5,000 DCP with the base version already learned.",
                "Spend the Offering Flame from the nine regular-world Lost Rites to unlock the advanced form instead of leaving it in storage.",
                "For Trickster, check both new base/advanced pairs rather than assuming it follows the single-skill pattern of other vocations.",
                "After the Norgan main quest, return to the Obelisk and defeat the Maister spirit to unlock the additional Maister skill.",
                "Equip the new skill and test it before returning to the story; if farming Spoils, consider the 7,000-DCP vocation drop-rate boost that lasts 24 hours.",
              ],
              tips: [
                "Norgan Relic equipment cannot use the base-game blacksmith upgrade route, so skill and augment choices carry more of the build.",
              ],
            },
          ],
          power:
            "Fixed first-clear weapons, Relic-independent Obelisk skills, and advanced forms give the party a real early upgrade. This break ends as soon as those rewards are equipped; blade-locked and Unmoored dungeons stay on the later route.",
        },
        {
          story: "Chapter 2 — Norgan Act I: Chilling Tidings to Sealed History",
          summary:
            "Begin the northern campaign around level 40. Reach the settlement, unlock its essential services between story quests, and use the detailed cards below instead of treating every request as an unnamed checklist item.",
          timed: [],
          objectives: [
            "Choose Brant’s About the new Arisen dialogue at night. Rest at Shakir’s Inn for the nightmare, return to Brant, and question the soldiers; Waldhar is optional background in the gaol or Gracious Hand archives depending on The Caged Magistrate.",
            "Investigate the fallen griffin southwest of Melve. The Arboreal Walkway oxcart is the practical approach; meet Pekdre, pack Heatstones and stamina supplies, and confirm the flight only when ready for Norgan.",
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
              "Relics of the Past and Hammer and Tongs are complete, Heatstone crafting is available, and Freki is recruited or her quest is underway. Finish Rumbles in the North and Seeking the Sage before spending time on lower-priority requests.",
          },
          sideQuests: [
            {
              name: "Relics of the Past",
              start:
                "Speak to Jiera in the Norgandian Settlement after Chilling Tidings.",
              finish:
                "Complete immediately on arrival; appraisal underpins the rest of Norgan’s equipment loop.",
              reward:
                "3,000 XP and permanent access to Jiera’s Spoils appraisal.",
              timed: false,
              steps: [
                "Find Jiera in the settlement and accept her request for relics before leaving on the northern story route.",
                "Collect the requested relics around the settlement and nearby Norgan terrain, using the quest markers to identify the correct objects.",
                "Return the full request to Jiera and complete the appraisal demonstration.",
                "Open the Appraisal menu and test it on a Spoils item so the new equipment or resource result is clear.",
                "From now on, appraise new Spoils toward the active vocations and exchange unwanted results for resources instead of hoarding unidentified pieces.",
              ],
              tips: [
                "This is the highest-priority settlement quest. Later Relic and crafting advice assumes appraisal is already unlocked.",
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
              start:
                "Begin Seeking the Sage and speak to Morgus at Broken Bridge.",
              finish:
                "Complete before long whiteout journeys so Heatstone recipes are available when exposure becomes the real threat.",
              reward: "Heatstone recipes.",
              timed: false,
              steps: [
                "Start Seeking the Sage, then make the trip to Broken Bridge and speak to Morgus to accept the request.",
                "Read Morgus’s material list and keep it active while travelling so gathering does not require a separate backtracking trip.",
                "Follow the marked gathering objectives and collect the requested sticks and stones rather than substituting similarly named materials.",
                "Return the completed material request to Morgus and confirm the Heatstone recipes have been added.",
                "Craft Heatstones before the next long expedition. They protect the party for a duration; shelter or an inn is still needed to recover Stamina already lost to Chilled.",
              ],
              tips: [
                "Thermal equipment delays Chilled, while Warming Salves address frostbite and ice-bound. They are not interchangeable with Heatstones.",
              ],
            },
            {
              name: "In for a Hare, in for a Hound",
              start:
                "Speak to Ilsa in the Norgandian Settlement and accept her request.",
              finish:
                "Complete early in Norgan so Freki can join Relic-pile searches.",
              reward: "Freki’s recruitment and assistance locating Relic piles.",
              timed: false,
              steps: [
                "Find Ilsa in the Norgandian Settlement and start the hound quest before heading into the snowfield.",
                "Follow the active quest marker to Ilsa’s indicated objective and complete the hound-related encounter or errand in order.",
                "Return to Ilsa for the turn-in and confirm that Freki has joined the settlement party support.",
                "Feed Freki meat before a Relic-hunting trip so she can help locate piles.",
                "Use the next gathering run to test her tracking, then return to the main Norgan quest with a fresh supply of Spoils to appraise.",
              ],
              tips: [
                "Freki is a search aid, not a substitute for appraisal. Bring the Spoils she helps uncover back to Jiera.",
              ],
            },
            {
              name: "Oh, to be in Vermund",
              start:
                "Norgandian Settlement after completing Relics of the Past.",
              finish:
                "Complete the settlement request and retain it as the prerequisite for Flight in the Night.",
              reward:
                "Quest completion and progress toward Flight in the Night, which opens Ilda’s store.",
              timed: false,
              steps: [
                "Finish Relics of the Past so the settlement request can appear.",
                "Return to the Norgandian Settlement and accept Oh, to be in Vermund from its quest giver.",
                "Use the active quest marker to reach the current objective and complete the request in the order shown by the log.",
                "Return to the settlement for the turn-in, then check whether Sealed History is also complete; Flight in the Night needs both prerequisites.",
              ],
              tips: [
                "The imported guide lists this quest’s unlock and follow-up but not objective-level locations. Follow the in-game marker rather than guessing at a route.",
              ],
            },
            {
              name: "When the Culling Gets Tough",
              start:
                "Norgandian Settlement after completing Seeking the Sage.",
              finish:
                "Turn in the request to open Bout of Passage.",
              reward:
                "Quest completion and access to Bout of Passage.",
              timed: false,
              steps: [
                "Finish all three Sage’s Wisdom riddles and conclude Seeking the Sage.",
                "Return to the Norgandian Settlement and accept When the Culling Gets Tough.",
                "Prepare a combat-ready party, then follow the quest marker to the marked culling objective.",
                "Complete the encounter and any remaining log objectives before leaving the area.",
                "Return to the settlement, turn in the request, and check the newly available Bout of Passage.",
              ],
              tips: [
                "The source index documents the unlock chain but not individual targets; use the live objective list for the exact enemy or destination.",
              ],
            },
            {
              name: "Bout of Passage",
              start:
                "Norgandian Settlement after When the Culling Gets Tough.",
              finish:
                "Complete the passage challenge and return for the settlement turn-in.",
              reward:
                "The exact reward is not listed in the imported guide; check the in-game offer before accepting.",
              timed: false,
              steps: [
                "Complete When the Culling Gets Tough and return to the settlement.",
                "Accept Bout of Passage and review its active conditions before choosing a destination.",
                "Prepare the equipment and party required by the current objective, then follow the marker to the bout.",
                "Finish the marked challenge without abandoning the quest midway, and collect any completion reward shown in the log.",
                "Return to the Norgandian Settlement to close the request before resuming the Norgan story.",
              ],
              tips: [
                "This is a named follow-up, not part of a generic settlement sweep. Complete its prerequisite first so the correct quest is offered.",
              ],
            },
            {
              name: "A Direwolf Delicacy",
              start:
                "Norgandian Settlement after In for a Hare, in for a Hound.",
              finish:
                "Complete Freki’s follow-up request and unlock the next hound quest in the chain.",
              reward:
                "Quest completion and access to A Hound and His Bone.",
              timed: false,
              steps: [
                "Finish In for a Hare, in for a Hound so Freki’s follow-up becomes available.",
                "Return to the Norgandian Settlement and accept A Direwolf Delicacy.",
                "Read the requested delicacy objective and follow the active marker while gathering supplies on the normal Norgan route.",
                "Complete the marked handoff or encounter, then return to the settlement rather than assuming the quest ends in the field.",
                "Turn in the request and check for A Hound and His Bone before starting another long expedition.",
              ],
              tips: [
                "Keep this chain with the Freki unlock. The source index establishes the order but does not provide a reliable item-location route.",
              ],
            },
            {
              name: "A Hound and His Bone",
              start:
                "Norgandian Settlement after A Direwolf Delicacy.",
              finish:
                "Finish the hound chain and claim its Lupinity-related reward.",
              reward: "Lupinity-related reward.",
              timed: false,
              steps: [
                "Complete A Direwolf Delicacy and revisit the settlement quest giver.",
                "Accept A Hound and His Bone and inspect the current bone-related objective in the quest log.",
                "Travel to the marked objective with Freki’s support available and complete the request as directed.",
                "Return to the settlement for the final handoff and collect the reward.",
                "If the reward grants the Lupinity augment, read its Treatise and equip it at camp; it reduces jump and dash Stamina use while the hound accompanies you.",
              ],
              tips: [
                "The imported index identifies the Lupinity connection but not the exact intermediate route, so keep the quest active while following its marker.",
              ],
            },
            {
              name: "The Truant Soldier",
              start:
                "Norgandian Settlement after Sealed History.",
              finish:
                "Resolve the soldier’s marked objective and return to the settlement for Spoils.",
              reward: "Spoils.",
              timed: false,
              steps: [
                "Complete Sealed History, including the Sealed Study research wait, to unlock the request.",
                "Return to the Norgandian Settlement and accept The Truant Soldier.",
                "Follow the marker toward the soldier’s indicated location, keeping the party supplied for the northern route.",
                "Complete the encounter, escort, or handoff shown by the active objective without assuming it ends at the first conversation.",
                "Return to the settlement for the turn-in and receive the Spoils reward.",
                "Take the Spoils to Jiera for appraisal before resuming the Castle in the Ice story route.",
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
            why: "This is the last comfortable pause before the final boss. Transmog, settlement rewards, new augments, and appraised upgrades all improve the party without requiring post-game unlocks.",
            returnWhen:
              "Reaching the Far Shore is complete if available, the useful unlocked requests are turned in, and the best appraised equipment is equipped. Finish both intertwined story quests and defeat the Fallen Dragon before starting post-Reunion cleanup.",
          },
          sideQuests: [
            {
              name: "Reaching the Far Shore",
              start:
                "Progress Soul Searching; the quest route uses the Norgandian Settlement and Sealed Study.",
              finish:
                "Complete before post-Reunion cleanup if you want Norgan armor transmog available for the rest of the route.",
              reward:
                "Tailor Equipment at Hal, allowing appraised Norgan armor to change appearance.",
              timed: false,
              steps: [
                "Advance Soul Searching until the Far Shore request becomes available.",
                "Start from the indicated settlement or Sealed Study contact and follow the active route objectives in order.",
                "Complete the shore/travel objectives shown in the log, keeping Heatstones and the Spirit Compass available for whiteout navigation.",
                "Return for the final turn-in and confirm that Tailor Equipment has unlocked at Hal’s forge.",
                "Use Tailor Equipment on appraised Norgan armor to select a preferred appearance without discarding its Relic stats and enhancements.",
                "Equip the finished set and return to Soul Searching or Where There’s a Will, There’s a Way.",
              ],
              tips: [
                "Base-game armor is not generally made transmoggable by this unlock; the documented use is appraised Norgan armor.",
              ],
            },
            {
              name: "Flight in the Night",
              start:
                "Norgandian Settlement after both Oh, to be in Vermund and Sealed History.",
              finish:
                "Complete the request chain and check Ilda’s newly opened store.",
              reward:
                "Quest completion and access to Ilda’s store.",
              timed: false,
              steps: [
                "Verify that Oh, to be in Vermund and Sealed History are both complete.",
                "Return to the Norgandian Settlement and accept Flight in the Night.",
                "Follow the active request marker through its current objectives, completing each handoff before advancing the main story.",
                "Return to the settlement for the turn-in and confirm that Ilda’s store is available.",
                "Browse Ilda’s stock for useful supplies before leaving, then resume the Lorade story route.",
              ],
              tips: [
                "The source index confirms both prerequisites and Ilda’s store, but not the intermediate objective locations.",
              ],
            },
            {
              name: "A Howl in the Dark",
              start:
                "Northwall Campground after The Castle in the Ice.",
              finish:
                "Resolve the campground request and return to the castle/Mordria route.",
              reward:
                "The exact reward is not listed in the imported guide; check the quest offer in game.",
              timed: false,
              steps: [
                "Complete The Castle in the Ice and make sure the Northwall Campground route is active.",
                "Travel to Northwall Campground and accept A Howl in the Dark.",
                "Prepare for a snowfield trip with Heatstones and the Spirit Compass before following the request away from shelter.",
                "Use the active marker to locate the howl’s source and complete the marked encounter or investigation.",
                "Return to the quest contact for the turn-in, then rejoin the main route toward Lorade Castletown and Mordria.",
              ],
            },
            {
              name: "The Snatching-Beast",
              start:
                "Norgan Snowfield after Sealed History.",
              finish:
                "Complete the snowfield hunt and return to the quest contact.",
              reward:
                "The exact reward is not listed in the imported guide; check the quest offer in game.",
              timed: false,
              steps: [
                "Finish Sealed History and enter Norgan Snowfield with cold-weather supplies.",
                "Locate The Snatching-Beast quest start and accept the hunt.",
                "Follow the active trail or marker to the beast’s indicated area rather than searching the entire snowfield blindly.",
                "Prepare for close combat, complete the marked beast encounter, and collect any objective items shown in the log.",
                "Return to the quest contact for the turn-in, then resume the Castle in the Ice or Soul Searching route.",
              ],
            },
            {
              name: "No Spoils Get Left Behind",
              start:
                "Putrid Copse after Sealed History.",
              finish:
                "Protect Chrona through the marked encounter and complete the turn-in.",
              reward:
                "The exact reward is not listed in the imported guide; check the quest offer in game.",
              timed: false,
              steps: [
                "Complete Sealed History, then travel to Putrid Copse with a party that can control groups of enemies.",
                "Find and accept No Spoils Get Left Behind before advancing the Lorade Castletown objective.",
                "Review Chrona’s protection condition and position the party so enemies cannot surround the back line.",
                "Use area attacks to clear threats quickly while keeping Chrona alive through the marked encounter.",
                "Confirm the protection objective is complete, collect the turn-in reward, and return to Soul Searching.",
              ],
            },
            {
              name: "Quilt Me Down With a Feather",
              start:
                "Norgandian Settlement after The Stranger in the Snowfield.",
              finish:
                "Complete the request for the Firebird Cloak and satisfy the prerequisite for Back to the Temple.",
              reward: "Firebird Cloak.",
              timed: false,
              steps: [
                "Complete The Stranger in the Snowfield first; this request depends on that quest even though both are optional.",
                "Return to the Norgandian Settlement and accept Quilt Me Down With a Feather.",
                "Follow the active marker through the feather-related objectives, using the log to identify each required handoff.",
                "Return to the settlement for the final turn-in and receive the Firebird Cloak.",
                "Equip or store the cloak for cold-weather travel, then check the post-Reunion Back to the Temple chain before leaving.",
              ],
              tips: [
                "Back to the Temple requires both Reunion and this quest, so finishing it now prevents a later prerequisite detour.",
              ],
            },
            {
              name: "Hal’s Treasure Hunt",
              start:
                "Norgandian Settlement after the village-defense prerequisite is complete.",
              finish:
                "Finish Hal’s search and claim the Frostbright Ring.",
              reward: "Frostbright Ring.",
              timed: false,
              steps: [
                "Confirm that the village-defense prerequisite has been satisfied before expecting Hal’s request.",
                "Speak to Hal in the Norgandian Settlement and accept the treasure hunt.",
                "Read his current clue, follow the active treasure markers, and complete each search stage in sequence.",
                "Return to Hal after the final objective rather than treating the last treasure interaction as the turn-in.",
                "Claim the Frostbright Ring, equip it if it suits the build, and resume the story route.",
              ],
              tips: [
                "The imported index names the village-defense prerequisite but does not identify it more precisely; do not substitute Hammer and Tongs without checking the live unlock state.",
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
            "Use the Eye of the Sphinx from inventory to reveal purple Rancor Vortex icons. Mark four encounters and prepare appraised equipment, advanced Obelisk skills, healing, and stamina support.",
            "Clear each Vortex’s sealed waves and minibosses, collect the rewards, and return to the Pathfinder after four are complete.",
            "Brandish the empowered Blade of Rancor at the bridge to open Nifhel. Use the nearby camp to finalize gear, augments, food, and pawn composition before jumping.",
            "Defeat Satanachia in Nifhel Depth. The encounter has no elemental weakness, resistances, status susceptibility, or conventional weak point to exploit; win through equipment, augments, survival, and sustained stamina.",
            "Use Empowered Rancor encounters and repeat Vortex clears to farm high-tier Spoils and refine the build. Appraise level-5 rewards and keep the deterministic crafting fallback for weak slots.",
            "Finish A Keepsake, for Your Sake, Back to the Temple, and Beyond Ruin-Night as their prerequisites come online, then return to free roam or New Game+ with the true ending complete.",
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
                "Seal four Vortexes and return to the Pathfinder to open the route to Nifhel.",
              reward:
                "Vortex loot and access to Satanachia, the 500,000 XP Into Rancor completion reward, and the true-ending route.",
              timed: false,
              steps: [
                "Complete Reunion, then start Into Rancor through Polyeidus and the Pathfinder.",
                "Receive the Soulless Godsbane and activate the Eye of the Sphinx from inventory to reveal purple Vortex icons.",
                "Choose four icons and prepare for sealed arena fights with area damage, healing, and enough stamina sustain for multiple waves.",
                "Enter a Vortex, defeat the incoming waves and minibosses, and collect the reward before the area is considered secure.",
                "Repeat the process at three more Vortexes, returning to camp or an inn between attempts if supplies run low.",
                "Track the four completions in the quest log and avoid starting the Nifhel sequence with objectives still unresolved.",
                "Return to the Pathfinder at Abyss Ridge and use the empowered Blade of Rancor at the bridge when ready.",
                "Prepare at the nearby camp, then jump from the bridge to continue Into Rancor in Nifhel Depth.",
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
                "Use exposed attack opportunities when they appear, but do not assume an elemental exploit; Satanachia specifically has none, and each encounter should be assessed on its own behavior.",
                "Claim the Spoils and repeat only while the rewards improve the build or complete the post-game request cleanup.",
              ],
              tips: [
                "Fallen Dragon guarantees a high-tier reward, while Empowered Rancor bosses are the documented repeatable source for level-5 Spoils after the story.",
                "If attempts become supply-heavy, return to deterministic crafting and Obelisk upgrades instead of repeatedly entering underprepared.",
              ],
            },
            {
              name: "Satanachia in Nifhel Depth",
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
                "Equip the best appraised weapons and armor, advanced Obelisk skills, augments, cooked meat, and a dependable healer. Do not build around an assumed Satanachia weakness.",
                "Jump from the bridge into Nifhel Depth and engage Satanachia with a plan for a direct endurance fight.",
                "Maintain damage only while the party can sustain it; preserve enough stamina and healing to survive the full encounter rather than relying on a short burst.",
                "Defeat Satanachia to stop the plan, restore Norgan’s skies, and secure the true ending and Ultimate-tier Spoils opportunity.",
              ],
              tips: [
                "Satanachia has no elemental weakness, resistance profile to exploit, status susceptibility, or ordinary weak point. Preparation and execution replace the usual boss puzzle.",
              ],
            },
            {
              name: "A Keepsake, for Your Sake",
              start:
                "Norgandian Settlement after the required settlement quests and Into Rancor.",
              finish:
                "Complete the settlement chain after Into Rancor and claim the Proficiency-related reward.",
              reward: "Proficiency-related reward.",
              timed: false,
              steps: [
                "Finish Into Rancor and confirm the preceding settlement quests are complete before looking for the request.",
                "Return to the Norgandian Settlement, accept A Keepsake, for Your Sake, and review its active objectives.",
                "Follow the marked settlement and travel objectives in order, using the completed Rancor route to shorten any return trips.",
                "Return for the final handoff and collect the Proficiency-related reward.",
                "If the reward includes the Proficiency Treatise, read it and equip the augment at camp; it reduces the Stamina cost of the highest form of a weapon skill.",
              ],
            },
            {
              name: "Back to the Temple",
              start:
                "Norgandian Settlement after both Reunion and Quilt Me Down With a Feather.",
              finish:
                "Complete Aymond’s protection objective and return for the quest turn-in.",
              reward:
                "The exact reward is not listed in the imported guide; check the quest offer in game.",
              timed: false,
              steps: [
                "Defeat the Fallen Dragon in Reunion and finish Quilt Me Down With a Feather.",
                "Return to the Norgandian Settlement and accept Back to the Temple.",
                "Prepare a defensive party with area control and healing, then follow the marker back to the temple objective.",
                "Protect Aymond through the marked encounter, prioritizing threats to Aymond over optional loot or distant enemies.",
                "Confirm Aymond’s protection objective is complete and return to the settlement for the final turn-in.",
              ],
            },
            {
              name: "Beyond Ruin-Night",
              start:
                "Norgandian Settlement after Into Rancor.",
              finish:
                "Complete the post-true-ending request and close the settlement cleanup route.",
              reward:
                "The exact reward is not listed in the imported guide; check the quest offer in game.",
              timed: false,
              steps: [
                "Defeat Satanachia and complete Into Rancor so the post-story request can unlock.",
                "Return to the Norgandian Settlement and accept Beyond Ruin-Night.",
                "Follow its active markers through the remaining post-story objectives, using Norgan Portcrystals and the Eternal Ferrystone for return trips.",
                "Turn in the completed request at the settlement and collect any final reward shown in the quest log.",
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
    "A standalone directory for every Dark Arisen story break: Lost Rites dungeons, fixed Relic equipment and Obelisk skills, Norgan appraisal and crafting unlocks, and the post-Reunion Rancor cleanup. Story-only readers can skip this section and resume at the return checkpoint in each chapter.",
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