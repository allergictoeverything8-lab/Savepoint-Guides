import type { GuideSection } from "../types";
import { banlist2020Source } from "./banlist-2020";

export const ygoTipsSection: GuideSection = {
  id: "ygo-tips",
  navLabel: "Tips & tricks",
  kicker: "Duel & collection efficiency",
  title: "Ten practical rules for faster duels and a cleaner collection",
  summary:
    "Patch first, play one efficient User Deck, spend DP only on cards you can actually use, and stop each farm when the next unlock is worth more. These rules keep the campaign and collection moving without wasted packs or blind replays.",
  icon: "list",
  blocks: [
    {
      type: "callout",
      tone: "warning",
      title: "Update before trusting any card or pack list",
      body: "Link Evolution launched with Master Rule 4 and received the free March 24, 2020 update for the April 2020 rules commonly called Master Rule 5. That update also expanded the card pool and added VRAINS. An unpatched installation can be missing the Varis and Ai packs, Impcantation Chalislime, The Gore farm, and other later material. The banlist is also a fixed game-specific list rather than a live TCG/OCG list, so use the in-game legality indicator instead of an external database.",
    },
    {
      type: "steps",
      title: "Ten practical efficiency tips",
      items: [
        {
          title: "1. Install the update, then check the rule and card pool",
          body: "Confirm Master Rule 5 and VRAINS before planning a collection. Under these rules, face-down Fusion, Synchro, and Xyz Monsters can use Main Monster Zones, while Link Monsters and face-up Pendulum Monsters still need an Extra Monster Zone or a linked zone.",
        },
        {
          title: "2. Make one User Deck the default; treat Story Decks as optional",
          body: "Story Decks sell the intended anime duel, but their contents cannot be inspected beforehand and they add no cards to your Trunk. A strong User Deck is faster for unlocks, does not lock campaign progress, and can be reused in every hub. Save Story Decks for rematches you actually want to experience.",
        },
        {
          title: "3. Keep the Main Deck near 40 cards",
          body: "Forty cards is the practical minimum for consistency. Add more cards only when they serve the deck’s plan. If Demise needs its Ritual cards or a Link deck needs its bodies and spells, another unsearchable boss usually makes the opening worse rather than better.",
        },
        {
          title: "4. Buy packs for targets, not for even spending or instant playsets",
          body: "Grandpa Muto costs 200 DP; normal character packs cost 400 DP. Open the pack that improves the current deck, then leave. A pack becomes unavailable once every card is at three copies, and excess shop copies can be discarded without refund, so finishing a playset during the campaign is usually a poor first purchase.",
        },
        {
          title: "5. Check the actual location before spending DP",
          body: "Use the in-game shop and Challenge reward displays, then compare them with the Card Shop and Challenge references. Shay unexpectedly holding the Sky Striker core and Varis holding Impcantation Chalislime are reminders that a card’s home is not always obvious. Some hand traps are better treated as Challenge targets than shop purchases.",
        },
        {
          title: "6. Clear normal and reverse appearances for Challenges",
          body: "A character’s final story duel alone does not necessarily unlock its Duelist Challenge. Check every normal appearance and every matching reverse appearance first. If the portrait is still locked, recheck the Campaign and Reverse Duel menus before calling it a bug.",
        },
        {
          title: "7. Use The Gore for DP, not as a universal card farm",
          body: "After VRAINS completion, go to Single Player → Duelist Challenges → VRAINS → The Gore. In the documented setup, The Gore often chooses to go second after winning rock-paper-scissors, allowing an immediate first-turn surrender for approximately 900 DP. Treat that number as setup- and version-dependent, not a guaranteed rate or a fixed DP-per-hour claim.",
        },
        {
          title: "8. Choose quick wins or fast exits by reward",
          body: "A win generally awards three cards, while a loss or surrender generally awards one. Farm quick wins when a specific card matters; use a favorable surrender loop when raw DP matters more. Losing still awards something, so a hopeless long duel is usually not worth playing out.",
        },
        {
          title: "9. Understand Deck, Trunk, and Recipe rules before rebuilding",
          body: "The Trunk stores owned cards. Deck Recipes are shopping lists, not free decks: loading one pulls available cards from the Trunk, and missing cards still need to be earned. For Match play, use a 40–60-card Main Deck, an Extra Deck of up to 15, and a Side Deck of up to 15.",
        },
        {
          title: "10. Stop farming when the next unlock is the bigger upgrade",
          body: "Stop buying a pack when the current deck’s useful targets are covered, stop a Challenge when another reward pool is better, and stop upgrading Demise when new cards no longer change its win rate. Full playsets, avatars, and every optional theme can wait until the campaign and a reliable midgame deck are finished.",
        },
      ],
    },
    {
      type: "table",
      title: "Pack, reward, and playset rules",
      columns: ["Item", "Practical rule", "Source caveat"],
      rows: [
        [
          "Grandpa Muto pack",
          "200 DP. Prioritize Megamorph and useful generic removal early.",
          "The cheap pack is the exception, not the normal price.",
        ],
        [
          "Normal character packs",
          "400 DP. Buy for the cards that improve the current deck.",
          "The dedicated Card Shop reference lists eight cards; an older guide says ten. Trust the count in your patched installation.",
        ],
        [
          "Copies and completed packs",
          "The game stores up to three copies. A fully completed pack eventually disappears.",
          "Do not expect a refund for excess copies.",
        ],
        [
          "Quick win",
          "Generally three card rewards, making it the better targeted-card option.",
          "Exact pools and rewards should be checked in the current Challenge display.",
        ],
        [
          "Loss or surrender",
          "Generally one card, with DP still awarded.",
          "The Gore’s approximately 900-DP surrender is a documented favorable setup, not a universal value.",
        ],
      ],
    },
    {
      type: "steps",
      title: "The Gore late-game DP loop",
      items: [
        {
          title: "Unlock the Challenge honestly",
          body: "Clear VRAINS scenarios 2, 10, and 24 plus all three corresponding reverse appearances. VRAINS scenario 24, Unbreakable Spirit, completes the listed normal appearance set.",
        },
        {
          title: "Open the right menu",
          body: "Select Single Player → Duelist Challenges → VRAINS → The Gore. Use a deck that can surrender immediately without needing a long setup.",
        },
        {
          title: "Check the turn order each cycle",
          body: "If The Gore wins rock-paper-scissors, it often chooses to go second in the documented setup. When that happens, surrender on your first turn. Do not force the loop when the setup is not favorable.",
        },
        {
          title: "Convert DP into targeted purchases",
          body: "At roughly 900 DP per favorable cycle, two cycles fund about 1,800 DP before failed or slow cycles. Buy the missing targets, then switch to quick wins when you need three card rewards per encounter. Stop when the remaining packs no longer justify the time.",
        },
      ],
    },
    {
      type: "table",
      title: "Deck, Trunk, and Recipe rules",
      columns: ["System", "What to remember"],
      rows: [
        [
          "Main Deck",
          "Use 40–60 cards for Match play; near 40 is the consistency default for this route.",
        ],
        [
          "Extra Deck and Side Deck",
          "Up to 15 cards each for Match play. Only include Extra Deck mechanics the deck can actually support.",
        ],
        [
          "Trunk",
          "Your owned-card storage. Packs and Challenges feed the Trunk; Story Decks do not.",
        ],
        [
          "Deck Recipes",
          "A Recipe is a list, not a free deck. It draws from the Trunk and cannot supply missing cards.",
        ],
        [
          "Story Decks",
          "Scenario-specific and hidden until play. They are for the intended anime experience, not collection efficiency.",
        ],
        [
          "Legality",
          "Use the fixed in-game list and legality indicator. Community reports about PvE permission do not establish an official exception for online play.",
        ],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "The best farm has an exit condition",
      body: "Before opening a pack or starting a Challenge cycle, name the card or unlock you want and the point at which you will stop. A small Demise or Blue-Eyes improvement that speeds up every later duel is worth more than a complete playset of cards you will never draw.",
    },
    {
      type: "links",
      title: "Efficiency references",
      items: [
        {
          label: "Gamepretty — Early Demise route",
          url: "https://gamepretty.com/yu-gi-oh-legacy-of-the-duelist-link-evolution-beginners-deck-guide/",
        },
        {
          label: "Link Evolution Pro — Challenge card locations",
          url: "https://www.linkevolutionpro.com/challenge-mode-guide",
        },
        {
          label: "Yugipedia — Card Shop mechanics",
          url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
        },
        {
          label: "iMore — The Gore and User Deck farming",
          url: "https://www.imore.com/yu-gi-oh-legacy-duelist-link-evolution-tips-tricks",
        },
        {
          label: "Konami — March 2020 update",
          url: "https://www.konami.com/games/eu/en/topics/15437/",
        },
      ],
    },
  ],
};

export const ygoBuildsSection: GuideSection = {
  id: "ygo-builds",
  navLabel: "Deck builds",
  kicker: "Suggested decks",
  title: "Three usable shells: Demise OTK, Blue-Eyes Chaos MAX, and Salamangreat",
  summary:
    "These are deliberately labeled shells, not verified full 40-card lists or exact copy counts. Acquire the named cores from the documented packs and Challenges, then fill the remaining slots with generic interaction and a legal, functional curve for your own Trunk.",
  icon: "sword",
  blocks: [
    {
      type: "callout",
      tone: "warning",
      title: "Shell first, then verify your own deck editor",
      body: "Do not treat any row below as an exact recipe. Keep the Main Deck legal and near 40 cards, include enough monsters and support to perform the intended summons, and add interaction before extra bosses. The game uses a fixed in-game banlist rather than a live TCG/OCG list, so confirm every card’s legality in your installation. Pack contents are random, and the references disagree on whether a normal pack has eight or ten cards; Grandpa Muto is 200 DP and normal packs are 400 DP.",
    },
    {
      type: "callout",
      tone: "info",
      title: "April 2020 online-play legality",
      body:
        "These shells follow the April 2020 Advanced Format list. Use 1× Monster Reborn and 1× Raigeki where listed, and no more than 3 copies of an Unlimited card. Pot of Greed, Graceful Charity, Harpie’s Feather Duster, and other Forbidden cards are not legal in online decks even if they appear in packs or PvE. Check the in-game legality indicator before saving a list.",
    },
    {
      type: "table",
      title: "1. Early Demise OTK — core / role",
      columns: ["Slot", "Core / role"],
      rows: [
        [
          "Ritual engine",
          "Demise, King of Armageddon; Advanced Ritual Art; Contract with the Abyss; Manju of the Ten Thousand Hands; Impcantation Candoll or Talismandra. These find or perform the Ritual Summon and make the opening repeatable.",
        ],
        [
          "Finishers",
          "Doom Dozer or Blue-Eyes White Dragon as the large body, with Blue-Eyes Chaos Dragon or Great Maju Garzett as alternatives when they fit the Level curve.",
        ],
        [
          "OTK pieces",
          "Silver’s Cry loads Doom Dozer or Blue-Eyes into the Graveyard; Megamorph turns the large monster into lethal damage after a Life Point swing.",
        ],
        [
          "Early flex",
          "Giant Flea, Girochin Kuwagata, Sonic Bird, and other Normal monsters are transitional tribute or Ritual support, not a competitive core.",
        ],
        [
          "Pack sources",
          "Grandpa Muto for Megamorph; Mai for Doom Dozer and tribute bodies; Bakura for Great Maju Garzett; Joey for the Ritual/Impcantation engine; Kaiba for Blue-Eyes and Silver’s Cry; Yugi for Monster Reborn.",
        ],
        [
          "Challenge sources",
          "Bonz’s Armageddon Challenge can cover Ritual pieces. Kaiba’s Challenge, after all normal and reverse appearances, is the targeted Blue-Eyes/Silver’s Cry alternative to pack RNG.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Demise OTK — assemble and pilot",
      items: [
        {
          title: "Acquire the shell at the early breakpoints",
          body: "Use the Fusion Structure Deck as a bridge. Clear The Heart of the Cards, The Ultimate Great Moth, PaniK Attack, A Duel of Tears, and Duel Identity for the relevant packs, then open only the packs that fill the current Ritual or finisher gap.",
        },
        {
          title: "Build around the combo, not a boss pile",
          body: "Aim for roughly 40 cards with the Ritual engine, a small finisher package, Megamorph/Silver’s Cry, and generic removal. Keep enough low-Level bodies to Ritual Summon and enough suitable targets for Silver’s Cry and Megamorph.",
        },
        {
          title: "Pilot the opening",
          body: "Find Demise and Advanced Ritual Art, Ritual Summon Demise, and use its effect to clear opposing cards. Put Doom Dozer or Blue-Eyes White Dragon into the Graveyard with Silver’s Cry, then equip a large monster with Megamorph while your Life Points are lower and attack for the OTK. If First of the Dragons is available, respect Raigeki and Dark Hole before committing.",
        },
        {
          title: "Upgrade with Impcantation Chalislime",
          body: "Varis’s pack unlocks at VRAINS scenario 21, Anything to Win. Replace Sonic Bird with Impcantation Chalislime to support the Impcantation search plan, and trim other transitional Normal bodies only while the Ritual and Level requirements still work.",
        },
        {
          title: "Stop when the deck has done its job",
          body: "Retire Demise from primary duty once it has unlocked the campaign and the Chalislime or Kaiba upgrades no longer improve its win rate. Keep it as a fast farm tool if useful, but move to Chaos MAX or one coherent archetype rather than adding more unsearchable bosses.",
        },
      ],
    },
    {
      type: "table",
      title: "2. Blue-Eyes Chaos MAX midgame — core / role",
      columns: ["Slot", "Core / role"],
      rows: [
        [
          "Boss core",
          "Blue-Eyes White Dragon and Blue-Eyes Chaos MAX Dragon. The Kaiba pack supplies the straightforward midgame transition and a direct attack plan against AI boards.",
        ],
        [
          "Setup and pressure",
          "Silver’s Cry helps put a large Blue-Eyes body where the deck can use it. Megamorph from Grandpa Muto and Doom Dozer from Mai remain optional carry-over pressure if they fit the build.",
        ],
        [
          "Consistency",
          "Use real search or draw support already owned, such as Pot of Duality or Pot of Desires, instead of adding more copies of monsters that cannot be Summoned.",
        ],
        [
          "Interaction",
          "Choose a compact package from Raigeki/Dark Hole, Mirror Force, Solemn cards from Alexis, Infinite Impermanence from Bastion, Book of Moon from Yuya, Called by the Grave from Declan, or Effect Veiler from Yusei.",
        ],
        [
          "Pack and Challenge sources",
          "Seto Kaiba’s pack unlocks at DM scenario 11, A Duel of Tears. Kaiba’s Duelist Challenge can target Blue-Eyes White Dragon and Silver’s Cry after every normal and reverse Kaiba appearance is complete.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Blue-Eyes Chaos MAX — assemble and pilot",
      items: [
        {
          title: "Build from the Kaiba package",
          body: "Open Kaiba’s pack for Blue-Eyes White Dragon, Silver’s Cry, Mirror Force, and the Chaos MAX path. Use Kaiba’s Challenge if the required Blue-Eyes pieces are not appearing. Keep a legal Level 8 curve rather than filling the deck with more bosses.",
        },
        {
          title: "Add consistency and interaction in small groups",
          body: "Pick a few cards that solve actual problems: draw or recovery to find the boss, removal for established boards, and one or two negates or non-destruction answers. Do not combine every staple listed above at the expense of the Blue-Eyes plan.",
        },
        {
          title: "Pilot for direct pressure",
          body: "Develop a Blue-Eyes body, clear or answer the opposing threat, and use Chaos MAX as the midgame attacker that forces the AI to respond. Keep removal for boosted or protected monsters instead of spending it on the first small body.",
        },
        {
          title: "Choose it over Demise for a simpler midgame",
          body: "Make the switch when you want less dependence on one Ritual opening, already own the Kaiba pieces, or need a stronger direct-pressure deck for later campaigns and Challenge farming. Demise remains useful for fast early clears and farming.",
        },
        {
          title: "Stop upgrading when the shell is stable",
          body: "Once the deck can find its boss, protect one key play, and clear its target encounters quickly, spend DP on a dedicated late-game engine instead of more Blue-Eyes support you do not need.",
        },
      ],
    },
    {
      type: "table",
      title: "3. Salamangreat late game — core / role",
      columns: ["Slot", "Core / role"],
      rows: [
        [
          "Verified Link core",
          "Salamangreat Balelynx, Sunlight Wolf, Rage, and Almiraj from Soulburner’s pack. These named cards are the best-supported late-game choice in the reviewed route material.",
        ],
        [
          "Main Deck material",
          "Use the Salamangreat/Cyberse bodies and additional support actually present in your Soulburner pulls and Trunk. The reviewed references do not verify a complete Main Deck list, so check the real cards before committing.",
        ],
        [
          "Link support",
          "Linkuriboh and Knightmare Phoenix/Unicorn from Playmaker’s pack provide a documented Link-oriented support direction without requiring a second anime theme.",
        ],
        [
          "Game plan",
          "Use inexpensive Cyberse material to establish the Salamangreat Link chain, recycle or rebuild with Balelynx and Sunlight Wolf, and hold Rage as interaction rather than spending every card on the first board.",
        ],
        [
          "Flex and interaction",
          "Lightning Storm from Blue Angel plus owned copies of Book of Moon, Called by the Grave, Infinite Impermanence, Solemn cards, Effect Veiler, or hand-trap rewards. Add only what the curve and Extra Deck can support.",
        ],
        [
          "Card sources",
          "Soulburner’s pack unlocks at VRAINS scenario 13, Blue Gal’s Here!; Playmaker’s pack unlocks at scenario 1, My Name is Playmaker. Farm generic hand traps from Valon, Chojiro, Lulu, or Yuri instead of hoping for them in packs.",
        ],
      ],
    },
    {
      type: "steps",
      title: "Salamangreat — assemble and pilot",
      items: [
        {
          title: "Confirm the core before changing decks",
          body: "Open Soulburner’s pack for Balelynx, Sunlight Wolf, Rage, and Almiraj, then inspect the actual Salamangreat/Cyberse bodies in your collection. If the Main Deck cannot feed the Links, finish the campaign with Chaos MAX or another stable deck while you gather the pieces.",
        },
        {
          title: "Assemble a legal shell",
          body: "Build near 40 cards around the verified Link core, enough Cyberse material to Summon it, Rage, and a small generic interaction package. Fill empty slots with useful spells, traps, and bodies from your Trunk rather than inventing a fixed list or adding unrelated Extra Deck mechanics.",
        },
        {
          title: "Pilot the Link turn",
          body: "Start with the least committal Link body, use Balelynx for resource recovery, and bring out Sunlight Wolf when its follow-up or protection matters. Keep Rage or another interruption for the opponent’s key turn instead of treating every card as combo material.",
        },
        {
          title: "Use flex slots to solve local problems",
          body: "Add Lightning Storm or owned generic interaction for established boards, and use Playmaker’s Link support only when it improves the same plan. Against Windy or Ai, prioritize a protected fast win and respect Extra Monster Zone and Link-arrow positioning.",
        },
        {
          title: "Stop building at a stable core",
          body: "Stop when the deck has enough Cyberse material, its verified Links, Rage, and interaction to win quickly and rebuild once. Further Salamangreat pulls are collection goals; they are not required before The Gore DP farm or remaining Challenge cleanup.",
        },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Keep the shell honest",
      body: "A build is usable when it has a summon plan, enough material, interaction, and a real win condition—not when every slot is filled with an anime boss. If a named core is not in your collection, keep the current deck and spend DP only after checking the actual shop or Challenge pool.",
    },
    {
      type: "links",
      title: "Deck-building references",
      items: [
        {
          label: "Open the full 40-card Deck Build Appendix",
          url: "/game/yugioh-legacy-link-evolution/ygo-deck-appendix",
        },
        {
          label: `Legality baseline — ${banlist2020Source.label}`,
          url: banlist2020Source.url,
        },
        {
          label: "Gamepretty — Early Demise deck and acquisition route",
          url: "https://gamepretty.com/yu-gi-oh-legacy-of-the-duelist-link-evolution-beginners-deck-guide/",
        },
        {
          label: "Link Evolution Pro — Challenge card locations",
          url: "https://www.linkevolutionpro.com/challenge-mode-guide",
        },
        {
          label: "TheGamer — Strong deck archetypes",
          url: "https://www.thegamer.com/yugioh-legacy-duelist-link-evolution-best-decks/",
        },
        {
          label: "Yugipedia — Card Shop mechanics",
          url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
        },
        {
          label: "Konami — March 2020 update",
          url: "https://www.konami.com/games/eu/en/topics/15437/",
        },
      ],
    },
  ],
};