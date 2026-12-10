import type {
  GuideBlock,
  GuideSection,
  SideQuestWalkthrough,
} from "../types";
import {
  makeOptionalDirectoryLinks,
  makeOptionalGuideSection,
  withOptionalSectionLinks,
  type OptionalContentSpec,
} from "./optional-content";

const ygoGamePath = "/game/yugioh-legacy-link-evolution";
const ygoFullRouteId = "ygo-integrated-route";

interface PackCardConfig {
  name: string;
  hub: string;
  scenarioNumber: number;
  scenarioTitle: string;
  priority: string;
  deckUse: string;
  grandpa?: boolean;
}

function makePackCard({
  name,
  hub,
  scenarioNumber,
  scenarioTitle,
  priority,
  deckUse,
  grandpa = false,
}: PackCardConfig): SideQuestWalkthrough {
  const cost = grandpa ? "200" : "400";
  return {
    name,
    start: `Clear ${hub} scenario ${scenarioNumber}, “${scenarioTitle}”. The pack then becomes available in the Card Shop and is not timed.`,
    finish: `Stop when your current deck has the useful copies it needs: ${priority}. Do not complete every playset during the campaign.`,
    reward: priority,
    steps: [
      `Clear ${hub} scenario ${scenarioNumber}, “${scenarioTitle}”. Confirm the scenario clear in the Campaign menu before looking for the pack.`,
      `Open the Card Shop from the main menu, find the ${hub} pack group, and select the ${name}. The listed price is ${cost} DP.`,
      `Confirm that the scenario unlock is registered. This character pack has no separate Duelist Challenge unlock requirement.`,
      `Spend DP on this pack before lower-priority packs only until you pull these priorities: ${priority}. Packs are random, so these are targets to pull rather than cards bought directly.`,
      `Add the useful pulls to your current deck: ${deckUse}. Leave the shop when those needs are covered or when the next story pack offers a bigger improvement.`,
    ],
    choices: [
      {
        label: "Story-only",
        result:
          "Record the unlock and keep playing. Return during collection cleanup if this pack has a card your deck needs.",
      },
      {
        label: "Take the collection break",
        result: `Open this pack until the priority targets are covered, then return to the story instead of chasing every rare.`,
      },
    ],
    tips: [
      "The dedicated Card Shop reference lists eight cards in a normal pack, while an older guide says ten. Treat the count shown by your patched installation as authoritative.",
      "Normal character packs cost 400 DP. Grandpa Muto is the 200-DP exception. The game stores up to three copies, and a completed pack eventually becomes unavailable.",
    ],
  };
}

interface ChallengeCardConfig {
  name: string;
  hub: string;
  normalAppearances: string;
  reverseAppearances: string;
  target: string;
  deckUse: string;
  stop: string;
  tactic?: string;
  reward?: string;
}

function makeChallengeCard({
  name,
  hub,
  normalAppearances,
  reverseAppearances,
  target,
  deckUse,
  stop,
  tactic = "Use your fastest consistent User Deck rather than repeating a weak Story Deck opening.",
  reward,
}: ChallengeCardConfig): SideQuestWalkthrough {
  return {
    name: `${name} Duelist Challenge`,
    start: `Normal appearances: ${normalAppearances} Reverse appearances: ${reverseAppearances}`,
    finish: stop,
    reward: reward ?? target,
    steps: [
      `Complete these normal campaign appearances for ${name}: ${normalAppearances}`,
      `Complete the matching reverse appearances: ${reverseAppearances} Do not assume that the final story duel alone unlocks the Challenge.`,
      `Open Single Player → Duelist Challenges → ${hub} → ${name}. Confirm that the portrait is unlocked and review its displayed card pool before farming.`,
      `${tactic} Win quickly when you need card rewards, and do not use a Story Deck unless you specifically want the intended anime challenge.`,
      `Target cards or reward: ${target} Deckbuilding purpose: ${deckUse}`,
      `Stop farming when ${stop}`,
    ],
    choices: [
      {
        label: "Need specific cards",
        result:
          "Favor quick wins. A win generally awards three cards, while a loss or surrender generally awards one.",
      },
      {
        label: "Need raw DP",
        result:
          "Compare the time and reward of a surrender with a fast win. Only The Gore has the specially documented surrender loop in this route.",
      },
    ],
    tips: [
      "If the Challenge remains locked, recheck every normal and reverse appearance before treating it as a bug.",
      "Drop rates and universal DP-per-hour figures are not verified here. Use the in-game reward display and your own clear speed to decide whether the farm is worthwhile.",
    ],
  };
}

const ygoItineraryBlock: Extract<GuideBlock, { type: "itinerary" }> = {
  type: "itinerary",
  id: "ygo-main-itinerary",
  title: "Duel Monsters through VRAINS — story first",
  stages: [
    {
      story: "Duel Monsters 1–3: The Duelist Kingdom → The Ultimate Great Moth",
      summary:
        "Begin with the Fusion Structure Deck and the two cheapest early collection stops. This is the first short “take a break” point for Megamorph and Ritual tribute support.",
      objectives: [
        "Clear scenario 1, The Duelist Kingdom. Use the Fusion Structure Deck as a bridge, and keep the main deck close to 40 cards so the early engine draws consistently.",
        "Clear scenario 2, The Heart of the Cards. This unlocks Grandpa Muto’s 200-DP pack.",
        "Open Grandpa Muto’s pack for Megamorph and generic removal such as Raigeki or Dark Hole before spending DP on later themes.",
        "Clear scenario 3, The Ultimate Great Moth. This unlocks Mai Valentine’s pack.",
        "Use Mai’s pack to find Doom Dozer and transitional tribute bodies such as Giant Flea or Girochin Kuwagata.",
        "Return to the campaign with a deck that can Tribute Summon or begin a Ritual plan. Do not buy every early pack evenly.",
      ],
      detour: {
        title: "Take a break — build the first OTK foundation",
        when: "Immediately after scenario 3, before continuing to The Harpie Lady. The two required scenarios are already clear, so both packs can be opened now.",
        why: "Megamorph creates the early one-turn-kill finisher, while Mai supplies bodies and interaction that make the next duels faster.",
        returnWhen: "You have Megamorph, a useful Doom Dozer or other large finisher, and enough low-Level monsters to support Ritual or Tribute plays. Leave unrelated rares for later.",
      },
      sideQuests: [
        makePackCard({
          name: "Grandpa Muto pack",
          hub: "Duel Monsters",
          scenarioNumber: 2,
          scenarioTitle: "The Heart of the Cards",
          priority: "Megamorph, with one Raigeki, Dark Hole, or a single Exodia piece only if they fit your current plan",
          deckUse: "Megamorph turns a large monster into a one-turn finisher after a Life Point swing, while Raigeki and Dark Hole answer established boards.",
          grandpa: true,
        }),
        makePackCard({
          name: "Mai Valentine pack",
          hub: "Duel Monsters",
          scenarioNumber: 3,
          scenarioTitle: "The Ultimate Great Moth",
          priority: "Doom Dozer, Giant Flea, Girochin Kuwagata, and useful generic interaction such as one Upstart Goblin, Cosmic Cyclone, or Torrential Tribute",
          deckUse: "Doom Dozer is a finisher that can be loaded into the Graveyard by Silver’s Cry later, while the smaller monsters provide Tribute or Ritual material and the spells answer backrows.",
        }),
      ],
      power:
        "The Fusion Structure Deck remains the bridge. Spend the first DP on a coherent Demise/Blue-Eyes plan rather than six unrelated anime themes.",
    },
    {
      story: "Duel Monsters 4–8: The Harpie Lady → PaniK Attack",
      summary:
        "Unlock Bakura and Joey, then assemble the Ritual engine before the next difficulty increase.",
      objectives: [
        "Clear scenario 4, The Harpie Lady, without spending resources on optional theme cards that do not improve the current deck.",
        "Clear scenario 5, Attack from the Deep, to unlock Bakura’s pack.",
        "Open Bakura’s pack for Great Maju Garzett. Pot of Greed is Forbidden in online play; use Macro Cosmos or Pot of Duality only when their restrictions fit the build.",
        "Clear scenario 6, The Dinosaur Duelist, and scenario 7, Evil Spirit of the Ring.",
        "Clear scenario 8, PaniK Attack, to unlock Joey Wheeler’s pack.",
        "Prioritize Advanced Ritual Art, Demise, Contract with the Abyss, Manju of the Ten Thousand Hands, and Impcantation Candoll or Talismandra from Joey’s pack.",
        "Begin recording normal and reverse appearances for characters whose Challenges you want later. Do not assume one story clear is enough.",
      ],
      detour: {
        title: "Take a break — assemble the Ritual engine",
        when: "After PaniK Attack, once Bakura and Joey are both unlocked and before entering Arena of Lost Souls.",
        why: "The Ritual cards are the first real deck-consistency breakpoint and make both story clears and future farming substantially faster.",
        returnWhen: "Your deck can find or draw its Ritual pieces often enough to Summon Demise. If it cannot, adjust the Level and monster count rather than adding more unsearchable bosses.",
      },
      sideQuests: [
        makePackCard({
          name: "Bakura pack",
          hub: "Duel Monsters",
          scenarioNumber: 5,
          scenarioTitle: "Attack from the Deep",
          priority: "Great Maju Garzett, with Macro Cosmos or Pot of Duality only for a compatible build",
          deckUse: "Great Maju Garzett supplies a large body for the early OTK, and Macro Cosmos offers a build-around option rather than a universal staple. Pot of Greed is Forbidden in online play.",
        }),
        makePackCard({
          name: "Joey Wheeler pack",
          hub: "Duel Monsters",
          scenarioNumber: 8,
          scenarioTitle: "PaniK Attack",
          priority: "Advanced Ritual Art, Demise, King of Armageddon, Contract with the Abyss, Manju of the Ten Thousand Hands, and Impcantation Candoll or Talismandra",
          deckUse: "These cards locate or perform the Ritual Summon, destroy cards through Demise, and give the deck a repeatable opening instead of relying on random large monsters.",
        }),
      ],
      power:
        "This is the first genuine collection breakpoint. A functional Ritual opening is worth more than a partial collection of every early pack.",
    },
    {
      story: "Duel Monsters 9–16: Arena of Lost Souls → The Match of the Millennium",
      summary:
        "Finish the Demise shell, establish the Blue-Eyes alternative, and take the Challenge break after Pegasus.",
      objectives: [
        "Clear scenario 9, Arena of Lost Souls. Use First of the Dragons against Bonz if available, while respecting Raigeki and Dark Hole.",
        "Clear scenario 10, The Face Off, and scenario 11, A Duel of Tears. The latter unlocks Seto Kaiba’s pack.",
        "Open Kaiba’s pack for Blue-Eyes White Dragon, Silver’s Cry, and Mirror Force. Blue-Eyes Chaos MAX Dragon is the straightforward midgame alternative.",
        "Clear scenario 12, Champion vs. Creator, and scenario 13, Duel Identity. Duel Identity unlocks the Yugi pack.",
        "Buy the one allowed Monster Reborn and Mystical Space Typhoon from Yugi’s pack before investing in an unsupported Dark Magician theme.",
        "Clear scenario 14, Keith’s Machinations, scenario 15, Best Friends, Best Duelists, and scenario 16, The Match of the Millennium.",
        "Against Pegasus, remove Relinquished with Book of Moon or another non-destruction answer when possible. Clear backrows before committing the whole combo.",
        "Complete the Demise sequence: Summon it with Advanced Ritual Art, load Doom Dozer or Blue-Eyes with Silver’s Cry, and use Megamorph for lethal damage.",
      ],
      detour: {
        title: "Take a break — turn the shell into a one-turn win",
        when: "Open each pack at its scenario breakpoint, then take the full optional break after Pegasus in scenario 16. This is also the point to finish the available Bonz, Kaiba, and Pegasus appearances.",
        why: "A repeatable OTK shortens every later campaign encounter and every targeted card farm. The Challenges can cover pack RNG for Ritual and Blue-Eyes pieces.",
        returnWhen: "The Demise or Blue-Eyes plan wins quickly and consistently. Do not keep buying packs for unrelated boss monsters.",
      },
      sideQuests: [
        makePackCard({
          name: "Seto Kaiba pack",
          hub: "Duel Monsters",
          scenarioNumber: 11,
          scenarioTitle: "A Duel of Tears",
          priority: "Blue-Eyes White Dragon, Silver’s Cry, Mirror Force, and the Blue-Eyes Chaos MAX Dragon upgrade path",
          deckUse: "Silver’s Cry loads a large finisher for the Megamorph OTK, Mirror Force protects the combo, and Chaos MAX gives the deck a direct midgame attacker.",
        }),
        makePackCard({
          name: "Yugi pack",
          hub: "Duel Monsters",
          scenarioNumber: 13,
          scenarioTitle: "Duel Identity",
          priority: "Monster Reborn and Mystical Space Typhoon, followed by Dark Magician support only for a committed thematic build",
          deckUse: "Monster Reborn restores a key Ritual or boss monster, while Mystical Space Typhoon removes backrow before a combo or Battle Phase.",
        }),
        makeChallengeCard({
          name: "Bonz",
          hub: "Duel Monsters",
          normalAppearances: "DM scenario 9, Arena of Lost Souls.",
          reverseAppearances: "The reverse appearance of Arena of Lost Souls.",
          target: "Ritual support for the Demise plan, with the exact displayed pool checked before farming.",
          deckUse: "Additional Ritual pieces improve the opening and reduce dependence on Joey pack RNG.",
          stop: "the Ritual deck has the copies it needs or another Challenge offers a better return.",
          tactic: "Use the Fusion Structure Deck or the new Ritual build and end the duel before a long attrition game develops.",
        }),
        makeChallengeCard({
          name: "Seto Kaiba",
          hub: "Duel Monsters",
          normalAppearances: "DM scenarios 2, 10, 12, 24, 25, and 28.",
          reverseAppearances: "Every corresponding Kaiba reverse appearance shown in the Reverse Duel menu.",
          target: "Blue-Eyes White Dragon and Silver’s Cry are the documented high-value targets.",
          deckUse: "Blue-Eyes supplies a large finisher and Silver’s Cry enables the Megamorph one-turn kill.",
          stop: "the Blue-Eyes plan has its required copies or pack opening becomes the faster route.",
        }),
        makeChallengeCard({
          name: "Maximillion Pegasus",
          hub: "Duel Monsters",
          normalAppearances: "DM scenarios 12 and 16, plus GX scenario 17, Duel for Hire.",
          reverseAppearances: "Every corresponding Pegasus reverse appearance, including the GX encounter once it is available.",
          target: "No specific Pegasus Challenge card target is verified in the reviewed route references. Use the in-game reward list to decide whether any displayed card helps your deck.",
          deckUse: "The reliable value is Challenge, avatar, and completion progress rather than blind farming.",
          stop: "the Challenge and desired completion credit are unlocked and the displayed rewards do not improve your deck.",
          tactic: "Keep removal for Relinquished and avoid committing every card before checking how the absorbed monster will be used.",
        }),
      ],
      power:
        "This is the main early power detour. Demise is the fast unlock tool, while Blue-Eyes Chaos MAX is the simpler alternative for players who prefer Kaiba’s plan.",
    },
    {
      story: "Duel Monsters 17–32: The Mystery Duelist → The Final Duel",
      summary:
        "Finish Duel Monsters, answer Valon and Yami Yugi, and clean up only the Challenges that provide useful cards or completion credit.",
      objectives: [
        "Clear scenarios 17 through 26, including the Battle City encounters and The Final Face Off. Keep one-card removal available for the late bosses.",
        "Clear scenario 27, A New Evil, and scenario 28, Deja Duel.",
        "Clear scenario 29, Fighting for a Friend. Against Valon, do not allow several turns of boosted-monster setup and save removal for the large threat.",
        "Clear scenario 30, Grappling with a Guardian, and scenario 31, A Duel with Dartz!.",
        "Clear scenario 32, The Final Duel, with your most consistent User Deck. Retain interaction for Yami Yugi’s key turn instead of spending the whole hand on one board.",
        "After the normal finale, complete the reverse appearances needed for the Challenges you actually want.",
        "Use Valon’s Challenge for Ghost Ogre & Snow Rabbit when it is a bottleneck, then leave DM rather than replaying every duel for low-value cards.",
      ],
      detour: {
        title: "Take a break — targeted DM Challenges and reverse cleanup",
        when: "After The Final Duel, before moving permanently to another anime hub. Valon can be handled immediately after scenario 29 if Ghost Ogre is urgent.",
        why: "Normal and reverse completion unlocks Challenges and avatars, while Valon provides a documented source of high-value interruption.",
        returnWhen: "Your desired DM Challenges are unlocked and your useful targets are covered. Move to another hub when its packs offer better returns.",
      },
      sideQuests: [
        makeChallengeCard({
          name: "Valon",
          hub: "Duel Monsters",
          normalAppearances: "DM scenario 29, Fighting for a Friend.",
          reverseAppearances: "The reverse appearance of Fighting for a Friend.",
          target: "Ghost Ogre & Snow Rabbit.",
          deckUse: "Ghost Ogre supplies generic destruction-based interruption for nearly any deck.",
          stop: "you own the desired Ghost Ogre copies or the next pack offers a higher-priority improvement.",
          tactic: "Race Valon with a fast Demise or Chaos MAX plan and keep removal for the boosted monster.",
        }),
        makeChallengeCard({
          name: "Yami Yugi",
          hub: "Duel Monsters",
          normalAppearances: "Every Yami Yugi appearance in Duel Monsters, plus GX scenario 32, The Legendary Duelist. Use the Campaign menu as the authoritative full appearance checklist.",
          reverseAppearances: "Every corresponding reverse appearance, including The Final Duel and The Legendary Duelist. Clearing scenario 32 normally is not sufficient by itself.",
          target: "No specific Yami Yugi Challenge card target is verified in the reviewed references. Check the displayed pool before spending time here.",
          deckUse: "The dependable reward is Challenge and completion progress rather than a verified chase card.",
          stop: "the Challenge, avatar, or completion objective is satisfied and no displayed reward improves your current deck.",
          tactic: "Use the strongest consistent User Deck and preserve interruption for the opponent’s boss turn.",
        }),
        {
          name: "DM Challenge and avatar cleanup",
          start: "After DM scenario 32, with the Campaign and Reverse Duel menus available for replay.",
          finish: "Stop after the targeted Challenges, avatars, and Deck Recipe cards are complete. Full pack playsets can wait until the late game.",
          reward: "Duelist Challenges, avatars, and Deck Recipe progress",
          steps: [
            "Open the Campaign menu and identify characters whose normal scenario appearances are still incomplete.",
            "Open Reverse Duels and clear the matching reverse appearances for each character you want to unlock.",
            "Enter Single Player → Duelist Challenges → Duel Monsters and confirm which portraits have opened.",
            "Review each unlocked Challenge’s displayed card pool and farm only cards that improve the current deck or a planned recipe.",
            "Return to the campaign once the targeted cleanup is finished. Do not replay the entire 32-scenario list without a specific unlock or reward.",
          ],
          tips: [
            "No conventional timed DM side quest or permanent story branch is documented. Replays are safe, so targeted cleanup is better than trying to do everything at once.",
          ],
        },
      ],
      power:
        "The campaign is now an unlock vehicle. Move hubs whenever another pack or Challenge gives a better return than another DM replay.",
    },
    {
      story: "GX 1–12: The Next King of Games → Magna Chum Laude",
      summary:
        "Unlock all six GX character packs at their exact scenario breakpoints and decide whether Cyber Dragon or HERO deserves your DP.",
      objectives: [
        "Clear scenario 1, The Next King of Games, to unlock Alexis Rhodes’s pack.",
        "Clear scenario 2, A Duel in Love, and scenario 3, The Shadow Duelist, to unlock Bastion Misawa’s pack.",
        "Clear scenario 4, For the Sake of Syrus, and scenario 5, Formula for Success, to unlock Chazz Princeton’s pack.",
        "Clear scenario 6, Doomsday Duel, and scenario 7, Field of Screams, to unlock Syrus Truesdale’s pack.",
        "Clear scenario 8, Duel Distractions, and scenario 9, A Reason to Win, to unlock Jesse Anderson’s pack.",
        "Clear scenario 10, Amnael’s Endgame, scenario 11, Rise of the Sacred Beasts, and scenario 12, Magna Chum Laude, to unlock Jaden Yuki’s pack.",
        "Buy Solemn and Forbidden interaction from Alexis and Infinite Impermanence or Macro Cosmos from Bastion before lower-impact theme cards.",
        "Build Cyber Dragon only when its pieces form a coherent Machine plan. Build HERO only with real Fusion support, not around Elemental HERO Neos alone.",
      ],
      detour: {
        title: "Take a break — staples first, anime theme second",
        when: "Open each pack immediately after its listed scenario, then take the full deckbuilding break after Magna Chum Laude.",
        why: "Alexis and Bastion improve almost any deck, while Syrus and Jaden are worthwhile only when the rest of their engines are present.",
        returnWhen: "Your generic interaction is upgraded and you have made a deliberate Cyber Dragon, HERO, or stay-generic decision. Do not buy all six themes just because they are unlocked.",
      },
      sideQuests: [
        makePackCard({
          name: "Alexis Rhodes pack",
          hub: "GX",
          scenarioNumber: 1,
          scenarioTitle: "The Next King of Games",
          priority: "Solemn Judgment, Solemn Warning, Solemn Strike, Forbidden Chalice, and Forbidden Lance",
          deckUse: "These cards provide negation, protection, and flexible interaction that fit a fast User Deck without requiring an anime-themed engine.",
        }),
        makePackCard({
          name: "Bastion Misawa pack",
          hub: "GX",
          scenarioNumber: 3,
          scenarioTitle: "The Shadow Duelist",
          priority: "Infinite Impermanence and Macro Cosmos, plus other interaction that fits your deck",
          deckUse: "Infinite Impermanence is flexible monster interruption, while Macro Cosmos is a build-around side or main-deck choice rather than an automatic include.",
        }),
        makePackCard({
          name: "Chazz Princeton pack",
          hub: "GX",
          scenarioNumber: 5,
          scenarioTitle: "Formula for Success",
          priority: "Only the Ojama, Arcana Force, LV, Phantom Beast, Prank-Kids, Simorgh, Shinobird, Spirit, or Union pieces that support a deck you are actually building",
          deckUse: "A focused archetype package can replace weak transitional cards, but no single Chazz chase card is verified as a universal upgrade in the reviewed route references.",
        }),
        makePackCard({
          name: "Syrus Truesdale pack",
          hub: "GX",
          scenarioNumber: 7,
          scenarioTitle: "Field of Screams",
          priority: "Cyber Dragon and Cyber Dragon Infinity, with Cloudian, Vehicroid, or other support only for a compatible build",
          deckUse: "Cyber Dragon gives the deck a simple Machine threat and Infinity supplies a Fusion follow-up without requiring a large HERO package.",
        }),
        makePackCard({
          name: "Jesse Anderson pack",
          hub: "GX",
          scenarioNumber: 9,
          scenarioTitle: "A Reason to Win",
          priority: "Only the Crystal Beast, Shaddoll, Lightray, Barrier Statue, Charmer, Koa’ki Meiru, or other pieces that complete a deliberate deck plan",
          deckUse: "A coherent theme can improve a specialized deck, but this is not a mandatory stop for a generic Demise or Cyber Dragon list.",
        }),
        makePackCard({
          name: "Jaden Yuki pack",
          hub: "GX",
          scenarioNumber: 12,
          scenarioTitle: "Magna Chum Laude",
          priority: "Elemental HERO Neos and HERO or Neo-Spacian support only when you already own the required Fusion engine",
          deckUse: "Neos becomes a real boss only in a deck that can Summon it reliably. Otherwise save the DP for generic interaction or Cyber Dragon.",
        }),
      ],
      power:
        "A generic fast deck with interaction remains stronger than an unsupported HERO theme. Cyber Dragon is the simpler GX branch.",
    },
    {
      story: "GX 13–32: The Graduation Match → The Legendary Duelist",
      summary:
        "Finish GX with a consistent User Deck, then clear the named reverse targets without repeatedly suffering weak Story Deck openings.",
      objectives: [
        "Clear scenario 13, The Graduation Match, through scenario 17, Duel for Hire. Pegasus now has another normal appearance for his Challenge requirements.",
        "Clear scenario 18, Heart of Ice, scenario 19, Tough Love, scenario 20, The Hand of Justice, and scenario 21, Future Changes.",
        "Clear scenario 22, A Jewel of a Duel, scenario 23, Hanging with Axel, and scenario 24, Primal Instinct.",
        "Clear scenario 25, Head in the Clouds, scenario 26, A Snake in the Grass, and scenario 27, A Dimensional Duel.",
        "Clear scenario 28, Unleashing the Dragon. Use a fast User Deck against Marcel and keep a backup line rather than relying on one scripted Fusion sequence.",
        "If testing Macro Cosmos against Future Fusion or Overload Fusion, treat it as a tactical experiment rather than a guaranteed lock because the complete version-specific recipe is not independently verified.",
        "Clear scenario 29, The Power Within, scenario 30, Return of the Supreme King, scenario 31, Darkness Returns, and scenario 32, The Legendary Duelist.",
        "After the story, complete the normal and reverse appearances for Marcel, Jesse, and Yubel if their Challenges or completion credit matter to you.",
      ],
      detour: {
        title: "Take a break — finish the hard GX reverse targets",
        when: "After The Legendary Duelist, or immediately after a named boss encounter when you want its Challenge before continuing.",
        why: "These clears unlock Challenge and completion progress without repeatedly replaying weak Story Deck openings for no new reward.",
        returnWhen: "The targeted reverse appearances and Challenges are complete. Return to pack collection only if the displayed rewards help your deck.",
      },
      sideQuests: [
        makeChallengeCard({
          name: "Marcel Bonaparte",
          hub: "GX",
          normalAppearances: "GX scenario 28, Unleashing the Dragon.",
          reverseAppearances: "The reverse appearance of Unleashing the Dragon.",
          target: "No specific Marcel Challenge card target is verified in the reviewed references. Use the displayed reward pool before deciding to farm.",
          deckUse: "The dependable value is Challenge and completion progress.",
          stop: "the Challenge or completion objective is satisfied and no displayed card improves your deck.",
          tactic: "Use a fast User Deck and keep generic interaction. Do not rely on an unverified Macro Cosmos lock.",
        }),
        makeChallengeCard({
          name: "Jesse Anderson",
          hub: "GX",
          normalAppearances: "GX scenarios 22, 27, and 29.",
          reverseAppearances: "Every corresponding Jesse reverse appearance.",
          target: "No specific Jesse Challenge card target is verified in the reviewed references. Inspect the Challenge rewards before farming.",
          deckUse: "The reliable reward is unlock and completion progress rather than a guaranteed theme card.",
          stop: "the Challenge and desired completion credit are complete and the reward pool no longer serves your deck.",
          tactic: "Use a consistent User Deck and keep interaction for Jesse’s key Fusion turn.",
        }),
        makeChallengeCard({
          name: "Yubel",
          hub: "GX",
          normalAppearances: "GX scenario 30, Return of the Supreme King.",
          reverseAppearances: "The reverse appearance of Return of the Supreme King.",
          target: "No specific Yubel Challenge card target is verified in the reviewed references. Check the in-game pool for any needed Yubel pieces.",
          deckUse: "A verified value is Challenge, avatar, and completion progress without inventing a card target.",
          stop: "the Challenge and completion goal are done or a different farm gives a larger deck improvement.",
          tactic: "Use a compact fast deck and avoid spending every resource before checking for interruption.",
        }),
      ],
      power:
        "GX supplies useful staples and optional Cyber Dragon or HERO branches, but neither requires abandoning a working generic deck.",
    },
    {
      story: "5D’s 1–15: Ready, Set, Duel → A Score to Settle",
      summary:
        "Unlock the Synchro packs, solve the Trudge reverse encounter, and establish a real Tuner/non-Tuner curve.",
      objectives: [
        "Clear scenario 1, Ready, Set, Duel, to unlock Tetsu Trudge’s pack.",
        "Clear scenario 2, A Blast from the Past, scenario 3, The Facility, and scenario 4, The Lockdown Duel, to unlock Leo/Luna’s pack.",
        "Clear scenario 5, The Take Back. Use a User Deck for the awkward Trudge reverse encounter later.",
        "Clear scenario 6, Welcome to the Fortune Cup, to unlock Akiza Izinski’s pack.",
        "Clear scenario 7, Surprise Surprise, and scenario 8, Second Round Showdown, to unlock Jack Atlas’s pack.",
        "Clear scenarios 9 through 11, then scenario 12, Digging Deeper, to unlock Crow’s pack.",
        "Clear scenario 13, Mark of the Monkey, scenario 14, A Whale of a Ride, and scenario 15, A Score to Settle, to unlock Yusei Fudo’s pack.",
        "Before buying Synchro bosses, make sure the deck has enough Tuners and Level-appropriate non-Tuners to Summon them.",
      ],
      detour: {
        title: "Take a break — build a real Synchro curve",
        when: "Open each pack as its scenario unlocks. Take the full break after A Score to Settle, before scenario 16, and handle Trudge’s reverse if you want his Challenge.",
        why: "Botanical, Blackwing, and Junk/Synchron pieces improve the deck only when the Level curve supports them. Yusei also supplies Effect Veiler and the main Stardust package.",
        returnWhen: "The deck can Summon its chosen Synchro monsters consistently and the Trudge reverse is clear if completion is your goal.",
      },
      sideQuests: [
        makePackCard({
          name: "Tetsu Trudge pack",
          hub: "5D’s",
          scenarioNumber: 1,
          scenarioTitle: "Ready, Set, Duel",
          priority: "Only the Alien, F.A., Goyo, Ice Barrier, Karakuri, SPYRAL, or other pieces that fit a deliberate current build",
          deckUse: "One supported archetype can improve a specialized deck, but no universal Tetsu chase card is required for the main Synchro route.",
        }),
        makePackCard({
          name: "Leo/Luna pack",
          hub: "5D’s",
          scenarioNumber: 4,
          scenarioTitle: "The Lockdown Duel",
          priority: "Only the Dragunity, Genex, Jurrac, Machina, Morphtronic, Phantasm Spiral, Symphonic Warrior, Vylon, or Yo-kai Girl pieces that fit your deck",
          deckUse: "A complete small engine can be useful, but avoid mixing several unrelated Synchro themes just because the cards share a pack.",
        }),
        makePackCard({
          name: "Akiza Izinski pack",
          hub: "5D’s",
          scenarioNumber: 6,
          scenarioTitle: "Welcome to the Fortune Cup",
          priority: "Botanical Lion and Rose Lover, plus compatible Plant, Gusto, Lightsworn, or Timelord support",
          deckUse: "Botanical Lion and Rose Lover give a Plant Synchro build real bodies and follow-up rather than a pile of high-Level bosses.",
        }),
        makePackCard({
          name: "Jack Atlas pack",
          hub: "5D’s",
          scenarioNumber: 8,
          scenarioTitle: "Second Round Showdown",
          priority: "Only the Infernity, Resonator, Fortune Lady, Flamvell, Watt, Yang Zing, or other pieces that support a chosen deck",
          deckUse: "A focused theme can improve a specialized Synchro list, but the pack is not a mandatory generic-staple stop on this route.",
        }),
        makePackCard({
          name: "Crow pack",
          hub: "5D’s",
          scenarioNumber: 12,
          scenarioTitle: "Digging Deeper",
          priority: "Blackwing Sirocco and Bora, with other Blackwing, Fabled, Laval, Mist Valley, Naturia, or Nordic pieces only for a committed build",
          deckUse: "Sirocco and Bora provide Blackwing pressure and Synchro support while the generic deck keeps its required Tuners and removal.",
        }),
        makeChallengeCard({
          name: "Tetsu Trudge",
          hub: "5D’s",
          normalAppearances: "5D’s scenarios 1 and 5.",
          reverseAppearances: "Both corresponding reverse appearances, including the reverse of The Take Back.",
          target: "No specific Trudge Challenge card target is verified in the reviewed route references. Check its displayed rewards before farming.",
          deckUse: "The reliable reward is reverse completion and Challenge unlock progress.",
          stop: "both reverse appearances and the Challenge objective are complete and no displayed reward helps your deck.",
          tactic: "Use a User Deck rather than trying to repair the intentionally awkward Story Deck. Decking Yusei out in the cited reverse is a practical unlock tactic, not a general deckbuilding recommendation.",
        }),
      ],
      power:
        "A coherent Plant, Blackwing, or Junk/Synchron curve is stronger than several copies of Stardust with no way to Summon it.",
    },
    {
      story: "5D’s 16–32: Destiny’s Will → Future Path",
      summary:
        "Open Yusei’s pack at the start of this stop, answer Scrap-Iron Scarecrow correctly, and finish the campaign before targeted cleanup.",
      objectives: [
        "Before scenario 16, buy the Yusei Fudo pack unlocked by A Score to Settle. Prioritize Junk Synchron, Stardust Dragon, and Effect Veiler if they fit the deck.",
        "Clear scenario 16, Destiny’s Will, through scenario 20, French Twist.",
        "Clear scenarios 21 through 23, the three Edge of Elimination encounters.",
        "Clear scenario 24, Duel for Redemption, scenario 25, Tricking the Trickster, and scenario 26, Tricking the Trickster 2.",
        "Clear scenario 27, The Beginning of the End, and scenario 28, Dawn of the Machines.",
        "Clear scenario 29, Victory or Doom, scenario 30, Fight for the Future, scenario 31, Hope, and scenario 32, Future Path.",
        "Against Yusei’s Scrap-Iron Scarecrow, identify it before the Battle Phase and remove it before committing attacks that would otherwise stall.",
        "Complete Yusei’s normal and reverse appearances only if you need his Challenge, avatar, or completion credit.",
      ],
      detour: {
        title: "Take a break — Yusei’s pack and targeted Synchro cleanup",
        when: "Buy Yusei’s pack at the beginning of this stage. Take the Challenge and reverse break after Future Path.",
        why: "Yusei completes the main Junk/Synchron and Effect Veiler package, while reverse cleanup is only worthwhile for a defined unlock or reward.",
        returnWhen: "Your Synchro deck has the pieces it needs and the targeted Yusei cleanup is complete. Do not farm every Synchro boss shown in the anime.",
      },
      sideQuests: [
        makePackCard({
          name: "Yusei Fudo pack",
          hub: "5D’s",
          scenarioNumber: 15,
          scenarioTitle: "A Score to Settle",
          priority: "Junk Synchron, Stardust Dragon, and Effect Veiler, with other Junk, Synchron, T.G., Malefic, or Assault Mode support only for a coherent build",
          deckUse: "Junk Synchron supports Synchro plays, Stardust is the payoff when the Tuner curve is real, and Effect Veiler provides generic interruption.",
        }),
        makeChallengeCard({
          name: "Yusei Fudo",
          hub: "5D’s",
          normalAppearances: "Every Yusei normal appearance in 5D’s, including scenarios 1 and 32. Use the Campaign menu as the authoritative full checklist.",
          reverseAppearances: "Every corresponding Yusei reverse appearance shown in the Reverse Duel menu.",
          target: "Effect Veiler is a verified Yusei pack target, not a verified Yusei Challenge target. Check the Challenge pool for any needed Junk or Synchron pieces before farming.",
          deckUse: "Any verified Junk or Synchron reward can support the chosen Synchro curve. The pack itself is the reliable Effect Veiler and Stardust route.",
          stop: "the Challenge and completion goal are satisfied and the displayed rewards no longer improve your Synchro deck.",
          tactic: "Use your fastest Synchro or generic User Deck. Remove Scrap-Iron Scarecrow before committing to a Battle Phase in the campaign encounters.",
        }),
      ],
      power:
        "The pack is a guaranteed unlock path to the named core cards, while the Challenge is an optional targeted farm rather than a mandatory replay.",
    },
    {
      story: "ZEXAL 1–14: Go with the Flow → A Trio’s Challenge",
      summary:
        "Unlock Cathy, Quinton, Kite, and Shark, then choose one Xyz Rank or Mermail/Bujin plan instead of mixing every Number.",
      objectives: [
        "Clear scenario 1, Go with the Flow, to unlock Cathy Katherine’s pack.",
        "Clear scenario 2, Flipping Out, and scenario 3, The Sparrow.",
        "Clear scenario 4, Feline Frenzy, to unlock Quinton’s pack.",
        "Clear scenario 5, Roots of the Problem, and scenario 6, Love Hurts.",
        "Clear scenario 7, Double Jeopardy, to unlock Kite Tenjo’s pack.",
        "Clear scenario 8, The Dragon Awakens, scenario 9, Cosmic Chaos, and scenario 10, Swimming with Sharks.",
        "Clear scenario 11, Rockin’ and Rollin’, to unlock Shark’s pack.",
        "Clear scenario 12, Duel of Destiny, scenario 13, Sphere of Fear, and scenario 14, A Trio’s Challenge. Then choose one compact Xyz Rank, Mermail, or Bujin engine and use one-card removal instead of narrow answers to a single Number.",
      ],
      detour: {
        title: "Take a break — commit to one Xyz or WATER engine",
        when: "Open the packs at their scenario breakpoints and take the full deckbuilding break after A Trio’s Challenge.",
        why: "Yuma, Shark, and Cathy offer different engines. Buying all three without support produces a top-heavy deck that draws bosses it cannot Summon.",
        returnWhen: "You have one coherent Xyz Rank, Mermail, or Bujin core with material, recovery, and generic removal.",
      },
      sideQuests: [
        makePackCard({
          name: "Cathy Katherine pack",
          hub: "ZEXAL",
          scenarioNumber: 1,
          scenarioTitle: "Go with the Flow",
          priority: "Bujin Yamato and Arasuda, with other Bujin support only if you are committing to that engine",
          deckUse: "Yamato and Arasuda provide the named Bujin core and give the deck a coherent Xyz direction instead of unrelated Number bosses.",
        }),
        makePackCard({
          name: "Quinton pack",
          hub: "ZEXAL",
          scenarioNumber: 4,
          scenarioTitle: "Feline Frenzy",
          priority: "Only the Artifact, Chronomaly, Evilswarm, Gimmick Puppet, Heroic, Mecha Phantom Beast, Noble Knight, Raidraptor, or Wind-Up pieces that fit a deliberate build",
          deckUse: "A supported archetype package can improve a focused deck, but Quinton is not a required generic-staple purchase for the main ZEXAL story route.",
        }),
        makePackCard({
          name: "Kite Tenjo pack",
          hub: "ZEXAL",
          scenarioNumber: 7,
          scenarioTitle: "Double Jeopardy",
          priority: "Only the Cipher, Photon, Galaxy, Hieratic, Inzektor, Star Seraph, or other pieces that support your current Xyz or theme plan",
          deckUse: "A focused Photon, Cipher, or Galaxy package can improve a thematic deck without forcing unrelated Number monsters into the list.",
        }),
        makePackCard({
          name: "Shark pack",
          hub: "ZEXAL",
          scenarioNumber: 11,
          scenarioTitle: "Rockin’ and Rollin’",
          priority: "Mermail Abyssteus and Abysslinde, with compatible Atlantean, Fishborg, Gishki, or other WATER support",
          deckUse: "Abyssteus and Abysslinde form the named Mermail core and give a WATER Xyz deck a real play pattern rather than a generic boss pile.",
        }),
      ],
      power:
        "Choose one engine. A compact Rank 4 shell, Mermail core, or Bujin build is easier to draw and pilot than every anime Number at once.",
    },
    {
      story: "ZEXAL 15–26: Counter Offensive → Forever ZEXAL",
      summary:
        "Unlock Yuma’s pack at the start, then finish the late bosses with removal, recovery, and reusable Xyz material.",
      objectives: [
        "Clear scenario 15, Counter Offensive, to unlock Yuma Tsukumo’s pack.",
        "Buy Number 39: Utopia, Number 101: Silent Honor ARK, and Pot of Desires only if they fit the current Xyz plan.",
        "Clear scenario 16, Dual Duel, and scenarios 17 through 19, the Search for Shadows encounters.",
        "Clear scenario 20, Barian Vengeance, scenario 21, A Sea of Troubles, scenario 22, A World of Chaos, and scenario 23, Clash of the Emperors.",
        "Clear scenario 24, The New World. Keep removal and recovery available for Don Thousand instead of spending every card on your own board.",
        "Clear scenario 25, The Battle of Three Worlds, and scenario 26, Forever ZEXAL.",
        "Against Astral, retain interruption for the key turn and use one-card answers that do not depend on one named Number.",
        "Complete reverse appearances for targeted Challenges after the normal story clears.",
      ],
      detour: {
        title: "Take a break — stabilize the Xyz toolbox",
        when: "Open Yuma’s pack immediately after Counter Offensive. Take the optional cleanup break after Forever ZEXAL.",
        why: "Utopia and Silent Honor ARK provide a compact top end, while Pot of Desires improves access only when the deck can tolerate its cost.",
        returnWhen: "The Xyz deck has material, recovery, and interaction for the late bosses. Do not farm every Number shown in the story.",
      },
      sideQuests: [
        makePackCard({
          name: "Yuma Tsukumo pack",
          hub: "ZEXAL",
          scenarioNumber: 15,
          scenarioTitle: "Counter Offensive",
          priority: "Number 39: Utopia, Number 101: Silent Honor ARK, and Pot of Desires if they fit the current Xyz strategy",
          deckUse: "Utopia and Silent Honor ARK supply a compact Rank 4 toolbox, while Pot of Desires improves access to combo pieces at the cost of banishing part of the deck.",
        }),
      ],
      power:
        "A compact Xyz toolbox with reusable material and recovery is more reliable than a top-heavy collection of anime bosses.",
    },
    {
      story: "ARC-V 1–17: Swing Into Action → Turbotainers",
      summary:
        "Unlock Gong, Zuzu, Shay, and Declan while keeping the Pendulum/D/D/D package small enough to draw.",
      objectives: [
        "Clear scenario 1, Swing Into Action, to unlock Gong Strong’s pack.",
        "Clear scenarios 2 through 5, including Going, Going, Gong.",
        "Clear scenario 6, A Date With Fate, to unlock Zuzu Boyle’s pack.",
        "Clear scenario 7, Fusion Foes, scenario 8, The Pendulum Swings Both Ways, scenario 9, Making the Cut, and scenario 10, A Dark Reflection.",
        "Clear scenario 11, Obelisk Assault, to unlock Shay’s pack.",
        "Clear scenario 12, Battlefronts, scenario 13, Fighting for Fun, and scenario 14, City ’Scape.",
        "Clear scenario 15, Crow’s Crew, to unlock Declan Akaba’s pack.",
        "Clear scenario 16, A Concerted Effort, and scenario 17, Turbotainers. Chojiro’s normal appearance is now available for his Challenge route. Use a deliberate Pendulum scale or a compact D/D/D package rather than combining every summoning mechanic shown in the anime.",
      ],
      detour: {
        title: "Take a break — choose one ARC-V engine",
        when: "Open packs at their scenario breakpoints. Take the full break after Turbotainers, including Chojiro’s reverse if Ash Blossom is a priority.",
        why: "Shay and Declan offer different engines, while Chojiro is a documented Ash Blossom Challenge target. A small package is stronger than a four-mechanic tribute deck.",
        returnWhen: "Your deck has a coherent Pendulum, D/D/D, or generic Link/Xyz plan and any desired Chojiro copies are secured.",
      },
      sideQuests: [
        makePackCard({
          name: "Gong Strong pack",
          hub: "ARC-V",
          scenarioNumber: 1,
          scenarioTitle: "Swing Into Action",
          priority: "Only pieces for one supported engine already in your deck, such as Fur Hire, Deskbot, Crystron, or Flower Cardian, rather than unrelated anime boss cards",
          deckUse: "A small supported package can replace weak transitional cards. The route does not require a blind Gong opening for a generic campaign deck.",
        }),
        makePackCard({
          name: "Zuzu Boyle pack",
          hub: "ARC-V",
          scenarioNumber: 6,
          scenarioTitle: "A Date With Fate",
          priority: "Only cards that fill a specific gap in the current deck; no universal Zuzu chase card is verified in the reviewed route references",
          deckUse: "The pack is a collection stop unless its displayed or pulled cards directly improve your existing engine. Saving the DP is a valid decision.",
        }),
        makePackCard({
          name: "Shay pack",
          hub: "ARC-V",
          scenarioNumber: 11,
          scenarioTitle: "Obelisk Assault",
          priority: "Dante and the verified Sky Striker core, with other pieces only for a compatible Link or Xyz plan",
          deckUse: "Dante supports a compact Xyz plan, while Sky Striker provides a Link-oriented shell that can modernize the User Deck.",
        }),
        makePackCard({
          name: "Declan Akaba pack",
          hub: "ARC-V",
          scenarioNumber: 15,
          scenarioTitle: "Crow’s Crew",
          priority: "D/D/D Wave High King Caesar, Flame High King Genghis, and Called by the Grave",
          deckUse: "The D/D/D cards form a deliberate boss package and Called by the Grave protects the deck’s key plays from common graveyard-based interruption.",
        }),
        makeChallengeCard({
          name: "Chojiro Tokumatsu",
          hub: "ARC-V",
          normalAppearances: "ARC-V scenario 16, A Concerted Effort.",
          reverseAppearances: "The reverse appearance of A Concerted Effort.",
          target: "Ash Blossom & Joyous Spring.",
          deckUse: "Ash Blossom is high-value generic hand-trap interruption and is worth targeting before blind pack spending.",
          stop: "you own the desired Ash Blossom copies or another Challenge supplies a higher-priority staple.",
        }),
      ],
      power:
        "A small deliberate engine beats an unfocused four-mechanic tribute deck. Generic Link or Xyz remains a valid story route.",
    },
    {
      story: "ARC-V 18–33: Battle Birds → That’s a Wrap!",
      summary:
        "Finish ARC-V, unlock Yuya’s pack, and use the Lulu, Yuri, and Kite Challenges for targeted staples rather than blind DP spending.",
      objectives: [
        "Clear scenario 18, Battle Birds, and scenario 19, The Many Dimensions of Yuya.",
        "Clear scenario 20, Chain Game, which adds a Yuri appearance to the Challenge checklist.",
        "Clear scenario 21, Friendship Finale, to unlock Yuya Sakaki’s pack. Buy Odd-Eyes, Performapal, and Book of Moon only if they improve the chosen build.",
        "Clear scenario 22, A Vicious Cycle, and scenario 23, Rush to Revenge, which adds Kite to the ARC-V appearance checklist.",
        "Clear scenario 24, Rise of the Resistance, scenario 25, Last Laugh, scenario 26, All Duel Hands on Deck, and scenario 27, Grip of the Parasite.",
        "Clear scenario 28, Family Face Off, scenario 29, Duel Interrupted, and scenario 30, Time to Reunite for the Lulu and Yuri appearance checks.",
        "Clear scenario 31, A Ray of Hope, scenario 32, One Last Duel, and scenario 33, That’s a Wrap!. Avoid overextending into interruption during the Z-ARC and Declan encounters.",
        "Complete the normal and reverse appearances for Lulu, Yuri, and Kite when farming Ash Blossom, Ghost Ogre, Fur Hire, or Burning Abyss cards.",
      ],
      detour: {
        title: "Take a break — farm the ARC-V staple Challenges",
        when: "Open Yuya’s pack after scenario 21. Take the full staple break after That’s a Wrap!, with Chojiro and Lulu handled earlier when their appearances are complete.",
        why: "Ash Blossom, Ghost Ogre, Fur Hire, and Burning Abyss cards are documented targeted Challenge rewards and are more efficient than hoping for them in random packs.",
        returnWhen: "Your missing staples and desired theme pieces are covered. Stop when the next Challenge reward offers less than the next story unlock.",
      },
      sideQuests: [
        makePackCard({
          name: "Yuya Sakaki pack",
          hub: "ARC-V",
          scenarioNumber: 21,
          scenarioTitle: "Friendship Finale",
          priority: "Odd-Eyes Pendulum Dragon, Performapal Pendulum Sorcerer, and Book of Moon",
          deckUse: "Odd-Eyes and Performapal support a deliberate Pendulum scale and boss plan, while Book of Moon is flexible non-destruction interaction for any deck.",
        }),
        makeChallengeCard({
          name: "Lulu Obsidian",
          hub: "ARC-V",
          normalAppearances: "ARC-V scenario 28, Family Face Off.",
          reverseAppearances: "The reverse appearance of Family Face Off.",
          target: "Ash Blossom & Joyous Spring, Ghost Ogre & Snow Rabbit, and Fur Hire cards.",
          deckUse: "The hand traps provide generic interruption, while Fur Hire cards support a dedicated warrior engine.",
          stop: "the needed hand-trap and Fur Hire copies are owned or Kite offers a more relevant Burning Abyss farm.",
        }),
        makeChallengeCard({
          name: "Yuri",
          hub: "ARC-V",
          normalAppearances: "ARC-V scenarios 20, 29, and 30.",
          reverseAppearances: "Every corresponding Yuri reverse appearance.",
          target: "Ash Blossom & Joyous Spring and Ghost Ogre & Snow Rabbit are the documented high-value targets.",
          deckUse: "Both cards add generic interruption to nearly any current deck.",
          stop: "your desired hand-trap copies are complete or another target provides a bigger deck improvement.",
          tactic: "Use a fast User Deck and avoid overextending into Yuri’s interruption.",
        }),
        makeChallengeCard({
          name: "Kite Tenjo",
          hub: "ARC-V",
          normalAppearances: "ZEXAL scenarios 8, 9, and 18, plus ARC-V scenarios 23 and 26.",
          reverseAppearances: "Every corresponding Kite reverse appearance across ZEXAL and ARC-V.",
          target: "Burning Abyss cards are the documented targeted Challenge reward.",
          deckUse: "A complete Burning Abyss package gives the deck a coherent low-Level engine instead of unrelated Dante or Xyz bosses.",
          stop: "the Burning Abyss core is complete or your deck no longer needs that archetype.",
          tactic: "Use a fast generic User Deck for the unlock, then decide whether the Burning Abyss engine is worth building before farming.",
        }),
      ],
      power:
        "Targeted Challenge staples are the efficient ARC-V reward. A compact Link, Xyz, or Synchro deck remains the safe finale choice.",
    },
    {
      story: "VRAINS 1–14: My Name is Playmaker → Tuning Rokkets",
      summary:
        "Unlock Playmaker, Blue Angel, and Soulburner, then modernize the User Deck before the difficult Windy reverse.",
      objectives: [
        "Clear scenario 1, My Name is Playmaker, to unlock Playmaker’s pack.",
        "Clear scenario 2, The Three Count Rings, scenario 3, Hanoi’s Angel, scenario 4, A Storm is Coming, scenario 5, Ghost Gal’s Invitation, scenario 6, Dueling for Answers, and scenario 7, Under VRAINS.",
        "Clear scenario 8, Once Upon a Time, to unlock Blue Angel’s pack.",
        "Clear scenario 9, A Bridge Too Far, scenario 10, Gore at War, scenario 11, Link to the Future, and scenario 12, The Bounty Hunter.",
        "Clear scenario 13, Blue Gal’s Here!, to unlock Soulburner’s pack.",
        "Clear scenario 14, Tuning Rokkets, which adds Windy’s first listed normal appearance.",
        "Prioritize Linkuriboh and Knightmare support, Trickstar or Altergeist pieces, generic interaction, and a coherent Salamangreat, Sky Striker, Trickstar, Crusadia, or compact Link/Xyz plan.",
        "Remember that the Shay pack, unlocked in ARC-V, unexpectedly contains the verified Sky Striker core.",
      ],
      detour: {
        title: "Take a break — modernize the User Deck",
        when: "Open each VRAINS pack immediately after its unlock scenario. Take the full deckbuilding break after Tuning Rokkets and before the harder reverse encounters.",
        why: "Link-era interaction and a coherent modern engine reduce the time needed for Windy, The Gore, and every later Challenge farm.",
        returnWhen: "Your deck has a real Link or equivalent modern plan, generic interruption, and enough consistency to win quickly.",
      },
      sideQuests: [
        makePackCard({
          name: "Playmaker pack",
          hub: "VRAINS",
          scenarioNumber: 1,
          scenarioTitle: "My Name is Playmaker",
          priority: "Linkuriboh, Knightmare Phoenix, Knightmare Unicorn, Trickstar Lycoris, Light Stage, and useful Crusadia or Altergeist support",
          deckUse: "Linkuriboh and the Knightmare cards make Link Summoning functional, while Trickstar, Crusadia, and Altergeist provide coherent directions instead of an unsupported Link pile.",
        }),
        makePackCard({
          name: "Blue Angel pack",
          hub: "VRAINS",
          scenarioNumber: 8,
          scenarioTitle: "Once Upon a Time",
          priority: "Trickstar Divaridis, Marincess support, Magicians’ Souls, Lightning Storm, and Pot of Extravagance",
          deckUse: "Divaridis and Marincess support their respective engines, while Lightning Storm and the other generic cards provide interaction and consistency.",
        }),
        makePackCard({
          name: "Soulburner pack",
          hub: "VRAINS",
          scenarioNumber: 13,
          scenarioTitle: "Blue Gal’s Here!",
          priority: "Salamangreat Balelynx, Sunlight Wolf, Rage, and Almiraj",
          deckUse: "These cards give a Salamangreat deck its named Link core and improve the current User Deck’s ability to rebuild and win quickly.",
        }),
      ],
      power:
        "This is the best point to replace an aging early-game list with a consistent Link-era User Deck before tackling the hardest reverse duel.",
    },
    {
      story: "VRAINS 15–28: Battle of the Siblings → Separate Ways",
      summary:
        "Finish VRAINS, clear the Windy reverse, unlock Varis and Ai, and use The Gore for the late collection economy.",
      objectives: [
        "Clear scenario 15, Battle of the Siblings, scenario 16, Friend or Foe, and scenario 17, Specter’s Plan.",
        "Clear scenario 18, Windy’s Revenge, and then the Windy vs Soulburner reverse with a fast User Deck. Prioritize a protected one-turn win instead of a long Story Deck game.",
        "Clear scenario 19, A New World Coming, and scenario 20, Burning Soul.",
        "Clear scenario 21, Anything to Win, to unlock Varis’s pack.",
        "Clear scenario 22, A Wish Entrusted. Keep interaction or recovery against Bohman rather than committing the whole hand to one board.",
        "Clear scenario 23, Go Go Roboppi!, and scenario 24, Unbreakable Spirit. The latter completes The Gore’s listed normal appearance set.",
        "Clear scenario 25, Ai’s Conundrum, to unlock Ai’s pack, then scenario 26, Roboppi’s Dream, and scenario 27, Back to the Beginning.",
        "Clear scenario 28, Separate Ways. Against Ai, retain interruption and respect Extra Monster Zone and Link-arrow positioning. After all normal and reverse appearances, use The Gore’s Challenge for DP or quick wins for targeted cards.",
      ],
      detour: {
        title: "Take a break — Windy, The Gore, and the final packs",
        when: "Open Varis and Ai at their scenario breakpoints. Take the full break after Separate Ways, once Windy and The Gore have every required appearance.",
        why: "Varis upgrades Demise consistency, Ai completes the VRAINS pack set, Windy clears the hardest cited reverse encounter, and The Gore funds the remaining collection.",
        returnWhen: "Your DP or targeted-card goals are met, Windy is clear, and the remaining pack prices no longer justify more farming.",
      },
      sideQuests: [
        makePackCard({
          name: "Varis pack",
          hub: "VRAINS",
          scenarioNumber: 21,
          scenarioTitle: "Anything to Win",
          priority: "Impcantation Chalislime and any other card that directly improves the current Ritual or generic build",
          deckUse: "Chalislime improves Demise consistency by supporting the Impcantation search plan and reduces the need to draw the Ritual cards naturally.",
        }),
        makePackCard({
          name: "Ai pack",
          hub: "VRAINS",
          scenarioNumber: 25,
          scenarioTitle: "Ai’s Conundrum",
          priority: "Only cards that fill a specific current-deck gap; no universal Ai chase card is verified in the reviewed route references",
          deckUse: "Ai completes the VRAINS pack set for collection. Buy only the pulls that replace a weaker card instead of opening blindly for an unverified target.",
        }),
        makeChallengeCard({
          name: "Windy",
          hub: "VRAINS",
          normalAppearances: "VRAINS scenarios 14 and 18.",
          reverseAppearances: "Both corresponding reverse appearances, especially Windy vs Soulburner from scenario 18.",
          target: "No specific Windy Challenge card target is verified in the reviewed references. The primary reward here is clearing the difficult reverse and unlocking further completion progress.",
          deckUse: "The reverse clear prevents a completion bottleneck. Check the Challenge pool separately before committing to a farm.",
          stop: "the reverse is clear, the Challenge objective is satisfied, and no displayed reward improves your deck.",
          tactic: "The reverse Windy vs Soulburner encounter is the hardest cited campaign duel. Use a fast User Deck and prioritize a protected one-turn win rather than a long Story Deck game.",
        }),
        makeChallengeCard({
          name: "The Gore",
          hub: "VRAINS",
          normalAppearances: "VRAINS scenarios 2, 10, and 24.",
          reverseAppearances: "All three corresponding reverse appearances.",
          target: "Raw DP rather than a specific card. In the documented setup, The Gore often chooses to go second after winning rock-paper-scissors.",
          deckUse: "The DP buys the remaining packs and playsets. Quick wins are better when you need three targeted card rewards instead of raw currency.",
          stop: "the remaining packs and cards are funded or the favorable surrender setup is no longer worth the time.",
          tactic: "Go to Single Player → Duelist Challenges → VRAINS → The Gore. If it chooses to go second, surrender immediately on your first turn for approximately 900 DP in the documented setup. Repeat the cycle without quoting a fixed DP-per-hour rate.",
          reward: "Approximately 900 DP per favorable surrender cycle, plus Challenge completion progress",
        }),
      ],
      power:
        "The Gore is the efficient late-game DP loop. Use quick wins when cards matter more than currency, and treat the 900-DP figure as setup- and version-dependent.",
    },
    {
      story: "Post-campaign completion: Challenges, playsets, and Battle Packs",
      summary:
        "Use the in-game completion trackers for cleanup. There are no conventional timed side quests here, so the work is targeted reverse, Challenge, pack, and optional-format completion.",
      objectives: [
        "Open the Campaign and Reverse Duel menus and clear every missing normal or reverse appearance before assuming a Duelist Challenge is bugged.",
        "Check Duel Master and Duelist Alliance tracking in your installation, then work only on the remaining counters and unlocks shown there.",
        "Farm useful Duelist Challenges for specific cards or The Gore for DP. Use quick wins when you need three card rewards rather than currency.",
        "Finish pack playsets only after higher-priority deck purchases. A pack becomes unavailable when every card is at three copies, and excess copies have no refund value.",
        "Try Battle Pack Sealed or Draft as separate limited formats. Build a playable curve, removal, and real win conditions from the opened pool.",
        "Stop when your collection, completion, or optional-format goal is met. There are no conventional timed story quests to clean up.",
      ],
      detour: {
        title: "Take a break — choose a completion target",
        when: "After all six campaigns are clear, or earlier if a specific Challenge, pack, or achievement is blocking the collection.",
        why: "Targeted cleanup prevents blind campaign replays and protects DP for cards that still improve the collection.",
        returnWhen: "The selected Challenge, achievement, playset, or Battle Pack goal is complete. There is no mandatory final detour beyond your own completion target.",
      },
      sideQuests: [
        {
          name: "Duel Master completion cleanup",
          start: "After the campaign, using the in-game Duel Master or completion counter as the authoritative checklist.",
          finish: "Stop when the in-game counter confirms the Duel Master objective or your chosen completion target is met.",
          reward: "Duel Master completion progress",
          steps: [
            "Open the completion or Duel Master tracking display and record the remaining requirement shown by your installation.",
            "Compare that requirement with the Campaign and Reverse Duel menus rather than replaying scenarios at random.",
            "Clear any missing normal appearance first, then clear its corresponding reverse appearance.",
            "Open the relevant Duelist Challenge after the appearance requirements are complete and check the unlock immediately.",
            "Repeat only for characters still shown as incomplete. The reviewed references do not provide a separate universal unlock formula beyond the tracked appearances and Challenges.",
          ],
          tips: [
            "Do not assume a locked Challenge is bugged until every normal and reverse appearance has been checked.",
          ],
        },
        {
          name: "Duelist Alliance completion cleanup",
          start: "After the campaign, from the completion tracking display and the Duelist Challenge menu.",
          finish: "Stop when Duelist Alliance is confirmed by the in-game tracker or when only rewards you do not want remain.",
          reward: "Duelist Alliance completion progress",
          steps: [
            "Read the Duelist Alliance requirement in your installation and compare it with Duel Master progress.",
            "Use the Campaign list to clear any normal scenario still lacking completion credit.",
            "Use the Reverse Duel list to clear the corresponding reverse appearances for the same character.",
            "Enter Duelist Challenges and verify which portraits are open before starting another campaign replay.",
            "Finish the remaining tracked characters and recheck the achievement or completion display.",
          ],
          tips: [
            "The original route groups Duel Master and Duelist Alliance under appearance and Challenge completion. Follow the installation’s exact counter if it differs.",
          ],
        },
        {
          name: "Pack playset cleanup",
          start: "In the Card Shop after the campaign, once The Gore or another DP source is available.",
          finish: "Stop when the desired playsets are complete or when the remaining packs no longer contain useful cards.",
          reward: "Pack playsets and card collection progress",
          steps: [
            "Open the Card Shop and list the packs that still contain cards you need.",
            "Fund the next purchases with targeted quick wins or the documented The Gore DP loop.",
            "Open one pack at a time and stop buying a pack when every relevant card has reached the desired number of copies.",
            "Do not expect a refund for excess copies. The game stores up to three copies and a fully completed pack eventually disappears from the shop.",
            "Recheck the collection and move to Challenge farming if random pack openings are no longer efficient.",
          ],
          tips: [
            "Normal packs cost 400 DP and Grandpa Muto costs 200 DP. The dedicated Card Shop reference lists eight cards per normal pack, while an older guide says ten.",
          ],
        },
        {
          name: "Battle Pack Sealed",
          start: "From the main menu’s Battle Pack mode selection after the campaign, or earlier for a separate limited-format break.",
          finish: "Finish when the Sealed pool and its matches are complete or when you are ready to return to campaign collection.",
          reward: "A separate limited-format mode, not a required campaign unlock",
          steps: [
            "Choose Battle Pack Sealed from the main menu rather than the Campaign or Duelist Challenges menu.",
            "Open the supplied pool and sort it by monsters, spells, traps, Levels, and actual win conditions.",
            "Build the most consistent deck the pool allows, with a playable curve and removal instead of every high-Level boss.",
            "Play the Sealed matches and rebuild between rounds when the mode permits it.",
            "Return to the main route afterward. Sealed does not replace the scenario or Challenge requirements for campaign completion.",
          ],
          tips: [
            "Sealed is optional variety. No conventional timed campaign quest requires it.",
          ],
        },
        {
          name: "Battle Pack Draft",
          start: "From the main menu’s Battle Pack mode selection, using the draft format offered by your installation.",
          finish: "Finish the draft and its matches, then return to the campaign or collection route.",
          reward: "A separate drafted limited-format deck",
          steps: [
            "Choose Battle Pack Draft from the main menu and follow the pack-passing prompts.",
            "Draft a coherent curve and early defensive cards instead of taking every rare.",
            "Take real win conditions and enough low-Level monsters to use the removal and battle plan.",
            "Build the deck from the drafted pool and play the resulting matches.",
            "Return to the campaign route afterward. Draft is not a conventional timed quest and does not replace campaign completion.",
          ],
          tips: [
            "Draft rewards depend on the offered pool and picks. No fixed campaign-card farming route is claimed here.",
          ],
        },
      ],
      power:
        "Completion is now a set of chosen targets rather than another mandatory campaign replay. Pick a counter, card, or format goal and stop when it is satisfied.",
    },
  ],
};

const ygoOptionalSpecs: OptionalContentSpec[] = [
  {
    number: 1,
    id: "ygo-optional-dm",
    navLabel: "Optional 1 · Duel Monsters",
    title: "Optional Content 1 — Duel Monsters packs and early Challenges",
    summary:
      "Take the DM story breaks for Grandpa Muto, Mai, Bakura, Joey, Kaiba, and Yugi packs, then finish the Bonz, Kaiba, Pegasus, Valon, and Yami Yugi Challenge cards with explicit return points.",
    storySectionId: "ygo-dm-integrated",
    storyLabel: "Duel Monsters campaign",
    stageIndexes: [0, 1, 2, 3],
  },
  {
    number: 2,
    id: "ygo-optional-gx",
    navLabel: "Optional 2 · GX",
    title: "Optional Content 2 — GX packs and late reverse duels",
    summary:
      "Open the Alexis, Bastion, Chazz, Syrus, Jesse, and Jaden packs at their exact unlocks, then clear the individual Marcel, Jesse, and Yubel Challenge cards.",
    storySectionId: "ygo-gx-integrated",
    storyLabel: "GX campaign",
    stageIndexes: [4, 5],
  },
  {
    number: 3,
    id: "ygo-optional-5ds",
    navLabel: "Optional 3 · 5D’s",
    title: "Optional Content 3 — 5D’s packs and Synchro cleanup",
    summary:
      "Build a real Synchro curve from the six individual 5D’s pack cards, then handle Tetsu Trudge’s reverse and Yusei Fudo’s Challenge with explicit stopping points.",
    storySectionId: "ygo-5ds-integrated",
    storyLabel: "5D’s campaign",
    stageIndexes: [6, 7],
  },
  {
    number: 4,
    id: "ygo-optional-zexal",
    navLabel: "Optional 4 · ZEXAL",
    title: "Optional Content 4 — ZEXAL packs and Xyz deck choices",
    summary:
      "Use the Cathy, Quinton, Kite, Shark, and Yuma pack cards to choose one Xyz, Mermail, or Bujin direction without blindly buying every Number.",
    storySectionId: "ygo-zexal-integrated",
    storyLabel: "ZEXAL campaign",
    stageIndexes: [8, 9],
  },
  {
    number: 5,
    id: "ygo-optional-arcv",
    navLabel: "Optional 5 · ARC-V",
    title: "Optional Content 5 — ARC-V packs and staple Challenges",
    summary:
      "Open the Gong, Zuzu, Shay, Declan, and Yuya packs, then farm Chojiro, Lulu, Yuri, and Kite individually for Ash Blossom, Ghost Ogre, Fur Hire, and Burning Abyss targets.",
    storySectionId: "ygo-arcv-integrated",
    storyLabel: "ARC-V campaign",
    stageIndexes: [10, 11],
  },
  {
    number: 6,
    id: "ygo-optional-vrains",
    navLabel: "Optional 6 · VRAINS",
    title: "Optional Content 6 — VRAINS packs, Windy, and The Gore",
    summary:
      "Modernize through the Playmaker, Blue Angel, Soulburner, Varis, and Ai packs, clear Windy’s reverse, and use The Gore’s documented DP loop for collection cleanup.",
    storySectionId: "ygo-vrains-integrated",
    storyLabel: "VRAINS campaign",
    stageIndexes: [12, 13],
  },
  {
    number: 7,
    id: "ygo-optional-completion",
    navLabel: "Optional 7 · Completion",
    title: "Optional Content 7 — Duel Master, playsets, and Battle Packs",
    summary:
      "Finish the tracked Duel Master and Duelist Alliance requirements, clean up pack playsets without wasting DP, and try Sealed or Draft as optional limited formats.",
    storySectionId: "ygo-completion-integrated",
    storyLabel: "post-campaign completion",
    stageIndexes: [14],
  },
];

const ygoStoryItineraryBlock = withOptionalSectionLinks(
  ygoItineraryBlock,
  ygoOptionalSpecs,
);

const ygoOptionalDirectoryLinks = makeOptionalDirectoryLinks(
  ygoGamePath,
  ygoFullRouteId,
  ygoOptionalSpecs,
);

const ygoOptionalSections = ygoOptionalSpecs.map((spec) =>
  makeOptionalGuideSection(
    spec,
    ygoItineraryBlock.stages,
    ygoGamePath,
    ygoFullRouteId,
  ),
);

const ygoMissableTimeline: Extract<GuideBlock, { type: "table" }> = {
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
};

const ygoIntegratedLinks: Extract<GuideBlock, { type: "links" }> = {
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
    {
      label: "Yugipedia — Card Shop and pack mechanics",
      url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
    },
  ],
};

const ygoFullRouteSection: GuideSection = {
  id: ygoFullRouteId,
  navLabel: "Full route",
  kicker: "Complete integrated route",
  title: "The campaign and collection FAQ together",
  summary:
    "Read this like a traditional walkthrough FAQ. Follow the numbered story route, then take a clearly marked break at the point where an early pack, deck upgrade, or Challenge is worth the time. Every optional break links to a numbered chapter containing full individual pack and Duelist Challenge walkthroughs. Story-only players can ignore every optional link and continue the plot. Return to the story at the stated checkpoint.",
  icon: "compass",
  blocks: [
    {
      type: "callout",
      tone: "info",
      title: "Story → optional-power break → return to the story",
      body: "Each story stop contains 4–8 ordered campaign steps, followed by a Take a break explanation and a Go to Optional Content N link. The linked chapter holds the full pack, reverse-duel, and Duelist Challenge cards with their own triggers, steps, rewards, and stopping points. Use the Return to the story instruction when the deck upgrade is complete. This keeps the main plot readable without reducing optional content to a checklist.",
    },
    ygoOptionalDirectoryLinks,
    {
      ...ygoStoryItineraryBlock,
      title: "Duel Monsters through VRAINS — main story and optional directories",
    },
    {
      type: "faq",
      title: "How to use this FAQ",
      items: [
        {
          question: "How do I follow only the story?",
          answer:
            "Read the ordered objectives in each story stop and ignore the Take a break box. Open the next anime section when the current range is clear. No optional pack, reverse duel, or Duelist Challenge is required simply to advance the plot.",
        },
        {
          question: "When should a completionist take an optional break?",
          answer:
            "Use the Leave the story here timing at the end of a story stop, or buy a pack immediately when its unlock scenario appears. Follow the linked optional chapter until the stated Return when condition is satisfied. Early Demise/Blue-Eyes, midgame staple, and late VRAINS breaks give the largest power gains.",
        },
        {
          question: "Are these conventional timed side quests?",
          answer:
            "No. Link Evolution has no conventional side-quest log in this route. Its optional work is scenario-locked packs, Reverse Duels, Duelist Challenges, replays, and limited formats. Packs do not expire, and losing does not permanently lock a reward.",
        },
        {
          question: "How do character packs and Duelist Challenges differ?",
          answer:
            "A character pack unlocks from one exact normal scenario and is opened with DP in the Card Shop. A Duelist Challenge requires all of that character’s normal and reverse appearances. The individual cards in the optional chapters spell out both kinds of requirements.",
        },
        {
          question: "Why do pack size and DP figures need a caveat?",
          answer:
            "The dedicated Card Shop reference lists 400 DP and eight cards, seven Commons and one Rare, for a normal pack. Grandpa Muto costs 200 DP. An older guide says ten cards, so the source conflict is real. Use the shop display in your patched installation as the authority.",
        },
        {
          question: "Does the game version matter?",
          answer:
            "Yes. Link Evolution received the March 24, 2020 update with the expanded card pool, VRAINS content, and the rules commonly called Master Rule 5. An unpatched installation can be missing cards, packs, and scenarios used by this route.",
        },
      ],
    },
    {
      type: "table",
      title: "Pack and DP rules used by the optional cards",
      columns: ["Topic", "Route rule"],
      rows: [
        [
          "Character pack unlock",
          "Clear the exact named scenario. Pack access is permanent and does not use a conventional timed quest window.",
        ],
        [
          "Normal pack price",
          "400 DP, except Grandpa Muto at 200 DP. Card rewards still come from random openings rather than direct card purchases.",
        ],
        [
          "Pack contents",
          "The dedicated Card Shop reference lists eight cards, seven Commons and one Rare. An older guide says ten, so verify against the patched game.",
        ],
        [
          "Copies and completion",
          "The game stores up to three copies. Excess copies have no refund value, and a pack eventually becomes unavailable after all its cards are maxed.",
        ],
        [
          "Challenge unlocks",
          "Complete every normal and reverse appearance for the character before treating a locked Challenge as a bug.",
        ],
        [
          "Farming choice",
          "A win generally supplies three cards and a loss or surrender generally supplies one. Use quick wins for cards and The Gore’s favorable setup for raw DP.",
        ],
      ],
    },
    ygoMissableTimeline,
    ygoIntegratedLinks,
  ],
};

function makeCampaignSection(
  id: string,
  navLabel: string,
  kicker: string,
  title: string,
  summary: string,
  stageIndexes: number[],
  notes: string[][],
): GuideSection {
  const optionalSpec = ygoOptionalSpecs.find(
    (spec) => spec.storySectionId === id,
  );
  const blocks: GuideBlock[] = [];

  if (optionalSpec) {
    blocks.push({
      type: "links",
      title: "Story-first optional directory",
      items: [
        {
          label: `Go to Optional Content ${optionalSpec.number} — ${optionalSpec.storyLabel}`,
          url: `${ygoGamePath}/${optionalSpec.id}`,
        },
        {
          label: "Open the full-route story and optional directory",
          url: `${ygoGamePath}/${ygoFullRouteId}`,
        },
      ],
    });
  }

  blocks.push(
    {
      ...ygoStoryItineraryBlock,
      type: "itinerary" as const,
      id: `${id}-itinerary`,
      title: `${title} — main story route`,
      stages: stageIndexes.map((index) => ygoStoryItineraryBlock.stages[index]),
    },
    {
      type: "table",
      title: "Notable cards and encounters",
      columns: ["Find", "Where / how to get it", "Why it matters"],
      rows: notes,
    },
  );

  return {
    id,
    navLabel,
    kicker,
    title,
    summary,
    icon: "map",
    blocks,
  };
}

export const yuGiOhIntegratedSections: GuideSection[] = [
  ygoFullRouteSection,
  makeCampaignSection(
    "ygo-dm-integrated",
    "Duel Monsters",
    "Campaign I · 32 scenarios",
    "Duel Monsters: build the first OTK deck",
    "Follow the story through all 32 scenarios. Use the linked Optional 1 breaks for the six individual pack walkthroughs, early Demise or Blue-Eyes upgrades, and the named Challenge unlocks.",
    [0, 1, 2, 3],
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
  ygoOptionalSections[0],
  makeCampaignSection(
    "ygo-gx-integrated",
    "GX",
    "Campaign II · 32 scenarios",
    "GX: Cyber Dragon, HERO, and the hard Jaden duels",
    "Follow the 32-scenario story while Optional 2 holds each character pack, the exact scenario unlock, and the individual Marcel, Jesse, and Yubel Challenge walkthroughs.",
    [4, 5],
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
  ygoOptionalSections[1],
  makeCampaignSection(
    "ygo-5ds-integrated",
    "5D’s",
    "Campaign III · 32 scenarios",
    "5D’s: build a real Synchro curve",
    "Keep the story moving through all 32 scenarios. Optional 3 has the six separate 5D’s pack cards, Trudge’s reverse-duel procedure, and Yusei’s Challenge card.",
    [6, 7],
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
  ygoOptionalSections[2],
  makeCampaignSection(
    "ygo-zexal-integrated",
    "ZEXAL",
    "Campaign IV · 26 scenarios",
    "ZEXAL: Xyz, Mermail, and Bujin",
    "Follow the 26-scenario story and choose one engine. Optional 4 separates Cathy, Quinton, Kite, Shark, and Yuma into full pack walkthroughs with exact unlock scenarios and deckbuilding stops.",
    [8, 9],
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
  ygoOptionalSections[3],
  makeCampaignSection(
    "ygo-arcv-integrated",
    "ARC-V",
    "Campaign V · 33 scenarios",
    "ARC-V: Pendulum, D/D/D, and Challenge staples",
    "Keep the 33-scenario story readable. Optional 5 holds all five individual pack cards and separate Chojiro, Lulu, Yuri, and Kite Challenge walkthroughs for the targeted staples.",
    [10, 11],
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
  ygoOptionalSections[4],
  makeCampaignSection(
    "ygo-vrains-integrated",
    "VRAINS",
    "Campaign VI · 28 scenarios",
    "VRAINS: Link-era decks and The Gore farm",
    "Finish the 28-scenario story with a modern deck. Optional 6 contains every VRAINS pack, Windy’s exact reverse requirements, and The Gore’s documented DP loop.",
    [12, 13],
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
  ygoOptionalSections[5],
  makeCampaignSection(
    "ygo-completion-integrated",
    "Completion",
    "Post-campaign · cleanup",
    "Completion: Challenges, playsets, and Battle Packs",
    "Use the in-game counters for targeted cleanup. Optional 7 holds the individual Duel Master, Duelist Alliance, pack-playset, Sealed, and Draft walkthroughs. No conventional timed quest cleanup exists.",
    [14],
    [
      [
        "Duel Master and Duelist Alliance",
        "Use the in-game completion tracker",
        "Normal and reverse appearances plus Duelist Challenge cleanup",
      ],
      [
        "Pack playsets",
        "Card Shop after the campaign",
        "Stop at the desired copies and avoid wasting DP on completed packs",
      ],
      [
        "The Gore",
        "Duelist Challenges → VRAINS after all appearances",
        "Approximately 900 DP in the documented favorable surrender setup",
      ],
      [
        "Battle Pack Sealed and Draft",
        "Main menu Battle Pack modes",
        "Optional limited-format play that does not replace campaign requirements",
      ],
    ],
  ),
  ygoOptionalSections[6],
  {
    id: "ygo-missables",
    navLabel: "Availability notes",
    kicker: "Reference",
    title: "What is and is not time-limited",
    summary:
      "Link Evolution has no conventional timed story branches. This table separates replayable content from RNG and completion requirements.",
    icon: "flag",
    blocks: [ygoMissableTimeline, ygoIntegratedLinks],
  },
];