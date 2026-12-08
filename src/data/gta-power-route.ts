import type { GuideSection } from "../types";

export const gtaPowerSections: GuideSection[] = [
  {
    id: "gta-power-route",
    navLabel: "Map & unlock route",
    kicker: "Power without XP",
    title: "When to leave the story for money, weapons, and map secrets",
    summary:
      "Jason and Lucia do not gain conventional XP levels. Their power comes from cash, owned weapons, vehicles, garages, Criminal Profile, permanent easter-egg boosts, and knowing which map opportunities are worth the time.",
    icon: "compass",
    blocks: [
      {
        type: "callout",
        tone: "tip",
        title: "The GTA VI version of a power route",
        body: "Use the story as an unlock clock. Take permanent weapon pickups and map unlocks as soon as their region opens, but postpone serious cash farming until the Chapter 3 bank/vehicle systems and Chapter 4 vaults are available. Early money is easy to lose; unique weapons and completion progress are not.",
      },
      {
        type: "detour",
        id: "gta-detour-ch1-weapons",
        title: "Chapter 1: permanent weapons before the money reset",
        when: "After Gone Fishing and Gear Up, while exploring the Leonida Keys and Grassrivers—before Tourist Trap.",
        goal: "Collect unique weapons and permanent discoveries that survive the Chapter 1 transition instead of farming cash you will lose.",
        steps: [
          "At the abandoned Pelican Valley research outpost, switch on the rear electrical box, use the computer and enter CLEAVES, survive the giant-crab QTE, and open the safe with 0072. Enter 0212 on the boat-shack keypad for the Crabshack VF5.",
          "Search the blood-covered wrecked cabin in central Pelican Valley swamp for the Swamp Bait Akulus and Cruel Huntsman’s SM-69. They are in the same room.",
          "Take a boat to the Kingfishers fishing shacks in Wetman Bay for the scoped/suppressed Kingfishers W-22. Also loot Manatee Motel’s first and adjoining second rooms promptly for the Kingfishers Laird 350.",
          "Enter the bunker in the junk-filled Balsero trailer lot for the Conspiracist Type 9, rocket launcher, and grenades.",
          "Spare Arnold in Hey Arnold! for the later $10,000, collect the three cigars in Pipework, and take the free SM-69 from the radio tower near Jason’s house.",
          "Before Tourist Trap, put at least $5,000 into Family Savings, buy desired owned weapons/clothes, and make a separate manual save.",
        ],
        payoff: [
          "Permanent unique weapons for both protagonists",
          "No dependence on Chapter 1 cash that the story transition removes",
          "A better-equipped start to Port Gellhorn",
        ],
        returnWhen:
          "The fixed weapon pickups and Chapter 1 errands are done. Do not keep farming ordinary Chapter 1 cash after Family Savings and equipment are secured.",
      },
      {
        type: "detour",
        id: "gta-detour-port-gellhorn",
        title: "Chapter 2: Port Gellhorn hideouts and the UFO",
        when: "After Coffee Break unlocks free switching, but before Checking Out.",
        goal: "Clear the compact Kolt robbery cluster, buy the store-exclusive weapon, and attempt the Starlet Motel UFO encounter while you are in the region.",
        steps: [
          "Clear Stash House (Medium), Backroom Weed Front (Low), then Brooks Boatworks, June Warehouse, La Cascara Motel, and Kingpin Bowling. Take every key valuable, not just the guards’ loot.",
          "Buy the Basher Gorse 425 at Port Gellhorn’s Pawn & Gun after Gear Up, subject to its purchase requirements.",
          "Complete Ambulance Chaser before Slam Dunk, and take Vicki/Victor Maravilla cards plus motel stored items before Checking Out.",
          "For the UFO, go solo after 02:00 and search the roads northwest of Starlet Motel for the glitching abandoned car. Follow the clothing trail, help the woman, and return to the car for the abduction.",
          "Sleep as the abducted character until the alien dream begins. The real-world facility is north of Key Lento near the Shoeless Keys bridge; its code is generated for your save.",
        ],
        payoff: [
          "Several unique weapons, watches, and standout vehicles in a short driving loop",
          "The Truth Is Out There and permanent Health/Stamina/Focus boosts after the full UFO sequence",
          "A clean motel exit without losing cards or stored items",
        ],
        returnWhen:
          "The Kolt cluster and Basher purchase are done and you have made a reasonable UFO attempt. The UFO car is random; do not spend the entire night rerolling it.",
      },
      {
        type: "detour",
        id: "gta-detour-credit-check-banks",
        title: "Chapter 3: banks and the county hideout sweep",
        when: "Immediately after Credit Check, while the story is sending you between Vice City and the surrounding counties.",
        goal: "Turn the Dye Pack Jammer and regional story travel into a profitable bank/hideout route.",
        steps: [
          "Track green bank icons under Map → Robberies → Bank Jobs. Learn on Shorefront Ocean Beach (Low security), then Lombank Bayside (Medium, up to $45,000).",
          "Loot both the counter drawer and back-office safe at every small bank. A mask and pistol are enough for the basic intimidation route; avoid explosives that destroy part of the take.",
          "Sweep Mariana and Kelly/Leonard operations while already traveling: M7 Compound, Weed Grow, Palmer Fishing Warehouse, Final Chapter sites, Walker Farm, and the Gas Station Meth Front.",
          "In Vice City, group Peacock Bay/Bayside, Downtown/Rockridge, and Washington/Ocean Beach to minimize driving.",
          "Complete Boobie Time and Yasmani’s first jewelry job for the Snap Gun, then progress his Payday Loan work to open the later vault route.",
        ],
        payoff: [
          "The first reliable midgame cash flow",
          "Snap Gun, operation weapons, watches, and standout vehicles",
          "Progress toward Maximum Withdrawal, Pest Control, and 100%",
        ],
        returnWhen:
          "The regional banks and nearby operations are clear and the next story mission is available. Leave High-security/late banks for better gear or the Chapter 4 vault system.",
      },
      {
        type: "detour",
        id: "gta-detour-heist-prep",
        title: "Before The Cartel Heist: build the perfect payout",
        when: "During Chapter 3’s Company Property and Hidden Charges, before starting the heist.",
        goal: "Maximize the time and payout of The Cartel Heist rather than treating the preparation missions as ordinary story filler.",
        steps: [
          "In Company Property, protect every cargo crate. Each lost crate reduces the explosives available in Hidden Charges; abandoning Pete also locks later optional content.",
          "In Hidden Charges, plant all three charges if available. One is enough to finish, but all three give the finale the most time.",
          "Do not die or get arrested while carrying a charge; it is destroyed permanently.",
          "In the heist, let Lex disable security before incapacitating him. Collect all ten large cash stacks before the alarm for the clean truck escape and best-documented payout.",
        ],
        payoff: [
          "More time inside the vault and a cleaner escape",
          "The best-documented heist payout and Nicole’s survival",
          "Break the Bank and a stronger Chapter 4 starting position",
        ],
        returnWhen:
          "The preparation is complete and you have a manual save before the heist. Do not replay or delay for side money; the heist itself is the payout.",
      },
      {
        type: "detour",
        id: "gta-detour-vaults",
        title: "Late Chapter 4: unlock the large-bank vault loop",
        when: "After VCIA Takedown, before the story pushes through Sunset into Chapter 5.",
        goal: "Unlock the best repeatable money route and clear the missable VCIA weapon first.",
        steps: [
          "During VCIA Takedown’s final defense, pick up Francisco’s LMG-6 beside the crashed truck before leaving.",
          "Start Yasmani’s That’s Where the Money Is… at Cafe Orquidea. Tail the security van without alarming it, follow the guard, and enter while the delivery opens the vault.",
          "Loot the vault, drawer, and safe. Expect an immediate four-star wanted level on escape.",
          "Learn on the Medium-security Lombank Ocean Beach vault, then prioritize the Lombank Downtown and Lombank Ocean Beach vaults that top out at $205,000.",
          "Use Yasmani’s $10,000 security-van tips or randomly encountered vans for later jobs. Rob five vaults for Maximum Withdrawal and continue until all eight are checked off.",
        ],
        payoff: [
          "The best documented money-per-minute method",
          "Maximum Withdrawal and eight vault completions",
          "Cash for garages, weapons, and best-ending preparation",
        ],
        returnWhen:
          "The vault loop is understood and your immediate cash target is met. Resume only when you need money; there is no efficiency gain from farming beyond the next purchase or savings goal.",
      },
      {
        type: "detour",
        id: "gta-detour-finale-prep",
        title: "Before Protective Custody: prepare the ending and cleanup",
        when: "After VCIA Takedown/Sunset preparation and before choosing Proceed at Abe’s office in Chapter 5.",
        goal: "Set up the best-reported ending conditions while preserving free roam for any remaining map cleanup.",
        steps: [
          "Finish desired public activities that require Jason and Lucia together before Making Gainz restricts them until VCIA Takedown.",
          "Complete remaining vaults and vehicle/weapon purchases. Guide-reported best-ending preparation is $2 million Family Savings, Hot Together, and Professional profiles for both protagonists.",
          "Collect DWNPLY’s K17 by staying after Headliners, and finish any remaining 1010 mural work while its Snapmatic post is available.",
          "Make a manual save before Proceed. Shoot Méndez to keep the bridge endings, then choose Swim for It at the final roadblock.",
        ],
        payoff: [
          "The best-reported ending setup",
          "No last-minute loss of missable weapons or activities",
          "A manual-save fallback for alternate endings",
        ],
        returnWhen:
          "Savings, relationship, profiles, and must-have pickups are ready. The post-game returns you near the finale, so do not delay solely for optional cleanup you can do later.",
      },
      {
        type: "table",
        title: "Early yellow unique weapons worth the detour",
        columns: ["Weapon", "Location / requirement", "Note"],
        rows: [
          [
            "Crabshack VF5",
            "Abandoned Pelican Valley research outpost",
            "CLEAVES computer, 0072 safe, 0212 boat-shack keypad. Not missable.",
          ],
          [
            "Swamp Bait Akulus",
            "Blood-covered wrecked cabin, central Pelican Valley swamp",
            "Open pickup; combine with the Cruel Huntsman’s SM-69 in the same room.",
          ],
          [
            "Cruel Huntsman’s SM-69",
            "Same Pelican Valley cabin",
            "Open pickup beside sniper ammunition.",
          ],
          [
            "Kingfishers W-22",
            "Wetman Bay fishing shacks",
            "Clear guards and open the shack case. Scoped and suppressed.",
          ],
          [
            "Kingfishers Laird 350",
            "Manatee Motel, Gullet Marsh",
            "Loot the adjoining second room promptly; leaving to lose police can reportedly board it up.",
          ],
          [
            "Conspiracist Type 9",
            "Balsero trailer bunker",
            "Enter the flag/satellite trailer, open the rear trapdoor, and descend.",
          ],
          [
            "Turnt Nipper .38",
            "Northern Bobcat Bight",
            "Shoot the crashed ultralight/paratrike out of the tree and search the wreck.",
          ],
          [
            "Donnie’s H&L .38",
            "Don Gone, Chapter 1",
            "Take it from Donnie’s trunk before destroying the car. Permanently missable on that save.",
          ],
          [
            "Basher Gorse 425",
            "Port Gellhorn Pawn & Gun",
            "Store-exclusive after Gear Up, subject to purchase requirements.",
          ],
          [
            "Francisco’s LMG-6",
            "VCIA Takedown final defense",
            "Collect it beside the crashed truck before the mission ends.",
          ],
        ],
      },
      {
        type: "links",
        title: "Map and unlock references",
        items: [
          {
            label: "GTABase — Unique weapons",
            url: "https://www.gtabase.com/gta-6/weapons/",
          },
          {
            label: "OutputLag — Early unique weapons",
            url: "https://outputlag.com/guides/gta-6-unique-weapons-locations/",
          },
          {
            label: "GameSteed — Bank guide",
            url: "https://www.gamesteed.org/guide/gta-6-bank-vaults",
          },
          {
            label: "GameSteed — Gang hideouts",
            url: "https://www.gamesteed.org/guide/gta-6-gang-hideouts",
          },
        ],
      },
    ],
  },
  {
    id: "gta-map-opportunities",
    navLabel: "Banks & hideouts",
    kicker: "Map completion",
    title: "All 22 bank jobs and 39 Illegal Operations",
    summary:
      "A compact map reference for the robbery opportunities worth routing together. Security and observed rewards are guide-reported, not guaranteed payouts.",
    icon: "map",
    blocks: [
      {
        type: "table",
        title: "Bank jobs",
        columns: ["Bank", "Location", "Security", "Displayed take"],
        rows: [
          ["Fleeca — Key Lento", "Key Lento, Mariana", "Medium", "$5,000–$20,000"],
          ["Shorefront — Watson Bay", "Watson Bay, Mariana", "Medium", "$5,000–$20,000"],
          ["Gibson Brothers Bank", "Mariana County", "High", "$10,000–$30,000"],
          ["Lombank — Peacock Bay", "Peacock Bay, Vice-Dale", "Medium", "$5,000–$20,000"],
          ["Fleeca — Peacock Bay", "Peacock Bay, Vice-Dale", "High", "$5,000–$20,000"],
          ["Shorefront — Downtown", "Downtown, Vice-Dale", "Medium", "$5,000–$15,000"],
          ["Shorefront — Rockridge", "Rockridge, Vice-Dale", "Medium", "$5,000–$20,000"],
          ["Lombank — Bayside", "Bayside, Vice-Dale", "Medium", "$15,000–$45,000"],
          ["Fleeca — Washington Beach", "Washington Beach, Vice-Dale", "High", "$10,000–$30,000"],
          ["Lombank — Ocean Beach (small)", "Ocean Beach, Vice-Dale", "High", "$15,000–$45,000"],
          ["Fleeca — Ocean Beach (small)", "Ocean Beach, Vice-Dale", "Medium", "$5,000–$15,000"],
          ["Shorefront — Ocean Beach (small)", "Ocean Beach, Vice-Dale", "Low", "$5,000–$15,000"],
          ["Druthers State Bank", "Belville, Leonard", "High", "$15,000–$45,000"],
          ["Shorefront — Ambrosia", "Ambrosia, Kelly", "Medium", "$5,000–$15,000"],
          ["Fleeca — VCIA", "Vice City airport", "High", "$100,000–$150,000"],
          ["Fleeca — Tequesta", "Tequesta, Vice City", "High", "$65,000–$110,000"],
          ["Lombank — Downtown", "Downtown, Vice City", "High", "$135,000–$205,000"],
          ["Fleeca — Downtown", "Downtown, Vice City", "High", "$100,000–$150,000"],
          ["Lombank — Ocean Beach (main vault)", "Ocean Beach, Vice City", "High", "$135,000–$205,000"],
          ["Fleeca — Ocean Beach (vault)", "Ocean Beach, Vice City", "High", "$75,000–$135,000"],
          ["Lombank — Ocean Beach (second vault)", "Ocean Beach, Vice City", "Medium", "$75,000–$135,000"],
          ["Shorefront — Ocean Beach (vault)", "Ocean Beach, Vice City", "High", "$95,000–$140,000"],
        ],
      },
      {
        type: "table",
        title: "Illegal Operations / gang hideouts",
        columns: ["Operation", "Region", "Security", "Observed average / notable valuable"],
        rows: [
          ["Fishing Shacks", "Wetman Bay, Grassrivers", "High", "$1,300–$1,400; Kingfishers W-22"],
          ["Sunrise RV Park", "Grassrivers", "High", "$3,100–$3,700; Kingfishers Akulus"],
          ["Manatee Motel", "Pelican Valley, Grassrivers", "High", "$1,400–$1,600; Kingfishers Laird 350"],
          ["Kingpin Bowling", "Southern Port Gellhorn", "High", "$8,100–$15,500; Gutterball Moreland 850"],
          ["June Warehouse", "Port Gellhorn", "High", "$3,300–$5,900; Kolt & Associates Vatra"],
          ["La Cascara Motel", "Western Port Gellhorn", "High", "$14,600–$32,100; Firebug Dominator"],
          ["Brooks Boatworks", "Northern Port Gellhorn", "High", "$9,600–$15,800; Smuggler Caracara"],
          ["Stash House", "Northwest Port Gellhorn", "Medium", "$5,200–$8,400; Kolt & Associates 556"],
          ["M7 Compound / Nova Auto Junkyard", "Hamlet, Mariana", "High", "$10,500–$13,700; Marabunta Grande KZ-59"],
          ["Weed Grow", "Lake Tallaloko, East Lummox", "—", "Marabunta Grande Type 9"],
          ["Palmer Fishing Warehouse", "Bobcat Key", "High", "$4,400–$6,400; La Polilla Negra KZ-59"],
          ["Watson Bay Safehouse", "Watson Bay", "High, reported", "La Polilla Negra VF-G1; standout Kamacho"],
          ["Farm Fix Meth Lab", "Belville, Leonard", "High", "$11,200–$16,600; Throttler Verro"],
          ["Biker Hideout", "Northwest Belville", "High", "$6,100–$9,300; Ride Free H&L .38"],
          ["Hog Stars Garage", "Ambrosia", "High", "$5,300–$8,500; Final Chapter Shortstraw"],
          ["Irons Building Supply", "Ambrosia area", "High", "$7,000–$13,600; Final Chapter KVGA-12"],
          ["Sound4Sound Studio", "Stockyard, Vice City", "High", "$7,200–$14,600; San4San K17"],
          ["La Perle Trap House", "La Perle, Vice City", "High", "$2,900–$7,500; Charred Toros"],
          ["Illegal Sneaker Trade", "La Perle, Vice City", "—", "Unique valuable not named in cited table"],
          ["JanJak’s Garage", "La Perle/mainland Vice City", "High", "$7,300–$12,800; Pink Gin Tulip"],
          ["Parlor Apartments", "Rockridge, Vice City", "High", "$5,900–$10,300; San4San Gorse 425"],
          ["Southside Trap House", "Southside, Vice City", "Medium", "$4,300–$10,500; Ark Royal Ashore watch"],
          ["Kamar Devon Community Center", "Southside, Vice City", "High", "$6,200–$13,300; Ark Royal Argonaut; PTT Youngin$ K17"],
          ["Illegal Goods Store", "Southside, Vice City", "—", "Ultimate Edition only: Tropical Manchez"],
          ["Saber Shipping Yard", "Little Cuba, Vice City", "High", "$13,000–$22,000; Cherry Bomb Chino"],
          ["Casa Guardia", "Little Cuba, Vice City", "High", "$16,400–$24,000; Guardia Brothers FRA"],
          ["Saber Shipping Facility", "Balsero, Vice City", "High", "$14,100–$23,900; Guardia Brothers VF5"],
          ["Exotic Animals Front", "Key Lento, Mariana", "Medium", "$2,500–$3,500"],
          ["Mill Station Radar Base", "North of Watson Bay", "—", "Hostile Super400"],
          ["Industrial Weed Grow", "North Mariana County", "—", "Cultivator Sandking; Chronic Vatra"],
          ["Slator Towing Inc", "Salton/Gloriana Key", "High", "$1,500–$2,000; Bloodbath Phoenix"],
          ["Leonida Carrier Warehouse", "Balsero, Vice City", "High", "$5,000–$6,000; Gunrunner Kamacho"],
          ["Cigar Import Front", "La Perle, Vice City", "—", "No unique valuable named"],
          ["Chatfield Storage & Logistics", "Waxman Island, Vice City", "High", "$9,000–$10,000; Purple Drank Emerus"],
          ["Ocean Beach Lab", "Ocean Beach, Vice City", "—", "Zodiac Nipper .38"],
          ["Vespucci Mansion", "Vespucci Island", "High", "$11,600–$20,000; Kingpin Heathen"],
          ["Gas Station Meth Front", "Emerald Springs", "Low", "$6,300–$10,500"],
          ["Walker Farm", "Frogswater", "—", "No unique valuable named"],
          ["Backroom Weed Front", "Port Gellhorn", "Low", "$3,800–$6,300"],
          ["Carter Mining Boathouse", "Bonanza, Ambrosia area", "High", "$13,000–$22,000"],
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Map-card rules",
        body: "A hideout is complete only when every key valuable is collected, not when every guard is dead. Cleared sites eventually restock/respawn, so missed valuables are normally recoverable. One operation from each of the nine categories earns Pest Control; all 39 standard operations count toward 100%. The Ultimate Edition operation is extra.",
      },
      {
        type: "links",
        title: "Map references",
        items: [
          {
            label: "GTABase — Interactive gang-operation map",
            url: "https://www.gtabase.com/gta-6/map/?feature=gang-operation",
          },
          {
            label: "MetaForge — All 39 operations",
            url: "https://metaforge.app/gta-6/gta-6-gang-operations-locations",
          },
          {
            label: "Game8 — Operation rewards",
            url: "https://game8.co/games/GTA-6/archives/638612",
          },
          {
            label: "TheBestMods — Bank list",
            url: "https://thebestmods.com/gta-6/bank-locations/",
          },
        ],
      },
    ],
  },
  {
    id: "gta-easter-eggs",
    navLabel: "Easter eggs",
    kicker: "Map secrets",
    title: "UFO, Satan, Hyde Island, Mushroom Trip, and 1010",
    summary:
      "The fun secrets worth leaving the story for, with exact triggers, practical steps, rewards, and which ones are actually missable.",
    icon: "gem",
    blocks: [
      {
        type: "quest",
        id: "gta-ufo-detailed",
        title: "UFO Abduction and the alien laboratory",
        start:
          "Chapter 2 or later, solo at night—02:00 is the safest common trigger window. Search the roads northwest of Starlet Motel in Kelly County for the glitching abandoned car.",
        timing:
          "The car is a random spawn. Leave and return later rather than waiting all night. The full sequence continues through sleep and a physical facility north of Key Lento.",
        reward:
          "The Truth Is Out There and permanent maximum Health, Stamina, and Focus for the character who completes it.",
        steps: [
          "Find the abandoned car with open doors/trunk, flickering lights, radio interference, or Focus-mode noise ripples. If absent, leave and return later.",
          "Follow the discarded clothing into the woods, generally along the headlights’ direction, until the blue-white light and floating woman appear.",
          "Approach her, help when she drops, push her off when she attacks, speak until she recovers, and choose Offer Help.",
          "Return to the car on the road for the abduction. You awaken several in-game days later.",
          "Sleep as the abducted character until the alien dream begins. Crouch slowly through the egg room and interact with the globe.",
          "At the keypad, count the light bars in each group left to right to derive your save’s four-digit code. Do not use a universal internet code.",
          "At the light panel, press the red button, enter 3–2–4–4–3–2–2–1 numbering buttons left to right, and pull the lever. Put left-room milk into the right-room receptacle.",
          "Visit the fenced compound beside the radio tower north of Key Lento, near the Shoeless Keys bridge. Use the same dream code and repeat the light/milk sequence to release the alien.",
        ],
        tips: [
          "The physical facility is south of Hamlet/north of Key Lento in the fuller route descriptions. Navigate by the fenced compound and radio mast rather than the inconsistent ‘South Point Airfield’ label.",
        ],
      },
      {
        type: "quest",
        id: "gta-satan-detailed",
        title: "Defeat Satan / Circles of Hell",
        start:
          "Chapter 2 onward, alone at night, roughly midnight–4 AM. Find the brown-yellow house about one block south of the Port Gellhorn water tower marked ‘Welcome to the Hellhole!’",
        timing:
          "The garage must be open with red light and Dave and Beelzebub inside. If it is shut, leave, sleep until another night, or clear a nearby random event.",
        reward:
          "Hellspawn Comshot 12, permanent maximum Health, Circles of Hell Top, and a Satan-themed tattoo design.",
        steps: [
          "Enter alone and remain friendly. Accept the beer/hangout prompts; do not provoke them or throw objects.",
          "When the van arrives, agree to go and climb into the back.",
          "At the woodland camp, follow them to the bonfire and hold the prompt to look into the fire.",
          "In Hell, take the left path beside the giant skull through the green portal, then right at the giant ribcages and left toward the throne.",
          "Kill the summoned demons/sheep until Satan’s protection drops and his health bar turns red, then shoot him. Repeat the cycle.",
          "If you die, return to the campsite throne and choose Eat to retry.",
          "After victory, manually pick up the Hellspawn Comshot 12 beside the carved throne.",
        ],
      },
      {
        type: "quest",
        id: "gta-hyde-island-detailed",
        title: "Manhunt on Hyde Island",
        start:
          "Travel alone by boat to Hyde Island at the mouth of the Moreau River, northeast of Bonanza. The encounter can start when a tranquilizer dart knocks you out, or through the couch-loading kidnapping sequence.",
        timing:
          "No permanent miss is documented; death allows another attempt. The cash reward amount is not consistently documented.",
        reward:
          "Island Poacher FF-50, returned equipment, and cash.",
        steps: [
          "You awaken in a shipping container without equipment and wearing an explosive collar. Do not try to leave the island.",
          "Run to the illuminated tent and take the Nipper .38 with two rounds. Search other lit supply stations; a northwest container stack has a shotgun and ammunition.",
          "Kill Caesar, the Hunter’s dog, first. Its red collar light makes it visible.",
          "Fight the Hunter in green night-vision goggles and heavy armor. Keep moving between full cover, stagger him with pistol headshots, then use close-range shotgun shots to his legs.",
          "Loot his body for the Island Poacher FF-50 before leaving.",
          "Follow the objective to the western boathouse, board the boat, and interact with the duffel bag to recover your belongings and receive cash.",
        ],
      },
      {
        type: "quest",
        id: "gta-mushroom-trip-detailed",
        title: "Mushroom Trip / container maze",
        start:
          "Jason can do it once free roam opens; Lucia after leaving prison. Go to the construction camp on Lake Tallaloko’s eastern/southeastern shore, north of Millport, and enter the middle orange container.",
        timing:
          "No quest giver or map marker. Only the character who eats the contents receives the boost. Do not select Give Up during the trip.",
        reward:
          "Permanent maximum Stamina for that character and the Mind Maze Left Leg Award tattoo design.",
        steps: [
          "Interact with the eye-painted takeout box marked ??? and eat the contents.",
          "In the opening loop, stand, continue to the gray dead end, pull the wall breaker/lever, then turn around and go back.",
          "Push through the hanging-log rooms, turn right into the pink hallway, and take the illuminated passage in the dark-red area.",
          "In the floating-container room, climb and jump toward the blue-lit opening. The dark tunnel returns you intentionally; climb again and take the red EXIT route.",
          "Drop into the flooded section and follow the jellyfish and illuminated tunnels. Oxygen does not run out here.",
          "Continue through the green/orange rooms, crouch beneath collapsed planks, and avoid the burning grills.",
          "Open the red doors, cross the pink ramp, and jump when your dancing double looks up and opens its arms. You awaken in the original container.",
        ],
      },
      {
        type: "quest",
        id: "gta-1010-murals-detailed",
        title: "1010 Murals and the 1010 Cheetah",
        start:
          "In Chapter 3, after Dealer’s Choice, check Snapmatic’s discovery feed for @1010 — NEW 1010 X GROTTI COLLAB. Read the comments to activate Find 1010’s Murals.",
        timing:
          "This is the clearly missable secret. The post can disappear later in Chapter 3; tested appearances vary, and one run lost it by Hidden Charges. Make a manual save as soon as it appears.",
        reward:
          "The ’95 Grotti 1010 Cheetah and Southside Storage garage. Register the Cheetah if you want it permanently saved as a personal vehicle.",
        steps: [
          "Stand on each black-and-white 1010 mark and use the phone’s ordinary Camera app, not WAiNK. Wait for the mural counter to increase.",
          "Parlor Apartments, Rockridge: take the lobby elevator to the roof and photograph the rainbow rings on the round building below.",
          "New Quay Plaza, Downtown: access the roof and photograph the teal-and-green mural on the lower neighboring roof from the northwest corner.",
          "Piker Financial Center: take the elevator to the roof, climb the red ladder and antenna, and aim almost straight down at the painted rooftop near the helipad. A parachute bag is available for descent.",
          "Mule City Line station, Crosstown: photograph the station artwork only when the specially painted pink/purple train stops at the platform.",
          "Effluvia Bar, Ocean Beach/Vice Beach: use the sidewalk mark near the yellow crossing sign and photograph the painted parking-garage wall.",
          "After the fifth photo, enter 1010 on the Southside Storage keypad on SW 6th Street in Salton, immediately north of Slator Towing.",
        ],
        tips: [
          "If the starting Snapmatic post has disappeared, an earlier Chapter 3 save is the only confirmed recovery method. Sources differ on exact mural names and the post’s appearance percentage, so follow the building directions and keep a save.",
        ],
      },
      {
        type: "links",
        title: "Easter-egg references",
        items: [
          {
            label: "GTABase — UFO Abduction",
            url: "https://www.gtabase.com/gta-6/strangers/ufo-abduction",
          },
          {
            label: "GTABase — Defeat Satan",
            url: "https://www.gtabase.com/gta-6/strangers/defeat-satan",
          },
          {
            label: "GTABase — Manhunt on Hyde Island",
            url: "https://www.gtabase.com/gta-6/strangers/manhunt-hyde-island",
          },
          {
            label: "Beebom — Mushroom Trip maze",
            url: "https://beebom.com/gta-6-mushroom-trip-side-mission/",
          },
          {
            label: "Vice — 1010 Murals",
            url: "https://www.vice.com/en/article/gta-6-1010-murals-locations/",
          },
          {
            label: "Rare Thief — 1010 trigger testing",
            url: "https://rarethief.com/gta-vi-1010-murals-and-free-grotti-cheetah-guide/",
          },
        ],
      },
    ],
  },
];