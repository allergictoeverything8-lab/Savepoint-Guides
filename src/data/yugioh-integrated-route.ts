import type { GuideBlock, GuideSection } from "../types";

const yuGiOhIntegratedBase: GuideSection[] = [
  {
    id: "ygo-integrated-route",
    navLabel: "Integrated route",
    kicker: "Campaign + collection",
    title: "The campaign and collection route together",
    summary:
      "Link Evolution has no conventional side-quest log. Its equivalent is the Reverse Duel/Duelist Challenge system and the scenario-locked card packs. This route interleaves campaign progress with the exact pack, deck, and farming breakpoints.",
    icon: "compass",
    blocks: [
      {
        type: "itinerary",
        id: "ygo-main-itinerary",
        title: "Duel Monsters through VRAINS",
        stages: [
          {
            story: "Duel Monsters 1–3: The Duelist Kingdom → The Ultimate Great Moth",
            summary:
              "Start with the Fusion Structure Deck and unlock the first packs before trying to build a serious collection.",
            objectives: [
              "Clear The Duelist Kingdom, The Heart of the Cards, and The Ultimate Great Moth. Use Story Decks only if you want the intended anime experience; use a User Deck for faster unlocks.",
              "After The Heart of the Cards, buy the 200-DP Grandpa Muto pack for Megamorph. After The Ultimate Great Moth, unlock Mai for Doom Dozer, Giant Flea, and Girochin Kuwagata.",
              "Use First of the Dragons against Bonz when his scenario appears, but respect Raigeki and Dark Hole.",
            ],
            sideQuests: [
              {
                name: "Grandpa Muto pack",
                start: "Clear DM scenario 2, The Heart of the Cards.",
                finish: "Buy Megamorph and other needed cards; do not open every pack evenly.",
                reward: "Megamorph",
              },
              {
                name: "Mai Valentine pack",
                start: "Clear DM scenario 3, The Ultimate Great Moth.",
                finish: "Buy Doom Dozer, Giant Flea, Girochin Kuwagata, and useful interaction.",
                reward: "Early Demise pieces",
              },
            ],
            power:
              "The Fusion Structure Deck is the bridge. Do not spend DP on cards that do not support your first real User Deck.",
          },
          {
            story: "Duel Monsters 4–8: The Harpie Lady → PaniK Attack",
            summary:
              "Unlock Bakura and Joey, then begin assembling the Ritual engine.",
            objectives: [
              "Clear The Harpie Lady, Attack from the Deep, The Dinosaur Duelist, Evil Spirit of the Ring, and PaniK Attack.",
              "After Attack from the Deep, unlock Bakura for Pot of Greed and Great Maju Garzett. After PaniK Attack, unlock Joey for Advanced Ritual Art, Demise, Manju, and the Impcantation pieces.",
              "Start checking normal and reverse appearances for characters whose Duelist Challenges you want later.",
            ],
            sideQuests: [
              {
                name: "Bakura pack",
                start: "Clear DM scenario 5, Attack from the Deep.",
                finish: "Buy Pot of Greed and Great Maju Garzett; Pot of Duality is another useful selection if your deck tolerates the restriction.",
                reward: "Draw power and Demise support",
              },
              {
                name: "Joey Wheeler pack",
                start: "Clear DM scenario 8, PaniK Attack.",
                finish: "Prioritize Advanced Ritual Art, Contract with the Abyss, Demise, Manju, Impcantation Candoll/Talismandra, and Sonic Bird.",
                reward: "Core Demise engine",
              },
              {
                name: "Bonz Duelist Challenge",
                start: "Complete Bonz’s normal and reverse appearances to unlock the Challenge.",
                finish: "Farm after unlocking if you still need Ritual cards; otherwise continue the story.",
                reward: "Armageddon/Ritual card pool",
              },
            ],
            power:
              "This is the first real collection breakpoint. Stop story progress if you cannot yet assemble a functional Ritual opening.",
          },
          {
            story: "Duel Monsters 9–16: Arena of Lost Souls → The Match of the Millennium",
            summary:
              "Unlock Kaiba and Yugi, complete the Demise shell, and use it to clear the Pegasus difficulty spike efficiently.",
            objectives: [
              "Clear Arena of Lost Souls, The Face Off, A Duel of Tears, Champion vs. Creator, Duel Identity, Keith’s Machinations, Best Friends Best Duelists, and The Match of the Millennium.",
              "After A Duel of Tears, unlock Kaiba for Blue-Eyes White Dragon, Blue-Eyes Chaos Dragon, and Silver’s Cry. After Duel Identity, unlock Yugi for Monster Reborn and Mystical Space Typhoon.",
              "Assemble Demise/Advanced Ritual Art, load Doom Dozer or Blue-Eyes with Silver’s Cry, and use Megamorph for the OTK. Use Book of Moon or backrow removal against Pegasus’s Relinquished.",
            ],
            sideQuests: [
              {
                name: "Seto Kaiba pack",
                start: "Clear DM scenario 11, A Duel of Tears.",
                finish: "Buy Blue-Eyes pieces, Silver’s Cry, and Mirror Force. Kaiba’s Challenge can supply the same cards if pack RNG is slow.",
                reward: "Blue-Eyes/Chaos MAX route",
              },
              {
                name: "Yugi pack",
                start: "Clear DM scenario 13, Duel Identity.",
                finish: "Buy Monster Reborn and Mystical Space Typhoon; Dark Magician support is optional thematic progression.",
                reward: "Recovery and backrow removal",
              },
              {
                name: "Kaiba Duelist Challenge",
                start: "Complete Kaiba’s normal and reverse appearances.",
                finish: "Farm Blue-Eyes White Dragon and Silver’s Cry only while those cards remain bottlenecks.",
                reward: "Blue-Eyes/Silver’s Cry card pool",
              },
            ],
            power:
              "This is the first major power detour: stop and build the OTK before continuing. It makes every later campaign and farm faster.",
          },
          {
            story: "Duel Monsters 17–32: The Mystery Duelist → The Final Duel",
            summary:
              "Finish the campaign, then clear reverse appearances and farm only the Challenges with useful rewards.",
            objectives: [
              "Clear The Mystery Duelist through The Final Face Off, then A New Evil, Deja Duel, Fighting for a Friend, Grappling with a Guardian, A Duel with Dartz!, and The Final Duel.",
              "Against Valon, do not allow several turns of boosted-monster setup; use the fast Demise or Chaos MAX plan.",
              "Use your most consistent User Deck for Yami Yugi and clear all normal/reverse appearances needed for his Duelist Challenge.",
            ],
            sideQuests: [
              {
                name: "Ghost Ogre & Snow Rabbit",
                start: "Valon’s Duelist Challenge once normal/reverse appearances unlock it.",
                finish: "Farm when you need the staple; it is not reliably a shop purchase in the cited database.",
                reward: "High-value interruption",
              },
              {
                name: "DM reverse appearances and Challenges",
                start: "Each character’s Reverse Duel menu entry.",
                finish: "Complete all appearances for targeted Challenges/avatars, not necessarily every character before moving on.",
                reward: "Challenges, avatars, Deck Recipe progress",
              },
            ],
            power:
              "The campaign is now an unlock vehicle. Move to another anime hub whenever a pack or Challenge there offers a better return than replaying DM duels.",
          },
          {
            story: "GX 1–12: The Next King of Games → Magna Chum Laude",
            summary:
              "Unlock the GX packs while deciding whether Cyber Dragon or HERO is worth building.",
            objectives: [
              "Clear the opening through Formula for Success, Doomsday Duel, Field of Screams, Duel Distractions, A Reason to Win, Amnael’s Endgame, Rise of the Sacred Beasts, and Magna Chum Laude.",
              "Unlock Alexis, Bastion, Chazz, Syrus, Jesse, and Jaden packs in sequence. Buy Solemn/Forbidden staples and Effect Veiler/Infinite Impermanence support before theme cards you cannot use.",
              "Use a generic fast User Deck for unlocking unless you have a real Cyber Dragon or HERO engine.",
            ],
            sideQuests: [
              {
                name: "GX pack route",
                start: "Clear the scenario listed for each pack.",
                finish: "Alexis after scenario 1, Bastion after 3, Chazz after 5, Syrus after 7, Jesse after 9, and Jaden after 12.",
                reward: "Solemn/Forbidden staples, Cyber Dragon, Neos",
              },
              {
                name: "Syrus/Cyber Dragon and Jaden/HERO decisions",
                start: "Syrus pack for Cyber Dragon Infinity; Jaden pack for Neos.",
                finish: "Build only if you have Fusion support for HERO; Cyber Dragon is the simpler splashable option.",
                reward: "Midgame deck options",
              },
            ],
            power:
              "Do not build a HERO deck around Neos alone. A fast generic deck plus staple interaction is stronger than an unsupported anime theme.",
          },
          {
            story: "GX 13–32: The Graduation Match → The Legendary Duelist",
            summary:
              "Finish GX with a consistent User Deck and use the difficult Jaden encounters as deck checks.",
            objectives: [
              "Clear The Graduation Match through Primal Instinct, Head in the Clouds, A Snake in the Grass, and A Dimensional Duel.",
              "For Marcel and Jesse, use a fast User Deck and keep interaction for their key turns. Macro Cosmos against Future Fusion is a testable tactical option, not a guaranteed lock.",
              "Clear Return of the Supreme King, Darkness Returns, and The Legendary Duelist, then complete reverse appearances for targeted Challenges.",
            ],
            sideQuests: [
              {
                name: "Marcel/Jesse Challenge and reverse checks",
                start: "After the normal encounters and all required reverse appearances.",
                finish: "Use fast decks; do not repeatedly play weak Story Deck openings for no new reward.",
                reward: "GX Challenge/card completion",
              },
            ],
            power:
              "GX is a source of staples and a Cyber Dragon/HERO branch, not a reason to abandon a working User Deck mid-campaign.",
          },
          {
            story: "5D’s 1–15: Ready, Set, Duel → A Score to Settle",
            summary:
              "Unlock the Synchro packs and learn the Trudge/Jack reverse-duel traps.",
            objectives: [
              "Clear Ready Set Duel, A Blast from the Past, The Facility, The Lockdown Duel, and The Take Back. Use a User Deck for the awkward Trudge reverse.",
              "Continue through the Fortune Cup, Sayer/Leo/Crow encounters, and A Score to Settle.",
              "Unlock Tetsu after scenario 1, Leo/Luna after 4, Akiza after 6, Jack after 8, Crow after 12, and Yusei after 15.",
            ],
            sideQuests: [
              {
                name: "5D’s pack route",
                start: "Clear each pack’s listed scenario.",
                finish: "Buy Botanical/Rose, Blackwing, Junk Synchron/Stardust, and generic staples as needed.",
                reward: "Synchro deck options",
              },
              {
                name: "Trudge reverse duel",
                start: "Reverse of The Take Back after normal completion.",
                finish: "Use a fast User Deck; decking Yusei out is a documented practical unlock tactic, not a general deckbuilding recommendation.",
                reward: "Reverse completion",
              },
            ],
            power:
              "Build a real Tuner/non-Tuner Level curve before committing to Stardust. Do not put several high-Level bosses into a deck without Summon support.",
          },
          {
            story: "5D’s 16–32: Destiny’s Will → Future Path",
            summary:
              "Finish the campaign and farm Yusei’s Challenge only if its cards help your build.",
            objectives: [
              "Clear Destiny’s Will through Victory or Doom, Fight for the Future, Hope, and Future Path.",
              "Against Yusei’s Scrap-Iron Scarecrow, remove it before committing the Battle Phase.",
              "Complete normal/reverse appearances for the Challenges you actually want.",
            ],
            sideQuests: [
              {
                name: "Yusei/Effect Veiler and Synchro staples",
                start: "Yusei pack after A Score to Settle; Effect Veiler also has Challenge targets.",
                finish: "Buy or farm only the pieces your Synchro build needs.",
                reward: "Effect Veiler, Junk Synchron, Stardust Dragon",
              },
            ],
            power:
              "A coherent Plant, Blackwing, or Junk/Synchron build is easier to pilot than an unstructured ‘Stardust and Dragons’ pile.",
          },
          {
            story: "ZEXAL 1–14: Go with the Flow → A Trio’s Challenge",
            summary:
              "Unlock the Xyz packs and decide between a compact Rank strategy and Mermail/Bujin.",
            objectives: [
              "Clear Go with the Flow through Double Jeopardy, The Dragon Awakens, Cosmic Chaos, Swimming with Sharks, Rockin’ and Rollin’, Duel of Destiny, Sphere of Fear, and A Trio’s Challenge.",
              "Unlock Cathy after scenario 1, Quinton after 4, Kite after 7, Shark after 11, and Yuma after 15.",
              "Use one-card removal rather than narrow answers to a single Number.",
            ],
            sideQuests: [
              {
                name: "ZEXAL pack route",
                start: "Clear each pack’s listed scenario.",
                finish: "Buy Utopia/Silent Honor ARK, Mermail, Bujin, Pot of Desires, and Book of Moon targets as appropriate.",
                reward: "Xyz/Mermail/Bujin options",
              },
            ],
            power:
              "Choose one Xyz Level/Rank or Mermail shell. Do not mix every Number shown in the anime.",
          },
          {
            story: "ZEXAL 15–26: Counter Offensive → Forever ZEXAL",
            summary:
              "Finish the campaign with recovery and interruption rather than a top-heavy boss pile.",
            objectives: [
              "Clear Counter Offensive through Search for Shadows, Barian Vengeance, A Sea of Troubles, A World of Chaos, Clash of the Emperors, The New World, The Battle of Three Worlds, and Forever ZEXAL.",
              "Keep interaction for Don Thousand and Astral’s key turns.",
              "Complete reverse appearances for targeted Challenges after the normal story clears.",
            ],
            sideQuests: [
              {
                name: "Yuma pack / Xyz recovery",
                start: "Clear scenario 15, Counter Offensive.",
                finish: "Buy Utopia, Silent Honor ARK, and Pot of Desires only if they fit the deck.",
                reward: "Xyz toolbox and draw",
              },
            ],
            power:
              "A compact Xyz toolbox with reusable material and recovery is the reliable power route through the late campaign.",
          },
          {
            story: "ARC-V 1–17: Swing Into Action → Turbotainers",
            summary:
              "Unlock the Pendulum/D/D/D/Shay packs and decide whether to build a deliberate engine or stay generic.",
            objectives: [
              "Clear Swing Into Action through The Pendulum Swings Both Ways, Making the Cut, A Dark Reflection, Obelisk Assault, Battlefronts, Fighting for Fun, City ’Scape, Crow’s Crew, A Concerted Effort, and Turbotainers.",
              "Unlock Gong after scenario 1, Zuzu after 6, Shay after 11, and Declan after 15.",
              "If playing Pendulum, use a small deliberate scale/engine rather than every anime mechanic at once.",
            ],
            sideQuests: [
              {
                name: "ARC-V pack route",
                start: "Clear each pack’s listed scenario.",
                finish: "Buy Odd-Eyes/Performapal, D/D/D, Dante, Book of Moon, and Called by the Grave targets as appropriate.",
                reward: "Pendulum/D/D/D/Burning Abyss options",
              },
            ],
            power:
              "A compact Pendulum or D/D/D package is stronger than a four-mechanic tribute deck. Generic Link/Xyz remains a valid unlock route.",
          },
          {
            story: "ARC-V 18–33: Battle Birds → That’s a Wrap!",
            summary:
              "Finish the ARC-V campaign and use Lulu/Yuri for high-value Challenge staples.",
            objectives: [
              "Clear Battle Birds through Chain Game, Friendship Finale, A Vicious Cycle, Rush to Revenge, Rise of the Resistance, Last Laugh, All Duel Hands on Deck, Grip of the Parasite, Family Face Off, Duel Interrupted, Time to Reunite, A Ray of Hope, One Last Duel, and That’s a Wrap!.",
              "Avoid committing every resource before checking interruption, especially on Pendulum turns.",
              "Clear normal/reverse appearances for the Challenges you want.",
            ],
            sideQuests: [
              {
                name: "Yuya pack",
                start: "Clear scenario 21, Friendship Finale.",
                finish: "Buy Odd-Eyes, Performapal, and Book of Moon if they fit the build.",
                reward: "Pendulum core and interaction",
              },
              {
                name: "Ash Blossom / Ghost Ogre / Fur Hire farming",
                start: "Chojiro Tokumatsu, Lulu, or Yuri Duelist Challenges.",
                finish: "Farm while those are the missing staples; Burning Abyss can also be targeted through Kite’s Challenge.",
                reward: "High-value generic staples",
              },
            ],
            power:
              "Use a compact Link/Xyz/Synchro User Deck for the finale if the thematic Pendulum build is inconsistent.",
          },
          {
            story: "VRAINS 1–14: My Name is Playmaker → Tuning Rokkets",
            summary:
              "Unlock the Link-era packs and build a modern deck for the hardest reverse encounters.",
            objectives: [
              "Clear My Name is Playmaker through Under VRAINS, Once Upon a Time, A Bridge Too Far, Gore at War, Link to the Future, The Bounty Hunter, Blue Gal’s Here!, and Tuning Rokkets.",
              "Unlock Playmaker after scenario 1, Blue Angel after 8, and Soulburner after 13. Varis and Ai unlock later.",
              "Use Salamangreat, Sky Striker, Trickstar, Crusadia, or a compact Link/Xyz shell with interaction.",
            ],
            sideQuests: [
              {
                name: "Playmaker/Blue Angel/Soulburner packs",
                start: "Clear scenarios 1, 8, and 13 respectively.",
                finish: "Buy the Link-era core and staples your deck actually uses, including unexpected Shay-pack Sky Striker cards later.",
                reward: "Salamangreat/Sky Striker/Trickstar/Crusadia options",
              },
            ],
            power:
              "This is the best point to modernize the User Deck before the difficult Windy reverse and late VRAINS encounters.",
          },
          {
            story: "VRAINS 15–28: Battle of the Siblings → Separate Ways",
            summary:
              "Finish VRAINS, unlock The Gore DP farm, and complete the remaining Challenges.",
            objectives: [
              "Clear Battle of the Siblings through Anything to Win, A Wish Entrusted, Go Go Roboppi!, Unbreakable Spirit, Ai’s Conundrum, Roboppi’s Dream, Back to the Beginning, and Separate Ways.",
              "For Windy’s reverse, use a fast User Deck rather than a slow Story Deck. Against Bohman and Ai, retain interruption instead of overextending.",
              "Unlock Varis after Anything to Win and Ai after Ai’s Conundrum. Complete The Gore’s appearances to unlock its Duelist Challenge.",
            ],
            sideQuests: [
              {
                name: "Varis and Ai packs",
                start: "Clear scenarios 21 and 25.",
                finish: "Buy Impcantation Chalislime from Varis and other needed cards; Ai completes the VRAINS pack set.",
                reward: "Demise upgrade and late-game cards",
              },
              {
                name: "The Gore DP farm",
                start: "Single Player → Duelist Challenges → VRAINS → The Gore after unlocking it.",
                finish: "If it chooses to go second, surrender immediately for approximately 900 DP. Repeat until remaining packs are bought.",
                reward: "Approximately 900 DP per favorable cycle",
              },
            ],
            power:
              "The Gore is the efficient collection finish. Use quick wins instead when you need three targeted cards per encounter rather than DP.",
          },
          {
            story: "Post-campaign completion",
            summary:
              "There are no conventional timed side quests, so cleanup is about Reverse Duels, Challenges, playsets, and optional formats.",
            objectives: [
              "Check every character’s normal and reverse appearances before assuming a Duelist Challenge is bugged.",
              "Finish useful Challenge-farm targets, then complete pack playsets without wasting DP on packs that are already maxed.",
              "Try Battle Pack Sealed/Draft, local/online play, or optional thematic decks only after the main collection goals are complete.",
            ],
            sideQuests: [
              {
                name: "Duel Master / Duelist Alliance",
                start: "Completion tracking for normal/reverse appearances and Duelist Challenges.",
                finish: "Use the in-game counters and campaign list to identify the remaining character appearances.",
                reward: "Completion achievements/trophies",
              },
              {
                name: "Sealed/Draft Battle Pack",
                start: "Main menu mode selection.",
                finish: "Optional; build from the opened pool with a playable curve, removal, and real win conditions.",
                reward: "Separate limited-format play",
              },
            ],
            power:
              "At this point the efficient route is targeted Challenge farming, not another full campaign replay. Era decks and optional formats are for variety, not required power.",
          },
        ],
      },
      {
        type: "table",
        title: "Missable timeline: what is and is not time-limited",
        columns: ["Content", "Availability", "What to do instead of worrying"],
        rows: [
          [
            "Campaign scenarios",
            "Replayable after completion; no timed story branches permanently remove a duel.",
            "Return to any scenario for completion or farming.",
          ],
          [
            "Character card packs",
            "Remain unlocked through their scenario requirements; there is no expiry.",
            "Unlock them when convenient and buy before the pack reaches full playsets.",
          ],
          [
            "Story Deck versus User Deck",
            "Not a branching reward choice.",
            "Use Story Decks for the intended anime challenge and User Decks for efficient unlocks.",
          ],
          [
            "Losing a duel",
            "Does not lock the scenario or card.",
            "You still receive DP and generally one card; retry or farm another opponent.",
          ],
          [
            "Duelist Challenges and avatars",
            "Locked until all normal and reverse appearances are complete, not time-limited.",
            "Check the reverse encounters before treating a lock as a bug.",
          ],
          [
            "The Gore’s surrender setup",
            "Depends on rock-paper-scissors and its choice to go second; this is RNG, not a missable quest.",
            "Repeat the cycle or use another farm if the setup does not occur.",
          ],
        ],
      },
      {
        type: "links",
        title: "Integrated-route references",
        items: [
          {
            label: "Yugipedia — Complete campaign order",
            url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Campaign",
          },
          {
            label: "ChapterCheats — Pack unlock table",
            url: "https://www.chaptercheats.com/cheat/xboxone/466607/yugioh-legacy-of-the-duelist-link-evolution/unlocks/87883",
          },
          {
            label: "Link Evolution Pro — Challenge card locations",
            url: "https://www.linkevolutionpro.com/challenge-mode-guide",
          },
          {
            label: "TheGamer — Difficult campaign duels",
            url: "https://www.thegamer.com/yugioh-legacy-of-the-duelist-link-evolution-campaign-challenging-duels-ranked/",
          },
        ],
      },
    ],
  },
];

const ygoFullRoute = yuGiOhIntegratedBase[0];
const ygoItinerary = ygoFullRoute.blocks.find(
  (block): block is Extract<GuideBlock, { type: "itinerary" }> =>
    block.type === "itinerary",
);
const ygoMissableTimeline = ygoFullRoute.blocks.find(
  (block) =>
    block.type === "table" &&
    block.title?.startsWith("Missable timeline") === true,
);
const ygoIntegratedLinks = ygoFullRoute.blocks.find(
  (block) => block.type === "links",
);

if (!ygoItinerary || !ygoMissableTimeline) {
  throw new Error("The integrated Yu-Gi-Oh! route is incomplete.");
}

const ygoItineraryBlock = ygoItinerary;
function makeCampaignSection(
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
        ...ygoItineraryBlock,
        type: "itinerary" as const,
        id: `${id}-itinerary`,
        title: `${title} — campaign and collection`,
        stages: stageIndexes.map((index) => ygoItineraryBlock.stages[index]),
      },
      {
        type: "table",
        title: "Notable cards and encounters",
        columns: ["Find", "Where / how to get it", "Why it matters"],
        rows: notes,
      },
    ],
  };
}

export const yuGiOhIntegratedSections: GuideSection[] = [
  {
    ...ygoFullRoute,
    navLabel: "Full route",
    kicker: "Complete integrated route",
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Two ways to use the same walkthrough",
        body: "Read this page straight through for the complete campaign and collection route, or use the individual anime sections below. Both formats contain the same scenario ranges, pack unlocks, deck upgrades, and Challenge/reverse-duel timing.",
      },
      ...ygoFullRoute.blocks,
    ],
  },
  makeCampaignSection(
    "ygo-dm-integrated",
    "Duel Monsters",
    "Campaign I · 32 scenarios",
    "Duel Monsters: build the first OTK deck",
    "Unlock the DM packs, assemble Demise or Blue-Eyes, and use Pegasus/Valon/Yami Yugi as deck checks.",
    [0, 1, 2, 3, 4],
    [
      [
        "Grandpa Muto pack",
        "Clear The Heart of the Cards",
        "Megamorph and the early Ritual support",
      ],
      [
        "Joey Wheeler pack",
        "Clear PaniK Attack",
        "Advanced Ritual Art, Demise, Manju, and Impcantation pieces",
      ],
      [
        "Seto Kaiba pack",
        "Clear A Duel of Tears",
        "Blue-Eyes White Dragon, Silver’s Cry, Mirror Force, and the Chaos MAX route",
      ],
      [
        "Yugi pack",
        "Clear Duel Identity",
        "Monster Reborn, Mystical Space Typhoon, and Dark Magician support",
      ],
      [
        "Pegasus, Valon, and Yami Yugi",
        "Scenarios 16, 29, and 32",
        "Key difficulty checks; use Book of Moon/backrow removal and a fast User Deck",
      ],
    ],
  ),
  makeCampaignSection(
    "ygo-gx-integrated",
    "GX",
    "Campaign II · 32 scenarios",
    "GX: Cyber Dragon, HERO, and the hard Jaden duels",
    "Unlock the GX packs while deciding whether Cyber Dragon or HERO deserves your DP.",
    [5, 6],
    [
      [
        "Syrus Truesdale pack",
        "Clear Field of Screams",
        "Cyber Dragon and Cyber Dragon Infinity",
      ],
      [
        "Jaden Yuki pack",
        "Clear Magna Chum Laude",
        "Elemental HERO Neos; build only with real Fusion support",
      ],
      [
        "Alexis Rhodes pack",
        "Clear The Next King of Games",
        "Solemn and Forbidden staples",
      ],
      [
        "Bastion Misawa pack",
        "Clear The Shadow Duelist",
        "Macro Cosmos, Infinite Impermanence, and other interaction",
      ],
      [
        "Marcel, Jesse, and Yubel",
        "Scenarios 28, 29, and 30",
        "Hard late-GX checks; use a fast User Deck and generic removal",
      ],
    ],
  ),
  makeCampaignSection(
    "ygo-5ds-integrated",
    "5D’s",
    "Campaign III · 32 scenarios",
    "5D’s: build a real Synchro curve",
    "Unlock the Synchro packs, handle the Trudge reverse duel, and answer Yusei’s Scrap-Iron Scarecrow.",
    [7, 8],
    [
      [
        "Akiza Izinski pack",
        "Clear Welcome to the Fortune Cup",
        "Botanical Lion and Rose Lover",
      ],
      [
        "Crow pack",
        "Clear Digging Deeper",
        "Blackwing Sirocco and Bora",
      ],
      [
        "Yusei Fudo pack",
        "Clear A Score to Settle",
        "Junk Synchron, Stardust Dragon, and Effect Veiler",
      ],
      [
        "Trudge reverse duel",
        "Reverse of The Take Back",
        "A documented awkward unlock; a User Deck or deck-out tactic is practical",
      ],
      [
        "Scrap-Iron Scarecrow",
        "Yusei encounters",
        "Remove it before committing the Battle Phase",
      ],
    ],
  ),
  makeCampaignSection(
    "ygo-zexal-integrated",
    "ZEXAL",
    "Campaign IV · 26 scenarios",
    "ZEXAL: Xyz, Mermail, and Bujin",
    "Unlock the Xyz packs and choose one coherent engine instead of mixing every Number.",
    [9, 10],
    [
      [
        "Cathy Katherine pack",
        "Clear Go with the Flow",
        "Bujin Yamato and Arasuda",
      ],
      [
        "Shark pack",
        "Clear Rockin’ and Rollin’",
        "Mermail Abyssteus and Abysslinde",
      ],
      [
        "Yuma Tsukumo pack",
        "Clear Counter Offensive",
        "Number 39: Utopia, Number 101: Silent Honor ARK, and Pot of Desires",
      ],
      [
        "Don Thousand and Astral",
        "Scenarios 24 and 26",
        "Late-campaign checks on Xyz material, recovery, and interruption",
      ],
    ],
  ),
  makeCampaignSection(
    "ygo-arcv-integrated",
    "ARC-V",
    "Campaign V · 33 scenarios",
    "ARC-V: Pendulum, D/D/D, and Challenge staples",
    "Unlock the Pendulum packs and farm Ash Blossom/Ghost Ogre/Fur Hire from the right Challenges.",
    [11, 12],
    [
      [
        "Yuya Sakaki pack",
        "Clear Friendship Finale",
        "Odd-Eyes, Performapal, and Book of Moon",
      ],
      [
        "Declan Akaba pack",
        "Clear Crow’s Crew",
        "D/D/D Wave High King Caesar, Flame High King Genghis, and Called by the Grave",
      ],
      [
        "Shay pack",
        "Clear Obelisk Assault",
        "Dante plus the verified Sky Striker core",
      ],
      [
        "Lulu/Yuri Challenges",
        "Complete their normal and reverse appearances",
        "Ash Blossom, Ghost Ogre, and Fur Hire targets",
      ],
      [
        "Z-ARC and Declan",
        "Scenarios 31 and 32",
        "Final ARC-V checks; avoid overextending into interruption",
      ],
    ],
  ),
  makeCampaignSection(
    "ygo-vrains-integrated",
    "VRAINS",
    "Campaign VI · 28 scenarios",
    "VRAINS: Link-era decks and The Gore farm",
    "Modernize the User Deck, clear the difficult Windy reverse, and finish the collection with The Gore.",
    [13, 14],
    [
      [
        "Playmaker pack",
        "Clear My Name is Playmaker",
        "Linkuriboh, Knightmare, Trickstar, Crusadia, and Altergeist support",
      ],
      [
        "Blue Angel pack",
        "Clear Once Upon a Time",
        "Trickstar Divaridis, Marincess, Lightning Storm, and Pot of Extravagance",
      ],
      [
        "Soulburner pack",
        "Clear Blue Gal’s Here!",
        "Salamangreat Balelynx, Sunlight Wolf, Rage, and Almiraj",
      ],
      [
        "Varis and Ai packs",
        "Clear Anything to Win and Ai’s Conundrum",
        "Impcantation Chalislime and the final VRAINS pack set",
      ],
      [
        "The Gore Duelist Challenge",
        "Complete The Gore’s normal and reverse appearances",
        "Approximately 900 DP when it chooses to go second; the late-game collection farm",
      ],
    ],
  ),
  {
    id: "ygo-missables",
    navLabel: "Availability notes",
    kicker: "Reference",
    title: "What is and is not time-limited",
    summary:
      "Link Evolution has no conventional timed story branches. This table separates replayable content from RNG and completion requirements.",
    icon: "flag",
    blocks: [
      ygoMissableTimeline,
      ...(ygoIntegratedLinks ? [ygoIntegratedLinks] : []),
    ],
  },
];