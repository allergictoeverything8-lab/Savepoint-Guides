import type { GuideSection } from "../types";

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
          body: "In the 2020 update, Fusion, Synchro and Xyz Monsters summoned from the face-down Extra Deck can enter Main Monster Zones. Links and face-up Pendulums summoned from the Extra Deck still need an Extra Monster Zone or a linked Main Monster Zone.",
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
          body: "Compare the shop and challenge sources. Varis has Impcantation Chalislime. Leo/Luna has Ash Blossom and Ghost Ogre, which are also available through challenges.",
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
  title: "Demise, Blue-Eyes Chaos MAX and Salamangreat",
  summary:
    "Choose Demise to clear the field, Chaos MAX to punish low DEF or Salamangreat for first-turn control. Tools → Deck lab has the complete 40-card Main Decks, Extra Decks and opening tests.",
  icon: "sword",
  blocks: [
    {
      type: "links",
      title: "Full deck lists",
      items: [
        {
          label: "Browse the Deck Build Appendix",
          url: "/game/yugioh-legacy-link-evolution/ygo-deck-appendix",
        },
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Use the 2020 ranked limits",
      body: "Count copies across Main, Extra and Side Decks together. Gazelle and Salamangreat Circle are limited to one each. Lady Debug and Ash Blossom are capped at two each. Miragestallio is forbidden.",
    },
    {
      type: "table",
      title: "1. Demise Armageddon OTK",
      columns: ["Source", "Priority cards"],
      rows: [
        ["Grandpa Muto", "3 Megamorph. While you are behind on LP, this doubles the equipped monster’s original ATK."],
        ["Joey Wheeler", "3 Demise, King of Armageddon, 3 Advanced Ritual Art and 3 Manju of the Ten Thousand Hands. Joey also has Sonic Bird, Preparation of Rites, Candoll, Talismandra, Bookstone and Penciplume."],
        ["Seto Kaiba", "3 Blue-Eyes White Dragon and 3 Silver’s Cry. Keep at least one White Dragon in Deck for Advanced Ritual Art."],
        ["Varis", "3 Impcantation Chalislime and 1 Impcantation Inception complete the Ritual engine. Preparation of Rites can search Level 7 Chalislime. Demise is Level 8."],
        ["Challenge alternatives", "Bonz’s Armageddon includes Demise, Manju and Advanced Ritual Art. Kaiba’s Wrath of the Dragon includes Blue-Eyes White Dragon and Silver’s Cry."],
      ],
    },
    {
      type: "steps",
      title: "Demise • Go second",
      items: [
        {
          title: "Find the missing half",
          body: "Reveal Advanced Ritual Art for Candoll to bring Talismandra from Deck and search Demise. With Demise in hand, reveal it for Talismandra to bring Candoll and search the Ritual Spell. Manju can find either piece.",
        },
        {
          title: "Clear the field before reviving Blue-Eyes",
          body: "Use Advanced Ritual Art to send Blue-Eyes White Dragon from Deck to the GY and Ritual Summon Demise. With more than 2000 LP, pay 2000 to destroy all other cards. Hold your Equip Spell and revival until the wipe resolves. Silver’s Cry then revives the Dragon Normal Monster from your GY.",
        },
        {
          title: "Attack with Blue-Eyes first",
          body: "From 8000 LP each, the payment puts you behind. Equip Megamorph to the revived Blue-Eyes and attack directly for 6000, then attack with Demise for 2400. Reversing the order can put you ahead and halve Blue-Eyes’ ATK. If the opponent gained LP, check whether 8400 is enough.",
        },
        {
          title: "If Megamorph is missing",
          body: "With no face-up Impcantations, overlay both Level 8s for Number 97. Use it to summon Number 100 with Number 38 attached. Detach for at least 9000 ATK. After Number 97 resolves you cannot Special Summon again that turn, and only Number 100 can attack.",
        },
      ],
    },
    {
      type: "table",
      title: "2. Blue-Eyes Chaos MAX",
      columns: ["Source", "Priority cards"],
      rows: [
        ["Seto Kaiba", "3 Blue-Eyes Chaos MAX Dragon, 3 Blue-Eyes White Dragon, 3 The Melody of Awakening Dragon, 2 Chaos Form and 2 Blue-Eyes Alternative White Dragon."],
        ["Joey and Varis", "Reuse Advanced Ritual Art, Manju and the Impcantations from Demise."],
        ["Bakura", "3 Creature Swap. Keep a 0 DEF Impcantation in Defense Position to give to the opponent."],
        ["Blue Angel and Declan", "2 Lightning Storm from Blue Angel and 2 Called by the Grave from Declan. Use Storm before establishing face-up cards."],
      ],
    },
    {
      type: "steps",
      title: "Chaos MAX • Go second",
      items: [
        {
          title: "Keep a defender",
          body: "A direct attack deals 4000. A hit on a 0 DEF monster in Defense Position deals 8000. Use Lightning Storm on the back row when that leaves a good battle target or a monster to swap.",
        },
        {
          title: "Choose the Ritual Spell",
          body: "Send White Dragon from Deck with Advanced Ritual Art. If Melody found both White Dragon and Chaos MAX, tribute White Dragon from hand for Chaos Form instead. Chaos Form can also banish White Dragon from the GY toward the exact Level requirement.",
        },
        {
          title: "Trade an Impcantation",
          body: "When both players control a monster, use Creature Swap and choose your Defense Position Impcantation. The opponent chooses what to give you. Attack the donated monster with Chaos MAX. Without a swap, aim for the lowest DEF available.",
        },
        {
          title: "Plan the follow-up",
          body: "A 1000 DEF target gives 6000 piercing damage, leaving 2000 to cover against an opponent who started at 8000. Chaos MAX resists opposing targeting and destruction effects. Save another Ritual line against non-targeting removal.",
        },
      ],
    },
    {
      type: "table",
      title: "3. Salamangreat Balelynx Link Engine",
      columns: ["Source", "Priority cards"],
      rows: [
        ["Soulburner", "1 Gazelle, 1 Circle, 3 Spinny, 3 Balelynx, 3 Sunlight Wolf, 2 Roar and 1 Rage. Also collect Fowl and Pyro Phoenix."],
        ["Playmaker", "Foxy, Jack Jaguar, Falco, Meer, Sanctuary, Will of the Salamangreat and Heatleo. Lady Debug and Flame Bufferlo give the deck additional Normal Summons."],
        ["Ai", "3 Cynet Mining and 1 Update Jammer. Mining sends a card from hand to find a Level 4 or lower Cyberse monster such as Gazelle."],
        ["Other interaction", "2 Ash Blossom from Leo/Luna, 2 Effect Veiler from Yusei, 3 Called by the Grave from Declan and 2 Infinite Impermanence from Bastion."],
      ],
    },
    {
      type: "steps",
      title: "Salamangreat • Go first",
      items: [
        {
          title: "Open Spinny and Gazelle",
          body: "Normal Summon Spinny and use it for Balelynx. Search Sanctuary with Balelynx. Spinny going to the GY lets you Special Summon Gazelle from hand. Use Gazelle to send Salamangreat Roar from Deck to the GY.",
        },
        {
          title: "Recover Roar",
          body: "Link Balelynx and Gazelle into Sunlight Wolf. Activate Sanctuary and use the first Wolf alone to Link Summon a second Wolf. Use the second Wolf to return Roar to hand and set it for the opponent’s turn.",
        },
        {
          title: "If you start with only Gazelle",
          body: "Normal Summon Gazelle and send Spinny. Make Balelynx, search Sanctuary and revive Spinny. Link Balelynx and Spinny into Wolf. This produces Wolf but still needs a trap in hand for immediate interruption.",
        },
        {
          title: "Protect the board",
          body: "Banish Balelynx from the GY to prevent destruction of your Salamangreat cards once that turn. Roar needs a Salamangreat Link on the field to negate an activation. Rage can target a Wolf made with another Wolf and destroy up to two opposing cards.",
        },
        {
          title: "Recover Gazelle",
          body: "With Jack Jaguar in the GY, shuffle another Salamangreat monster from the GY into the Deck to summon Jaguar to Wolf’s arrow. Recover Gazelle with Wolf. You cannot summon or set another monster with the recovered name for the rest of the turn.",
        },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Read the opening tests alongside the play",
      body: "A hand can start the engine and still lack a finisher. For example, Demise and Advanced Ritual Art give you access to the field wipe. Reaching 8400 damage takes additional cards.",
    },
    {
      type: "links",
      title: "Deck-building references",
      items: [
        {
          label: "Konami — multiplayer list effective March 24, 2020",
          url: "https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=limited",
        },
        {
          label: "Link Evolution Pro — updated card shop",
          url: "https://www.linkevolutionpro.com/updated-card-shop-guide",
        },
        {
          label: "Link Evolution Pro — ranked Forbidden & Limited list",
          url: "https://www.linkevolutionpro.com/forbidden-limited-list",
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
