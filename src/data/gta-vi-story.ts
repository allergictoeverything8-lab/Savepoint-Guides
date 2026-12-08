import type { GuideSection } from "../types";

export const gtaStorySections: GuideSection[] = [
  {
    id: "gta-start",
    navLabel: "Basics & release",
    kicker: "Leonida & first hours",
    title: "Understand Leonida, the two protagonists, and the early-game route",
    summary:
      "A post-release guide for the PS5/Xbox Series version. Start with the story because Chapter 1 unlocks banking, vehicle tools, contacts, and better money-making—then prepare before Tourist Trap.",
    icon: "compass",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "Read this before Tourist Trap",
        body: "Chapter 1 ends with a hard transition. Before starting Tourist Trap, finish the Chapter 1 activities you care about, buy desired clothes and owned weapons, put at least $5,000 into Family Savings, and make a separate manual save. The Key Lento house, pocket money, checking balance, personal vehicles, and Jason’s fitness are affected by the transition.",
      },
      {
        type: "prose",
        title: "Release, setting, and protagonists",
        body: [
          "Grand Theft Auto VI launched on November 19, 2026 for PS5 and Xbox Series X|S. This guide is based on post-release sources as of December 8, 2026. There is no released PC version or announced PC date, and the launch package is single-player only.",
          "The story follows Jason Duval and Lucia Caminos across Leonida: Vice City, the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia, and Mount Kalaga National Park. The campaign broadly moves from the Keys to Port Gellhorn and then Vice City. Free protagonist switching unlocks after Chapter 2’s Coffee Break, although earlier missions frequently lock the playable character.",
        ],
      },
      {
        type: "steps",
        title: "Best opening route",
        items: [
          {
            title: "Prologue through Pipework",
            body: "Play the opening as Lucia, then Jason. Prioritize Gone Fishing, Gear Up, Unwanted Attention, Lab Fees, Pipework, and Just a Scratch. In Gone Fishing, loot the Kingfisher camp and the optional trailer cash rather than merely clearing enemies.",
          },
          {
            title: "Build the vehicle and contact base",
            body: "Complete Just a Scratch to establish Joey at Coastal Auto Care. Collect the free SM-69 sniper rifle from the radio tower near Jason’s house, and scan vehicles with WAiNK and animals with binoculars as you travel.",
          },
          {
            title: "Unlock banking",
            body: "Complete Buck Me and move the welcome balance into Family Savings with Buck Yourself. Deposit cash regularly: pocket money is lost when wasted or busted, while Family Savings is protected.",
          },
          {
            title: "Finish Chapter 1 deliberately",
            body: "Complete Hey Arnold!, Island Dreams, Feng Shui, Coming Home, Clean Up After Donnie, and the remaining early missions. Spare Arnold for the later $10,000 payment, collect the cigars in Pipework, and handle Coming Home’s preparation errands.",
          },
          {
            title: "Prepare for Chapter 2",
            body: "Complete Girls’ Trip for Moses’ vehicle business, then Breakfast Run and Coffee Break for free character switching. Keep at least $15,000 available for the Chapter 2 transition and preserve important motel items before Checking Out.",
          },
        ],
      },
      {
        type: "table",
        title: "Save, accessibility, and difficulty",
        columns: ["Topic", "What to know"],
        rows: [
          [
            "Manual saves",
            "15 manual save slots plus one autosave. Manual saving unlocks after the Prologue and is disabled during missions, combat, and Wanted states. Use separate slots before choices because there is no mission replay.",
          ],
          [
            "Difficulty",
            "There is no Easy/Normal/Hard selector. Accessible Combat, Reduced Vehicle Damage, Simplified Mini Games, Auto Drive, Tap Assist, and targeting options are the practical difficulty controls.",
          ],
          [
            "Display",
            "Adjust Brightness Calibration early; launch guides consistently flag very dark nights.",
          ],
          [
            "Failure",
            "Failed missions offer Retry Checkpoint, Skip Checkpoint, and Restart Mission. Death or arrest costs pocket cash and unowned weapons/loot.",
          ],
        ],
      },
      {
        type: "links",
        title: "Opening references",
        items: [
          {
            label: "Rockstar — Grand Theft Auto VI",
            url: "https://www.rockstargames.com/VI",
          },
          {
            label: "GTABase — First-hour route",
            url: "https://www.gtabase.com/gta-6/articles/day-one-in-leonida-what-to-do-in-your-first-hour-in-gta-6",
          },
          {
            label: "Game8 — Points of no return",
            url: "https://game8.co/games/GTA-6/archives/638531",
          },
          {
            label: "Rockstar — Accessibility features",
            url: "https://support.rockstargames.com/articles/5g5CmDTne3WcpK7nsWsWsMR8/grand-theft-auto-vi-accessibility-features",
          },
        ],
      },
    ],
  },
  {
    id: "gta-chapter-1",
    navLabel: "Chapter 1",
    kicker: "Just Like Paradise",
    title: "Chapter 1: Leonida Keys and the Tourist Trap transition",
    summary:
      "All 22 core entries in order, with detailed coverage of the choices and missables that matter: Arnold, Coming Home, Donnie’s car, Tourist Trap, and Lucia’s hospital escape.",
    icon: "map",
    blocks: [
      {
        type: "quest",
        id: "gta-c1-route",
        title: "Chapter 1 mission route",
        start:
          "Starts a new game automatically. The order below follows the common 22-entry list; a few adjacent missions can unlock in a slightly different order.",
        timing:
          "Tourist Trap is the point of no return. Prepare before starting it. Ambulance Chaser in Chapter 2 is also affected by Chapter 1 choices only indirectly; focus on the Chapter 1-specific tasks listed here.",
        steps: [
          "Prologue — As Lucia at Hamlet Correctional, follow the counsellor sequence, then the flashback robbery and police chase. The arrest is scripted; use it to learn aiming, threatening, climbing, and escaping a search area.",
          "Gone Fishing — As Jason, recover three dropped packages, observe the swamp meeting, infiltrate the Kingfisher camp, free Donnie, defeat the brute, escape by seaplane, and drive Cal home. Loot the camp and optional trailer cash.",
          "Gear Up — Buy a shotgun or tactical rifle at Ammu-Nation, then survive the Kingfisher ambush outside.",
          "Just a Scratch — Take the ’70 Ganado to Coastal Auto Care, select the free Full Engine repair, and choose a respray. This establishes Joey for personal-vehicle recovery.",
          "Lab Fees — Collect rent from Brian’s gift-shop front. Enter the rear lab with code 0420, take the acid, and stash it at Brian’s lockup using 7700. The $600 arrives later by mailbox.",
          "Unwanted Attention — Infiltrate Hamlet’s police impound, release the red Imponte Phoenix, escape without wrecking it, respray it, and deliver it to Brian. Collect the $150 in the back room and change Jason’s appearance/outfit.",
          "Pipework — Repair Mandy’s sink with the plunger and wrench, then collect the cigar box she throws into the street. The three Macizo Cigars are missable if you leave without them.",
          "Hey Arnold! — Search Maroon Key, survive the ambush, pursue Arnold to the docks, and decide his fate. Spare him for Restrained reputation and a later $10,000; killing him forfeits that outcome.",
          "Island Dreams — Take the bachelor party diving, recover three treasures, free Dobbs from the grate, and deal with the shark. Fire the harpoon twice to save Dobbs or let the scene play out; the choice only changes the closing scene.",
          "Feng Shui — Have a beer, move the furniture, and play Tenebrae Lux and Street Trash III until Jason ends the session. This unlocks the JoySystem console.",
          "Coming Home — Before Lucia’s second call, complete the groceries, flowers, necklace, haircut, and clothes errands and repair the house. Collect Lucia, visit the Rusty Anchor, survive the bar fight, and escape police.",
          "Buck Me — After Lucia’s community-service pay call, visit Fleeca, meet the manager, and open BuckMe. Move the $100 welcome balance into Family Savings; telling Lucia about the savings improves the relationship.",
          "Clean Up After Donnie — Search southwest of Hamlet, question the fisherman, take the boat downriver, defeat three Kingfishers, recover the cocaine, and deliver it to Donnie’s trailer. The $600 arrives later.",
          "Down to Earth — Pressure-wash Brian’s boat, fly to Bobcat Bay, retrieve the package, make three drops, and hide the narcotics before the parole officer arrives. Less-lethal shots preserve Professional reputation. Finish with the terrace meditation.",
          "Clear Skies — Mask Pilot Pete’s plane from radar, escort it to the swamp airstrip, rescue Donnie from the Final Chapter bikers, and protect his takeoff. Donnie’s death fails the mission.",
          "Day Release — Join Kat and Mattia on the yacht, complete the jet-ski and champagne activities, find Mattia, drive to Vice City, visit Nine1Nine, and escape via the balcony and pool. Collect Lucia’s free sunglasses from the couple by the middle-deck railing.",
          "Swamped — Enter Brian’s marina back room, drive to the Kingfisher camp, survive the ambush, pursue Lori’s kidnappers by helicopter and boat, jump aboard at close range, and win the final QTE.",
          "Don Gone — Pack Donnie’s belongings and escape the Aviators. Collect Donnie’s H&L .38 from the trunk before destroying the car by fire, sinking, or another method.",
          "Recalibration — Buy a six-pack, visit Cal, take him fishing, land a fish, grill three portions evenly, and drive Lucia home. This teaches fishing. Finish remaining Chapter 1 activities now.",
          "Tourist Trap — After Kat and Mattia’s call, collect Lucia and take the Visitor Center bag. Escape the police trap as both protagonists and reach Cal by boat. This begins the permanent transition.",
          "Home Sweet Home — Enter the burning house, defeat the robbers, and leave before the explosion. Call Andy and reach her car unseen for Andy’s Jacket, and take Tomás’ photo from the shelf by the front door.",
          "Discharge Time — Enter Vice City Hospital room 203, put Jason in the wheelchair, fight as Jason, then defend Lucia’s ambulance until the escape cutscene.",
        ],
        tips: [
          "Before Tourist Trap, put $5,000 into Family Savings, buy desired clothing and owned weapons, complete Chapter 1 optional errands, and save in a separate slot.",
          "Some missions such as Day Release/Clear Skies and Buck Me/Clean Up After Donnie can appear in a slightly different order in different guides.",
        ],
      },
      {
        type: "quest",
        id: "gta-tourist-trap-detailed",
        title: "Tourist Trap: the Chapter 1 point of no return",
        start:
          "After Recalibration, Kat and Mattia call about a job. Collect Lucia from her beach work shift before accepting.",
        timing:
          "This is the major Chapter 1 transition. Once it begins, the story runs continuously through Home Sweet Home and Discharge Time into Chapter 2.",
        steps: [
          "Finish any remaining Key Lento activities and secure money, weapons, clothing, and the free radio-tower sniper rifle before starting.",
          "Drive to the Visitor Center and follow the path to the end lockers. Take the bag.",
          "The return triggers the police trap. Jason is wounded, and control switches to Lucia.",
          "Fight to the docks, alternating between dragging Jason and holding off officers.",
          "Collect the Moreland 850 shotgun from the fallen officer during the escape if useful.",
          "Escape by boat to Cal. Continue directly through the house fire and hospital sequence; there is no free-roam break in between.",
        ],
        choices: [
          {
            label: "Prepare Family Savings and owned equipment first",
            result:
              "Family Savings, relationship progress, and purchased/unique weapons are reported to carry over.",
          },
          {
            label: "Start with liquid Chapter 1 money and unfinished errands",
            result:
              "Pocket/checking money, the Key Lento house, personal vehicles, and Jason’s fitness are affected or lost in the transition.",
          },
        ],
        tips: [
          "Story-required police kills in this mission are not documented as damaging Criminal Profile.",
        ],
      },
      {
        type: "links",
        title: "Chapter 1 references",
        items: [
          {
            label: "GTABase — Mission index",
            url: "https://www.gtabase.com/gta-6/missions/",
          },
          {
            label: "Game8 — Mission guide",
            url: "https://game8.co/games/GTA-6/archives/638071",
          },
          {
            label: "GTABase — Tourist Trap",
            url: "https://www.gtabase.com/gta-6/missions/tourist-trap",
          },
          {
            label: "GTABase — Don Gone",
            url: "https://www.gtabase.com/gta-6/missions/don-gone",
          },
        ],
      },
    ],
  },
  {
    id: "gta-chapter-2",
    navLabel: "Chapter 2",
    kicker: "Paradise Lost",
    title: "Chapter 2: Port Gellhorn, Moses, and the move to Vice City",
    summary:
      "All 11 core Chapter 2 missions, the vehicle-selling economy, free character switching, and what to clear before Checking Out.",
    icon: "map",
    blocks: [
      {
        type: "quest",
        id: "gta-c2-route",
        title: "Chapter 2 mission route",
        start:
          "Starts immediately after Discharge Time at the Starlet Motel.",
        timing:
          "Checking Out is the Chapter 2 point of no return and requires $15,000. Before starting it, collect the motel’s stored items, Vicki and Victor Maravilla cards, and any items you want to keep.",
        steps: [
          "What’s in the Bag? — As Lucia, inspect the statuette and hard drive in the motel. This unlocks the Starlet Motel safehouse and Lucia’s free-roam play, and awards the Paradise Lost trophy/achievement for completing Chapter 1.",
          "Ambulance Chaser — Enter the barn east of the motel, pursue the addicts on an ATV, destroy the ambulance with the gas can or oxygen tanks, and leave before police arrive. Do this before Slam Dunk or the objective can disappear.",
          "Just Moved In — Buy the eight marked supplies at Alpha: soda, protein bars, fruit, soup, gauze, bandanas, hair clippers, and makeup bag. Return them for a relationship boost.",
          "Girls’ Trip — Question Zach, pay Vicki $50 for pills, confront her, search for Dunk, resolve the Kolt confrontation, and drive Dunk home. Choosing Defuse twice avoids combat and earns Professional reputation.",
          "Moses — Scan three yard vehicles with WAiNK, collect the Slim Jim, practice on the Montagne XL, and register an untracked vehicle as Lucia’s personal car. This opens Moses’ vehicle-selling loop.",
          "Daily Driver — Find the white ’82 Canis Crawler using Moses’ photo, steal it from the surrounding enemies, and deliver it with minimal damage. This unlocks the Port Gellhorn Station Garage and Vice City Real Estate app.",
          "Slam Dunk — Meet Dunk, wait behind the dumpster for Doctor Bill, follow him to the Kolts’ dock, escape, collect Bill, clear the southwest airstrip, take the pills, and drive Dunk home. Loot Bill’s body and complete Ambulance Chaser first.",
          "Breakfast Run — Rob Hank’s Waffles and the subsequent stores as Jason, then escape the two-star response. Rewards include the Tulip ’72, personal vehicles for both protagonists, and the Trust trophy/achievement.",
          "Coffee Break — Buy Lucia a $2 coffee, watch the planning scene, and open the partner menu. This enables free Jason/Lucia switching and partner orders, plus BuckMe Silver and its savings perks.",
          "Afternoon Delight — Infiltrate Delights, meet Mario, decide whether Lucia dances, rob the office safe with code 2008, fight security, escape the bikers, and regroup with Vicki.",
          "Checking Out — With $15,000 and the main work complete, start the motel confrontation, fight the corrupt officers, pursue on the stolen motorcycle, jump into Jason’s car, and shoot the pursuing vehicles until the Chapter 3 transition.",
        ],
        tips: [
          "The dance choice in Afternoon Delight is mission-local: helping adds scenes and a rescue objective; refusing starts the robbery sooner but produces a more aggressive biker pursuit.",
          "Before Checking Out, empty the motel’s stored items and outfits and collect cards #1 Vicki and #2 Victor Maravilla. The Starlet Motel stops being home.",
        ],
      },
      {
        type: "quest",
        id: "gta-checking-out-detailed",
        title: "Checking Out: prepare for Vice City",
        start:
          "Requires $15,000 and completion of the available Chapter 2 main missions. Start through the partner’s call, then return to the motel.",
        timing:
          "This is the Chapter 2 point of no return. It leads into Vice City and removes the Starlet Motel as your base.",
        steps: [
          "Collect cards #1 Vicki and #2 Victor Maravilla and remove anything stored at the motel that you want to keep.",
          "Interact with the bathroom door after returning to the motel.",
          "Take the shotgun and fight the corrupt officers.",
          "Regroup with Lucia, switch to her, and continue shooting.",
          "Pursue Jason on the stolen motorcycle and jump into his car at close range.",
          "Shoot the pursuing vehicles, preferably their tires, until the escape completes.",
        ],
        choices: [
          {
            label: "Escape with Lucia",
            result: "The normal transition into Chapter 3.",
          },
          {
            label: "Escape without Lucia",
            result:
              "Documented as possible, but it damages the relationship. There is no benefit to doing this on a first run.",
          },
        ],
        tips: [
          "A documented bike-chase bug can remove Jason’s objective marker or make the search area inescapable after death. Restart the mission if that state occurs.",
        ],
      },
      {
        type: "links",
        title: "Chapter 2 references",
        items: [
          {
            label: "GTABase — Moses",
            url: "https://www.gtabase.com/gta-6/missions/moses",
          },
          {
            label: "GTABase — Coffee Break",
            url: "https://www.gtabase.com/gta-6/missions/coffee-break",
          },
          {
            label: "GTABase — Checking Out",
            url: "https://www.gtabase.com/gta-6/missions/checking-out",
          },
          {
            label: "Vice — Character switching",
            url: "https://www.vice.com/en/article/how-to-switch-characters-in-gta-6/",
          },
        ],
      },
    ],
  },
  {
    id: "gta-chapter-3",
    navLabel: "Chapter 3",
    kicker: "Tits Ass Drug Money",
    title: "Chapter 3: Vice City, Stockyard, and the Cartel Heist",
    summary:
      "All 26 core Chapter 3 missions, the preparation missions that affect the heist, and the perfect-heist route.",
    icon: "map",
    blocks: [
      {
        type: "callout",
        tone: "warning",
        title: "Preparation changes the finale",
        body: "Company Property determines how many explosives you have in Hidden Charges. Hidden Charges determines how much time you have in The Cartel Heist. Knock Lex out only after he disables security, and collect all ten large cash stacks for the perfect outcome.",
      },
      {
        type: "quest",
        id: "gta-c3-route",
        title: "Chapter 3 mission route",
        start:
          "Starts after Checking Out as the protagonists arrive in Vice City.",
        timing:
          "Many Chapter 3 missions are flexible, but The Cartel Heist requires the principal work and preparation. Make a manual save before it because there is no mission replay.",
        steps: [
          "Welcome to Vice City — Meet Dre’Quan at Jack of Hearts, then Boobie Ike upstairs, and move into apartment 201 in Bayside.",
          "Dealer’s Choice — Choose Pure or Cut product and complete the Crosstown exchange. Pure is smooth; with Cut, My Bad, Half Price? avoids a shootout.",
          "Meet the Heders — Attend Brian and Lori’s rooftop dinner, disguise Lucia as a port worker, cut open the SCOOP container, steal the target car backward out of the trailer, and escape police.",
          "Dubious Provenance — Take the statue to Evelyn Andrews Antiques. Accepting the initial offer awards Halifax’s watch; declining starts an optional later pursuit with cash/jewelry and the ’32 Hustler.",
          "Mami Knows Best — Clear Mia’s Hamlet property and shoot the alligator before it kills her. Optional excavator damage to the neighbor’s house is permanent.",
          "South Leonida Real Estate — Follow the kidnappers at a distance, drive Mia to prospective properties, clear Viper’s attackers, and resolve the final-house standoff. Mia’s $2,000 arrives many days later.",
          "Tyrone — Visit Tyrone’s La Perle apartment and hear about the Kitty Litter problem.",
          "Here Kitty Kitty — Bribe the neighbor for $20 or break in, find Charles at the La Perle camp, pursue him, and search his body for evidence.",
          "Car Service — Enter the Salton chop shop, steal the Schafter V12, escape police, and deliver it to Leonida Auto World. Avoid shooting the dog without provocation.",
          "Top Billing — Follow Roxy, confront Kamal as Lucia, cut power as Jason, and follow Roxy outside.",
          "Boobie Time — Drive Boobie to two collections, recover his stolen cash bag by Seashark, and return him to Yasmani. This unlocks Yasmani’s premium jewelry and marked-bill rates.",
          "First Impressions — Enter the Waxman Island garage with code 2404, escape police with the car, protect it after the crash, jump the bridge, abandon it, and deliver Raul. Reward: $3,000.",
          "Caught Slipping — Chase the apartment burglars as Jason and Lucia, search their bags, and follow the trail to Big House Storage.",
          "Crosstown Traffic — Board the train as Lucia, clear the dock as Jason, seize the boat, stop the train, and defend against boats and the Coast Guard helicopter. Reward: $3,000.",
          "Credit Check — Rob three Fleeca branches with the Dye Pack Jammer, using the teller’s code or explosives at the second branch and hitting four drawers at the third. Avoid civilian deaths and excessive delay.",
          "Steal the Zorrusso for Randy — Use the Key Cloner in Hathaway Apartments, clone the Zorrusso, deliver it without triggering the tracker, and minimize damage. This opens Randy’s Wish List.",
          "Sinfrontera National Bank — Perform reconnaissance with the crew: inspect cameras, the man in pink, elevator guards, and the security panel using Focus, then join Raul and Andrea upstairs.",
          "Security Expert — Enter the Waning Sands house from the rear, pick up Nicole, place her in the trunk, and deliver her to Stockyard. Check the bedroom for the flagged watch pickup.",
          "Ride or Die — Obtain DWNPLY sneakers, lift his keys during the signing, locate his car with the horn signal, escape the hood attacker and gang pursuit, and deliver the car.",
          "Company Property — Load Pete’s crates, escape the IAA raid, fly with Pete, protect the cargo as Lucia, and crash-land by the river. Every lost crate reduces Hidden Charges explosives; abandoning Pete locks later optional content.",
          "The Missing Link — Photograph and defeat Monty, transport him to Jason’s backyard interrogation, avoid fully submerging him, and choose his final disposal. Collect Monty’s pistol before leaving.",
          "Safe Word — Infiltrate Gil’s mansion, complete the film-set interactions, find the safe remote, drag the safe out as Lucia, deliver it, and practice the drill/cable/door sequence at Stockyard.",
          "Cooties — Complete the Real Dimez video’s driving, fighting, bat, and spray-paint sections, escape DWNPLY’s crew, and watch the closing scene. Reward: Bae-Luxe’s Bat.",
          "Bricked Up — Collect Boobie’s payment from Venture Apartments. Park outside the red zone, take the red bag before fighting downward, escape the helicopter and roadblocks, and deliver the bricks. The red bag is missable.",
          "Hidden Charges — Plant charges at the East, South, and optionally West cell towers. Only one is required to finish, but each adds time to The Cartel Heist. A carried charge is lost if you die or are arrested.",
          "The Cartel Heist — Execute the Stockyard plan: detonate the charges, enter the bank, secure the truck and upper floor, crack the vault, collect all ten large cash stacks, and escape by the clean route.",
        ],
      },
      {
        type: "quest",
        id: "gta-cartel-heist-detailed",
        title: "The Cartel Heist: perfect outcome",
        start:
          "Available after Hidden Charges and the other principal Chapter 3 work. Attend Raul’s briefing and drive downtown with Lucia and Nicole.",
        timing:
          "Preparation matters: every Company Property crate preserved adds a Hidden Charges explosive, and every explosive adds time here. There is no mission replay, so save first.",
        reward:
          "Break the Bank trophy/achievement and Chapter 4 progression. Guides differ on exact payout presentation; the perfect route is also documented as preserving Nicole.",
        steps: [
          "Detonate the prepared charges and enter the bank.",
          "Wait for Karim’s signal, neutralize the marked guard, and move staff and customers away from alarms.",
          "As Lucia, make Lex open the truck gate and disable security before incapacitating him. Knocking him out early triggers the alarm and reduces the take.",
          "As Jason, clear the upper floor and secure the roof terminal.",
          "Crack the vault using the Safe Word mechanics: drill, cable, and door mechanisms.",
          "Prioritize the ten large cash stacks and collect all ten before the alarm.",
          "Leave through Felipe’s clean truck route. Missing even one large stack invokes the emergency smoke, bus, Brigade, and freeway-pursuit escape.",
        ],
        choices: [
          {
            label: "Let Lex disable security and collect all ten stacks",
            result:
              "Perfect outcome and the higher documented payout; Nicole survives.",
          },
          {
            label: "Disable Lex early or miss a large stack",
            result:
              "Emergency escape with a reduced take. Nicole is documented as dying during this route.",
          },
        ],
        tips: [
          "Disarming attackers rather than killing them supports Professional rating.",
        ],
      },
      {
        type: "links",
        title: "Chapter 3 references",
        items: [
          {
            label: "Game8 — Chapter 3 guide",
            url: "https://game8.co/games/GTA-6/archives/639173",
          },
          {
            label: "VGC — The Cartel Heist and saving Nicole",
            url: "https://www.videogameschronicle.com/guide/gta-6-the-cartel-heist-walkthrough-save-nicole-perfect-ending/",
          },
          {
            label: "GTABase — Hidden Charges",
            url: "https://www.gtabase.com/gta-6/missions/hidden-charges",
          },
          {
            label: "GTABase — Company Property",
            url: "https://www.gtabase.com/gta-6/missions/company-property",
          },
        ],
      },
    ],
  },
  {
    id: "gta-chapter-4",
    navLabel: "Chapter 4",
    kicker: "Vice City, Baby",
    title: "Chapter 4: Ocean Beach, the airport crew, and VCIA Takedown",
    summary:
      "All 25 core Chapter 4 missions, the public-appearance restriction after Making Gainz, the VCIA setup, and the Sunset point of no return.",
    icon: "map",
    blocks: [
      {
        type: "quest",
        id: "gta-c4-route",
        title: "Chapter 4 mission route",
        start:
          "Starts after The Cartel Heist, when the protagonists leave Bayside for Ocean Beach.",
        timing:
          "Making Gainz restricts Jason and Lucia being seen together publicly until VCIA Takedown. Sunset is the point of no return and flows through Starting From Zero into Chapter 5.",
        steps: [
          "Ocean Beach — Hand the car to the valet, meet Valentina and Santino, find room 701, inspect the suite, and bring champagne to Lucia. BuckMe Premium and the new wardrobe become available.",
          "Another Life — In Lucia’s flashback, care for Tomás, activate the radio, and complete the dancing prompts. Awards the Vice City, Baby! trophy/achievement.",
          "Company Cars — Visit Status Auto Imports, select one vehicle for Jason and one for Lucia, and race back to the hotel. Thompson Court Garage is also credited.",
          "Lawyer Up — Meet Abraham Gonzalez and agree to the Mega Mundo favor in exchange for legal help.",
          "Party Hard — Escort Andrés to Megamundo HQ, survive the FAP attack, use the vent and suppressed pistol as Lucia, free Valentina, and escape by helicopter.",
          "Heavy Lifting — Deliver the hard drive, complete the Ajax Gym interactions, tail Kordell’s crew to the Grand Majestic Aparthotel, and obtain the airport-heist intelligence.",
          "Photo/Shoot — Photograph the Dimez, pursue Dre’Quan’s kidnappers by helicopter and bike, clear the highway ambush, and reach Dre’Quan. Rewards include $6,000 and Roxy’s/Bae-Luxe’s W-10.",
          "Making Gainz — Complete Lucia’s workout and decide whether to accept Nate’s steroids. This opens the Trauma Floor but restricts public appearances with Jason until VCIA Takedown.",
          "Watch It — Defeat the watch dealers, choose an outfit for Dre’Quan, and meet VYB owner Royce Jones.",
          "Cash Injections — Protect Nate during the Synthol handoff, pursue the car thief, recover Nate’s car, lose police, and drive him to the ice-cream shop.",
          "Amateur Hour — Recover Cisco’s money by pursuing the Coochie Camper and stopping it. Reward: $1,000 and a stronger Cisco relationship.",
          "Dirty Work — As Jason, open the motel-room window; as Lucia, photograph Jason and Raina. Speak to Nate by the gym pool the next day.",
          "Too Much Baggage — Complete airport orientation, inspect Karim’s points of interest, plant the device in the restroom, and accept the airport job.",
          "Adventures in Babysitting — Manage Andrés at The Vault, survive the FAP attack, escape by helicopter, and defend it. Rafa’s kidnapping starts the next strand.",
          "Fresh Evidence — Infiltrate Dante Fresh’s mansion at night, use distractions and the Snap Gun, copy the surveillance material, escape by speedboat, and complete the handoff. Reward: $10,000.",
          "Power Play — Photograph the planning building’s whiteboard, stop the armored truck as Lucia, hold off police, and escape on foot and by car. This permanently removes the optional Bad Driver! job.",
          "Child’s Play — Rescue Rafa at the quarry, pursue Gustavo, free Rafa from the overturned vehicle, and resolve the highway confrontation. The mission is not timed.",
          "Headliners — Assign VIP tables, admit Sexyy Red’s group, stop DWNPLY, and choose whether to stay after the performance. Stay to collect DWNPLY’s K17.",
          "Close Surveillance — Use Karim’s spy drone to follow Nate and Francisco, place cameras in apartment 405, observe the interrogation, and return the drone for a Professional bonus.",
          "Delivery Method — Enter VCIA disguised as a delivery rider, install the flash drive, pull the fire alarm, hack the upstairs computer, and leave before staff return. A clean run earns Professional progress.",
          "Team Building — Defeat Kordell’s cage-fight opponents, then accompany him to Riverbank Waterside Bar while preserving Lucia’s cover.",
          "Fully Catered — Steal the Plane & Simple truck, deliver it, and pack the decoy cash at Raul’s planning room.",
          "VCIA Takedown — Execute the airport operation: rooftop terminal, wine inspection, vault, apron assault, plane pursuit, and the final defense. Collect Francisco’s LMG-6 beside the crashed truck.",
          "Sunset — Collect Santino’s message, search Raul’s houseboat, fight through the NOOSE cordon, survive the marina pursuit, and make the barge jump.",
          "Starting From Zero — Retrieve the hard drive and statue, meet Giorgio at the hotel/rooftop, survive his unloaded-gun test, and follow him through the penthouse. The mission’s wanted level cannot be lost.",
        ],
        tips: [
          "Before Making Gainz, complete activities that require Jason and Lucia together in public. Hotel-room meetings remain available during the restriction.",
          "Before Sunset, finish desired Chapter 4 side content and collect the Ultimate Edition boat if applicable. Make a separate manual save.",
        ],
      },
      {
        type: "quest",
        id: "gta-vcia-takedown-detailed",
        title: "VCIA Takedown: airport heist and missable weapon",
        start:
          "Available after the VCIA setup missions, including Team Building and Fully Catered.",
        timing:
          "The rooftop network terminal has an explicit five-minute timer. This is also the last major Chapter 4 mission before the Sunset/Starting From Zero sequence.",
        reward:
          "$250,000, the Hi-Jacked trophy/achievement, and Francisco’s LMG-6 if collected during the final defense.",
        steps: [
          "As Lucia, follow Nate, incapacitate Janice, and assume her airport identity.",
          "As Jason, drive the catering truck into cargo.",
          "Activate the rooftop network terminal within five minutes while Lucia completes the wine inspection and opens the vault.",
          "Hide Omar, load money onto the aircraft, and survive the apron assault.",
          "Chase the plane and position the pickup beside its landing gear so Lucia can board.",
          "As Jason, pursue the getaway truck and defend Andrea. During this final shootout, collect Francisco’s LMG-6 beside the crashed truck before the mission ends.",
          "As Lucia, defeat Raina, fight to Raul, and deal with Kordell.",
          "Hold the aircraft controls through the water landing.",
        ],
        tips: [
          "The elevator wine answer does not matter, and the number of bags personally collected does not affect payout. Knocking Omar out or shooting him nonlethally earns a Professional bonus.",
        ],
      },
      {
        type: "links",
        title: "Chapter 4 references",
        items: [
          {
            label: "Game8 — Chapter 4 guide",
            url: "https://game8.co/games/GTA-6/archives/639468",
          },
          {
            label: "VGC — VCIA Takedown",
            url: "https://www.videogameschronicle.com/guide/gta-6-vcia-takedown-walkthrough-all-rewards-and-missable-weapons/",
          },
          {
            label: "GTABase — Sunset",
            url: "https://www.gtabase.com/gta-6/missions/sunset",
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
    id: "gta-chapter-5",
    navLabel: "Chapter 5",
    kicker: "Top of the World, Ma",
    title: "Chapter 5: Giorgio’s penthouse and the ending choice",
    summary:
      "The seven principal Chapter 5 missions, the best-ending preparation, and how the post-game return lets you clean up or try another ending.",
    icon: "flag",
    blocks: [
      {
        type: "quest",
        id: "gta-c5-route",
        title: "Chapter 5 mission route",
        start:
          "Starts immediately after Starting From Zero.",
        timing:
          "Protective Custody is the final commitment point. Make a manual save before choosing Proceed, and prepare Family Savings, relationship, and Criminal Profiles if pursuing the best ending.",
        steps: [
          "Bird in the Hand — Board Giorgio’s helicopter, scout the bridge and cargo, parachute onto the boat, infiltrate Mile Zero Air Station, open the hangar, defend the helicopter, destroy both pursuing jets, and return.",
          "Taking Liberties — Meet Giorgio in the spa and hear his pardon proposal before Niko Bellic interrupts. This unlocks VC Baby and Doggie Bag, which can be completed in either order.",
          "VC Baby — Decide whether to help Mattia. The help route includes the key-fob theft, hospital drive, birth, and reconciliation; refusing twice ends the mission early with Mattia jumping from the balcony.",
          "Doggie Bag / Meet Vinny — Infiltrate the cruise ship as Lucia, use the Snap Gun, reach the upper deck, drug Rocco with the biscuit, carry him to the landing zone, and board the helicopter.",
          "Operation Savage Glory — Plant bridge and ship charges, protect Rocco, infiltrate the Coast Guard, defend the cargo truck, use the cargo-net grenade launcher, and return to the penthouse. Reward: $50,000 and Snow Storm.",
          "Protective Custody — Choose Proceed or Postpone at Abe’s office. Complete the penthouse, precinct, warehouse, and Hamlet sequences, then decide Méndez’s fate.",
          "The End of the Road — On the normal route, prepare at Brian’s Marina, attack Giorgio’s tower, recover the hard drive, escape to Fleming Key, and make the final bridge decision.",
        ],
        tips: [
          "Honest Abe, Pay Abe’s Fee, and Unfinished Business appear in more granular lists between Operation Savage Glory and Protective Custody. Their inclusion explains why some guides report more than seven Chapter 5 entries.",
        ],
      },
      {
        type: "quest",
        id: "gta-protective-custody-detailed",
        title: "Protective Custody and best-ending preparation",
        start:
          "After Abe’s fee and call prerequisites, choose Proceed or Postpone at his office.",
        timing:
          "Postpone preserves free roam. Proceed commits the story through the finale. Make a manual save here.",
        steps: [
          "Complete the penthouse sequence, including Lucia’s pool shot, Jason’s Panos Plaza drop, and the return to Dardan.",
          "After Giorgio’s betrayal, free Lucia from the police transport and ride toward the precinct.",
          "As Jason, escape the cell area, barricade the door with a locker, fight to the armory, and defend the precinct.",
          "Clear the alley to the warehouse and survive the NOOSE assault. Quickly killing the first two warehouse attackers can save Fitzroy.",
          "Guide Lucia across Hamlet’s yards to Jason, eliminate Méndez’s task force, and use vehicle trunks for supplies.",
          "Damage Méndez through repeated mounted-gun appearances.",
          "At the final confrontation, choose Shoot immediately or wait roughly one minute for Take Deal.",
        ],
        choices: [
          {
            label: "Shoot Méndez",
            result:
              "Keeps the bridge endings available and normally leads directly into The End of the Road.",
          },
          {
            label: "Take Deal",
            result:
              "Diverts to Méndez’s bad-ending route, skipping the bridge and Cal’s post-credits scene.",
          },
        ],
        tips: [
          "Guide-reported best-ending preparation is $2,000,000 in Family Savings, a strong Jason/Lucia relationship, and Professional profiles for both. Sources differ on whether Hot Together or Crazy in Love is sufficient, so aim for Hot Together.",
        ],
      },
      {
        type: "quest",
        id: "gta-end-of-road-detailed",
        title: "The End of the Road: final choices",
        start:
          "On the normal Shoot Méndez route, begin at Brian’s Marina in Key Lento. The Take Deal route starts from Méndez’s warehouse instead.",
        timing:
          "The bridge and final Exit prompt determine the ending. After credits, the game returns to just before the finale for cleanup and another attempt.",
        reward:
          "You Gotta Know When to Get Off trophy/achievement and the 100% Completion checklist.",
        steps: [
          "Collect preferred weapons, armor, and explosives at Brian’s Marina and leave the marked area.",
          "As Lucia, use the helicopter turret against tower balconies while Jason fights to Giorgio’s office and connects Cal’s equipment.",
          "As Lucia, distract the enemy helicopter and cover Jason, then retrieve the hard drive as Jason and complete Lucia’s crane jump.",
          "Reunite in the garage, rescue Lucia from the rubble, fight toward the blue car, and evade the helicopter.",
          "Take the construction-site elevator, drive to Cal’s house, and continue toward Fleming Key.",
          "At the bridge roadblock, choose Swim for It or No Surrender, then follow the resulting ending and post-credits sequence.",
        ],
        choices: [
          {
            label: "No Surrender",
            result: "Produces the No Surrender bad ending regardless of relationship or profile.",
          },
          {
            label: "Swim for It with weak preparation",
            result:
              "Can produce Failed Escape or Jason Takes the Fall, depending on profiles, relationship, and whether the Exit prompt is allowed to expire.",
          },
          {
            label: "Swim for It with Hot Together, clean profiles, and $2 million saved",
            result:
              "Documented as the Two Years Later best-ending route. Use the final Exit prompt as required by the in-game sequence.",
          },
        ],
        tips: [
          "After the credits, the game returns to just before the finale with free roam and both protagonists available for cleanup or alternate endings. The 100% checklist also becomes visible, with earlier progress retained.",
        ],
      },
      {
        type: "links",
        title: "Chapter 5 references",
        items: [
          {
            label: "GTABase — Protective Custody",
            url: "https://www.gtabase.com/gta-6/missions/protective-custody",
          },
          {
            label: "GTABase — The End of the Road",
            url: "https://www.gtabase.com/gta-6/missions/chapter-5-finale",
          },
          {
            label: "GameSpot — VC Baby choice",
            url: "https://www.gamespot.com/articles/should-you-help-or-refuse-mattia-in-gta-6/",
          },
          {
            label: "Game8 — Chapter 5 guide",
            url: "https://game8.co/games/GTA-6/archives/639484",
          },
        ],
      },
    ],
  },
];