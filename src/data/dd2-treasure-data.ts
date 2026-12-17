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
      name: "Golden Trove Beetle — east of Melve",
      location:
        "On the road east of Melve, just after the river crossing.",
      timing:
        "As you travel with Gregor toward Vernworth during In Dragon’s Wake.",
      payoff:
        "Consume it to gain 0.15 kg of carrying capacity for the Arisen and main pawn.",
      priority: "on-the-way",
      steps: [
        "Follow Gregor out of Melve and cross the river.",
        "Look for a fallen tree on your left and pick up the beetle beside it.",
        "Select the beetle in your inventory and use it.",
      ],
      tips: [
        "Golden Trove Beetles glow at night. A knowledgeable support pawn may also point one out with an exclamation mark.",
      ],
    },
    {
      name: "Howling Blizzard and Nation’s Death Knell — Waterfall Cave",
      location:
        "Waterfall Cave, east of Borderwatch/Melve. The blue-lit grimoire chest is on the second floor in the alchemy area.",
      timing:
        "Return while collecting books for Spellbound. Be ready for a Wight when you open the chest.",
      payoff:
        "Two genuine books in one chest. Save originals for Trysha’s Spellbound. Myrddin accepts forgeries for The Sorcerer’s Appraisal.",
      priority: "later",
      steps: [
        "Enter Waterfall Cave from either the north-of-Borderwatch or east-of-Borderwatch approach.",
        "Work through the Saurian passages and climb to the second floor.",
        "Prepare healing and a burst/stagger answer before touching the conspicuously glowing chest in the alchemy room.",
        "Open the chest for both books. You keep them even if you retreat from the Wight.",
        "Make any copies you need at Ibrahim’s Scrap Store before handing in the originals.",
      ],
      tips: [
        "Skip the separate Chimera or Gorechimera encounter if you only want the books.",
      ],
    },
    {
      name: "Melve Portcrystal",
      location:
        "In Melve on versions with the June 2026 update. Start your search near Ulrika’s house.",
      timing:
        "Activate it the first time you are in Melve; it is free and on the story route.",
      payoff:
        "A permanent fast-travel point for Readvent of Calamity, the Melve/Harve quest chain, and later crafting trips.",
      priority: "on-the-way",
      steps: [
        "Look for the fixed crystal while visiting Ulrika’s neighborhood.",
        "Interact with it once to activate it on the map.",
        "Use it as the return point when the story sends you back to Melve for the dragon.",
      ],
    },
  ],
  [
    {
      name: "Trevo Mine: Two-Hander and Grievous Horns",
      location:
        "Trevo Mine, west of Vernworth. Take the right branch for the greatsword and look below the bridges for the archistaff.",
      timing:
        "Immediately after Seat of the Sovran opens the Vocation Guild, before the longer Brant investigations.",
      payoff:
        "Turning both weapons in to Klaus unlocks Warrior and Sorcerer for the Arisen and main pawn. This is the biggest early build unlock, not mere vendor loot.",
      priority: "now",
      steps: [
        "Start Vocation Frustration with Klaus in Vernworth’s Vocation Guild and confirm Trevo Mine with Roderick.",
        "Enter the mine and clear the goblin encounters along the main route.",
        "Take the right-hand branch and open the chest containing the Two-Hander greatsword.",
        "Take the door left of the greatsword chest. Descend to the floor of the bridge chamber, then follow the dark eastern passage to the chest with Grievous Horns.",
        "Rescue the soldiers for Monster Culling and clear the useful side passages before leaving.",
        "Return both weapons to Klaus. Keep them in your inventory until you speak to him.",
      ],
      tips: [
        "Unlocking the vocations does not require buying every skill immediately. Fund the active build first.",
      ],
    },
    {
      name: "Forgotten Tunnel: Myfyr and Ring of Awareness",
      location:
        "In Forgotten Tunnel southwest of Sacred Arbor, near the ogre.",
      timing:
        "Worth a dedicated trip for an Archer or Archer main pawn. Otherwise fold it into the Gift of the Bow/A Trial of Archery trip toward Sacred Arbor.",
      payoff:
        "Myfyr is a strong early bow. Ring of Awareness reduces sleep buildup, and the tunnel also offers a Ferrystone, Seeker’s Token, and other fixed loot.",
      priority: "on-the-way",
      steps: [
        "Travel northwest from Vernworth toward Sacred Arbor, or southwest from Sacred Arbor to the three-way split.",
        "Enter Forgotten Tunnel and work through its first level rather than only following the main exit.",
        "Look for the chest near the ogre for Myfyr.",
        "Climb the rocks to the separate chest containing the Ring of Awareness.",
        "Equip Myfyr if you use a bow and continue toward Sacred Arbor instead of backtracking immediately.",
      ],
      tips: [
        "This is an on-the-way Archer pickup, not a mandatory detour for a party with no bow user.",
      ],
    },
    {
      name: "Vernworth Castle: Marcher disguise and courtly clothes",
      location:
        "Vernworth Castle guardroom and the second-floor Guest Chambers.",
      timing:
        "Before The Stolen Throne, other masquerade objectives, or Myrddin’s Sorcerer’s Appraisal. Do it once rather than sneaking back for each item.",
      payoff:
        "Two free outfits. Use the Marcher gear for infiltration and the courtly clothes for noble audiences.",
      priority: "now",
      steps: [
        "During Disa’s Plot, follow the guard to the castle guardroom. Loot the Marcher set from the chest.",
        "Equip all three pieces and avoid drawing attention from guards.",
        "Search the Guest Chambers on 2F for the courtly tunic and breeches.",
        "Loot the other nearby chests while disguised, then leave the restricted area before causing trouble.",
        "Wear the courtly outfit to see Myrddin. For the masquerade, also equip the Eventide Mask from Brant.",
      ],
      tips: [
        "The locked castle vault is a separate objective. Its Makeshift Vault Key comes from the Ancient Battleground.",
      ],
    },
    {
      name: "Vernworth Portcrystal and Eternal Ferrystone",
      location:
        "Outside the building that houses the Grand Riftstone of Vermund in Vernworth.",
      timing:
        "Activate it on your first visit to Vernworth; it costs nothing and saves repeated oxcart fares.",
      payoff:
        "On the June 2026 update or later, Brant gives you a reusable Eternal Ferrystone during Seat of the Sovran. Monster Culling adds a portable Portcrystal you can place at a remote destination.",
      priority: "on-the-way",
      steps: [
        "Find the Grand Riftstone of Vermund building.",
        "Go outside and locate the fixed Portcrystal near the building.",
        "Interact with it to activate the map point.",
        "Check your inventory after speaking to Brant during Seat of the Sovran. Use the Eternal Ferrystone outside to return to activated destinations.",
        "After completing Monster Culling, save the portable crystal for a remote stop such as the Sphinx’s shrine. If you completed either quest before updating, check your inventory for its reward.",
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
        "Melve during Readvent of Calamity, just after the dragon fight. If you miss Sigurd, check the Coastal Hut on Harve’s eastern edge or Dragonsbreath Tower later.",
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
        "In the bell room at the Ancient Battleground, northeast of Checkpoint Rest Town.",
      timing:
        "Combine this with Tolled to Rest and Oskar’s bell escort, before A New Godsway. The vault key is worth the trip even if you are not doing Spellbound immediately.",
      payoff:
        "The Makeshift Vault Key opens Vernworth Castle’s vault. Oskar’s Ancient Battleground Key opens a nearby room with Infernal Edge, a fire duospear. The bell room has a second copy of Nation’s Death Knell.",
      priority: "now",
      steps: [
        "Travel northeast from Checkpoint Rest Town to the Ancient Battleground and meet Oskar near the approach.",
        "Escort Oskar through the fortress to the cenotaph and let him complete the bell rite.",
        "After the rite, pick up Nation’s Death Knell and open the chest in the same room for the Makeshift Vault Key.",
        "Use the Ancient Battleground Key from Oskar on the nearby locked door down the hall to loot Infernal Edge.",
        "Keep the Makeshift Vault Key for the guarded castle vault in Vernworth. Wait for a clear path before entering.",
      ],
      tips: [
        "Leave the book in place until Oskar rings the bell. If you also looted Waterfall Cave, you can give one genuine copy to each grimoire quest.",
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
        "In Checkpoint Rest Town on versions with the June 2026 update. Start near the inn and Riftstone.",
      timing:
        "Activate it on arrival if possible. Approaching Morris’s Apothecary can automatically start the timed rescue Prey for the Pack.",
      payoff:
        "A safe western-Vermund return point for grimoire, orb, and border-related errands, with a quick escape after the timed quest.",
      priority: "on-the-way",
      steps: [
        "Enter Checkpoint Rest Town and find the inn and Riftstone in the center.",
        "Look for the fixed Portcrystal and interact with it to register the destination.",
        "If Prey for the Pack has started, rescue Rodge first. Leave shopping and other detours until he is safe.",
        "Use it to leave and return without repeating the long western road.",
      ],
    },
    {
      name: "Beastren Mask — check your permit first",
      location:
        "Ibrahim’s Scrap Store in Checkpoint Rest Town; the mask costs 8,700 gold.",
      timing:
        "After Feast of Deception, check the exact name of Brant’s permit before buying a disguise.",
      payoff:
        "A human Arisen needs the mask with the Beastren Border Entry Permit. A Beastren Arisen or anyone with the unrestricted Border Entry Permit can save 8,700 gold.",
      priority: "on-the-way",
      steps: [
        "Carry your permit to the checkpoint. The mask alone cannot get you through.",
        "If you are human and your permit says Beastren, buy and equip the mask from Ibrahim.",
        "Show the permit to the guard.",
        "Cross into Battahl and remove it when the disguise is no longer needed.",
      ],
      tips: [
        "If Brant takes Bermudo into custody during The Arisen’s Shadow, the unrestricted permit saves a human Arisen the mask purchase. Menella’s later Battahl Residence Permit also works without a disguise.",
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
        "During Dulled Steel, Cold Forge, after Sara asks for fuel.",
      payoff:
        "Gather 15 Glimmercoal to start the sword repair. Finish Sara’s follow-up quest to access her Dwarven enhancements.",
      priority: "now",
      steps: [
        "Go southwest from Bakbattahl to Digger’s Ruins. Turn off your lantern and look ahead for green glints in the dark.",
        "Collect at least 15 pieces of Glimmercoal. The similar-looking Glymercole does not count.",
        "Return to Brokkr’s Smithy with the sword in your inventory. Give Sara the Glimmercoal, then entrust her with the sword.",
        "Follow Steeled Resolve, Blazing Forge through Mountain Base Cave and return the restored sword to Roman.",
        "Use the unlocked Dwarven enhancements on the weapon you actually field.",
      ],
      tips: [
        "Do not leave with only the ore and forget the service unlock; the escort is the other half of the power gain.",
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
        "Budget 30 crystals for one 15-crystal weapon enhancement plus the 15-crystal story hand-in. Check the displayed price for armor.",
      ],
    },
  ],
  [
    {
      name: "Volcanic Island Camp Portcrystal",
      location:
        "In Volcanic Island Camp on versions with the June 2026 update. Start near the northern entrance.",
      timing:
        "Activate it on first arrival at Agamen Volcanic Island, before the forge and vocation errands.",
      payoff:
        "A free regional hub for Put a Spring in Thy Step, The Sotted Sage, Mountain Base Cave, and later Unmoored preparation.",
      priority: "on-the-way",
      steps: [
        "Reach Agamen Volcanic Island through the story route or Drabnir’s Grotto.",
        "Look for the fixed Portcrystal as you enter camp and activate it.",
        "Check that you can select the camp on the map before leaving for Mountain Base Cave.",
      ],
    },
    {
      name: "Mountain Base Cave: Cinderspine, Molten Fury, and Winter’s Path",
      location:
        "Mountain Base Cave on Agamen Volcanic Island, reached during Steeled Resolve, Blazing Forge.",
      timing:
        "Loot on the way in during Steeled Resolve, Blazing Forge, before talking to Sara at the forge.",
      payoff:
        "Cinderspine is a Warrior’s hammer and Molten Fury is a Fighter’s mace. Winter’s Path is a consumable grimoire.",
      priority: "on-the-way",
      steps: [
        "Check on Sara at Brokkr’s Smithy. After Brokkr says she has left for the island, head to Mountain Base Cave.",
        "Clear enemies along your return path as you go. Search the upper ledge for Cinderspine and the chest near the forge for Molten Fury.",
        "Pick up Winter’s Path if convenient. Leave remaining loot for a return visit if the escort has started.",
        "Talk to Sara at the forge and escort her to the cave entrance before the hammer cools.",
        "Meet her back at Brokkr’s Smithy in Bakbattahl, collect the restored sword and deliver it to Roman in Vernworth.",
      ],
      tips: [
        "Clearing enemies before talking to Sara makes it easier to get her out in time.",
      ],
    },
  ],
  [
    {
      name: "Sphinx reward cache: Eternal Wakestone and travel wealth",
      location:
        "Mountain Shrine north of Checkpoint Rest Town, then Frontier Shrine after the early riddles.",
      timing:
        "Recommended timing is before handing over the 15 Wyrmslife Crystals for A New Godsway, while you can travel freely.",
      payoff:
        "Riddle chests include a Portcrystal, 100,000 gold, Ring of Ambition and Unmaking Arrow. Defeating the Sphinx separately earns the Key of Sagacity for the Eternal Wakestone chest.",
      priority: "now",
      steps: [
        "Bring a portable Portcrystal and a way to warp back. Recruit a pawn with the SphinxParent, SphinxFather or SphinxMother moniker for Wisdom.",
        "For an arrow finish, switch to Archer or a Warfarer with a physical bow before the final answer. Have an Unmaking Arrow ready. If Recollection is last, consider buying one from the Dragonforged in advance.",
        "Complete all ten riddles. When she starts to depart, attack the animal half with ordinary shots to start combat, then aim the Unmaking Arrow at her flank. Firing it triggers an autosave.",
        "Collect the Key of Sagacity and open the largest chest behind her for the Eternal Wakestone.",
        "Claim the remaining reward chests and keep the Eternal Wakestone for a true emergency.",
      ],
      tips: [
        "The Eternal Wakestone is one-use despite its name. It can revive multiple NPCs caught in a mass-casualty event.",
      ],
    },
    {
      name: "Wyrmslife Crystals for A New Godsway",
      location:
        "Dragonsbreath Tower southwest of Bakbattahl, or the Ancient Battleground northeast of Checkpoint Rest Town.",
      timing:
        "When preparing for A New Godsway, before spending Wyrmslife at The Dragonforged.",
      payoff:
        "Fifteen crystals power the Godsbane Blade; additional crystals fund Wyrmfire and other Dragonforged upgrades.",
      priority: "now",
      steps: [
        "Prepare a healer, good equipment, and a Thief if you want to steal additional crystals.",
        "Check storage before hunting. If you need more, try Dragonsbreath Tower. Sigurd’s encounter features a Lesser Dragon, though a Drake may be there instead.",
        "Loot the Wyrmslife Crystals and repeat only until you have the required amount plus a deliberate upgrade budget.",
        "Reserve 15 crystals for Ambrosius before buying anything from The Dragonforged.",
        "Deliver the 15, wait a day, and collect the Empowered Godsbane Blade.",
      ],
      tips: [
        "Any previously collected Wyrmslife Crystals count. Skip this fight if you already have enough.",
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
        "Loot the dislodged stakes where they land for Wakestone Shards.",
        "Use the last chance to rest and resupply before ascending Moonglint Tower for the final sequence.",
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
        "Seafloor Shrine in the Unmoored World. Check your map for the additional destination at Sacred Arbor.",
      timing:
        "Check the shrine’s fast-travel point on your first visit in the Unmoored World, before starting evacuation trips.",
      payoff:
        "Fast travel between the shrine and available settlements saves walking when oxcarts stop running.",
      priority: "now",
      steps: [
        "Recover the main pawn in Dreams Apart and reach Seafloor Shrine.",
        "Speak with Rothais and Luz, then check the Portcrystal at the shrine.",
        "Check active destinations on your map before planning a jump.",
        "Use the network for the evacuation quests and the regional red-beacon trials. These are separate objectives.",
        "Leave the final Seafloor Shrine beacon alone until evacuation, loot and optional goals are complete.",
      ],
      tips: [
        "Rest sparingly. Sleeping advances the Unmoored World’s day count.",
      ],
    },
    {
      name: "Vanguarder’s Greaves — drained basin near Guerco Cavern",
      location:
        "In the Unmoored World, southeast of Guerco Cavern and northeast of Bay Wayside Shrine. Look for a chest behind the Drake in the drained basin.",
      timing:
        "Only after reaching the Unmoored World. Skip this search during Tensions on the Highroad.",
      payoff:
        "Free leg armor for a Fighter or Warrior with 131 Defense and 42 Knockdown Resistance before enhancements.",
      priority: "on-the-way",
      steps: [
        "After the water recedes, approach the exposed low ground near Guerco Cavern.",
        "Locate the Drake, clear the area or slip past it, and open the chest behind it.",
        "Compare the greaves with your equipped armor before spending enhancement materials.",
      ],
    },
  ],
];

export const dd2TreasureCount = dd2TreasuresByStage.reduce(
  (count, stage) => count + stage.length,
  0,
);
