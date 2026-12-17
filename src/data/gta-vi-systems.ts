import type { GuideSection } from "../types";

export const gtaSystemsSections: GuideSection[] = [
  {
    id: "gta-money-vehicles",
    navLabel: "Money & vehicles",
    kicker: "Progression systems",
    title: "Money, weapons, vehicles, and properties",
    summary:
      "When each money method unlocks, how owned and unowned weapons differ, how to steal and register vehicles, and which properties matter.",
    icon: "gem",
    blocks: [
      {
        type: "table",
        title: "Money-making by unlock stage",
        columns: ["Method", "Unlock", "Reported return and notes"],
        rows: [
          [
            "Gone Fishing camp loot",
            "Chapter 1",
            "Close to $2,000 once if you loot enemies and product stashes carefully.",
          ],
          [
            "Moses’ vehicle sales",
            "Chapter 2, Girls’ Trip",
            "Usually about $1,000+ per older/ordinary vehicle. Steal away from the shop, minimize damage, and expect a cooldown.",
          ],
          [
            "Interrupt active criminals",
            "Open world",
            "Approximately $1,000–$15,000 per encounter. Collect every duffel, escape, and fence jewelry/narcotics.",
          ],
          [
            "Bret Vogel hunting",
            "Chapter 2, Coffee Break",
            "Jason-only. Good or Pristine animals pay $500 to several thousand; Veteran Hunted awards the Killtelligence SM-69.",
          ],
          [
            "Yasmani jewelry jobs",
            "Chapter 3, Boobie Time",
            "$10,000–$25,000+ depending on loot. The first delivery awards the Snap Gun. Use the rear entry, disable cameras, find the safe code, and loot quietly.",
          ],
          [
            "Smaller bank drawers/safes",
            "Chapter 3, Credit Check",
            "Roughly $5,000–$45,000 per job. Less lucrative than the late-game vaults.",
          ],
          [
            "Randy’s high-end vehicles",
            "Chapter 3, Clonin’ Keys / Zorrusso",
            "Payout varies by model and condition. Check Randy’s in-game Wish List for eligible vehicles. The Advanced Tracker unlock follows ¡Dale Mamba! and Randy’s call.",
          ],
          [
            "Demolition Derby",
            "Ambrosia Raceway",
            "Approximately $3,800–$6,300 per win, usually 5–6 minutes. Damage output matters more than clean driving.",
          ],
          [
            "Pilot Pete deliveries",
            "Chapter 4",
            "Jason-only, timed aerial package drops, $10,000–$20,000 per job.",
          ],
          [
            "Eight large bank vaults",
            "Chapter 4, That’s Where the Money Is…",
            "Up to $205,000 each. Best documented money-per-minute method, but prepare the getaway.",
          ],
        ],
      },
      {
        type: "prose",
        title: "Cash discipline and Family Savings",
        body: [
          "Deposit regularly through ATMs and BuckMe. Pocket cash is lost when wasted or busted, while Family Savings is protected. Guide-reported milestones raise the checking limit and add perks: $5,000 for a $15,000 limit, $10,000 for 20% off RydeMe, $100,000 for 20% off garages, and $500,000 for 10% off liveries.",
          "The often-cited $2 million figure for the best ending is guide-reported, not an official Rockstar formula. Treat it as a safe target rather than a guaranteed threshold.",
        ],
      },
      {
        type: "table",
        title: "Weapons: what you keep",
        columns: ["Type", "Rules"],
        rows: [
          [
            "Owned weapons",
            "Bought at Ammu-Nation, gifted, or unlocked as unique variants. Shared by Jason and Lucia, independently modifiable, and recoverable from a personal-vehicle trunk or Ammu-Nation weapon locker.",
          ],
          [
            "Unowned weapons",
            "Picked up from enemies or the world. Cannot be modified or recovered and are lost when wasted or busted.",
          ],
          [
            "Unique variants",
            "Unlock permanently for both characters but generally cannot be modified.",
          ],
          [
            "Loadout",
            "Two sidearms, two longarms, explosives, one melee weapon, and equipment. Open with L1/LB. Longarms cannot be concealed; sidearms can.",
          ],
        ],
      },
      {
        type: "steps",
        title: "Steal, scan, register, and store a vehicle",
        items: [
          {
            title: "Inspect with WAiNK",
            body: "Hold Up on the phone and use WAiNK, then R1/RB, to inspect security, alarms, trackers, value, and registration information before stealing.",
          },
          {
            title: "Handle security",
            body: "Locked vehicles may need window entry and hotwiring. Keyless vehicles require the Key Cloner from Chapter 3’s Clonin’ Keys/Zorrusso mission. Moses supplies the Slim Jim earlier.",
          },
          {
            title: "Understand trackers",
            body: "Standard Tracker registration opens during Chapter 3. For Advanced Tracker vehicles, deliver the Mamba GT and wait for Randy’s call before trying Pay ’n’ Spray.",
          },
          {
            title: "Register and store",
            body: "Use story-enabled registration and Pay ’n’ Spray functionality. Jason and Lucia can each have a personal vehicle; additional cars require garages purchased through Vice City Real Estate.",
          },
          {
            title: "Recover",
            body: "Call Joey to recover a destroyed personal vehicle. Impounded vehicles can be stolen back from the lot shown in the map’s Personal section.",
          },
        ],
      },
      {
        type: "table",
        title: "Purchasable garages",
        columns: ["Garage", "Location", "Price"],
        rows: [
          ["Mitchell Auto Center", "Kelly County", "$5,000"],
          ["Persistence Road Garage", "Belville, Leonard County", "$9,500"],
          ["7th Avenue Garage", "Salton, Vice City", "$15,000"],
          ["Store n’ Bolt", "Ambrosia, Kelly County", "$16,800"],
          ["Wyatt Motors", "Allied Crystal, Ambrosia", "$27,000"],
          ["Vela Rota Driver Garage", "Capri, Mariana County", "$30,000"],
          ["Bonita Court Garage", "Vice Beach", "$42,500"],
          ["Atlantic Court Garage", "Ocean Beach", "$50,000"],
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Safehouses are story unlocks, not purchases",
        body: "The five story safehouses are Jason’s Key Lento house, Starlet Motel, apartment 201 in Bayside, room 701 at the Y Hotel, and Giorgio Gallo’s penthouse. They provide saving, clothing, rest, and related facilities but cannot be bought.",
      },
      {
        type: "links",
        title: "Money and vehicle references",
        items: [
          {
            label: "GTABase — Money guide",
            url: "https://www.gtabase.com/gta-6/articles/how-to-make-money-fast-in-gta-6",
          },
          {
            label: "GTABase — Weapons and loadout",
            url: "https://www.gtabase.com/gta-6/articles/gta-6-weapons-loadout-guide",
          },
          {
            label: "GTABase — Car stealing and trackers",
            url: "https://www.gtabase.com/articles/gta-6/gta-6-car-stealing-guide-how-to-steal-sell-keep-vehicles",
          },
          {
            label: "GTABase — Properties",
            url: "https://www.gtabase.com/gta-6/properties",
          },
        ],
      },
    ],
  },
  {
    id: "gta-police-combat",
    navLabel: "Police & combat",
    kicker: "Survival systems",
    title: "Wanted level, Heat, Criminal Profile, and combat",
    summary:
      "Escaping the visible chase is only half the job. Clear the recognition clues, control your profile, and use stealth or suppression when you want a cleaner run.",
    icon: "sword",
    blocks: [
      {
        type: "prose",
        title: "Wanted level is not the whole detection system",
        body: [
          "Police generally need a witness, alarm, or reporting tracker before responding. The star response is accompanied by a Heat/recognition layer that tracks what police know: appearance, outfit, vehicle, visible weapon, partner, local CCTV, and cloud CCTV. Local footage can be destroyed on-site; cloud-recorded evidence must be handled through evasion.",
          "The Criminal Profile is tracked separately for Jason and Lucia: Professional, Hardened, Violent, Psycho, and Irredeemable are the documented states. Controlled crimes and nonlethal takedowns support a cleaner profile; killing police and extreme violence escalate the response.",
        ],
      },
      {
        type: "steps",
        title: "Reliable escape procedure",
        items: [
          {
            title: "Break line of sight",
            body: "Leave the active search or Heat area rather than driving in circles around the same officers.",
          },
          {
            title: "Clear recognition",
            body: "Holster weapons, change accessories/hairstyle/outfit, respray or switch vehicles, and separate Jason and Lucia if the partner is recognized.",
          },
          {
            title: "Use concealment",
            body: "Bushes, woodland, ladders, unlocked interiors, or ducking down in a stationary vehicle can break the search. Keep moving if K9 units are deployed.",
          },
          {
            title: "Handle CCTV",
            body: "Destroy local recording equipment when possible. Cloud-recorded alarms cannot be erased and must be evaded.",
          },
        ],
      },
      {
        type: "table",
        title: "Combat controls and options",
        columns: ["Action", "Input / tactic"],
        rows: [
          ["Melee", "Square/X attacks; hold for heavy attacks. X/A blocks, and pressing just before impact counters. R2/RT grapples."],
          ["Shooting", "L2/LT aims, R2/RT fires. Use short bursts for accuracy and tap Triangle/Y for a quick weapon swap."],
          ["Cover", "R1/RB enters or leaves cover; use the left stick to look or move around corners."],
          ["Focus", "L3+R3 slows time and distinguishes lethal from non-lethal opportunities."],
          ["Stealth", "Crouch with Circle/B, approach from behind, hold R2/RT to grab, then press Square/X repeatedly for the takedown."],
          ["Distraction", "Throw bottles or other objects, or hold L2/LT while looking at an enemy to whistle and isolate them."],
        ],
      },
      {
        type: "links",
        title: "Police and combat references",
        items: [
          {
            label: "GTABase — HUD, Heat, and Criminal Profile",
            url: "https://www.gtabase.com/gta-6/articles/gta-6-icons-explained",
          },
          {
            label: "GTABase — Combat and stealth",
            url: "https://www.gtabase.com/gta-6/articles/gta-6-combat-stealth-guide",
          },
          {
            label: "Game8 — Wanted level",
            url: "https://game8.co/games/GTA-6/archives/637878",
          },
        ],
      },
    ],
  },
  {
    id: "gta-activities-strangers",
    navLabel: "Activities & strangers",
    kicker: "Side content",
    title: "Strangers, activities, and side-mission strands",
    summary:
      "The major side-mission families, character restrictions, and which strands are worth prioritizing for money, weapons, or the Strangers & Freaks trophy.",
    icon: "map",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Do not confuse 100% with every stranger",
        body: "Most stranger strands are not individually required for 100%. The Strangers & Freaks trophy requires eight qualifying completed strands, and sources differ slightly on which names count. Use the in-game trophy counter after each strand rather than assuming every stranger contributes.",
      },
      {
        type: "table",
        title: "Priority stranger and activity strands",
        columns: ["Strand", "Unlock / restriction", "Why it matters"],
        rows: [
          [
            "Moses",
            "Chapter 2 after Girls’ Trip",
            "Six requested vehicles, Collect Moses’ Gift, Slim Jim, and an early car-selling loop.",
          ],
          [
            "Bret Vogel",
            "Chapter 2 after Coffee Break; Jason-only",
            "Veteran Hunted and 15 Target Decks. Awards the Killtelligence SM-69; all 15 decks are required for 100%.",
          ],
          [
            "Kyle",
            "Chapter 2; McKittrick Farm",
            "Check Out McKittrick Farm, Collect Chemicals, and Buddy? Counts toward Strangers & Freaks.",
          ],
          [
            "Alvan",
            "Chapter 2; missing-tourist trail in Port Gellhorn",
            "Gellhorn’s Missing Tourists and Missing Persons. Counts toward Strangers & Freaks.",
          ],
          [
            "Kirk / Mr. Mangrove",
            "Chapter 1 onward; key searches are night-only",
            "Skunk Apeology 101, Tree Effigies, and Advanced Skunk Apeonomics. Counts toward Strangers & Freaks.",
          ],
          [
            "Billy",
            "Chapter 2; Thrillbilly Mud Club",
            "Thrillbillies, Twist Wrist Smash Grab, Mall Rats, The Impaler, and Hometown Heroes. Completion unlocks The Lone Rider.",
          ],
          [
            "Yago",
            "Chapter 3; Salton street races",
            "Bumper to Bumper, Race Against Yago, and Brother to Brother. Race Against Yago is time-sensitive/missable; some jobs are Jason-only.",
          ],
          [
            "Andy / Cellerica",
            "Chapter 3; Lucia-only",
            "Climbing the Cellerichain through Puff Puff Pass. Completion unlocks Road to Rehabilitation.",
          ],
          [
            "Yasmani",
            "Chapter 3 after Boobie Time",
            "Jewelry, ATM, Payday, Gold Blammer, Bank Jobs, That’s Where the Money Is…, and Tail the Security Van. Unlocks the large-vault route and Snap Gun.",
          ],
          [
            "Randy",
            "Chapter 3 vehicle progression",
            "Randy’s Wish List and high-end deliveries, including the Tempesta and associated garage rewards.",
          ],
          [
            "Tyrone",
            "Chapter 3",
            "Take Out Kitty Litter and Spin On This. Completion unlocks Spin On This!",
          ],
          [
            "Papa Audacity",
            "Chapter 3",
            "The Unknown Stuntman through The Audacity. Counts toward Strangers & Freaks.",
          ],
          [
            "Pilot Pete",
            "Chapter 4; Jason-only",
            "The Last Mile, airfield deliveries, and Deliver Packages. Counts toward Strangers & Freaks.",
          ],
          [
            "Shayna",
            "Chapter 4; Lucia-only",
            "This Is a Free Call From… is time-sensitive/missable.",
          ],
        ],
      },
      {
        type: "table",
        title: "Activity families",
        columns: ["Family", "Examples"],
        rows: [
          [
            "Robberies",
            "Gang Operations, Bank Jobs, Payday Loan Jobs, Smash ’N’ Grabs, Stick Ups, and Vaults.",
          ],
          [
            "Collectibles",
            "Kenton Sets, Collectible Cards, Underwater Discoveries, Magazines/Books/Comics, Meditation Spots, and Cocaine Flamingos.",
          ],
          [
            "Discovery",
            "WAiNK scans, Discovered Styles, animals studied, vehicle discovery, and weapon discovery.",
          ],
          [
            "Racing and stunts",
            "Unique Races, Race Challenges, Drone Time Trials, Stunt Jumps, Under the Bridges, Knife Flights, and Base Jumps.",
          ],
          [
            "Skill activities",
            "Shooting Ranges, basketball hoops, pool, mini-golf, playable video games, fishing challenges, and home robberies.",
          ],
        ],
      },
      {
        type: "links",
        title: "Side-content references",
        items: [
          {
            label: "PowerPyx — Strangers and Freaks",
            url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/",
          },
          {
            label: "GTABase — Side missions",
            url: "https://www.gtabase.com/gta-6/strangers-missions/",
          },
          {
            label: "GTABase — Activities",
            url: "https://www.gtabase.com/gta-6/activities/",
          },
        ],
      },
    ],
  },
  {
    id: "gta-100-missables",
    navLabel: "100% & missables",
    kicker: "Completion checklist",
    title: "100% completion and the things that can disappear",
    summary:
      "Nothing required for 100% is permanently missable, but several optional missions, weapons, and opportunities can vanish. Here is the practical checklist and save plan.",
    icon: "list",
    blocks: [
      {
        type: "callout",
        tone: "tip",
        title: "The important distinction",
        body: "The 100% checklist unlocks after the story and earlier progress counts retroactively. You can finish it in post-story free roam. That does not mean every optional stranger, collectible, or mission is permanently available. There is no mission replay or Gold Medal system, so use manual saves.",
      },
      {
        type: "table",
        title: "100% checklist",
        columns: ["Category", "Requirement"],
        rows: [
          ["Story and optional tasks", "Complete the story and 100 Optional Tasks"],
          ["Gang Operations", "39/39"],
          ["Bank Jobs", "22/22"],
          ["Payday Loan Jobs", "7/7"],
          ["Smash ’N’ Grabs", "34/35"],
          ["Stick Ups", "50/91"],
          ["Fencing", "$100,000 narcotics; $100,000 jewelry; $250,000 marked bills; $200,000 vehicles"],
          ["Vaults", "8/8"],
          ["Kenton Sets", "5/7"],
          ["Collectible Card Sets", "15/18"],
          ["WAiNK Locations Scanned", "100"],
          ["Underwater Discoveries", "33/33"],
          ["Magazines, Books & Comics", "30/34"],
          ["Meditation Spots", "15/18"],
          ["Cocaine Flamingos", "100/125"],
          ["Unique Playlists", "2/2"],
          ["Discovered Styles", "70/79"],
          ["Unique Races", "30/40"],
          ["Race Challenge Gold Medals", "10/13"],
          ["Shooting Range Gold Medals", "42/42"],
          ["Video Games Played", "4/4"],
          ["Pool Opponents", "5/7"],
          ["Mini Golf Locations", "2/3"],
          ["Basketball Hoops", "90/100"],
          ["Drone Time Trials", "42/42"],
          ["Stunts", "300/397"],
          ["Challenges", "70/80"],
          ["Bret’s Target Decks", "15/15"],
          ["Base-model vehicles scanned", "200/277"],
          ["Standard Issue Weapons", "50/66"],
          ["Animals studied", "100/255"],
        ],
      },
      {
        type: "table",
        title: "Missables and transition warnings",
        columns: ["Content", "When / prevention"],
        rows: [
          [
            "Chapter 1 optional errands",
            "Get Shirley’s Rum, Steal the Scooter, Meditate with Lucia, Ring the Bell!, and other listed Chapter 1 tasks can disappear at the transition. Complete them before Tourist Trap.",
          ],
          [
            "Donnie’s H&L .38",
            "Take it from the trunk of Donnie’s car during Don Gone before destroying the car.",
          ],
          [
            "Tourist Trap asset losses",
            "Prepare Family Savings, desired clothes, owned weapons, and a manual save. Key Lento house, pocket/checking money, personal vehicles, and Jason’s fitness are affected.",
          ],
          [
            "Home Sweet Home pickups",
            "Call Andy and reach her car unseen for Andy’s Jacket. Take Tomás’ photo from the shelf by the front door.",
          ],
          [
            "Ambulance Chaser",
            "Complete it before Slam Dunk or the ambulance objective can disappear.",
          ],
          [
            "Race Against Yago",
            "Time-sensitive once its side-mission window opens. Complete it promptly.",
          ],
          [
            "This Is a Free Call From…",
            "Shayna’s Lucia-only mission is time-sensitive.",
          ],
          [
            "Company Property / Hidden Charges",
            "Preserve cargo crates and do not die or get arrested while carrying charges; these affect The Cartel Heist’s time.",
          ],
          [
            "Monty’s pistol",
            "Collect it in The Missing Link. Later backyard availability is inconsistent across sources.",
          ],
          [
            "DWNPLY’s K17",
            "Choose to stay after Headliners and collect it from the storage-room area before leaving.",
          ],
          [
            "Power Play",
            "Starting it permanently removes Bad Driver! and its subsequent Felipe reward opportunity.",
          ],
          [
            "Francisco’s LMG-6",
            "Collect it beside the crashed truck during VCIA Takedown’s final defense.",
          ],
          [
            "Making Gainz",
            "Afterward, Jason and Lucia cannot be seen together publicly until VCIA Takedown. Finish desired public duo activities first.",
          ],
          [
            "Sunset",
            "Chapter 4 point of no return. Finish side content, collect the Ultimate Edition boat if applicable, and make a separate save.",
          ],
          [
            "Protective Custody",
            "Make a manual save before Proceed. Take Deal skips the bridge endings; final choices and stats determine the other outcomes.",
          ],
        ],
      },
      {
        type: "checklist",
        id: "gta-missable-checklist",
        title: "High-priority missable checklist",
        items: [
          { id: "gta-m-ch1", label: "Chapter 1 errands and meditation completed before Tourist Trap" },
          { id: "gta-m-donnie", label: "Donnie’s H&L .38 collected" },
          { id: "gta-m-house", label: "Andy’s Jacket and Tomás’ photo collected" },
          { id: "gta-m-ambulance", label: "Ambulance Chaser completed before Slam Dunk" },
          { id: "gta-m-yago", label: "Race Against Yago completed" },
          { id: "gta-m-shayna", label: "This Is a Free Call From… completed" },
          { id: "gta-m-heist", label: "Company Property cargo and Hidden Charges preserved" },
          { id: "gta-m-k17", label: "DWNPLY’s K17 collected" },
          { id: "gta-m-lmg", label: "Francisco’s LMG-6 collected" },
          { id: "gta-m-finale", label: "Pre-Protective Custody manual save created" },
        ],
      },
      {
        type: "links",
        title: "Completion and missable references",
        items: [
          {
            label: "PowerPyx — 100% checklist",
            url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
          },
          {
            label: "GTABase — Interactive 100% guide",
            url: "https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist",
          },
          {
            label: "Game8 — Missables and points of no return",
            url: "https://game8.co/games/GTA-6/archives/638531",
          },
          {
            label: "MetaForge — Chapter 4 missables",
            url: "https://metaforge.app/gta-6/gta-6-chapter-4-missables-point-of-no-return",
          },
        ],
      },
    ],
  },
  {
    id: "gta-faq",
    navLabel: "FAQ",
    kicker: "Troubleshooting & answers",
    title: "GTA VI frequently asked questions",
    summary:
      "Direct answers about saving, money, switching, weapons, vehicles, police, endings, online play, and what is still unverified.",
    icon: "list",
    blocks: [
      {
        type: "faq",
        title: "Common questions",
        items: [
          {
            question: "Is GTA VI released on PC?",
            answer:
              "Not as of December 8, 2026. The released version is PS5 and Xbox Series X|S, with no officially announced PC date. Treat PC-specific guides and system requirements as speculation.",
          },
          {
            question: "Why can’t I save?",
            answer:
              "Manual saving unlocks after the Prologue and is disabled during missions, combat, and Wanted states. Escape police or finish the activity, then save in free play. The game has 15 manual slots plus one autosave.",
          },
          {
            question: "Why did my money disappear?",
            answer:
              "Pocket cash is lost when wasted or busted, and the Tourist Trap transition removes liquid Chapter 1 funds. Use BuckMe and Family Savings, and prepare before that mission. Family Savings is designed to survive the situations that remove pocket money.",
          },
          {
            question: "Why can’t I switch protagonists?",
            answer:
              "Free switching unlocks after Chapter 2’s Coffee Break. Some missions and character-specific free-roam states still disable it. Leave the current building or area, wait for the story state to clear, or save and reload if the option is unexpectedly unavailable.",
          },
          {
            question: "How do I actually lose police after escaping the visible chase?",
            answer:
              "Clear the recognition icons. Break line of sight, leave the search area, change clothes or accessories, holster visible weapons, respray or change vehicles, and separate Jason and Lucia if your partner is recognized. Destroy local CCTV equipment when possible.",
          },
          {
            question: "Where did my purchased weapon go?",
            answer:
              "Owned weapons are recoverable from a personal-vehicle trunk or an Ammu-Nation weapon locker. Weapons picked up from enemies but not owned are lost on Wasted or Busted.",
          },
          {
            question: "How do I recover my car?",
            answer:
              "Call Joey for a destroyed personal vehicle. If it was impounded, check the map’s Personal section and steal it back from the lot.",
          },
          {
            question: "Is there an easy mode?",
            answer:
              "There is no named Easy/Normal/Hard selector. Accessible Combat, Reduced Vehicle Damage, Simplified Mini Games, Auto Drive, and targeting options provide the practical difficulty adjustment.",
          },
          {
            question: "Do I need every stranger and collectible for 100%?",
            answer:
              "No. The checklist has partial requirements in many categories, and most stranger strands are not individually required. Fully required categories include robberies, underwater discoveries, shooting-range golds, drone trials, and Bret’s hunting decks.",
          },
          {
            question: "Can I replay a mission to fix a choice?",
            answer:
              "No. There is no general mission replay, chapter select, or Gold Medal system. Reload an earlier manual save, or use the post-game return for finale attempts.",
          },
          {
            question: "How many endings are there, and what guarantees the best one?",
            answer:
              "Post-launch guides document multiple endings influenced by final choices, relationship, Family Savings, and Criminal Profiles. The exact matrix is not officially published and sources disagree on some thresholds. For the safest reported route, build $2 million in Family Savings, reach Hot Together, keep both profiles clean, shoot Méndez, choose Swim for It, and follow the final Exit sequence correctly.",
          },
          {
            question: "Is GTA VI Online included?",
            answer:
              "No. The launch package is single-player. Rockstar has not officially announced a product formally named GTA VI Online, its release date, or its feature set. Existing GTA Online remains a separate service.",
          },
        ],
      },
      {
        type: "links",
        title: "FAQ references",
        items: [
          {
            label: "Rockstar — Accessibility features",
            url: "https://support.rockstargames.com/articles/5g5CmDTne3WcpK7nsWsMR8/grand-theft-auto-vi-accessibility-features",
          },
          {
            label: "GTABase — Save system",
            url: "https://www.gtabase.com/gta-6/articles/how-to-save-your-game-in-gta-6",
          },
          {
            label: "GTABase — Online status",
            url: "https://www.gtabase.com/articles/gta-6/when-is-gta-6-online-coming-out",
          },
          {
            label: "GTABase — Icons and wanted system",
            url: "https://www.gtabase.com/gta-6/articles/gta-6-icons-explained",
          },
        ],
      },
    ],
  },
];