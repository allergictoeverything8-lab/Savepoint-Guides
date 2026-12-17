import type { GuideSection } from "../types";

export const gtaTipsSection: GuideSection = {
  id: "gta-tips",
  navLabel: "Tips & tricks",
  kicker: "Money, heat & exploration",
  title: "Practical rules for money, heat, and exploration",
  summary:
    "Eleven habits that keep Leonida’s money, weapons, and completion opportunities working for you: protect Family Savings, prioritize permanent pickups, clear police recognition, respect the public duo-activity restriction, and save before the opportunities that can disappear.",
  icon: "compass",
  blocks: [
    {
      type: "callout",
      tone: "warning",
      title: "Family Savings comes before the Chapter 1 reset",
      body: "Complete Buck Me, move the welcome balance into Family Savings with Buck Yourself, and put in at least $5,000 before starting Tourist Trap. Buy the owned weapons and clothes you want and make a separate manual save in the same preparation pass. Pocket money, the checking balance, the Key Lento house, personal vehicles, and Jason’s fitness are affected by the transition; Family Savings is the protected account.",
    },
    {
      type: "table",
      title: "11 practical tips for Leonida",
      columns: ["Tip", "When it matters", "What to do"],
      rows: [
        [
          "1. Put Family Savings before Chapter 1 spending",
          "After Buck Me and again before Tourist Trap",
          "Deposit through ATMs or BuckMe. Reach the reported $5,000 milestone before the reset, then buy desired owned equipment. Do not treat pocket cash or the checking balance as safe storage.",
        ],
        [
          "2. Do not grind early, replaceable cash",
          "Chapter 1 and the early motel economy",
          "Gone Fishing’s careful camp loot is a one-time early score, and ordinary Chapter 1 money is easy to lose. Stop after savings and equipment are secured; the reliable farming systems arrive with Chapter 3 banks and Chapter 4 vaults.",
        ],
        [
          "3. Use free switching only after Coffee Break",
          "Chapter 2 onward",
          "Coffee Break unlocks free Jason/Lucia switching, partner orders, and BuckMe Silver. Story missions and character-specific states can still disable switching; leave the building or area, let the story state clear, or save and reload if it remains unavailable.",
        ],
        [
          "4. Take unique/yellow pickups before repeatable cash",
          "Whenever a fixed weapon or permanent discovery is reachable",
          "Unique variants unlock permanently for both protagonists and generally cannot be modified, while ordinary cash can be earned again later. Prioritize those pickups and completion progress over another low-value Chapter 1 robbery.",
        ],
        [
          "5. Loot both bank containers and plan the escape",
          "Small banks after Credit Check; large vaults in Chapter 4",
          "At a small bank, take the counter drawer and back-office safe. A mask and pistol support the basic intimidation route, and explosives can destroy part of the take. Leave the search area and clear recognition instead of circling the same officers.",
        ],
        [
          "6. Run the vehicle theft/fence loop deliberately",
          "Moses in Chapter 2; Randy and the Key Cloner in Chapter 3",
          "Inspect with WAiNK, steal away from the buyer, and minimize damage. Use ordinary vehicles for Moses, high-end requests for Randy, and untracked cars for personal registration. Fence jewelry and narcotics, and remember that advanced trackers report the vehicle unless you keep moving quickly.",
        ],
        [
          "7. Protect Criminal Profile and Professional reputation",
          "All free-roam crimes and story choices",
          "Profiles are tracked separately for Jason and Lucia. Controlled crimes and nonlethal takedowns support a cleaner profile; killing police and extreme violence escalate the response. Defuse both Kolt confrontations in Girls’ Trip and favor less-lethal options when the story offers them.",
        ],
        [
          "8. Finish public duo activities before Making Gainz",
          "Chapter 4, before Lucia’s workout mission",
          "After Making Gainz, Jason and Lucia cannot be seen together publicly until VCIA Takedown. Hotel-room meetings remain available, so schedule public activities that need both protagonists before starting the mission.",
        ],
        [
          "9. Save as soon as the 1010 Snapmatic post appears",
          "Chapter 3, after Dealer’s Choice",
          "Look for @1010 — NEW 1010 X GROTTI COLLAB in Snapmatic’s discovery feed and read the comments to activate Find 1010’s Murals. The post can disappear later in Chapter 3; if it is already gone, an earlier Chapter 3 save is the only confirmed recovery method.",
        ],
        [
          "10. Keep manual saves before Tourist Trap, 1010, and Proceed",
          "Before each transition or commitment",
          "Use separate slots before Tourist Trap, when the 1010 post becomes available, and before choosing Proceed at Abe’s office. There are 15 manual slots plus one autosave, but no general mission replay or chapter select.",
        ],
        [
          "11. Leave broad 100% cleanup for the post-game",
          "After the story credits",
          "The 100% checklist unlocks after the story, earlier progress counts retroactively, and the game returns to just before the finale. Finish optional tasks, robberies, collectibles, and missed activities in free roam, while still using saves for optional missions and weapons that can disappear earlier.",
        ],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Unique pickups beat repeatable cash",
      body: "Owned weapons bought, gifted, or unlocked as unique variants are shared by Jason and Lucia and can be recovered from a personal-vehicle trunk or an Ammu-Nation weapon locker. Unowned enemy or world pickups cannot be modified or recovered and are lost on Wasted or Busted. Spend the early route securing the former; do not confuse either with the cash you can farm later.",
    },
    {
      type: "steps",
      title: "A clean robbery, vehicle-sale, and escape loop",
      items: [
        {
          title: "Inspect before committing",
          body: "For a bank, bring a mask and pistol and identify the drawer and back-office safe. For a vehicle, use WAiNK to inspect security, alarms, trackers, value, and registration. Decide whether it is an ordinary Moses sale, a high-end Randy delivery, or an untracked personal car before stealing it.",
        },
        {
          title: "Take the complete score",
          body: "Loot the drawer and safe rather than relying only on guards or customers. At an Illegal Operation, collect every key valuable: the site is complete only when those valuables are secured, not when every guard is dead.",
        },
        {
          title: "Protect the take",
          body: "Avoid explosives that reduce a bank payout and keep sale vehicles away from collisions. For vaults, expect an immediate four-star response on escape and prepare the getaway before entering. Do not die or get arrested while carrying a Hidden Charges explosive.",
        },
        {
          title: "Escape the recognition layer",
          body: "Break line of sight and leave the active search area. Holster visible weapons, change outfit or accessories, respray or switch vehicles, and separate Jason and Lucia if the partner is recognized. Destroy local CCTV equipment when possible; cloud-recorded evidence must be evaded.",
        },
        {
          title: "Fence, sell, and deposit",
          body: "Fence jewelry and narcotics, deliver vehicles with as little damage as possible, and allow for buyer cooldowns. Move the resulting money into Family Savings through ATMs or BuckMe so a later Wasted or Busted does not take the pocket-cash portion.",
        },
        {
          title: "Stop at the next concrete goal",
          body: "Save after a successful run and resume the story. Farm again when you have a named purchase, garage, weapon, or savings target; there is no efficiency benefit to stockpiling cash you do not yet need.",
        },
      ],
    },
    {
      type: "table",
      title: "Common problems and solutions",
      columns: ["Problem", "Solution"],
      rows: [
        [
          "My money disappeared at Tourist Trap",
          "That transition affects liquid Chapter 1 funds and other assets. Reload the separate pre-Tourist Trap save if you made one; otherwise rebuild through the later money systems and keep future reserves in Family Savings.",
        ],
        [
          "The stars are gone, but police still recognize me",
          "Clear the appearance, outfit, vehicle, weapon, partner, and CCTV clues. Leave the search area, change clothes or vehicle, holster the weapon, and separate the protagonists if necessary.",
        ],
        [
          "My purchased or unique weapon vanished",
          "Recover owned weapons from a personal-vehicle trunk or Ammu-Nation weapon locker. Enemy weapons that were never owned are lost on Wasted or Busted and cannot be modified or recovered.",
        ],
        [
          "The 1010 Snapmatic post disappeared",
          "Use an earlier Chapter 3 manual save from when the post was available. The post’s appearance timing varies, and no alternate recovery method is confirmed.",
        ],
        [
          "I cannot register the vehicle I want to keep",
          "Check its tracker and registration information with WAiNK. Standard trackers restrict modification until registration, while advanced trackers report the vehicle unless you keep moving quickly. The Moses/Daily Driver sequence establishes the basic untracked-car route.",
        ],
        [
          "Jason and Lucia cannot do a public activity together",
          "Check whether Making Gainz is active. If so, finish other content until VCIA Takedown lifts the restriction, and use the remaining hotel-room meetings for available duo scenes.",
        ],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Post-game cleanup is the safety net, not permission to ignore missables",
      body: "Nothing required for 100% is permanently missable, but optional stranger missions, unique weapons, and timed opportunities can disappear before the credits. Keep the pre-Tourist Trap, 1010, and pre-Proceed saves, then use the post-game return near the finale to finish the checklist and try alternate endings.",
    },
    {
      type: "links",
      title: "Tips references",
      items: [
        {
          label: "GTABase — Money guide",
          url: "https://www.gtabase.com/gta-6/articles/how-to-make-money-fast-in-gta-6",
        },
        {
          label: "GTABase — HUD, Heat, and Criminal Profile",
          url: "https://www.gtabase.com/gta-6/articles/gta-6-icons-explained",
        },
        {
          label: "Vice — 1010 Murals",
          url: "https://www.vice.com/en/article/gta-6-1010-murals-locations/",
        },
        {
          label: "PowerPyx — 100% checklist",
          url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
        },
      ],
    },
  ],
};

export const gtaBuildsSection: GuideSection = {
  id: "gta-builds",
  navLabel: "Loadouts & setups",
  kicker: "Suggested builds",
  title: "Weapons, money systems, permanent boosts, and ending setups",
  summary:
    "These are not XP classes. GTA VI has no conventional character levels, so each setup combines owned or unique weapons, a money engine, permanent discoveries, and the saves or story timing needed to keep them. Four routes cover the Chapter 1 reset, Port Gellhorn, the midgame vault economy, and the finale.",
  icon: "sword",
  blocks: [
    {
      type: "callout",
      tone: "info",
      title: "Build around what survives, not a class tree",
      body: "A setup here means weapons + money systems + permanent boosts + ending preparation. Unique variants unlock permanently for both protagonists but generally cannot be modified; owned weapons are recoverable from a personal-vehicle trunk or Ammu-Nation weapon locker. Cash and Criminal Profile then determine how safely you can use that equipment.",
    },
    {
      type: "table",
      title: "Setup 1 — Chapter 1 permanent-weapon loadout: core and role",
      columns: ["Core pickup", "Role in the setup", "Acquisition / deadline"],
      rows: [
        [
          "Crabshack VF5",
          "Fixed Pelican Valley unique; the centerpiece of the outpost stop.",
          "Power the abandoned research outpost, use CLEAVES on the computer, survive the giant-crab QTE, open safe 0072, then enter 0212 at the boat shack.",
        ],
        [
          "Swamp Bait Akulus",
          "Fixed swamp pickup that shares a stop with the Cruel Huntsman’s SM-69.",
          "Search the blood-covered wrecked cabin in central Pelican Valley swamp; it is an open pickup in the same room as the SM-69.",
        ],
        [
          "Cruel Huntsman’s SM-69",
          "Second fixed cabin pickup, beside sniper ammunition.",
          "Collect with the Akulus during the same cabin visit rather than making a separate trip.",
        ],
        [
          "Kingfishers W-22",
          "Scoped and suppressed fixed weapon for the Wetman Bay water route.",
          "Take a boat to the Kingfishers fishing shacks, clear the guards, and open the shack case.",
        ],
        [
          "Kingfishers Laird 350",
          "Manatee Motel unique that also belongs to the operation loot route.",
          "Loot the first and adjoining second motel rooms promptly; leaving to lose police can reportedly board up the second room.",
        ],
        [
          "Conspiracist Type 9",
          "Fixed bunker weapon bundled with a rocket launcher and grenades.",
          "In the junk-filled Balsero trailer lot, enter the flag/satellite trailer, open the rear trapdoor, and descend.",
        ],
        [
          "Turnt Nipper .38",
          "Fixed wreck pickup for the northern Bobcat Bight stop.",
          "Shoot the crashed ultralight/paratrike out of the tree and search the fallen wreck.",
        ],
        [
          "Donnie’s H&L .38",
          "The hard-missable Chapter 1 weapon; take it before the story destroys the car.",
          "During Don Gone, remove it from Donnie’s trunk before burning, sinking, or otherwise destroying the vehicle. It is permanently missable on that save.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Setup 1 — acquisition and use",
      items: [
        {
          title: "Start after Gone Fishing and Gear Up",
          body: "Use the Chapter 1 equipment break while the Leonida Keys and Grassrivers are open. These stops are about permanent equipment and optional-task progress, not a long ordinary-cash grind.",
        },
        {
          title: "Clear Pelican Valley in one pass",
          body: "At the abandoned outpost, switch on the rear electrical box, enter CLEAVES, survive the crab QTE, open safe 0072, and use boat-shack code 0212 for the Crabshack VF5. Then search the blood-covered wrecked cabin for both the Swamp Bait Akulus and Cruel Huntsman’s SM-69.",
        },
        {
          title: "Take the water and bunker pickups",
          body: "Boat to Wetman Bay for the scoped/suppressed Kingfishers W-22. Loot both Manatee Motel rooms promptly for the Kingfishers Laird 350. Descend through the Balsero trailer trapdoor for the Conspiracist Type 9, rocket launcher, and grenades, and drop the northern Bobcat Bight paratrike for the Turnt Nipper .38.",
        },
        {
          title: "Handle the real Chapter 1 deadline",
          body: "Collect Donnie’s H&L .38 from the trunk during Don Gone before destroying the car. The other fixed open-world pickups are not documented as story missables, but the practical deadline for this loadout is still before Tourist Trap so the equipment is secured for the transition.",
        },
        {
          title: "Convert the loadout into a stable Chapter 2 start",
          body: "Before Tourist Trap, put at least $5,000 into Family Savings, buy any desired owned weapons and clothes, and make a separate manual save. Do not keep farming ordinary Chapter 1 cash after those goals are met.",
        },
      ],
    },
    {
      type: "table",
      title: "Setup 2 — Port Gellhorn robbery setup: core and role",
      columns: ["Core piece", "Role in the setup", "Timing / requirement"],
      rows: [
        [
          "Basher Gorse 425",
          "Store-exclusive weapon purchase for the Port Gellhorn loadout.",
          "Buy at Port Gellhorn’s Pawn & Gun after Gear Up, subject to its purchase requirements.",
        ],
        [
          "Kolt / Illegal Operations valuables",
          "Compact robbery cluster supplying unique weapons, watches, standout vehicles, and fenceable valuables.",
          "After Coffee Break and before Checking Out, clear Stash House, Backroom Weed Front, Brooks Boatworks, June Warehouse, La Cascara Motel, and Kingpin Bowling; take every key valuable.",
        ],
        [
          "UFO permanent boosts",
          "The Truth Is Out There plus permanent maximum Health, Stamina, and Focus for the character who completes the sequence.",
          "Solo at night, with 02:00 the safest common trigger window; search northwest of Starlet Motel for the random glitching car, then finish the dream and physical-facility sequence.",
        ],
        [
          "Satan / Circles of Hell",
          "Hellspawn Comshot 12, permanent maximum Health, Circles of Hell Top, and a tattoo design.",
          "Alone at night, roughly midnight–4 AM, at the brown-yellow house south of the Port Gellhorn water tower; the garage must be open with red light.",
        ],
        [
          "Mushroom Trip",
          "Permanent maximum Stamina for the character who eats the contents, plus the Mind Maze Left Leg Award tattoo design.",
          "Jason can start once free roam opens; Lucia after leaving prison. Use the middle orange container at the Lake Tallaloko construction camp and finish without choosing Give Up.",
        ],
        [
          "Motel stored items and cards",
          "Prevents the Chapter 2 base transition from costing you collectibles and stored equipment.",
          "Before Checking Out, empty stored items and outfits, collect cards #1 Vicki and #2 Victor Maravilla, and have $15,000 available.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Setup 2 — acquisition and use",
      items: [
        {
          title: "Open the Port Gellhorn window",
          body: "Complete Coffee Break for free switching, but start Checking Out only after the regional robbery and secret work is done. Complete Ambulance Chaser earlier, before Slam Dunk, so its objective does not disappear.",
        },
        {
          title: "Buy the Basher and clear the Kolt cluster",
          body: "Purchase the Basher Gorse 425 at Pawn & Gun after Gear Up, subject to its requirements. Clear Stash House, Backroom Weed Front, Brooks Boatworks, June Warehouse, La Cascara Motel, and Kingpin Bowling. Collect key valuables from rooms and containers, not just enemy drops, then fence the appropriate loot.",
        },
        {
          title: "Attempt the UFO without rerolling all night",
          body: "Go solo after 02:00 and search the roads northwest of Starlet Motel for the glitching abandoned car. Follow the clothing trail, help the woman, and return to the car for the abduction. Sleep as that character until the alien dream, then complete the facility north of Key Lento near the Shoeless Keys bridge. The keypad code is generated for your save.",
        },
        {
          title: "Take Satan’s reward",
          body: "Enter the marked brown-yellow house alone at night while Dave and Beelzebub’s garage is open. Stay friendly, accept the beer and van ride, and look into the woodland bonfire. Fight through the Circles of Hell, defeat Satan, and manually pick up the Hellspawn Comshot 12 beside the carved throne.",
        },
        {
          title: "Finish the Mushroom Trip on the intended character",
          body: "At the construction camp on Lake Tallaloko’s eastern/southeastern shore, north of Millport, enter the middle orange container and eat from the eye-painted ??? takeout box. Complete the maze rather than selecting Give Up. Only the character who eats it receives the permanent Stamina boost.",
        },
        {
          title: "Empty the motel before Checking Out",
          body: "Collect stored items, outfits, and cards #1 Vicki and #2 Victor Maravilla. Confirm $15,000 is available, then start Checking Out. The Starlet Motel stops being home, so do not leave wanted equipment behind.",
        },
      ],
    },
    {
      type: "table",
      title: "Setup 3 — Midgame money setup: core and role",
      columns: ["Core system", "Role in the money loop", "Unlock / return"],
      rows: [
        [
          "Moses",
          "Early ordinary-vehicle sales and the Slim Jim; a low-friction way to fund initial purchases.",
          "Chapter 2 after Girls’ Trip. Usually about $1,000+ per older/ordinary vehicle, with condition and cooldown affecting the loop.",
        ],
        [
          "Randy",
          "High-end deliveries from Randy’s current Wish List, including eligible tracked vehicles.",
          "Chapter 3 through Clonin’ Keys / Zorrusso. Cash varies by model and condition. Advanced Tracker registration comes later, after ¡Dale Mamba! and Randy’s call.",
        ],
        [
          "Yasmani and the Snap Gun",
          "Jewelry jobs, premium fencing, and later bank/vault progression.",
          "Chapter 3 after Boobie Time. Jewelry jobs are documented at $10,000–$25,000+ depending on loot; the first delivery awards the Snap Gun.",
        ],
        [
          "Key Cloner",
          "Handles keyless vehicles and supports the higher-value theft route.",
          "Unlocked through Chapter 3’s Clonin’ Keys / Zorrusso progression.",
        ],
        [
          "Small banks",
          "Repeatable regional scores using the Dye Pack Jammer, with both drawer and safe looted.",
          "Chapter 3 after Credit Check. Roughly $5,000–$45,000 per job; less lucrative than late vaults.",
        ],
        [
          "Chapter 4 large vaults",
          "The main repeatable cash engine and the route to all eight vault completions.",
          "Start Yasmani’s That’s Where the Money Is… after VCIA Takedown. Up to $205,000 each and the best documented money-per-minute method.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Setup 3 — repeatable loop and stopping point",
      items: [
        {
          title: "Build the vehicle tools before scaling up",
          body: "Use Moses’ Slim Jim for earlier entry and complete Randy’s Clonin’ Keys / Zorrusso work for the Key Cloner. Inspect every candidate with WAiNK so you know whether it is untracked, standard-tracked, or advanced-tracked before choosing a buyer or garage.",
        },
        {
          title: "Separate ordinary, high-end, and personal vehicles",
          body: "Send ordinary vehicles to Moses, high-end Wish List vehicles to Randy, and suitable untracked cars to personal registration. Steal away from the shop, minimize damage, and respect sale cooldowns. Randy accepts tracked vehicles, so do not discard a valuable request merely because it has a tracker.",
        },
        {
          title: "Use Yasmani to connect jewelry and banks",
          body: "Complete Boobie Time, then Yasmani’s first jewelry job for the Snap Gun. On jewelry work, use the rear entry, disable cameras, find the safe code, and loot quietly. Progress the Payday Loan work and fencing relationship toward the later bank/vault route.",
        },
        {
          title: "Run small banks by region",
          body: "After Credit Check, learn on Shorefront Ocean Beach, then add Lombank Bayside and other regional jobs. Loot the counter drawer and back-office safe, use intimidation rather than payout-destroying explosives, and group nearby banks to reduce driving.",
        },
        {
          title: "Graduate to the Chapter 4 vault loop",
          body: "After VCIA Takedown, start That’s Where the Money Is… and tail the security van without alarming it. Enter while the delivery opens the vault, loot the vault, drawer, and safe, and escape the immediate four-star response. Learn on the Medium-security Lombank Ocean Beach vault before prioritizing the Downtown and main Ocean Beach vaults that top out at $205,000.",
        },
        {
          title: "Fence, save, and stop farming",
          body: "Use Yasmani’s $10,000 security-van tips or randomly encountered vans for later jobs, fence jewelry and narcotics, and deposit proceeds into Family Savings. Stop when the next weapon, garage, vehicle, or savings target is funded; for the best-reported ending route, the final cash target is $2 million in Family Savings, not an endless balance.",
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "The best-reported finale setup is a target, not an official formula",
      body: "The commonly documented best-ending route uses $2 million in Family Savings, Hot Together, Professional profiles for both protagonists, Shoot Méndez, and Swim for It. Rockstar has not published the exact ending matrix, and sources disagree on some thresholds, including whether Hot Together or Crazy in Love is sufficient. Treat $2 million as a safe guide-reported target rather than a guaranteed requirement.",
    },
    {
      type: "table",
      title: "Setup 4 — Finale setup: core and role",
      columns: ["Core piece", "Role in the ending setup", "Timing / caveat"],
      rows: [
        [
          "$2 million Family Savings",
          "The guide-reported financial preparation for the best ending and the stopping point for vault farming.",
          "Deposit before Proceed. This is a safe target, not an officially confirmed threshold; pocket cash is not a substitute for protected savings.",
        ],
        [
          "Hot Together",
          "The relationship target used by the best-documented route.",
          "Sources differ on whether Crazy in Love is sufficient, so aim for Hot Together rather than relying on a lower reported threshold.",
        ],
        [
          "Professional profiles for both",
          "Keeps the clean-profile ending conditions available for Jason and Lucia.",
          "Profiles are separate. Favor controlled crimes and nonlethal options, and avoid unnecessary police killing or extreme violence.",
        ],
        [
          "Donnie’s H&L .38",
          "Chapter 1 unique that cannot be recovered after its mission window.",
          "Take it from Donnie’s trunk during Don Gone before destroying the car.",
        ],
        [
          "Monty’s pistol",
          "Missable story-scene pickup included in the completion sweep.",
          "Collect it during The Missing Link; later backyard availability is inconsistent across sources.",
        ],
        [
          "DWNPLY’s K17",
          "Late unique weapon tied to the Headliners choice.",
          "Choose to stay after the performance and collect it from the storage-room area before leaving.",
        ],
        [
          "Francisco’s LMG-6",
          "Late unique weapon tied to VCIA Takedown’s final defense.",
          "Pick it up beside the crashed truck before the mission ends.",
        ],
        [
          "Shoot Méndez",
          "Preserves the bridge endings instead of diverting to Méndez’s bad-ending route.",
          "Choose Shoot immediately at the Protective Custody confrontation; Take Deal skips the bridge and Cal’s post-credits scene.",
        ],
        [
          "Swim for It",
          "The bridge choice used by the documented best-ending route.",
          "Choose it at The End of the Road roadblock and follow the final Exit sequence correctly. No Surrender produces its bad ending regardless of preparation.",
        ],
        [
          "Post-game cleanup",
          "Finishes the 100% checklist and permits alternate-ending attempts without rushing optional content before Proceed.",
          "After credits, the game returns to just before the finale with earlier progress retained and both protagonists available.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Setup 4 — acquisition, commitment, and cleanup",
      items: [
        {
          title: "Sweep the early and midgame missables",
          body: "Take Donnie’s H&L .38 in Don Gone, Monty’s pistol in The Missing Link, DWNPLY’s K17 by staying after Headliners, and Francisco’s LMG-6 during VCIA Takedown’s final defense. Finish desired public duo activities before Making Gainz, and make a separate save before Sunset.",
        },
        {
          title: "Finish the money, relationship, and profile targets",
          body: "Complete the vault and vehicle work needed to reach $2 million in Family Savings, aim for Hot Together, and keep both Criminal Profiles Professional. Use controlled crimes and nonlethal takedowns while cleaning up remaining activities.",
        },
        {
          title: "Finish 1010 and other disappearing opportunities",
          body: "Complete remaining 1010 mural work while its Snapmatic post is available, and resolve time-sensitive stranger opportunities such as Race Against Yago and Shayna’s This Is a Free Call From… before their windows close.",
        },
        {
          title: "Save before Proceed",
          body: "At Abe’s office, use Postpone if anything is unfinished. When ready, make a manual save and choose Proceed. This is the commitment point for the normal finale route and the fallback for another attempt.",
        },
        {
          title: "Shoot Méndez and take the bridge route",
          body: "At the final Protective Custody confrontation, choose Shoot to keep the bridge endings. In The End of the Road, collect preferred weapons, armor, and explosives at Brian’s Marina, complete the tower and hard-drive sequence, and choose Swim for It at the Fleming Key roadblock.",
        },
        {
          title: "Use the post-game return for cleanup and alternatives",
          body: "Follow the final Exit sequence, then use the post-credits return near the finale to finish the 100% checklist, remaining optional tasks, and any alternate ending. Earlier progress and the manual-save fallback are preserved; No Surrender and Take Deal are the choices to avoid on the best-reported route.",
        },
      ],
    },
    {
      type: "links",
      title: "Loadout and ending references",
      items: [
        {
          label: "GTABase — Unique weapons",
          url: "https://www.gtabase.com/gta-6/weapons/",
        },
        {
          label: "GTABase — Money guide",
          url: "https://www.gtabase.com/gta-6/articles/how-to-make-money-fast-in-gta-6",
        },
        {
          label: "Game8 — Missables and points of no return",
          url: "https://game8.co/games/GTA-6/archives/638531",
        },
        {
          label: "GTABase — Protective Custody",
          url: "https://www.gtabase.com/gta-6/missions/protective-custody",
        },
        {
          label: "GTABase — The End of the Road",
          url: "https://www.gtabase.com/gta-6/missions/chapter-5-finale",
        },
      ],
    },
  ],
};