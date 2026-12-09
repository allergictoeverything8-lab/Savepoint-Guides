import type { TreasurePickup } from "../types";

/**
 * Curated, story-timed pickups—not an exhaustive chest list. The question is
 * whether a detour changes the current build, unlocks a system, or saves a
 * later trip. `now` means leave the story for it; `on-the-way` means loot it
 * while the quest is already taking you there; `later` means skip it for now.
 */
export const dd2TreasuresByStage: TreasurePickup[][] = [
  [
    {
      name: "Golden Trove Beetle — Borderwatch fork",
      location:
        "West of Borderwatch Outpost: reach the campsite and bridge, then follow the road north to the fork guarded by goblins.",
      timing:
        "During the first Borderwatch/Melve trip. This is a short, safe detour; do it now rather than making a dedicated trip later.",
      payoff:
        "Use the beetle from the inventory for a permanent carry-capacity increase for the Arisen and main pawn. Extra capacity helps preserve a light equip load.",
      priority: "now",
      steps: [
        "Leave Borderwatch through the western exit and follow the road to the campsite and bridge.",
        "At the bridge area, turn north toward the indicated fork instead of continuing toward Melve.",
        "Defeat or avoid the goblin group guarding the fork.",
        "Search the ground and fallen-tree area for the orange-brown beetle, then pick it up.",
        "Open the inventory and use the beetle immediately; do not sell it as ordinary loot.",
      ],
      tips: [
        "Golden Trove Beetles glow at night. A knowledgeable support pawn may also point one out with an exclamation mark.",
      ],
    },
    {
      name: "Howling Blizzard grimoire — Waterfall Cave",
      location:
        "Waterfall Cave, east of Borderwatch/Melve. The blue-lit grimoire chest is on the second floor in the alchemy area.",
      timing:
        "Come back when Spellbound is active and the party can handle a Lich. Do not treat the deeper Gorechimera as part of this pickup.",
      payoff:
        "A genuine grimoire for Trysha’s Spellbound, preserving the route to Meteoron and Celestial Paean without relying on a forgery.",
      priority: "later",
      steps: [
        "Enter Waterfall Cave from either the north-of-Borderwatch or east-of-Borderwatch approach.",
        "Work through the Saurian passages and climb to the second floor.",
        "Prepare healing and a burst/stagger answer before touching the conspicuously glowing chest in the alchemy room.",
        "Open the chest to obtain Howling Blizzard and defeat the Lich that appears if you want the room’s remaining loot.",
        "Return the genuine book to Trysha when completing Spellbound; do not hand it to Myrddin by mistake.",
      ],
      tips: [
        "The Gorechimera deeper in the cave is a separate, harder encounter. It is not required for the grimoire.",
      ],
    },
    {
      name: "Melve Portcrystal",
      location:
        "Near the stables beside Ulrika’s house in Melve, in current versions with the expanded fixed-Portcrystal set.",
      timing:
        "Activate it the first time you are in Melve; it is free and on the story route.",
      payoff:
        "A permanent fast-travel point for Readvent of Calamity, the Melve/Harve quest chain, and later crafting trips.",
      priority: "on-the-way",
      steps: [
        "Enter Melve and go to Ulrika’s house near the stables.",
        "Find the fixed Portcrystal beside the stable area.",
        "Interact with it once to activate it on the map.",
        "Use it as the return point when the story sends you back to Melve for the dragon.",
      ],
    },
  ],
  [
    {
      name: "Trevo Mine: Two-Hander and Grievous Horns",
      location:
        "Trevo Mine, west/northwest of Vernworth. The greatsword is on the right-hand branch; the archistaff is in the northern/left bridge chamber.",
      timing:
        "Immediately after Seat of the Sovran opens the Vocation Guild, before the longer Brant investigations.",
      payoff:
        "Turning both weapons in to Klaus unlocks Warrior and Sorcerer for the Arisen and main pawn. This is the biggest early build unlock, not mere vendor loot.",
      priority: "now",
      steps: [
        "Start Vocation Frustration with Klaus in Vernworth’s Vocation Guild and confirm Trevo Mine with Roderick.",
        "Enter the mine and clear the goblin encounters along the main route.",
        "Take the right-hand branch and open the chest containing the Two-Hander greatsword.",
        "Cross the bridge route into the northern/left chamber and open the Grievous Horns archistaff chest.",
        "Rescue the soldiers for Monster Culling and clear the useful side passages before leaving.",
        "Return both quest weapons to Klaus; do not sell or dismantle them before turn-in.",
      ],
      tips: [
        "Unlocking the vocations does not require buying every skill immediately. Fund the active build first.",
      ],
    },
    {
      name: "Forgotten Tunnel: Myfyr and Ring of Awareness",
      location:
        "Northwest of Vernworth and south of Sacred Arbor. At the three-way split on the southwest Sacred Arbor path, find the tunnel’s 1F dead-end chest.",
      timing:
        "Worth a dedicated trip for an Archer or Archer main pawn. Otherwise fold it into the Gift of the Bow/A Trial of Archery trip toward Sacred Arbor.",
      payoff:
        "Myfyr is a strong early bow. Ring of Awareness reduces sleep buildup, and the tunnel also offers a Ferrystone, Seeker’s Token, and other fixed loot.",
      priority: "on-the-way",
      steps: [
        "Travel northwest from Vernworth toward Sacred Arbor, or southwest from Sacred Arbor to the three-way split.",
        "Enter Forgotten Tunnel and work through its first level rather than only following the main exit.",
        "Search the dead-end branches on 1F until you find the black-and-gold treasure chest.",
        "Open it for Myfyr, then check the other chests and fixed pickups, including the Ring of Awareness.",
        "Equip Myfyr if you use a bow and continue toward Sacred Arbor instead of backtracking immediately.",
      ],
      tips: [
        "This is an on-the-way Archer pickup, not a mandatory detour for a party with no bow user.",
      ],
    },
    {
      name: "Vernworth Castle: Marcher disguise and courtly clothes",
      location:
        "Vernworth Castle. Enter discreetly through the exterior kitchen-side route, or buy the inexpensive Marcher set from Philbert’s Sundries and use it as a disguise.",
      timing:
        "Before The Stolen Throne, other masquerade objectives, or Myrddin’s Sorcerer’s Appraisal. Do it once rather than sneaking back for each item.",
      payoff:
        "A cheap disguise for restricted-castle exploration, free/cheap armor, and the courtly tunic and breeches needed for noble-only interactions.",
      priority: "now",
      steps: [
        "Buy the Marcher disguise pieces from Philbert’s Sundries if you want the low-risk route.",
        "Equip the full Marcher set and enter the castle through the kitchen-side exterior door to avoid unnecessary guard contact.",
        "Search the Guest Chambers on 2F for the courtly tunic and breeches.",
        "Loot the other nearby chests while disguised, then leave the restricted area before causing trouble.",
        "Keep the courtly set in storage and equip it for masquerades and Myrddin.",
      ],
      tips: [
        "The locked castle vault is a separate objective. Its Makeshift Vault Key comes from the Ancient Battleground.",
      ],
    },
    {
      name: "Vernworth Portcrystal",
      location:
        "Outside the building that houses the Grand Riftstone of Vermund in Vernworth.",
      timing:
        "Activate it on your first visit to Vernworth; it costs nothing and saves repeated oxcart fares.",
      payoff:
        "A permanent central-Vermund fast-travel hub for vocation changes, quest turn-ins, and return trips from the field.",
      priority: "on-the-way",
      steps: [
        "Find the Grand Riftstone of Vermund building.",
        "Go outside and locate the fixed Portcrystal near the building.",
        "Interact with it to activate the map point.",
        "Use it as the default return point after field pickups and escort quests.",
      ],
    },
  ],
  [
    {
      name: "Stormwind Cave fixed-loot sweep",
      location:
        "At the southern tip of Harve Village, beneath the village. The story sends you here for Monster Culling and later Harve quests.",
      timing:
        "Loot it during the first Monster Culling trip. Do not make a separate journey just for these chests.",
      payoff:
        "Feather-Light Pelta, Serpentine Circlet, Saurianscale Cape, a Ferrystone, a Wakestone Shard, ore, and enhancement materials are useful early upgrades.",
      priority: "on-the-way",
      steps: [
        "Enter Stormwind Cave from Harve’s southern shore while progressing Monster Culling.",
        "Rescue the soldiers first if the encounter is active, then clear the nearby side passages.",
        "Open the fixed chests for the Pelta, circlet, cape, and Ferrystone rather than assuming enemy drops are the only reward.",
        "Pick up the Wakestone Shard and ore deposits along the route.",
        "Leave through the appropriate exit for the current quest and continue the Harve chain.",
      ],
      tips: [
        "Keep the Wakestone Shard for a revival emergency; three shards can be combined into a Wakestone.",
      ],
    },
    {
      name: "Harve Village Portcrystal",
      location:
        "In the southwestern part of Harve Village, close to the shore.",
      timing:
        "Activate it on the first Harve visit, before Scaly Invaders and Trouble on the Cape require repeated returns.",
      payoff:
        "A free coastal fast-travel point that makes the Ulrika/Harve chain and later Mystic Spearhand trips much shorter.",
      priority: "on-the-way",
      steps: [
        "Travel west from Vernworth and then southwest along the shore to Harve.",
        "Go to the village’s southwestern shore area.",
        "Interact with the fixed Portcrystal to activate it.",
        "Use it for subsequent Harve and Stormwind Cave objectives.",
      ],
    },
    {
      name: "Mystic Spearhand unlock — Sigurd after the dragon",
      location:
        "Melve immediately after Readvent of Calamity; Sigurd is also available later at Dragonsbreath Tower.",
      timing:
        "Speak to Sigurd as soon as the Melve dragon retreats. Do not leave town assuming the unlock will wait in the quest log.",
      payoff:
        "Unlocks one of the strongest mobile melee vocations without a dedicated late-game trip to Dragonsbreath Tower.",
      priority: "now",
      steps: [
        "Return to Melve after time away and trigger Readvent of Calamity.",
        "Attack the dragon’s swollen pustules to force the retreat; a conventional kill is not required for this unlock.",
        "Protect the villagers where practical, then find Sigurd immediately after the battle.",
        "Ask him about his fighting style and confirm the Mystic Spearhand unlock.",
        "Continue Ulrika’s chain and switch only when you can fund the core duospear skills.",
      ],
      tips: [
        "This is an unlock rather than a chest, but it is exactly the kind of early power detour that is easy to miss.",
      ],
    },
  ],
  [
    {
      name: "Ancient Battleground: Makeshift Vault Key and Nation’s Death Knell",
      location:
        "Northeast of Checkpoint Rest Town. The Makeshift Vault Key is in the fortress’s final-room chest; Nation’s Death Knell is in a second-floor room near the upward stairs.",
      timing:
        "Combine this with Tolled to Rest and Oskar’s bell escort, before A New Godsway. The vault key is worth the trip even if you are not doing Spellbound immediately.",
      payoff:
        "The key opens Vernworth Castle Vault’s large loot cache; Nation’s Death Knell is a genuine Spellbound grimoire. Oskar’s own key supports the local quest route.",
      priority: "now",
      steps: [
        "Travel northeast from Checkpoint Rest Town to the Ancient Battleground and meet Oskar near the approach.",
        "Escort Oskar through the fortress to the cenotaph and let him complete the bell rite.",
        "Open the final-room chest and take the Makeshift Vault Key.",
        "Search the second-floor room near the upward stairs for Nation’s Death Knell after the rite.",
        "Take the Makeshift Vault Key to the locked Vernworth Castle Vault and loot its chests.",
      ],
      tips: [
        "Do not rush the grimoire before Oskar finishes the rite; the existing quest guidance treats that as the safe order.",
      ],
    },
    {
      name: "Lifetaker at Celeste’s Smithy",
      location:
        "Celeste’s Smithy in Checkpoint Rest Town: from the entrance, take the first alley left, climb the stairs, and use the first door on the right.",
      timing:
        "Buy it only if you are using Warrior and did not already receive Lifetaker from Beren’s questline.",
      payoff:
        "A strong early greatsword for 17,000 gold. Beren’s quest route can provide it without this purchase.",
      priority: "on-the-way",
      steps: [
        "Reach Checkpoint Rest Town and locate Celeste’s Smithy using the alley-and-stairs route.",
        "Check whether Lifetaker is already in storage from Beren’s Final Lesson.",
        "If not, and you have a Warrior ready to use it, buy Lifetaker for 17,000 gold.",
        "Enhance it before investing in lower-impact vendor sidegrades.",
      ],
      tips: [
        "Do not pay for a duplicate if Beren already gave you the sword.",
      ],
    },
    {
      name: "Checkpoint Rest Town Portcrystal",
      location:
        "In the center of Checkpoint Rest Town, south of the inn and close to the Riftstone.",
      timing:
        "Activate it on arrival, before starting Prey for the Pack or any other timed local rescue.",
      payoff:
        "A safe western-Vermund return point for grimoire, orb, and border-related errands, with a quick escape after the timed quest.",
      priority: "on-the-way",
      steps: [
        "Enter Checkpoint Rest Town and find the inn and Riftstone in the center.",
        "Locate the fixed Portcrystal just south of the inn.",
        "Activate it before accepting Prey for the Pack.",
        "Use it to leave and return without repeating the long western road.",
      ],
    },
    {
      name: "Beastren Mask — safe Battahl border route",
      location:
        "Ibrahim’s Scrap Store in Checkpoint Rest Town; the mask costs 8,700 gold.",
      timing:
        "Before crossing into Battahl if you do not want to use the residence-permit or other border routes.",
      payoff:
        "A straightforward disguise route into Battahl, letting you start the region’s quests and equipment upgrades sooner.",
      priority: "now",
      steps: [
        "Enter Ibrahim’s Scrap Store in Checkpoint Rest Town.",
        "Buy the Beastren Mask for 8,700 gold.",
        "Equip the mask before speaking to the border guard.",
        "Cross into Battahl and remove it when the disguise is no longer needed.",
      ],
      tips: [
        "This is an alternative to other border methods, not an extra mandatory purchase if the story already gave you a route.",
      ],
    },
  ],
  [
    {
      name: "Bakbattahl Portcrystal",
      location:
        "Along the main road near Bakbattahl’s city entrance, close to the Mercantile Ward.",
      timing:
        "Activate it immediately after reaching Bakbattahl through Nation of the Lambent Flame.",
      payoff:
        "A free Battahl hub for the empress chain, forge errands, and later Wyrmslife preparation. Current versions include this fixed crystal.",
      priority: "on-the-way",
      steps: [
        "Enter Bakbattahl and follow the main road from the entrance toward the Mercantile Ward.",
        "Find the fixed Portcrystal beside the main-road area.",
        "Interact with it to activate the map point.",
        "Use it as the return point for Battahl side quests and the Dragonforged trip.",
      ],
    },
    {
      name: "Digger’s Ruins: Glimmercoal for Dwarven enhancements",
      location:
        "Southwest of Bakbattahl. The ruins contain the Glimmercoal deposits needed by Sara’s forge quest.",
      timing:
        "During Dulled Steel, Cold Forge. Bring a pickaxe and mine before returning to Brokkr’s Smithy.",
      payoff:
        "At least 15 Glimmercoal advances the Regalia Sword repair and unlocks Dwarven enhancement services—a real equipment power spike.",
      priority: "now",
      steps: [
        "Bring a pickaxe and travel southwest from Bakbattahl to Digger’s Ruins.",
        "Mine Glimmercoal deposits until you have at least 15, plus any extra you want for enhancement work.",
        "Return to Brokkr’s Smithy and deliver the Glimmercoal for Sara’s work.",
        "Advance Steeled Resolve, Blazing Forge: clear Mountain Base Cave and escort Sara back before the hammer cools.",
        "Use the unlocked Dwarven enhancements on the weapon you actually field.",
      ],
      tips: [
        "Do not leave with only the ore and forget the service unlock; the escort is the other half of the power gain.",
      ],
    },
    {
      name: "Guerco Cavern: Vanguarder’s Greaves",
      location:
        "Guerco Cavern, entered during Tensions on the Highroad after the rendezvous north/northeast of Checkpoint Rest Town.",
      timing:
        "Loot it while doing the escort quest; the story already takes you through the cavern.",
      payoff:
        "A free heavy leg-armor upgrade without a separate dungeon run.",
      priority: "on-the-way",
      steps: [
        "Complete the highroad escort and follow Raghnall/Augustin into Guerco Cavern.",
        "After dropping through the floor and reuniting with the quest route, search the cavern’s chest branches.",
        "Open the chest containing Vanguarder’s Greaves.",
        "Camp and leave through the opposite exit as the quest directs.",
      ],
      tips: [
        "This is free value on an existing route, not a reason to rush Tensions on the Highroad before you are ready.",
      ],
    },
    {
      name: "Wyrmfire rank-four equipment — Bay Wayside Shrine",
      location:
        "The Dragonforged at Bay Wayside Shrine on the coast north of Bakbattahl.",
      timing:
        "After the equipment is enhanced to rank three and after reserving 15 Wyrmslife Crystals for A New Godsway.",
      payoff:
        "Wyrmfire adds a fourth enhancement rank, greatly increasing equipment power and reducing its weight. It is one of the best late power conversions for Wyrmslife.",
      priority: "later",
      steps: [
        "Enhance the chosen weapon or armor three times at a smith.",
        "Reserve the 15 Wyrmslife Crystals needed for A New Godsway before shopping at the shrine.",
        "Travel to Bay Wayside Shrine and speak to The Dragonforged.",
        "Spend the additional Wyrmslife on Wyrmfire for the equipment you will actually use at the endgame.",
        "Check the enhanced item’s weight and strength, then adjust the equip load if it drops a category.",
      ],
      tips: [
        "IGN documents 15 Wyrmslife for a weapon’s rank-four Wyrmfire. Other equipment costs can differ; keep the story reserve untouched.",
      ],
    },
  ],
  [
    {
      name: "Volcanic Island Camp Portcrystal",
      location:
        "Just south of the camp’s northern entrance, between two ballistas.",
      timing:
        "Activate it on first arrival at Agamen Volcanic Island, before the forge and vocation errands.",
      payoff:
        "A free regional hub for Put a Spring in Thy Step, The Sotted Sage, Mountain Base Cave, and later Unmoored preparation.",
      priority: "on-the-way",
      steps: [
        "Reach Agamen Volcanic Island through the story route or Drabnir’s Grotto.",
        "Enter Volcanic Island Camp from the north.",
        "Find the Portcrystal just south of the entrance between the two ballistas.",
        "Activate it before starting the local escort and forge quests.",
      ],
    },
    {
      name: "Mountain Base Cave: Cinderspine, Molten Fury, and Winter’s Path",
      location:
        "Mountain Base Cave on Agamen Volcanic Island, reached during Steeled Resolve, Blazing Forge.",
      timing:
        "Loot the route while completing Sara’s escort. Do not make a separate trip before the forge quest unless you specifically need one of these weapons.",
      payoff:
        "Free weapon choices plus a Ferrystone, Wakestone Shard, materials, and the Dwarven-enhancement quest progress.",
      priority: "on-the-way",
      steps: [
        "Start Steeled Resolve, Blazing Forge and follow the objective southeast to Mountain Base Cave.",
        "Clear the cave route and open the side/fixed chests for Cinderspine, Molten Fury, and Winter’s Path.",
        "Pick up the Ferrystone, Wakestone Shard, and enhancement materials along the way.",
        "Find Sara and escort her back to the forge before the Blazehammer cools.",
        "Return to Roman with the restored Regalia Sword and use Sara’s unlocked enhancements.",
      ],
      tips: [
        "The escort timer is the priority. Grab route chests first rather than exhaustively clearing every enemy branch.",
      ],
    },
  ],
  [
    {
      name: "Sphinx reward cache: Eternal Wakestone and travel wealth",
      location:
        "Mountain Shrine north of Checkpoint Rest Town, then Frontier Shrine after the early riddles.",
      timing:
        "Before turning in the 15 Wyrmslife Crystals for A New Godsway. This is the major optional treasure detour of the late game.",
      payoff:
        "The riddle route awards a Portcrystal, 100,000 gold, Ring of Ambition, Unmaking Arrow, and finally the Key of Sagacity for the Eternal Wakestone chest.",
      priority: "now",
      steps: [
        "Prepare two portable Portcrystals if possible, Ferrystones, a SphinxParent-Moniker pawn, and an Archer or Warfarer for the finale.",
        "Complete all ten riddles using the route’s riddle solutions; do not attack the Sphinx early.",
        "After the final riddle, attack promptly and use the Unmaking Arrow during the weakened/arrow phase.",
        "Collect the Key of Sagacity and open the largest chest behind her for the Eternal Wakestone.",
        "Claim the remaining reward chests and keep the Eternal Wakestone for a true emergency.",
      ],
      tips: [
        "The Eternal Wakestone is one-use despite its name. It can revive multiple NPCs caught in a mass-casualty event.",
      ],
    },
    {
      name: "Drake Wyrmslife route: reserve the story crystals first",
      location:
        "Practical targets include the drake northeast of Nameless Village and the drake atop Dragonsbreath Tower in Wyrmsblood Forest.",
      timing:
        "When preparing for A New Godsway, before spending Wyrmslife at The Dragonforged.",
      payoff:
        "Fifteen crystals power the Godsbane Blade; additional crystals fund Wyrmfire and other Dragonforged upgrades.",
      priority: "now",
      steps: [
        "Prepare a healer, good equipment, and a Thief if you want to steal additional crystals.",
        "Fight the drake northeast of Nameless Village or the Dragonsbreath Tower drake.",
        "Loot the Wyrmslife Crystals and repeat only until you have the required amount plus a deliberate upgrade budget.",
        "Reserve 15 crystals for Ambrosius before buying anything from The Dragonforged.",
        "Deliver the 15, wait a day, and collect the Empowered Godsbane Blade.",
      ],
      tips: [
        "Crystal drops vary. Two kills are commonly enough, but treat that as a planning estimate rather than a guarantee.",
      ],
    },
    {
      name: "Guardian Gigantus glowing stakes: Wakestone Shards",
      location:
        "On the Guardian Gigantus during the final-story approach to Moonglint Tower.",
      timing:
        "While the construct is present, before you pass the upper-tower preparation threshold.",
      payoff:
        "The glowing stakes can be attacked for Wakestone Shards, providing emergency revival resources for the Unmoored World.",
      priority: "on-the-way",
      steps: [
        "Prepare your final equipment and supplies before following Phaesus through the Spellseal Door.",
        "When the Guardian Gigantus is active, attack its glowing stakes.",
        "Collect the Wakestone Shards, but do not delay the story if the construct disables itself first.",
        "Resolve Clash and Conclusion on Moonglint Tower, then make an interim save before Legacy.",
      ],
      tips: [
        "The combat is optional; missing the shards does not block story advancement.",
      ],
    },
  ],
  [
    {
      name: "Seafloor Shrine Portcrystal and the Unmoored network",
      location:
        "A short distance east of Seafloor Shrine in the Unmoored World. Sacred Arbor and Agamen Volcanic Island crystals are also available in this state.",
      timing:
        "Immediately after Dreams Apart and reaching Seafloor Shrine. Activate one before spending time on evacuations.",
      payoff:
        "The first activated Unmoored Portcrystal opens the regional fast-travel network, reducing dangerous travel while the fog advances.",
      priority: "now",
      steps: [
        "Recover the main pawn in Dreams Apart and reach Seafloor Shrine.",
        "Go slightly east of the shrine and interact with its fixed Portcrystal.",
        "Confirm the other Unmoored Portcrystals are now available on the map.",
        "Use the network to clear red-beacon evacuations in a deliberate order without unnecessary inn rests.",
        "Handle Talos promptly and keep revival supplies ready for the final beacon sequence.",
      ],
      tips: [
        "This is a travel unlock, not permission to rest repeatedly. The Unmoored destruction state is primarily rest-driven.",
      ],
    },
  ],
];

export const dd2TreasureCount = dd2TreasuresByStage.reduce(
  (count, stage) => count + stage.length,
  0,
);