import type { GuideSection } from "../types";

export const yuGiOhPowerSections: GuideSection[] = [
  {
    id: "ygo-power-route",
    navLabel: "Power route",
    kicker: "Deck & DP efficiency",
    title: "When to stop dueling the story and farm power",
    summary:
      "A collection-first route: unlock the right packs, assemble one fast User Deck, farm only the cards that matter, and return to the campaign when your deck can clear encounters quickly.",
    icon: "compass",
    blocks: [
      {
        type: "callout",
        tone: "tip",
        title: "The power rule",
        body: "Do not try to clear all six campaigns with six incomplete anime decks. Build one fast User Deck, use it to unlock packs and Challenges, and only then assemble thematic decks. A story duel that takes ten minutes is usually less efficient than a short farm that makes every later duel faster.",
      },
      {
        type: "detour",
        id: "ygo-detour-dm-packs",
        title: "Duel Monsters: unlock the early pack engine",
        when: "From the start through Duel Identity (DM scenario 13), before pushing deep into the other anime hubs.",
        goal: "Unlock Grandpa Muto, Mai, Bakura, Joey, Kaiba, and Yugi packs and assemble the Demise/Blue-Eyes shell.",
        steps: [
          "Start with the Fusion Structure Deck as a bridge. Use First of the Dragons against Bonz if you have it, while respecting Raigeki and Dark Hole.",
          "Clear The Heart of the Cards for Grandpa Muto, The Ultimate Great Moth for Mai, Attack from the Deep for Bakura, PaniK Attack for Joey, A Duel of Tears for Kaiba, and Duel Identity for Yugi.",
          "Buy the cards your current deck needs rather than opening every pack evenly. Grandpa’s pack costs 200 DP; normal packs cost 400 DP.",
          "Target Megamorph, Advanced Ritual Art, Demise, Manju/Impcantation pieces, Doom Dozer, Blue-Eyes White Dragon, and Silver’s Cry.",
          "Use Bonz’s Armageddon Challenge for Ritual cards and Kaiba’s Challenge for Blue-Eyes/Silver’s Cry if pack RNG is slow.",
        ],
        payoff: [
          "The core of an early OTK deck by DM scenario 11",
          "A practical Blue-Eyes alternative through Chaos MAX",
          "Enough pack access to stop relying on Story Decks",
        ],
        returnWhen:
          "The Demise shell or a functional Blue-Eyes plan is assembled. Do not keep buying packs for cards your current build cannot use.",
      },
      {
        type: "detour",
        id: "ygo-detour-demise-otk",
        title: "Assemble the Demise OTK before campaign grinding",
        when: "After the Joey and Kaiba packs are available, before spending hours on difficult story or reverse duels.",
        goal: "Turn the early shell into a repeatable one-turn win so future unlocks and farms take less time.",
        steps: [
          "Use a roughly 40-card list with Demise, Advanced Ritual Art, Contract with the Abyss, Manju of the Ten Thousand Hands, and the Impcantation engine.",
          "Find Demise and Advanced Ritual Art, Ritual Summon Demise, and destroy cards with its effect.",
          "Put Doom Dozer or Blue-Eyes White Dragon into the Graveyard with Silver’s Cry, or use an existing Doom Dozer.",
          "Equip a large monster with Megamorph while your Life Points are lower and attack for the OTK.",
          "If you cannot find the pieces consistently, use Fusion Structure Deck games and targeted Bonz/Kaiba Challenge runs to smooth out the collection.",
        ],
        payoff: [
          "Fast story clears and faster card farming",
          "Three card rewards per quick win instead of one from a slow loss",
          "A deck that can be carried into every anime campaign",
        ],
        returnWhen:
          "The deck can produce its intended opening often enough to win quickly. If it still bricks constantly, add consistency rather than more boss monsters.",
      },
      {
        type: "detour",
        id: "ygo-detour-staple-farm",
        title: "Farm staples before buying more packs",
        when: "Once your early deck can win or surrender quickly, and before spending thousands of DP on later packs.",
        goal: "Acquire high-impact interaction from Duelist Challenges instead of hoping for it in random packs.",
        steps: [
          "Check the in-game Card Shop/Challenge card locations before buying. The same card can be in an unexpected pack or only in Challenges.",
          "Farm Valon for Ghost Ogre & Snow Rabbit if accessible, and Chojiro Tokumatsu, Lulu, or Yuri for Ash Blossom & Joyous Spring.",
          "Use Lulu or Kite’s Challenge for targeted Fur Hire/Burning Abyss cards if you are moving toward those archetypes.",
          "Buy core board interaction such as Raigeki, Dark Hole, Harpie’s Feather Duster, Torrential Tribute, Mirror Force, Solemn Strike/Warning, and Infinite Impermanence from the packs listed in the collection section.",
          "Stop buying a pack once you own three copies of everything relevant; excess copies can be discarded without refund.",
        ],
        payoff: [
          "More interruption per DP than blind pack opening",
          "Access to staples that are not reliably available in the shop",
          "A cleaner transition into midgame archetypes",
        ],
        returnWhen:
          "Your deck has enough generic interaction to protect its combo. Do not farm every listed staple before returning to the campaign.",
      },
      {
        type: "detour",
        id: "ygo-detour-midgame-deck",
        title: "Choose a midgame deck instead of over-upgrading Demise",
        when: "After the early Demise shell has unlocked the campaign, or when the Kaiba/Chalislime upgrades are no longer changing your win rate.",
        goal: "Move to a deck that is stronger for mid/late campaign and Challenge farming.",
        steps: [
          "For the simplest documented transition, build Blue-Eyes Chaos MAX Dragon from the Seto Kaiba pack and use its direct pressure against AI opponents.",
          "If you prefer another theme, choose one coherent engine: Cyber Dragon, Salamangreat, Sky Striker, Trickstar, Crusadia, Burning Abyss, or a compact Xyz/Link strategy.",
          "Do not combine Pendulum, Fusion, Synchro, Xyz, and Link cards without support for each mechanic. Pick one primary summoning plan per deck.",
          "Use generic removal and interaction from the staple table rather than filling the deck with more high-Level bosses.",
        ],
        payoff: [
          "A stronger deck for late campaigns and Challenges",
          "Less reliance on one Ritual opening",
          "A collection that remains useful beyond the early unlock grind",
        ],
        returnWhen:
          "The new deck is consistent enough to clear its target encounters. Demise remains a useful early/farming tool, but it is not a mandatory permanent build.",
      },
      {
        type: "detour",
        id: "ygo-detour-gore-dp",
        title: "The Gore: late-game DP farm",
        when: "When The Gore’s Duelist Challenge is unlocked through VRAINS completion.",
        goal: "Finish the collection without hundreds of slow campaign duels.",
        steps: [
          "Go to Single Player → Duelist Challenges → VRAINS → The Gore.",
          "If The Gore wins rock-paper-scissors, it often chooses to go second. Surrender immediately on your first turn for approximately 900 DP in the documented setup.",
          "Repeat the cycle. At roughly 900 DP per cycle, two cycles produce 1,800 DP—enough for four normal packs with 200 left over before accounting for failed or slow cycles.",
          "Switch to quick wins when you need three cards per encounter instead of raw DP.",
        ],
        payoff: [
          "The most efficient documented late-game DP loop",
          "Fast completion of remaining packs and playsets",
          "Less time spent replaying low-value campaign duels",
        ],
        returnWhen:
          "The remaining cards are bought or the pack is no longer available because your playsets are complete. Do not quote a fixed DP/hour; menu speed and RNG change it.",
      },
      {
        type: "detour",
        id: "ygo-detour-reverse-completion",
        title: "Reverse Duels and Duelist Challenges",
        when: "After each campaign’s normal scenarios, or whenever a Challenge/avatar is still locked.",
        goal: "Clear the actual completion requirement instead of replaying normal duels that no longer unlock anything.",
        steps: [
          "Check every normal and reverse appearance of the character, not just the final boss encounter.",
          "Use Story Decks only if you want the intended anime challenge. Use a fast User Deck for efficient unlocks.",
          "For difficult reverse cases such as Windy vs Soulburner, prioritize a fast OTK rather than trying to repair the weak Story Deck over a long game.",
          "Once a Challenge is unlocked, decide whether its card pool is worth farming before moving to the next character.",
        ],
        payoff: [
          "Duelist Challenge and avatar unlocks",
          "Cards needed to complete Deck Recipes",
          "Progress toward Duel Master and Duelist Alliance without blind replaying",
        ],
        returnWhen:
          "All appearances for the target character are complete and its Challenge rewards are no longer useful.",
      },
      {
        type: "table",
        title: "Power priorities by collection stage",
        columns: ["Stage", "Do this", "Avoid this"],
        rows: [
          [
            "DM 1–11",
            "Unlock the six DM packs and assemble Demise or Blue-Eyes.",
            "Buying every pack evenly or trying to build all six anime themes at once.",
          ],
          [
            "Early Challenges",
            "Farm Bonz/Kaiba and targeted staples such as Ghost Ogre/Ash Blossom.",
            "Assuming every desired card is in the shop.",
          ],
          [
            "Midgame",
            "Switch to Chaos MAX or one coherent archetype and add generic interaction.",
            "Adding more boss monsters without search, recovery, or a summoning plan.",
          ],
          [
            "Late collection",
            "Use The Gore DP loop and quick wins for targeted cards.",
            "Quoting a fixed DP/hour or replaying slow story duels for no unlock.",
          ],
          [
            "Completion",
            "Clear normal and reverse appearances, then farm only the Challenges with useful rewards.",
            "Assuming a locked Challenge is bugged before checking reverse encounters.",
          ],
        ],
      },
      {
        type: "links",
        title: "Power-route references",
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
            label: "iMore — The Gore and User Deck farming",
            url: "https://www.imore.com/yu-gi-oh-legacy-duelist-link-evolution-tips-tricks",
          },
          {
            label: "Yugipedia — Card Shop mechanics",
            url: "https://yugipedia.com/wiki/Yu-Gi-Oh!_Legacy_of_the_Duelist:_Link_Evolution/Card_Shop",
          },
        ],
      },
    ],
  },
];