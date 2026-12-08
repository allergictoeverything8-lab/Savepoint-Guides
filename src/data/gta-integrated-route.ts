import type { GuideBlock, GuideSection } from "../types";

const gtaIntegratedBase: GuideSection[] = [
  {
    id: "gta-integrated-route",
    navLabel: "Integrated route",
    kicker: "Story + map unlocks + secrets",
    title: "The complete Leonida route",
    summary:
      "Follow the story chapter by chapter. At each checkpoint, start the newly available side missions, robberies, yellow weapons, and secrets, and finish anything with a deadline before moving on. GTA VI has no XP levels; the power here is money, weapons, vehicles, permanent boosts, and completion unlocks.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "gta-main-itinerary",
        title: "Prologue through the finale and cleanup",
        stages: [
          {
            story: "Prologue → Gone Fishing → Tourist Trap",
            summary:
              "Jason and Lucia’s opening in the Leonida Keys and Grassrivers. Clear the fixed weapon pickups and Chapter 1 errands before the transition, but do not farm cash you will lose.",
            objectives: [
              "Prologue: Lucia’s correctional/flashback sequence. Gone Fishing: recover the packages, infiltrate the Kingfisher camp, free Donnie, and escape by seaplane.",
              "Gear Up: buy the shotgun or tactical rifle. Just a Scratch: establish Joey and repair/respray the Ganado. Lab Fees: use 0420 and 7700. Unwanted Attention: steal the Phoenix, change Jason’s appearance, and buy an outfit.",
              "Pipework: repair Mandy’s sink and collect the three cigars. Hey Arnold!: spare Arnold for the later $10,000. Island Dreams: recover the dive treasures and decide Dobbs’ fate.",
              "Feng Shui: unlock JoySystem. Coming Home: complete the five preparation errands before Lucia’s second call, then collect her and survive the bar/police sequence.",
              "Buck Me: move the $100 into Family Savings. Clean Up After Donnie: recover the cocaine. Down to Earth: complete the drops and terrace meditation. Clear Skies: protect Donnie and Pete’s plane.",
              "Day Release: collect Lucia’s free sunglasses. Swamped: survive the Kingfisher ambush and boat rescue. Don Gone: collect Donnie’s H&L .38 before destroying the car.",
              "Recalibration: finish remaining Chapter 1 activities, bank at least $5,000 in Family Savings, and save separately. Tourist Trap: collect Lucia, take the Visitor Center bag, and escape the police trap. Home Sweet Home: collect Andy’s Jacket and Tomás’ photo. Discharge Time: defend the hospital and ambulance.",
            ],
            sideQuests: [
              {
                name: "Crabshack VF5 / Pelican Valley weapon loop",
                start: "After Gear Up, at the abandoned Pelican Valley research outpost.",
                finish: "Any time in Chapter 1. Use CLEAVES, 0072, and 0212; also collect the two wrecked-cabin weapons and fishing-shack W-22.",
                reward: "Crabshack VF5, Swamp Bait Akulus, Cruel Huntsman’s SM-69, Kingfishers W-22",
              },
              {
                name: "Manatee Motel / Exotic Animals Front",
                start: "Gullet Marsh and Key Lento; discover the operation icons by approaching.",
                finish: "Chapter 1, but loot the Manatee Motel’s adjoining rooms promptly before leaving to lose police.",
                reward: "Kingfishers Laird 350, operation valuables",
              },
              {
                name: "Shirley’s Chapter 1 tasks",
                start: "Get Shirley’s Rum and Steal the Scooter during Chapter 1.",
                finish: "Before Tourist Trap; these optional tasks are documented as Chapter 1 missables.",
                reward: "Optional-task progress",
              },
              {
                name: "Cal: Catch a Bigger Fish",
                start: "Cal’s fishing challenge in Chapter 1.",
                finish: "Before the transition if you want the optional task; not required for 100%.",
                reward: "Fishing progression",
              },
              {
                name: "Kenton: dive-site searches",
                start: "Kenton’s early exploration strand; Maritime Disputes continues in Chapter 3.",
                finish: "Start in Chapter 1 and continue when later objectives appear.",
                reward: "Kenton Sets and This Was No Boat Accident",
              },
              {
                name: "Kirk / Mr. Mangrove",
                start: "Skunk Ape investigation; key searches are night-only.",
                finish: "Can continue later. Complete Skunk Apeology 101, Tree Effigies, and Advanced Skunk Apeonomics.",
                reward: "Mister Mangrove Laird 350 and up to roughly $11,000",
              },
              {
                name: "Conspiracist Type 9 / Turnt Nipper .38",
                start: "Balsero trailer bunker and the crashed ultralight at northern Bobcat Bight.",
                finish: "When those areas are reachable; neither is a story missable.",
                reward: "Two more unique weapons",
              },
              {
                name: "Meditate with Lucia / Ring the Bell!",
                start: "Chapter 1 optional activities, including the balcony after Down to Earth.",
                finish: "Before Tourist Trap. These are the clearest Chapter 1 optional missables.",
                reward: "Meditation progress and optional-task credit",
              },
            ],
            power:
              "Permanent unique weapons, Family Savings, owned equipment, and the free radio-tower SM-69. Do not grind Chapter 1 cash beyond the $5,000 savings target.",
          },
          {
            story: "What’s in the Bag? → Coffee Break → Checking Out",
            summary:
              "Port Gellhorn is the best compact robbery/secret region. Clear it before the motel transition and the $15,000 move to Vice City.",
            objectives: [
              "What’s in the Bag?: inspect the statuette and hard drive. Ambulance Chaser: destroy the ambulance before Slam Dunk. Just Moved In: buy the eight motel supplies.",
              "Girls’ Trip: follow Vicki/Dunk and defuse the Kolt confrontation twice for Professional reputation. Moses: scan vehicles, get the Slim Jim, and register an untracked car.",
              "Daily Driver: deliver the Canis Crawler for the garage/real-estate unlock. Slam Dunk: complete the dock and airstrip sequence. Breakfast Run: rob the stores, escape police, and receive the Tulip ’72.",
              "Coffee Break: buy the $2 coffee and unlock free protagonist switching. Afternoon Delight: choose whether Lucia dances, rob the office safe with 2008, and escape.",
              "Before Checking Out, collect motel stored items and cards #1 Vicki and #2 Victor Maravilla. Start Checking Out with $15,000, fight the officers, and complete the motorcycle/car pursuit.",
            ],
            sideQuests: [
              {
                name: "Kyle",
                start: "Chapter 2 flyer/Check Out McKittrick Farm.",
                finish: "Collect Chemicals for Kyle and complete Buddy?/Check on Kyle when available.",
                reward: "Strangers & Freaks progress",
              },
              {
                name: "Alvan",
                start: "Chapter 2 missing-tourist trail in Port Gellhorn.",
                finish: "Gellhorn’s Missing Tourists and Missing Persons at the trophy room.",
                reward: "Strangers & Freaks progress",
              },
              {
                name: "Moses",
                start: "After Girls’ Trip, drive a car into Moses’ garage.",
                finish: "Six requested vehicles and Collect Moses’ Gift. Keep stealing untracked cars for money afterward.",
                reward: "Slim Jim, vehicle fence, early cash",
              },
              {
                name: "Bret Vogel",
                start: "Chapter 2 after Coffee Break; Jason-only.",
                finish: "Veteran Hunted, then all 15 Target Decks over time. All 15 are required for 100%.",
                reward: "Killtelligence SM-69, Fair Game",
              },
              {
                name: "Billy / Thrillbillies",
                start: "Chapter 2 at Thrillbilly Mud Club.",
                finish: "Thrillbillies, Twist Wrist Smash Grab, Mall Rats, The Impaler, and Hometown Heroes.",
                reward: "The Lone Rider",
              },
              {
                name: "Wyman",
                start: "Ultimate Edition vehicle commission in Chapter 2.",
                finish: "Complete Wyman’s Classic Car Collection if you own the edition content.",
                reward: "Edition vehicle reward",
              },
              {
                name: "Port Gellhorn Illegal Operations",
                start: "Approach Stash House, Backroom Weed Front, Brooks Boatworks, June Warehouse, La Cascara Motel, and Kingpin Bowling.",
                finish: "Before leaving the region; take every key valuable. Kingpin Bowling is tied to the Coffee Break-related objective.",
                reward: "Kolt weapons, watches, standout vehicles",
              },
              {
                name: "Basher Gorse 425",
                start: "Port Gellhorn Pawn & Gun after Gear Up.",
                finish: "Buy it while in the region, subject to purchase requirements.",
                reward: "Store-exclusive weapon",
              },
              {
                name: "UFO Abduction",
                start: "Solo after 02:00, searching northwest of Starlet Motel for the glitching car.",
                finish: "Can continue later, but the region is convenient now. Complete the dream and Key Lento laboratory sequence for permanent stat boosts.",
                reward: "The Truth Is Out There, Health/Stamina/Focus boosts",
              },
              {
                name: "Defeat Satan",
                start: "Alone at night at the brown-yellow house south of Port Gellhorn’s water tower.",
                finish: "Optional and repeatable; complete the Hell encounter and collect the Hellspawn Comshot 12 by the throne.",
                reward: "Hellspawn Comshot 12, Health boost, clothing/tattoo",
              },
              {
                name: "Mushroom Trip",
                start: "Middle orange container at the Lake Tallaloko construction camp.",
                finish: "Optional; each character must eat the contents for their own Stamina boost.",
                reward: "Permanent Stamina, tattoo design",
              },
            ],
            power:
              "Moses’ car-selling loop, Bret’s hunting, free switching, Port Gellhorn’s unique weapons, and the UFO/Satan/Mushroom permanent boosts.",
          },
          {
            story: "Welcome to Vice City → The Cartel Heist",
            summary:
              "Vice City opens the main money systems and most stranger strands. Start them as you encounter them, but protect the heist-preparation missions.",
            objectives: [
              "Welcome to Vice City: move into apartment 201. Dealer’s Choice: choose Pure or Cut and handle the exchange. Meet the Heders: steal the target car and escape.",
              "Dubious Provenance: decide whether to take Halifax’s initial offer/watch or pursue the later route. Mami Knows Best: clear the property and save Mia from the alligator. South Leonida Real Estate: follow the kidnappers and resolve the final-house standoff.",
              "Tyrone/Here Kitty Kitty: investigate Charles and recover the evidence. Car Service: steal the Schafter V12 and meet Randy. Top Billing: confront Kamal and cut power.",
              "Boobie Time: recover the cash bag and unlock Yasmani. First Impressions: escape with the Waxman car. Caught Slipping: chase the burglars to Big House Storage. Crosstown Traffic: complete the train/boat sequence.",
              "Credit Check: rob three Fleeca branches and unlock small bank jobs. Steal the Zorrusso: clone it, avoid the tracker, and open Randy’s Wish List. Sinfrontera/Security Expert: recon the bank and recruit Nicole.",
              "Ride or Die: get DWNPLY’s sneakers/keys and deliver the car. Company Property: preserve every crate and Pete. The Missing Link: photograph/defeat Monty and collect his pistol. Safe Word: steal the practice safe and learn the drill.",
              "Cooties: complete the video and escape. Bricked Up: take the red bag. Hidden Charges: plant all available tower charges. The Cartel Heist: let Lex disable security and collect all ten large stacks for the clean escape.",
            ],
            sideQuests: [
              {
                name: "Yago",
                start: "Chapter 3 street race with Hit ’n’ Run VC racers in Salton.",
                finish: "Bumper to Bumper, Race Against Yago, and Brother to Brother. Race Against Yago is time-sensitive; some jobs are Jason-only.",
                reward: "Race unlocks and Strangers & Freaks progress",
                timed: true,
              },
              {
                name: "Andy / Cellerica",
                start: "Chapter 3; Lucia-only.",
                finish: "Climbing the Cellerichain, Pay the Cellerica Fee, Peach!, Read the Label, and Puff Puff Pass.",
                reward: "Road to Rehabilitation",
              },
              {
                name: "Yasmani",
                start: "After Boobie Time.",
                finish: "Jewelry, ATM, Payday Loan, Gold Blammer, Bank Jobs, That’s Where the Money Is…, and Tail the Security Van. Do the vault introduction after VCIA Takedown.",
                reward: "Snap Gun, premium fencing, vault access",
              },
              {
                name: "Randy",
                start: "After Car Service / Zorrusso.",
                finish: "Randy’s Wish List and high-end deliveries through Collect the Tempesta.",
                reward: "High vehicle payouts, Domestic Timbers garage",
              },
              {
                name: "Tyrone",
                start: "Chapter 3 Tyrone mission / Isaac’s Kitty Litter chain.",
                finish: "Take Out Kitty Litter and Spin On This.",
                reward: "Spin On This!",
              },
              {
                name: "Dunk",
                start: "Chapter 3 Dunk’s Robbery Tips.",
                finish: "Use the supplied robbery opportunities when convenient.",
                reward: "Robbery locations/cash",
              },
              {
                name: "Papa Audacity",
                start: "Chapter 3.",
                finish: "The Unknown Stuntman, Trial by Tire, Quit Your Job Sell Your House, AudaCity Stunts, Catching a Whale, and The Audacity.",
                reward: "Strangers & Freaks progress",
              },
              {
                name: "Kenton: Maritime Dispute",
                start: "Chapter 3 continuation of the dive-site strand.",
                finish: "Complete the maritime objective to finish This Was No Boat Accident.",
                reward: "Strangers & Freaks/set progress",
              },
              {
                name: "1010 Murals",
                start: "Check Snapmatic after Dealer’s Choice for @1010’s Grotti collab post; read comments.",
                finish: "Immediately. The post can disappear later in Chapter 3, so photograph all five and unlock Southside Storage now.",
                reward: "1010 Cheetah and garage",
              },
              {
                name: "Small bank jobs",
                start: "After Credit Check; Map → Robberies → Bank Jobs.",
                finish: "Can continue into free roam. Loot both drawer and safe at all 14 small banks.",
                reward: "Cash and Bank Jobs progress",
              },
              {
                name: "Illegal Operations",
                start: "Discover operations across Mariana, Kelly/Leonard, Vice-Dale, and Vice City.",
                finish: "Can continue later, but clear each site’s key valuables. One per nine categories earns Pest Control; all 39 count for 100%.",
                reward: "Unique weapons, watches, vehicles, cash",
              },
              {
                name: "One-off discoveries",
                start: "UFO Abduction, Defeat Satan, Manhunt on Hyde Island, Mushroom Trip, President Russo’s Bunkers → Project Rumba, No Paws Clause, Dodos Rising, Scarlet, Dr. Merle, Freddie.",
                finish: "Most can be done in free roam. Follow their specific night/solo/trigger conditions in the Easter eggs and side-content references.",
                reward: "Permanent boosts, unique items, achievements",
              },
            ],
            power:
              "The Snap Gun, Key Cloner, Randy/Yasmani money routes, small-bank income, 1010 Cheetah, and the best-documented perfect Cartel Heist setup.",
          },
          {
            story: "Ocean Beach → VCIA Takedown → Starting From Zero",
            summary:
              "Chapter 4 adds the vault economy and several timed restrictions. Clear public duo activities before Making Gainz and the last Chapter 4 content before Sunset.",
            objectives: [
              "Ocean Beach: move into room 701. Another Life: complete the Tomás flashback. Company Cars: choose Jason/Lucia vehicles. Lawyer Up: agree to Abe’s favor. Party Hard: protect Andrés and escape the FAP attack.",
              "Heavy Lifting: deliver the drive and gather airport intelligence. Photo/Shoot: survive the helicopter/bike pursuit. Making Gainz: decide on Nate’s steroids and unlock the Trauma Floor. Watch It/Cash Injections/Amateur Hour/Dirty Work: advance the Kordell infiltration.",
              "Too Much Baggage: plant the airport bug. Adventures in Babysitting: protect Andrés and start the Rafa rescue. Fresh Evidence: copy Dante’s blackmail. Power Play: photograph the plans and rob the truck—this removes Bad Driver!. Child’s Play: rescue Rafa. Headliners: stay to collect DWNPLY’s K17.",
              "Close Surveillance: place the drone cameras. Delivery Method: complete the VCIA hack cleanly. Team Building: win the cage fights. Fully Catered: deliver the truck and pack decoy cash.",
              "VCIA Takedown: complete the airport operation and collect Francisco’s LMG-6. Sunset: make a separate save first, then complete the houseboat/marina/barge sequence. Starting From Zero: retrieve the drive/statue and meet Giorgio.",
            ],
            sideQuests: [
              {
                name: "Pilot Pete",
                start: "Chapter 4; Jason-only.",
                finish: "The Last Mile, airfield deliveries, and Deliver Packages.",
                reward: "$10,000–$20,000 per delivery, Strangers & Freaks",
              },
              {
                name: "Eddie Acosta",
                start: "Chapter 4.",
                finish: "Attend Eddie Acosta’s Party when it becomes available.",
                reward: "Side-mission/achievement progress",
              },
              {
                name: "Shayna",
                start: "Chapter 4; Lucia-only.",
                finish: "This Is a Free Call From… promptly; it is time-sensitive.",
                reward: "Side-mission completion",
                timed: true,
              },
              {
                name: "Large bank vaults",
                start: "After VCIA Takedown, complete Yasmani’s That’s Where the Money Is… at Cafe Orquidea.",
                finish: "Before the ending rush. Learn on the Medium Lombank Ocean Beach vault, then farm the two $205,000 Lombank vaults.",
                reward: "Up to $205,000 each, Maximum Withdrawal",
              },
              {
                name: "Public duo activities",
                start: "Activities requiring Jason and Lucia together.",
                finish: "Before Making Gainz; they are restricted until VCIA Takedown.",
                reward: "No lost optional progress",
              },
              {
                name: "DWNPLY’s K17",
                start: "After Headliners, choose to stay.",
                finish: "Collect it from the storage-room area before leaving.",
                reward: "Unique weapon",
              },
              {
                name: "Francisco’s LMG-6",
                start: "VCIA Takedown final defense.",
                finish: "Pick it up beside the crashed truck before the mission ends.",
                reward: "Unique weapon",
              },
            ],
            power:
              "The vault money loop, Snap Gun/Key Cloner/vehicle economy, and the unique VCIA/Headliners weapons. This is the best time to fund properties and final-ending preparation.",
          },
          {
            story: "Bird in the Hand → Protective Custody → The End of the Road",
            summary:
              "The final chapter is short. Prepare before Proceed, then use the post-game return for cleanup and alternate endings.",
            objectives: [
              "Bird in the Hand: scout and infiltrate Mile Zero Air Station, open the hangar, and destroy both pursuing jets.",
              "Taking Liberties: meet Giorgio and Niko. VC Baby: decide whether to help Mattia. Doggie Bag: infiltrate the cruise ship, drug Rocco, and extract him.",
              "Operation Savage Glory: complete the bridge/ship/Coast Guard operation and defend the cargo net. Honest Abe, Pay Abe’s Fee, and Unfinished Business may also appear as tracked entries.",
              "Protective Custody: choose Proceed only after preparation. Complete the penthouse, precinct, warehouse, and Hamlet sequences, then Shoot or Take Deal with Méndez.",
              "The End of the Road: on the Shoot route, prepare at Brian’s Marina, attack Giorgio’s tower, recover the drive, and make the bridge choice. After credits, use the return for 100% cleanup or another ending.",
            ],
            sideQuests: [
              {
                name: "Final savings and relationship preparation",
                start: "Before choosing Proceed at Abe’s office.",
                finish: "For the best-reported route: $2 million Family Savings, Hot Together, Professional profiles, Shoot Méndez, and Swim for It.",
                reward: "Two Years Later best-ending route",
              },
              {
                name: "Remaining stranger strands",
                start: "Any unfinished Kyle, Alvan, Kirk, Billy, Yago, Andy, Yasmani, Randy, Tyrone, Papa Audacity, Pilot Pete, Shayna, Dr. Merle, Freddie, or Dodos Rising objectives.",
                finish: "Most remain available post-story. Finish eight qualifying strands for Strangers & Freaks and use the in-game counter.",
                reward: "Strangers & Freaks",
              },
              {
                name: "100% Completion",
                start: "The checklist becomes visible after the story; earlier progress counts.",
                finish: "Use post-story free roam for required robberies, underwater discoveries, shooting ranges, drone trials, Bret’s decks, and partial collectible/activity targets.",
                reward: "A Long Road and Platinum/1000 Gamerscore",
              },
            ],
            power:
              "The best-reported ending setup and a clean post-game 100% route. No required 100% item is permanently missable, but optional missions and pickups can be.",
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "How to use this route with the other sections",
        body: "This integrated route tells you what to start and when to finish it. The Map & unlock route, Banks & hideouts, Easter eggs, and Chapter reference sections provide the detailed steps for those activities. Optional side content is not all required for 100%; the checklist distinguishes the actual completion targets.",
      },
      {
        type: "table",
        title: "Missable timeline: when content disappears",
        columns: ["Content", "No longer available / safe cutoff", "Consequence"],
        rows: [
          [
            "Get Shirley’s Rum, Steal the Scooter, Meditate with Lucia, Ring the Bell!",
            "Before starting Tourist Trap / leaving Chapter 1.",
            "These optional Chapter 1 tasks cannot be completed later.",
          ],
          [
            "Donnie’s H&L .38",
            "During Don Gone, before destroying Donnie’s car.",
            "The unique weapon is permanently missable on that save.",
          ],
          [
            "Andy’s Jacket and Tomás’ photo",
            "During Home Sweet Home; call Andy and reach her car unseen, and take the photo from the shelf.",
            "Both one-time pickups are lost.",
          ],
          [
            "Ambulance Chaser",
            "Before starting Slam Dunk.",
            "Police can find the ambulance and remove the objective.",
          ],
          [
            "Race Against Yago / This Is a Free Call From…",
            "When their respective timed side-mission windows expire; complete promptly when they appear.",
            "The side missions and their rewards become unavailable.",
          ],
          [
            "1010 Murals / 1010 Cheetah",
            "Activate the @1010 Snapmatic post after Dealer’s Choice and finish as early as possible; one tested run lost it by Hidden Charges.",
            "The post can disappear, and an earlier Chapter 3 save is the only confirmed recovery method.",
          ],
          [
            "DWNPLY’s K17",
            "Choose Stay after Headliners and collect it before leaving.",
            "The weapon pickup is missed; later availability is not reliable.",
          ],
          [
            "Francisco’s LMG-6",
            "During VCIA Takedown’s final defense, beside the crashed truck.",
            "The weapon cannot be retrieved after the mission.",
          ],
          [
            "Public Jason/Lucia duo activities",
            "Before Making Gainz; restriction lasts until VCIA Takedown.",
            "You cannot be seen together publicly during that interval.",
          ],
          [
            "Bad Driver!",
            "Before starting Power Play.",
            "Starting Power Play permanently removes the optional job and its Felipe reward opportunity.",
          ],
          [
            "Perfect Cartel Heist setup",
            "Preserve Company Property cargo and all Hidden Charges explosives before the heist.",
            "Lost crates/charges reduce finale time and can force the emergency outcome.",
          ],
          [
            "Chapter 4 side content / Protective Custody",
            "Before Sunset for Chapter 4 cleanup; make a manual save before choosing Proceed with Abe.",
            "Sunset leads into Chapter 5. Proceed commits the finale; Take Deal skips the bridge endings.",
          ],
          [
            "100% Completion",
            "Not permanently missable: the checklist appears after the story and earlier progress counts.",
            "Optional missions/pickups can still be lost, but they are not required for A Long Road.",
          ],
        ],
      },
      {
        type: "links",
        title: "Integrated-route references",
        items: [
          {
            label: "GTABase — Mission index",
            url: "https://www.gtabase.com/gta-6/missions/",
          },
          {
            label: "PowerPyx — Strangers and Freaks",
            url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/",
          },
          {
            label: "PowerPyx — 100% checklist",
            url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
          },
          {
            label: "Game8 — Missables",
            url: "https://game8.co/games/GTA-6/archives/638531",
          },
        ],
      },
    ],
  },
];

const gtaFullRoute = gtaIntegratedBase[0];
const gtaItinerary = gtaFullRoute.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);
const gtaMissableTimeline = gtaFullRoute.blocks.find(
  (block) =>
    block.type === "table" &&
    block.title?.startsWith("Missable timeline") === true,
);
const gtaIntegratedLinks = gtaFullRoute.blocks.find(
  (block) => block.type === "links",
);

if (!gtaItinerary || !gtaMissableTimeline) {
  throw new Error("The integrated GTA VI route is incomplete.");
}

const gtaItineraryBlock = gtaItinerary;
function makeGTAChapter(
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
        ...gtaItineraryBlock,
        type: "itinerary" as const,
        id: `${id}-itinerary`,
        title: `${title} — story and side content`,
        stages: stageIndexes.map((index) => gtaItineraryBlock.stages[index]),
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

export const gtaIntegratedSections: GuideSection[] = [
  {
    ...gtaFullRoute,
    navLabel: "Full route",
    kicker: "Complete integrated route",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Two ways to use the same walkthrough",
        body: "Read this page straight through for one continuous Leonida route, or use the chapter sections below to focus on a specific part of the story. Both formats contain the same main missions, side-content start/finish windows, power gains, and missables.",
      },
      ...gtaFullRoute.blocks,
    ],
  },
  makeGTAChapter(
    "gta-integrated-ch1",
    "Chapter 1",
    "Just Like Paradise",
    "Leonida Keys: permanent unlocks before the reset",
    "Clear the early story, fixed yellow weapons, and Chapter 1 errands before Tourist Trap removes the easy cash and house.",
    [0],
    [
      [
        "Crabshack VF5",
        "Abandoned Pelican Valley research outpost",
        "CLEAVES computer, 0072 safe, 0212 boat-shack keypad",
      ],
      [
        "Swamp Bait Akulus + Cruel Huntsman’s SM-69",
        "Wrecked cabin in central Pelican Valley swamp",
        "Two unique weapons in one room",
      ],
      [
        "Kingfishers W-22 and Laird 350",
        "Wetman Bay fishing shacks and Manatee Motel",
        "Early unique weapons; loot the motel’s adjoining room promptly",
      ],
      [
        "Conspiracist Type 9",
        "Balsero trailer bunker",
        "Open the rear trapdoor in the flag/satellite trailer",
      ],
      [
        "Radio-tower SM-69",
        "Near Jason’s house",
        "Free early long-range weapon",
      ],
      [
        "Key Lento safehouse",
        "Jason’s house",
        "Store items and prepare before Tourist Trap; the house is lost in the transition",
      ],
    ],
  ),
  makeGTAChapter(
    "gta-integrated-ch2",
    "Chapter 2",
    "Paradise Lost",
    "Port Gellhorn: hideouts, cars, and the UFO",
    "Use the compact Kolt robbery cluster, Moses’ vehicle economy, and the Starlet Motel UFO encounter before Checking Out.",
    [1],
    [
      [
        "Port Gellhorn Kolt operations",
        "Stash House, Backroom Weed Front, Brooks Boatworks, June Warehouse, La Cascara Motel, Kingpin Bowling",
        "A compact loop of unique weapons, watches, and standout vehicles",
      ],
      [
        "Basher Gorse 425",
        "Port Gellhorn Pawn & Gun",
        "Store-exclusive after Gear Up, subject to purchase requirements",
      ],
      [
        "Starlet Motel UFO",
        "Roads northwest of the motel after 02:00",
        "The Truth Is Out There and the alien-lab sequence for permanent stat boosts",
      ],
      [
        "Defeat Satan",
        "Brown-yellow house south of the Port Gellhorn water tower",
        "Night encounter for the Hellspawn Comshot 12 and Health boost",
      ],
      [
        "Mushroom Trip",
        "Middle orange container at Lake Tallaloko construction camp",
        "Character-specific Stamina boost and tattoo design",
      ],
      [
        "Starlet Motel cards and storage",
        "Cards #1 Vicki and #2 Victor Maravilla; motel room",
        "Collect before Checking Out removes the motel as home",
      ],
    ],
  ),
  makeGTAChapter(
    "gta-integrated-ch3",
    "Chapter 3",
    "Tits Ass Drug Money",
    "Vice City: banks, cartels, and the 1010 secret",
    "Open small-bank jobs after Credit Check, build the Snap Gun/Key Cloner economy, and protect the Cartel Heist setup.",
    [2],
    [
      [
        "1010 Murals",
        "Snapmatic after Dealer’s Choice; five photo locations",
        "Time-sensitive secret leading to the 1010 Cheetah and Southside Storage",
      ],
      [
        "Small bank jobs",
        "Map → Robberies → Bank Jobs after Credit Check",
        "14 branches; loot both the drawer and safe",
      ],
      [
        "Yasmani’s jewelry jobs",
        "After Boobie Time",
        "Snap Gun and premium jewelry/marked-bill fencing",
      ],
      [
        "Randy’s Wish List",
        "After Car Service and the Zorrusso delivery",
        "Key Cloner, high-end vehicle payouts, and the Tempesta garage",
      ],
      [
        "Company Property / Hidden Charges",
        "Chapter 3 preparation missions",
        "Every preserved crate/charge increases time for the Cartel Heist",
      ],
      [
        "Southside Storage",
        "After all five 1010 photos",
        "Enter 1010 for the Cheetah and garage",
      ],
    ],
  ),
  makeGTAChapter(
    "gta-integrated-ch4",
    "Chapter 4",
    "Vice City, Baby",
    "Ocean Beach, VCIA, and the vault economy",
    "Clear public duo activities before Making Gainz, prepare the VCIA heist, and unlock the large-bank vault loop before Sunset.",
    [3],
    [
      [
        "Lombank Ocean Beach vault",
        "After Yasmani’s That’s Where the Money Is…",
        "Medium-security large-vault introduction; up to $135,000",
      ],
      [
        "Lombank Downtown and Lombank Ocean Beach main vault",
        "Late-Chapter 4 vault route",
        "Up to $205,000 each; the best documented money loop",
      ],
      [
        "DWNPLY’s K17",
        "Headliners, after choosing to stay",
        "Collect it from the storage-room area before leaving",
      ],
      [
        "Francisco’s LMG-6",
        "VCIA Takedown final defense",
        "Pick it up beside the crashed truck before the mission ends",
      ],
      [
        "Vespucci Mansion and other Vice City operations",
        "Vespucci Island, Stockyard, Little Cuba, Balsero, and Southside",
        "Unique weapons, watches, standout vehicles, and 100% progress",
      ],
      [
        "Y Hotel room 701",
        "Ocean Beach",
        "Chapter 4 safehouse, wardrobe, and BuckMe Premium",
      ],
    ],
  ),
  makeGTAChapter(
    "gta-integrated-ch5",
    "Chapter 5",
    "Top of the World, Ma",
    "Giorgio’s penthouse and ending preparation",
    "Finish the short final chapter with the savings, relationship, weapons, and manual save needed for the best-reported ending.",
    [4],
    [
      [
        "Giorgio’s Penthouse",
        "Chapter 5 story unlock",
        "Final safehouse, vehicles, wardrobe, and equipment access",
      ],
      [
        "Brian’s Marina",
        "Start of The End of the Road on the Shoot route",
        "Collect preferred weapons, armor, and explosives before the tower assault",
      ],
      [
        "Family Savings and Criminal Profiles",
        "Prepared before Protective Custody",
        "Guide-reported best-ending target: $2 million, Hot Together, Professional profiles",
      ],
      [
        "Post-game 100% checklist",
        "Appears after the story with earlier progress retained",
        "Finish required robberies, drone trials, shooting ranges, Bret decks, and partial targets",
      ],
    ],
  ),
  {
    id: "gta-missables",
    navLabel: "Missable timeline",
    kicker: "Reference",
    title: "When every missable disappears",
    summary:
      "Use this as a quick deadline check while following either the full route or the chapter sections.",
    icon: "flag",
    blocks: [
      gtaMissableTimeline,
      ...(gtaIntegratedLinks ? [gtaIntegratedLinks] : []),
    ],
  },
];