import type { DeckBuild } from "../types";

export const deckBuildsB: DeckBuild[] = [
  {
    name: "Naturia Sacred Tree Lock",
    archetype: "Naturia",
    era: "5D’s",
    style: "Stun / control",
    power: "strong",
    difficulty: "easy",
    summary: "A classic stun shell built around Naturia’s two big Synchro Monsters. Beast and Barkion turn opposing Spell/Trap and monster effects into recurring Synchro Summons while the smaller Naturia names keep the engine stocked.",
    core: [
      "Naturia Beast",
      "Naturia Barkion",
      "Naturia Landoise",
      "Naturia Camellia",
      "Naturia Butterfly",
      "Naturia Rosewhip",
      "Naturia Cherries"
    ],
    flex: [
      "Naturia Sacred Tree",
      "Naturia Stinkbug",
      "Naturia Cliff",
      "Naturia Bamboo Shoot",
      "Book of Moon"
    ],
    plan: [
      "Use Butterfly and Cherries to recycle Earth monsters, then make Barkion first when monster effects are the main threat.",
      "Keep Beast for Spell/Trap-heavy turns and use its negation to trigger another Naturia Synchro Summon.",
      "Use Cliff or Sacred Tree to make the low-Level Naturia lineup easier to field.",
      "Attack with Landoise after the interrupt loop is established, and use Rosewhip to clear a key backrow card."
    ],
    source: "Crow pack — Digging Deeper (5D’s Challenge)"
  },
  {
    name: "Blackwing Synchro Rush",
    archetype: "Blackwing",
    era: "5D’s",
    style: "Swarm / Synchro aggro",
    power: "strong",
    difficulty: "medium",
    summary: "A tempo-driven Blackwing shell that uses Black Whirlwind searches and inexpensive Special Summons to produce fast Synchro pressure. It rewards careful sequencing and matchup-aware choices of when to commit the board.",
    core: [
      "Blackwing - Sirocco the Dawn",
      "Blackwing - Bora the Spear",
      "Blackwing - Kalut the Moon Shadow",
      "Blackwing - Shura the Blue Flame",
      "Blackwing - Blizzard the Far North",
      "Blackwing - Vayu the Emblem of Honor",
      "Black Whirlwind",
      "Blackwing Armor Master"
    ],
    flex: [
      "Blackwing Armed Wing",
      "Black-Winged Dragon",
      "Blackwing Tamer - Obsidian Hawk Joe",
      "Blackwing - Auster the South Wind",
      "Delta Crow - Anti Reverse"
    ],
    plan: [
      "Open Black Whirlwind to search the Blackwing that best matches the turn, then use Shura and Blizzard to build the field.",
      "Use Sirocco and Bora for immediate damage while saving Kalut for an opposing monster effect.",
      "Make Armor Master or Black-Winged Dragon when the Synchro line is available, using Vayu to recover key resources.",
      "Hold Delta Crow or Armed Wing until the opponent commits removal, then turn the tempo exchange into a finishing attack."
    ],
    source: "Crow pack — Digging Deeper (5D’s Challenge)"
  },
  {
    name: "Fabled Discard Beatdown",
    archetype: "Fabled",
    era: "5D’s",
    style: "Discard aggro / Synchro",
    power: "fun",
    difficulty: "easy",
    summary: "An aggressive Fabled shell where discards are fuel rather than costs. The deck chains Special Summons, searches, and small Synchro plays while Catsith and the Fabled Spells keep the hand moving.",
    core: [
      "The Fabled Catsith",
      "Fabled Krus",
      "Fabled Lurrie",
      "Fabled Ragin",
      "Fabled Kushano",
      "The Fabled Cerburrel",
      "The Fabled Ganashia",
      "Fabled Soulkius"
    ],
    flex: [
      "Fabled Raven",
      "Fabled Leviathan",
      "Fabled Valkyrus",
      "The Fabled Rubyruda",
      "Book of Moon"
    ],
    plan: [
      "Use Krus, Cerburrel, and Ganashia to turn Fabled discards into extra bodies.",
      "Use Catsith and Kushano to maintain hand advantage while developing the field.",
      "Tune the smaller Fabled monsters into Leviathan or Valkyrus when a Synchro play is available.",
      "Keep Raven or Book of Moon as interaction so the aggressive board does not collapse to one removal spell."
    ],
    source: "Crow pack — Digging Deeper (5D’s Challenge)"
  },
  {
    name: "Laval Volcanic Burn",
    archetype: "Laval",
    era: "5D’s",
    style: "Graveyard setup / burn",
    power: "fun",
    difficulty: "medium",
    summary: "A Graveyard-centric Fire shell that uses Laval effects to stock names, recur threats, and chip the opponent with burn tools. It is explosive when the opening hand feeds the Graveyard but needs setup before it can close games.",
    core: [
      "Laval Magma Cannoneer",
      "Laval Volcano Handmaiden",
      "Laval Forest Sprite",
      "Laval Lakeside Lady",
      "Laval Miller",
      "Laval Stennon",
      "Laval Judgment Lord",
      "Laval Lancelord"
    ],
    flex: [
      "Laval Blaster",
      "Laval Burner",
      "Laval Cannon",
      "Laval the Greater",
      "Dark Hole"
    ],
    plan: [
      "Use Miller, Cannon, and Handmaiden to put Laval names into the Graveyard.",
      "Use Lakeside Lady and Forest Sprite to find or reuse the pieces needed for the next turn.",
      "Recur Magma Cannoneer and pressure with Lancelord or Judgment Lord once the Graveyard is stocked.",
      "Time Blaster and Burner so direct damage closes the game before the board stalls."
    ],
    source: "Crow pack — Digging Deeper (5D’s Challenge)"
  },
  {
    name: "Mist Valley Bounce Control",
    archetype: "Mist Valley",
    era: "5D’s",
    style: "Bounce control",
    power: "fun",
    difficulty: "medium",
    summary: "A control shell that repeatedly returns opposing cards to the hand while Mist Valley monsters replace their own resources. It wins through incremental advantage and well-timed attacks rather than a single explosive combo.",
    core: [
      "Mist Valley Falcon",
      "Mist Valley Thunder Lord",
      "Mist Valley Soldier",
      "Mist Valley Shaman",
      "Mist Valley Divine Wind",
      "Mist Valley Thunderbird",
      "Mist Valley Apex Avian"
    ],
    flex: [
      "Mist Condor",
      "Mist Valley Baby Roc",
      "Mist Valley Executor",
      "Shrine of Mist Valley",
      "Book of Moon"
    ],
    plan: [
      "Use Falcon, Soldier, and Shaman to bounce opposing cards while preserving your own Mist Valley resources.",
      "Use Divine Wind and Baby Roc to keep bodies on the field and trigger additional bounce effects.",
      "Make Apex Avian when the Extra Monster Zone is useful, and swing with Thunder Lord under Shrine of Mist Valley.",
      "Use Executor and Condor to convert the bounce loop into a finishing push."
    ],
    source: "Crow pack — Digging Deeper (5D’s Challenge)"
  },
  {
    name: "Junk Synchron Stardust Dragon",
    archetype: "Junk / Synchron",
    era: "5D’s",
    style: "Synchro combo",
    power: "strong",
    difficulty: "medium",
    summary: "A classic Yusei-inspired Synchro shell using Junk monsters and Synchron tuners to make precise Level plays. Stardust Dragon supplies recurring protection while the Junk Synchros provide removal and pressure.",
    core: [
      "Junk Synchron",
      "Junk Converter",
      "Junk Warrior",
      "Junk Archer",
      "Junk Destroyer",
      "Stardust Dragon",
      "Scrap Dragon",
      "Unknown Synchron"
    ],
    flex: [
      "Junk Speeder",
      "Accel Synchron",
      "Stardust Assault Warrior",
      "Stardust Spark Dragon",
      "Monster Reborn"
    ],
    plan: [
      "Use Junk Synchron with low-Level targets and Converter to make the exact Levels for Archer, Warrior, or Destroyer.",
      "Use Unknown Synchron and Accel Synchron to reach higher Synchro bosses without overcommitting.",
      "Use Scrap Dragon to answer opposing cards and protect Stardust Dragon for recurring removal.",
      "Use Stardust Assault Warrior as a lower-commitment attacker when the full Synchro line is not available."
    ],
    source: "Yusei Fudo pack — A Score to Settle (5D’s Challenge)"
  },
  {
    name: "Rose Dragon Plant Synchro",
    archetype: "Plant / Rose Dragon",
    era: "5D’s",
    style: "Plant Synchro",
    power: "fun",
    difficulty: "medium",
    summary: "An Akiza-themed Plant/Dragon Synchro shell that uses token and Tuner engines to reach Black Rose Dragon and Black Rose Moonlight Dragon. It has dramatic board swings but needs to respect opposing interruptions.",
    core: [
      "Black Rose Dragon",
      "Rose Dragon",
      "Rose Warrior",
      "Black Rose Moonlight Dragon",
      "Dandylion",
      "Spore",
      "Glow-Up Bulb"
    ],
    flex: [
      "Black Garden",
      "Mystic Tomato",
      "Lonefire Blossom",
      "World Carrotweight Champion",
      "Icarus Attack"
    ],
    plan: [
      "Use Lonefire Blossom, Mystic Tomato, and Dandylion to establish Plant bodies without spending all your resources.",
      "Tune Glow-Up Bulb or Spore with a Plant non-Tuner to make Black Rose Moonlight Dragon.",
      "Use Black Rose Dragon as a board reset when it also advances your own Synchro follow-up.",
      "Use World Carrotweight Champion and Black Garden to keep the field stocked after the first Synchro."
    ],
    source: "Akiza Izinski pack — Welcome to the Fortune Cup (5D’s Challenge)"
  },
  {
    name: "Scrap Recycling Beatdown",
    archetype: "Scrap",
    era: "5D’s",
    style: "Recycling aggro",
    power: "fun",
    difficulty: "easy",
    summary: "A straightforward Scrap beatdown shell that turns destruction into card advantage. Scrap Goblin buys time while Scrap Dragon, Scrap Golem, and the Scrap Spells keep the field and Graveyard connected.",
    core: [
      "Scrap Goblin",
      "Scrap Beast",
      "Scrap Chimera",
      "Scrap Golem",
      "Scrapyard",
      "Scrap Dragon",
      "Scrap Orthros"
    ],
    flex: [
      "Scrap Soldier",
      "Scrap Kong",
      "Scrap Oil Zone",
      "Scrap Rage",
      "Dark Hole"
    ],
    plan: [
      "Use Scrapyard and Goblin to stabilize the first turns.",
      "Use Beast and Chimera to send Scrap cards to the Graveyard and set up Golem or Oil Zone.",
      "Use Scrap Dragon to remove a card and Scrap Rage to extend the damage race.",
      "Use Orthros and Soldier to keep pressure on after the initial board is answered."
    ],
    source: "Gong Strong pack — Swing Into Action (ARC-V Challenge)"
  },
  {
    name: "Power Tool Machine Toolbox",
    archetype: "Power Tool",
    era: "5D’s",
    style: "Machine Synchro",
    power: "fun",
    difficulty: "medium",
    summary: "An older Power Tool shell built around the two Link Evolution-era Dragon bosses and Morphtronic support. Equip Spells fuel both Synchro Dragons, while Limiter Removal can finish the duel.",
    core: [
      "Power Tool Dragon",
      "Power Tool Mecha Dragon",
      "Double Tool C&D",
      "Power Pickaxe",
      "Morphtronic Celfon",
      "Morphtronic Scannen",
      "Morphtronic Radion",
      "Mage Power"
    ],
    flex: [
      "Power Break",
      "Morphtronic Smartfon",
      "Morphtronic Remoten",
      "Morphtronic Clocken",
      "Limiter Removal"
    ],
    plan: [
      "With Remoten and Radion on the field, combine the Level 3 Tuner and Level 4 non-Tuner to Synchro Summon either Level 7 Dragon.",
      "Use Power Pickaxe and Double Tool C&D to turn Equip Cards into draw, ATK, and effect value.",
      "Power Tool Dragon can reveal three Equip Spells and get one at random. Power Tool Mecha Dragon can draw when you equip it during your turn.",
      "Keep Power Break or Limiter Removal as a finisher once the equipped Machine board is established."
    ],
    source: "Leo/Luna pack — The Lockdown Duel (5D’s Challenge)"
  },
  {
    name: "Psychic Synchro Control",
    archetype: "Psychic",
    era: "5D’s",
    style: "Synchro / lockdown",
    power: "strong",
    difficulty: "hard",
    summary: "A Life Point-driven Psychic Synchro shell using Emergency Teleport and Psychic tuners. It can combine efficient Synchro Summons with Jumper theft and Serene Psychic Witch recursion, but sequencing matters.",
    core: [
      "Psychic Commander",
      "Psychic Tracker",
      "Psychic Jumper",
      "Psychic Processor",
      "Emergency Teleport",
      "Mind Master",
      "Serene Psychic Witch",
      "Psychic End Punisher"
    ],
    flex: [
      "Master Gig",
      "Psychic Wheelder",
      "Psychic Reflex",
      "Book of Moon",
      "Called by the Grave"
    ],
    plan: [
      "Use Commander, Mind Master, and Emergency Teleport to establish Psychic bodies while managing Life Points.",
      "Tune Commander or Processor into Psychic Synchro Monsters and use Serene Psychic Witch to recycle key names.",
      "Use Psychic Jumper to redirect opposing monsters, then attack with the stolen threat when the timing is safe.",
      "Use Book of Moon and Called by the Grave to protect the setup turn or force through the last interruption."
    ],
    source: "Akiza Izinski pack — Welcome to the Fortune Cup (5D’s Challenge)"
  },
  {
    name: "X-Saber Synchro Beatdown",
    archetype: "X-Saber / XX-Saber",
    era: "5D’s",
    style: "Swarm / Synchro",
    power: "fun",
    difficulty: "medium",
    summary: "A Saber-focused shell that uses Darksoul searches, Fulhelmknight recursion, and Hyunlei’s backrow clearing to support Synchro plays. It is aggressive but can rebuild through a surprising amount of removal.",
    core: [
      "X-Saber Airbellum",
      "X-Saber Pashuul",
      "XX-Saber Emmersblade",
      "XX-Saber Fulhelmknight",
      "XX-Saber Darksoul",
      "XX-Saber Faultroll",
      "XX-Saber Hyunlei",
      "XX-Saber Gottoms"
    ],
    flex: [
      "X-Saber Gardestrike",
      "X-Saber Souza",
      "X-Saber Urbellum",
      "XX-Saber Boggart Knight",
      "Book of Moon"
    ],
    plan: [
      "Open Darksoul or Fulhelmknight to establish Saber bodies and search the missing half of the Synchro line.",
      "Use Emmersblade and Pashuul to make early Synchro plays, then recover key names with Darksoul.",
      "Use Faultroll to rebuild after a trade and Hyunlei to clear backrow before committing the full board.",
      "Finish with Gottoms or X-Saber Gardestrike while holding Book of Moon for an opposing boss."
    ],
    source: "Gong Strong pack — Swing Into Action (ARC-V Challenge)"
  },
  {
    name: "Nordic Aesir Synchro",
    archetype: "Nordic",
    era: "5D’s",
    style: "Synchro midrange",
    power: "fun",
    difficulty: "hard",
    summary: "A Nordic shell that turns its low-Level monsters into the three Aesir Synchro bosses. The Nordic Lights and Gleipnir provide consistency, but the deck asks the pilot to plan several summons ahead.",
    core: [
      "Thor, Lord of the Aesir",
      "Loki, Lord of the Aesir",
      "Odin, Father of the Aesir",
      "Tanngnjostr of the Nordic Beasts",
      "Tanngrisnir of the Nordic Beasts",
      "Guldfaxe of the Nordic Beasts",
      "The Nordic Lights",
      "Gleipnir, the Fetters of Fenrir"
    ],
    flex: [
      "Mara of the Nordic Alfar",
      "Valkyrie of the Nordic Ascendant",
      "Nordic Relic Gungnir",
      "Tyr of the Nordic Champions",
      "Book of Moon"
    ],
    plan: [
      "Use Tanngnjostr, Tanngrisnir, and Guldfaxe to create the Nordic Beast bodies required by the Aesir bosses.",
      "Use Gleipnir to find the needed Nordic piece and The Nordic Lights to define a favorable type matchup.",
      "Synchro Summon Thor or Loki first, then bring out Odin when the board can support the full finisher.",
      "Use Mara and Valkyrie to turn spent Nordic resources into one final push."
    ],
    source: "Crow pack — Digging Deeper (5D’s Challenge)"
  },
  {
    name: "Gusto Synchro Contact",
    archetype: "Gusto",
    era: "5D’s",
    style: "Synchro / recovery",
    power: "fun",
    difficulty: "medium",
    summary: "A Gusto shell that uses Contact with the Gusto and self-milling effects to turn the Graveyard into a second hand. Falco recursion and Winda protection let it fight through longer games.",
    core: [
      "Gusto Falco",
      "Gusto Griffin",
      "Gusto Gulldo",
      "Gusto Thunbolt",
      "Gusto Squirro",
      "Gusto Codor",
      "Gusto Grine",
      "Reeze, Whirlwind of Gusto"
    ],
    flex: [
      "Contact with the Gusto",
      "Winda, Priestess of Gusto",
      "Daigusto Falcos",
      "Emergency Teleport",
      "Called by the Grave"
    ],
    plan: [
      "Use Griffin, Thunbolt, and Contact with the Gusto to put the correct Gusto names into the Graveyard.",
      "Recur Falco and use Gulldo or Squirro to keep material on the field.",
      "Tune Codor or Grine into Daigusto Falcos when the matchup rewards a large Synchro threat.",
      "Protect Winda with Called by the Grave and rebuild with Reeze after removal."
    ],
    source: "Akiza Izinski pack — Welcome to the Fortune Cup (5D’s Challenge)"
  },
  {
    name: "T.G. Synchro Toolbox",
    archetype: "T.G.",
    era: "5D’s",
    style: "Synchro toolbox",
    power: "strong",
    difficulty: "medium",
    summary: "A T.G. toolbox that uses Warwolf and Striker to make the exact Synchro required by the turn. Hyper Librarian rewards multi-Synchro lines while Blade Blaster supplies broad interaction.",
    core: [
      "T.G. Striker",
      "T.G. Warwolf",
      "T.G. Rush Rhino",
      "T.G. Hyper Librarian",
      "T.G. Blade Blaster",
      "T.G. Power Gladiator",
      "T.G. Catapult Dragon",
      "T.G. Screw Serpent"
    ],
    flex: [
      "T.G. Metal Skeleton",
      "T.G. Jet Falcon",
      "T.G. Wonder Magician",
      "T.G. Secret Village",
      "Book of Moon"
    ],
    plan: [
      "Use Striker and Warwolf to adjust Levels and make the exact Synchro required by the turn.",
      "Resolve Hyper Librarian when multiple Synchro Summons are available; otherwise prioritize Blade Blaster’s interaction.",
      "Use Rush Rhino and Power Gladiator to maintain pressure without spending every resource.",
      "Keep Catapult Dragon or Secret Village available to continue the chain after the first Synchro is answered."
    ],
    source: "Yusei Fudo pack — A Score to Settle (5D’s Challenge)"
  },
  {
    name: "Madolche Chateau Loop",
    archetype: "Madolche",
    era: "ZEXAL",
    style: "Resource loop / Xyz",
    power: "strong",
    difficulty: "easy",
    summary: "A Madolche shell built around Chateau, Magileine, Hootcake, and Ticket to recycle monsters and keep Tiaramisu active. It is forgiving to pilot and can pivot between an Xyz board and a grind game.",
    core: [
      "Madolche Magileine",
      "Madolche Anjelly",
      "Madolche Hootcake",
      "Madolche Messengelato",
      "Madolche Chateau",
      "Madolche Ticket",
      "Madolche Queen Tiaramisu",
      "Madolche Mewfeuille"
    ],
    flex: [
      "Madolche Puddingcess",
      "Madolche Teacher Glassouffle",
      "Madolche Petingcessoeur",
      "Madolche Tea Break",
      "Called by the Grave"
    ],
    plan: [
      "Open Magileine to search Hootcake or another needed Madolche monster and establish Chateau when possible.",
      "Use Hootcake and Ticket to recycle spent monsters, keeping Tiaramisu live every turn.",
      "Use Messengelato and Mewfeuille to make Xyz plays when Chateau is not yet online.",
      "Use Tea Break as protection and keep Petingcessoeur or Teacher Glassouffle as flex upgrades for tougher matchups."
    ],
    source: "Cathy Katherine pack — Go with the Flow (ZEXAL Challenge)"
  },
  {
    name: "Evolzar Lost World Dinosaurs",
    archetype: "Dinosaurs / Evol",
    era: "ZEXAL",
    style: "Xyz midrange",
    power: "fun",
    difficulty: "medium",
    summary: "A Dinosaur/Evol shell that combines Lost World and classic Dinosaur searchers with the Evolzar Xyz bosses. It can play a grindy token game or use Evol support to accelerate into Laggia and Dolkka.",
    core: [
      "Souleating Oviraptor",
      "Babycerasaurus",
      "Petiteranodon",
      "Lost World",
      "Evolzar Laggia",
      "Evolzar Dolkka",
      "Evoltile Westlo",
      "Evolsaur Terias"
    ],
    flex: [
      "Miscellaneousaurus",
      "Rescue Rabbit",
      "Megalosmasher X",
      "Ultimate Conductor Tyranno",
      "Ultra Evolution Pill"
    ],
    plan: [
      "Use Oviraptor and Babycerasaurus to find Dinosaur pieces while Lost World turns Special Summons into tokens.",
      "Use Petiteranodon and Evoltile bodies to build a Level 4 Xyz board without spending every search.",
      "Use Ultra Evolution Pill to accelerate Laggia or Dolkka, choosing the interruption that fits the matchup.",
      "Use Oviraptor’s destruction effect with Rescue Rabbit or Megalosmasher X when the Evol plan is not needed."
    ],
    source: "Bastion Misawa pack — The Shadow Duelist (GX Challenge), plus Cathy Katherine pack — Go with the Flow (ZEXAL Challenge)"
  },
  {
    name: "Bujin Beast-Warrior Control",
    archetype: "Bujin",
    era: "ZEXAL",
    style: "Xyz control",
    power: "strong",
    difficulty: "medium",
    summary: "A Bujin shell that pairs Beast-Warrior bodies with Bujingi traps and the archetype’s Xyz bosses. Yamato searches keep the engine consistent while Susanowo and Tsukuyomi provide different forms of interaction.",
    core: [
      "Bujin Yamato",
      "Bujin Mikazuchi",
      "Bujin Arasuda",
      "Bujin Hirume",
      "Bujintei Susanowo",
      "Bujintei Tsukuyomi",
      "Bujingi Crane",
      "Bujincarnation"
    ],
    flex: [
      "Bujin Regalia - The Sword",
      "Bujin Regalia - The Mirror",
      "Bujingi Turtle",
      "Bujingi Hare",
      "Book of Moon"
    ],
    plan: [
      "Open Yamato or Mikazuchi to find the missing Bujin or Bujingi piece.",
      "Use Arasuda or Hirume alongside a Beast-Warrior Bujin to Xyz Summon Susanowo or Tsukuyomi.",
      "Use Crane and the Regalia traps to protect the setup turn and force interactions on your terms.",
      "Use Bujincarnation after a trade to rebuild a boss from the Graveyard."
    ],
    source: "Cathy Katherine pack — Go with the Flow (ZEXAL Challenge)"
  },
  {
    name: "Brotherhood Fire Fist Formation",
    archetype: "Fire Fist",
    era: "ZEXAL",
    style: "Backrow tempo / Xyz",
    power: "strong",
    difficulty: "medium",
    summary: "A Fire Fist tempo shell that uses Tenki, Gorilla, and Raven to assemble a board while Fire Formation cards pressure opposing backrow. It wins by sequencing removal before committing its Xyz bosses.",
    core: [
      "Brotherhood of the Fire Fist - Bear",
      "Brotherhood of the Fire Fist - Gorilla",
      "Brotherhood of the Fire Fist - Rooster",
      "Brotherhood of the Fire Fist - Raven",
      "Brotherhood of the Fire Fist - Dragon",
      "Brotherhood of the Fire Fist - Buffalo",
      "Brotherhood of the Fire Fist - Tiger King",
      "Fire Formation - Tenki"
    ],
    flex: [
      "Brotherhood of the Fire Fist - Wolf",
      "Brotherhood of the Fire Fist - Cardinal",
      "Fire Formation - Tensu",
      "Fire Formation - Kaiyo",
      "Pot of Desires"
    ],
    plan: [
      "Use Tenki to find Bear or Raven, then use the first search to assemble Gorilla plus a Fire Formation card.",
      "Set Tensu or Kaiyo and use Bear or Dragon to force backrow before committing the boss.",
      "Use Rooster, Wolf, and Cardinal to keep Fire Fist bodies flowing.",
      "Use Tiger King with Cardinal to close the game after the opponent spends removal."
    ],
    source: "Cathy Katherine pack — Go with the Flow (ZEXAL Challenge)"
  },
  {
    name: "Fire King Avatar Garunix",
    archetype: "Fire King",
    era: "ZEXAL",
    style: "Destruction control",
    power: "fun",
    difficulty: "medium",
    summary: "A Fire King control shell where destroying your own monsters is the engine. Barong, Circle of the Fire Kings, and Fire King Island turn trades into searches, revival, and recurring Avatar bodies.",
    core: [
      "Fire King Avatar Barong",
      "Fire King Avatar Yaksha",
      "Fire King Avatar Kirin",
      "Fire King High Avatar Garunix",
      "Fire King Avatar Garunix",
      "Fire King Island",
      "Circle of the Fire Kings",
      "Onslaught of the Fire Kings"
    ],
    flex: [
      "Fire King Avatar Arvata",
      "Dark Hole",
      "Rekindling",
      "Monster Reborn"
    ],
    plan: [
      "Use Barong to search Circle of the Fire Kings or Fire King Island, then destroy your own Fire King to trigger its effect.",
      "Trade Yaksha, Kirin, and Avatar Garunix for repeated destruction triggers instead of treating them as one-use attackers.",
      "Use Rekindling to rebuild a wide board from the Graveyard, or Dark Hole to reset the field while triggering your Fire King effects.",
      "Use High Avatar Garunix to finish after the opponent’s removal is exhausted."
    ],
    source: "Cathy Katherine pack — Go with the Flow (ZEXAL Challenge)"
  },
  {
    name: "Ghostrick Mansion Control",
    archetype: "Ghostrick",
    era: "ZEXAL",
    style: "Flip / control",
    power: "fun",
    difficulty: "medium",
    summary: "A Ghostrick control shell that uses Mansion and face-down monsters to slow the duel. Stein, Mary, and Jiangshi generate value while Alucard and Socuteboss provide Xyz finishers.",
    core: [
      "Ghostrick Mansion",
      "Ghostrick Stein",
      "Ghostrick Mary",
      "Ghostrick Jiangshi",
      "Ghostrick Specter",
      "Ghostrick Alucard",
      "Ghostrick Socuteboss",
      "Ghostrick Scare"
    ],
    flex: [
      "Ghostrick Break",
      "Ghostrick Vanish",
      "Ghostrick Night",
      "Ghostrick Nekomusume",
      "Book of Moon"
    ],
    plan: [
      "Establish Mansion early and keep Ghostrick monsters face-down until their flip effects matter.",
      "Use Stein and Mary for resource loops and Jiangshi to answer Special Summoned threats.",
      "Use Scare and Vanish to reset opposing combat or protect your Life Points.",
      "Use Specter or Nekomusume as Xyz material for Socuteboss and Alucard, ending the game through repeated value."
    ],
    source: "Cathy Katherine pack — Go with the Flow (ZEXAL Challenge)"
  },
  {
    name: "Mermail Abyss-scale Aggro",
    archetype: "Mermail",
    era: "ZEXAL",
    style: "Xyz aggro",
    power: "strong",
    difficulty: "hard",
    summary: "An aggressive Mermail shell focused on Abyssmegalo, Abyssteus, and the Linde/Gunde engine. It produces rapid Xyz pressure and uses its in-archetype Spells to survive the counterattack.",
    core: [
      "Mermail Abyssmegalo",
      "Mermail Abyssteus",
      "Mermail Abysslinde",
      "Mermail Abysspike",
      "Mermail Abyssdine",
      "Mermail Abyssgunde",
      "Mermail Abyssocea",
      "Mermail Abyssmander"
    ],
    flex: [
      "Mermail Abyssturge",
      "Mermail Abysstrite",
      "Mermail Abyssleed",
      "Abyss-sphere",
      "Mermail Abyssalacia"
    ],
    plan: [
      "Use Abyssmegalo and Abyssteus to find and stock the key Mermail names.",
      "Use Abysslinde and Abyssgunde to generate bodies and send useful Sea Serpent effects to the Graveyard.",
      "Use Abyssocea or Abyssmander to push damage through while preserving Linde for a follow-up turn.",
      "Xyz Summon Abysstrite or Abyssleed and use Abyss-sphere to survive the return swing."
    ],
    source: "Shark pack — Rockin’ and Rollin’ (ZEXAL Challenge)"
  },
  {
    name: "Atlantean Mermail Abyss",
    archetype: "Atlantean / Mermail",
    era: "ZEXAL",
    style: "Xyz combo",
    power: "meta",
    difficulty: "hard",
    summary: "The Atlantean-Mermail engine that turns Mermail discard costs into searches, Special Summons, and draws. It is one of the file’s few meta-labeled shells because its card-advantage ceiling is exceptionally high.",
    core: [
      "Mermail Abysspike",
      "Mermail Abyssteus",
      "Mermail Abysslinde",
      "Mermail Abyssmegalo",
      "Atlantean Dragoons",
      "Atlantean Marksman",
      "Atlantean Heavy Infantry",
      "Mermail Abyssgunde"
    ],
    flex: [
      "Atlantean Attack",
      "Atlantean Awakening",
      "Abyss-sphere",
      "Mermail Abyssmander",
      "Called by the Grave"
    ],
    plan: [
      "Discard Atlantean Marksman or Heavy Infantry with Mermail costs to turn every search into extra advantage.",
      "Use Dragoons as the discard that draws a card, then convert that card into an Abysspike or Abyssteus play.",
      "Use Linde and Gunde to make repeated bodies and trigger Atlantean effects from the Graveyard.",
      "Finish with Abyssmander or a high-Rank Mermail Xyz once the opponent’s interaction is spent."
    ],
    source: "Shark pack — Rockin’ and Rollin’ (ZEXAL Challenge)"
  },
  {
    name: "Number Utopia Rank-Up Beatdown",
    archetype: "Number / Utopia",
    era: "ZEXAL",
    style: "Xyz beatdown",
    power: "strong",
    difficulty: "medium",
    summary: "A Yuma-inspired Number shell that uses Utopia as the reliable opening boss and Rank-Up cards to access stronger forms. The remaining Numbers supply matchup-specific answers rather than one fixed combo.",
    core: [
      "Number 39: Utopia",
      "Number 39: Utopia Beyond",
      "Number 39: Utopia Roots",
      "Number C39: Utopia Ray",
      "Number C39: Utopia Ray Victory",
      "Number 16: Shock Master",
      "Number 20: Giga-Brilliant",
      "Gagaga Cowboy"
    ],
    flex: [
      "Number 12: Crimson Shadow Armor Ninja",
      "Number 34: Terror-Byte",
      "Number 61: Volcasaurus",
      "Rank-Up-Magic Astral Force",
      "Book of Moon"
    ],
    plan: [
      "Build two Level 4 monsters to make Utopia and use its effect to survive the first major attack.",
      "Use Rank-Up-Magic Astral Force on Utopia to access Utopia Ray or Utopia Ray Victory without losing the core plan.",
      "Use Utopia Beyond as a heavier Rank-Up target when the matchup rewards ATK and direct pressure.",
      "Treat Shock Master, Terror-Byte, and Volcasaurus as situational tools rather than forcing every Number into one line."
    ],
    source: "Yuma Tsukumo pack — Counter Offensive (ZEXAL Challenge)"
  },
  {
    name: "Gagaga Gogogo Rank-4 Party",
    archetype: "Gagaga / Gogogo",
    era: "ZEXAL",
    style: "Xyz combo",
    power: "fun",
    difficulty: "easy",
    summary: "A playful Yuma shell that uses Gagaga and Gogogo Level manipulation to make a wide range of Rank 4 Xyz Monsters. It is accessible, flexible, and especially good at turning small boards into surprise damage.",
    core: [
      "Gagaga Magician",
      "Gagaga Girl",
      "Gagaga Cowboy",
      "Gagaga Caesar",
      "Gogogo Golem",
      "Gogogo Giant",
      "Dododo Warrior",
      "Dododo Buster"
    ],
    flex: [
      "Gagaga Samurai",
      "Gagaga Gardna",
      "Gogogo Ghost",
      "Dododo Witch",
      "Number 39: Utopia"
    ],
    plan: [
      "Use Gagaga Magician and Girl to adjust Levels, then combine with Gogogo Giant or Golem for a Rank 4 Xyz.",
      "Use Gogogo Ghost to search the missing Gagaga or Gogogo piece before committing the Xyz.",
      "Use Caesar and Cowboy as finishing pressure after the opponent answers the first board.",
      "Keep Utopia as a resilient generic boss when the Gagaga-specific line is disrupted."
    ],
    source: "Yuma Tsukumo pack — Counter Offensive (ZEXAL Challenge)"
  },
  {
    name: "Galaxy-Eyes Photon Dragon",
    archetype: "Photon / Galaxy-Eyes",
    era: "ZEXAL",
    style: "Xyz beatdown",
    power: "strong",
    difficulty: "medium",
    summary: "A Kite-inspired Dragon Xyz shell that uses Photon support to make Level 8 bosses. Cipher Dragon and Full Armor Photon Dragon create a powerful sequence, while Xyz Reborn helps recover after removal.",
    core: [
      "Photon Thrasher",
      "Galaxy-Eyes Photon Dragon",
      "Galaxy-Eyes Cipher Dragon",
      "Galaxy-Eyes Full Armor Photon Dragon",
      "Photon Satellite Dragon",
      "Photon Charge",
      "Galaxy Expedition",
      "Xyz Reborn"
    ],
    flex: [
      "Photon Vanisher",
      "Photon Sanctuary",
      "Galaxy-Eyes Cloudragon",
      "Galaxy-Eyes Afterglow Dragon",
      "Number 62: Galaxy-Eyes Prime Photon Dragon"
    ],
    plan: [
      "Open Photon Thrasher or Photon Satellite Dragon to establish Level 4 bodies and search Photon support.",
      "Use Photon Sanctuary and Galaxy Expedition to make Galaxy-Eyes lines more consistent.",
      "Make Cipher Dragon first when you can detach a Photon to bring out another Dragon, then follow with Full Armor.",
      "Use Xyz Reborn and Afterglow Dragon to rebuild after removal and close with Prime Photon Dragon."
    ],
    source: "Kite Tenjo pack — Double Jeopardy (ZEXAL Challenge)"
  },
  {
    name: "Constellar Pleiades Control",
    archetype: "Constellar",
    era: "ZEXAL",
    style: "Xyz control",
    power: "strong",
    difficulty: "medium",
    summary: "A Constellar control shell that uses Kaus and Sheratan to assemble a reliable Xyz board. Pleiades supplies repeatable interaction while Omega protects the team from Spell and Trap effects.",
    core: [
      "Constellar Pleiades",
      "Constellar Omega",
      "Constellar Pollux",
      "Constellar Kaus",
      "Constellar Sombre",
      "Constellar Algiedi",
      "Constellar Sheratan",
      "Constellar Caduceus"
    ],
    flex: [
      "Constellar Stellar Alein",
      "Constellar Sirius",
      "Constellar Belt",
      "Constellar Star Chart",
      "Book of Moon"
    ],
    plan: [
      "Open Kaus or Sheratan to search the missing Constellar piece and establish the first Xyz body.",
      "Use Sombre and Algiedi as additional material while developing Omega or Pleiades.",
      "Use Pleiades to bounce a problematic card and Omega to protect the board from Spell/Trap effects.",
      "Draw with Star Chart and use Stellar Alein to continue after the first Xyz is answered."
    ],
    source: "Shay pack (ARC-V Challenge; Constellar)"
  },
  {
    name: "Wind-Up Loop Xyz",
    archetype: "Wind-Up",
    era: "ZEXAL",
    style: "Loop / Xyz",
    power: "strong",
    difficulty: "hard",
    summary: "A Wind-Up shell that uses Rabbit and Rat loops to fuel repeated Xyz Summons. Hunter and Kitten provide disruption, while Factory and the Zenmaioh/Zenmaity bosses keep the engine running.",
    core: [
      "Wind-Up Magician",
      "Wind-Up Shark",
      "Wind-Up Rabbit",
      "Wind-Up Rat",
      "Wind-Up Hunter",
      "Wind-Up Kitten",
      "Wind-Up Factory",
      "Wind-Up Warrior"
    ],
    flex: [
      "Wind-Up Soldier",
      "Wind-Up Juggler",
      "Wind-Up Dog",
      "Wind-Up Arsenal Zenmaioh",
      "Wind-Up Carrier Zenmaity"
    ],
    plan: [
      "Use Rat and Rabbit to recycle bodies and generate the advantage needed for repeated Xyz Summons.",
      "Use Shark and Magician to make Level 3 or Level 4 bosses, choosing the Rank that fits the board.",
      "Use Hunter to strip an opposing resource before committing the final Xyz.",
      "Use Kitten and Arsenal Zenmaioh to interrupt or outlast the opponent, then recover with Factory."
    ],
    source: "Quinton pack — Feline Frenzy (ZEXAL Challenge)"
  },
  {
    name: "Inzektor Equip Control",
    archetype: "Inzektor",
    era: "ZEXAL",
    style: "Equip / Xyz control",
    power: "strong",
    difficulty: "medium",
    summary: "An Inzektor control shell that turns Equip Spells into searches and repeated monster effects. Dragonfly and Hornet start the chain, while Zektkaliber equips keep the engine moving into Xyz bosses.",
    core: [
      "Inzektor Dragonfly",
      "Inzektor Hornet",
      "Inzektor Centipede",
      "Inzektor Giga-Mantis",
      "Inzektor Ladybug",
      "Inzektor Hopper",
      "Inzektor Sword - Zektkaliber",
      "Inzektor Exa-Beetle"
    ],
    flex: [
      "Inzektor Cicada",
      "Inzektor Ant",
      "Inzektor Axe - Zektkaliber",
      "Inzektor Cross",
      "Dark Hole"
    ],
    plan: [
      "Use Dragonfly and Centipede to put Hornet in the Graveyard and search the equip spell.",
      "Equip Sword - Zektkaliber to a small Inzektor, then use its effect to send another Inzektor and trigger more searches.",
      "Use Hopper and Ladybug to keep the equip chain moving and maintain field presence.",
      "Finish with Giga-Mantis or Exa-Beetle after the opponent’s removal is exhausted."
    ],
    source: "Kite Tenjo pack — Double Jeopardy (ZEXAL Challenge)"
  },
  {
    name: "Aromage Life Gain Control",
    archetype: "Aromage",
    era: "5D’s",
    style: "Life-gain control",
    power: "fun",
    difficulty: "easy",
    summary: "An Aromage shell that uses Life Point gain to enable Jasmine and Rosemary while building a protected Plant board. It is a relaxed control deck with Aromaseraphy Angelica and Dried Winds as payoff options.",
    core: [
      "Aromage Jasmine",
      "Aromage Rosemary",
      "Aromage Marjoram",
      "Aromage Angelica",
      "Aroma Garden",
      "Aromage Bergamot",
      "Aromaseraphy Angelica",
      "Humid Winds"
    ],
    flex: [
      "Dried Winds",
      "Book of Moon"
    ],
    plan: [
      "Use Aroma Garden and Angelica to generate Life Point gain and make opposing resources matter less.",
      "Use Jasmine to negate Spell effects while your Life Point total is higher, and Rosemary to protect Plant monsters.",
      "Use Marjoram to revive a key Aromage after a trade.",
      "Use Aromaseraphy Angelica to gain LP from the Graveyard, and use Dried Winds to convert LP gain into removal."
    ],
    source: "Akiza Izinski pack — Welcome to the Fortune Cup (5D’s Challenge)"
  },
  {
    name: "Gladiator Beast Tag Rotation",
    archetype: "Gladiator Beast",
    era: "5D’s",
    style: "Contact Fusion midrange",
    power: "strong",
    difficulty: "hard",
    summary: "A classic Gladiator Beast shell built around Battle Phase tagging and Contact Fusion. Every attack can become a different resource or disruption, making the deck interactive but demanding to sequence well.",
    core: [
      "Gladiator Beast Bestiari",
      "Gladiator Beast Darius",
      "Gladiator Beast Laquari",
      "Gladiator Beast Equeste",
      "Gladiator Beast Murmillo",
      "Gladiator Beast Hoplomus",
      "Gladiator Beast Heraklinos",
      "Gladiator Beast Gyzarus"
    ],
    flex: [
      "Gladiator Beast Secutor",
      "Gladiator Beast Retiari",
      "Gladiator Beast War Chariot",
      "Gladiator Beast's Battle Archfiend Stadium",
      "Book of Moon"
    ],
    plan: [
      "Attack with Bestiari, Darius, or another Gladiator Beast and tag it out during the Battle Phase for the needed effect.",
      "Return the tagged monster to the Deck to trigger its follow-up, especially Bestiari’s removal and Darius’s recovery.",
      "Use Equeste to recycle Battle Archfiend Stadium or War Chariot and keep the tag engine functioning.",
      "Use Heraklinos against Spell/Trap-heavy boards and Gyzarus when a double tag can break the opposing field."
    ],
    source: "Zuzu Boyle pack — A Date with Fate (ARC-V Challenge)"
  },
  {
    name: "Dark Magician and Magician Girls",
    archetype: "Dark Magician / Magician Girls",
    era: "DM/GX",
    style: "Spellcaster beatdown",
    power: "fun",
    difficulty: "easy",
    summary: "A cross-era Spellcaster shell requested for broader game coverage. It pairs Dark Magician beatdown with Magician Girl support and classic Spell/Trap cards rather than modern Spellcaster combos.",
    core: [
      "Dark Magician",
      "Dark Magician Girl",
      "Magician's Rod",
      "Magician Navigation",
      "Dark Magic Attack",
      "Dark Magic Curtain",
      "The Eye of Timaeus",
      "Dark Illusion"
    ],
    flex: [
      "Eternal Soul",
      "Dark Renewal",
      "Magician's Valkyria",
      "Skilled Dark Magician",
      "Called by the Grave"
    ],
    plan: [
      "Apprentice Illusion Magician can find Dark Magician. With it in hand and another suitable Spellcaster in the Deck, Magician Navigation can summon both.",
      "Dark Magic Curtain costs half your LP and prevents other summons that turn. If using it to bring out Dark Magician, save The Eye of Timaeus for a later turn.",
      "Target Dark Magician or Dark Magician Girl on your field with The Eye of Timaeus to Fusion Summon the corresponding Dragon Knight.",
      "Use Dark Renewal, Dark Illusion, and Eternal Soul to answer threats while preserving the beatdown plan."
    ],
    source: "Yugi pack — Duel Identity (DM Challenge)"
  },
  {
    name: "Harpie Lady Beatdown",
    archetype: "Harpie",
    era: "DM/GX",
    style: "WIND beatdown / backrow",
    power: "fun",
    difficulty: "easy",
    summary: "A classic WIND beatdown shell built around Harpie Lady names, strong backrow removal, and Harpie Queen’s Field Spell search. It is straightforward and fun but less explosive than the top combo decks.",
    core: [
      "Harpie Lady 1",
      "Harpies' Hunting Ground",
      "Icarus Attack",
      "Harpie Queen",
      "Harpie's Feather Duster",
      "Harpie Channeler",
      "Harpie Dancer",
      "Harpie's Pet Dragon"
    ],
    flex: [
      "Harpie Harpist",
      "Harpie Lady Sisters",
      "Elegant Egotist",
      "Harpie's Feather Storm",
      "Harpie Lady Phoenix Formation"
    ],
    plan: [
      "Use Harpie Queen to find Harpies’ Hunting Ground. Harpie Channeler can discard a Harpie card to summon a different Harpie monster in Defense Position from the Deck.",
      "Use Harpie Dancer to return a Harpie to the hand for another summon or search effect.",
      "Use Elegant Egotist to Special Summon Harpie Lady Sisters when you need a larger body.",
      "Keep Harpie Lady 1 at three copies only if you leave out Cyber Harpie Lady, the original Harpie Lady, Harpie Lady 2 and Harpie Lady 3. They share a name for deck construction."
    ],
    source: "Mai Valentine pack (DM/GX; Harpie Ladies)"
  },
  {
    name: "Red-Eyes Darkness Dragon Beatdown",
    archetype: "Red-Eyes",
    era: "DM/GX",
    style: "Dragon beatdown",
    power: "fun",
    difficulty: "easy",
    summary: "A straightforward Dragon beatdown shell that uses Red-Eyes support to search its boss, equip Slash Dragon, and recur Darkness Metal Dragon. It favors combat and resilience over long combo turns.",
    core: [
      "Red-Eyes Black Dragon",
      "Red-Eyes Darkness Dragon",
      "Red-Eyes Darkness Metal Dragon",
      "Red-Eyes Slash Dragon",
      "Red-Eyes Black Flare Dragon",
      "Red-Eyes Fang with Chain",
      "Red-Eyes Insight",
      "Inferno Fire Blast"
    ],
    flex: [
      "Red-Eyes Wyvern",
      "Red-Eyes Baby Dragon",
      "Red-Eyes Black Dragon Sword",
      "Red-Eyes Retro Dragon",
      "Dark Hole"
    ],
    plan: [
      "Use Red-Eyes Insight and Baby Dragon to find the needed Red-Eyes boss.",
      "Use two Level 7 Red-Eyes monsters to Xyz Summon Slash Dragon or Black Flare Dragon as the situation demands.",
      "Use Darkness Metal Dragon to recur Dragons and Fang with Chain to protect the boss.",
      "Use Inferno Fire Blast or Black Dragon Sword to push through the last defense."
    ],
    source: "Joey Wheeler pack (DM/GX; Red-Eyes)"
  },
  {
    name: "Elemental HERO Fusion Beatdown",
    archetype: "Elemental HERO",
    era: "GX",
    style: "Fusion beatdown",
    power: "fun",
    difficulty: "easy",
    summary: "A cross-era GX beatdown shell that uses Stratos and the classic Elemental HERO toolbox to make Fusion plays. It is easy to pilot and rewards thoughtful use of Polymerization and Hero Signal.",
    core: [
      "Elemental HERO Stratos",
      "Elemental HERO Ocean",
      "Elemental HERO Woodsman",
      "Elemental HERO Sparkman",
      "Elemental HERO Blazeman",
      "Elemental HERO Necroshade",
      "Elemental HERO Neos",
      "Polymerization"
    ],
    flex: [
      "Elemental HERO Airman",
      "Elemental HERO Heat",
      "Elemental HERO Flame Wingman",
      "Elemental HERO Shining Flare Wingman",
      "Hero Signal"
    ],
    plan: [
      "Open Stratos to search Airman, Heat, or another needed HERO and to clear a backrow card when required.",
      "Use Ocean and Woodsman to recycle HERO resources and keep material available for Polymerization.",
      "Use Neos plus the appropriate Elemental HERO to make Flame Wingman or Shining Flare Wingman for the matchup.",
      "Keep Hero Signal and Sparkman or Blazeman as defensive insurance after the Fusion play."
    ],
    source: "Jaden Yuki pack — Magna Chum Laude (GX Challenge)"
  },
  {
    name: "Frightfur Fluffal Fusion",
    archetype: "Frightfur / Fluffal",
    era: "ARC-V",
    style: "Fusion combo",
    power: "fun",
    difficulty: "medium",
    summary: "An ARC-V Fusion shell added for the ‘magician/fusion’ side of the broader request. Fluffal bodies help assemble Edge Imp Frightfuloid while Frightfur Fusion turns Bear and Wolf into the archetype’s strongest bosses.",
    core: [
      "Frightfur Bear",
      "Frightfur Tiger",
      "Frightfur Wolf",
      "Frightfur Sabertooth",
      "Frightfur Chimera",
      "Frightfur Fusion",
      "Fluffal Bear",
      "Fluffal Dog"
    ],
    flex: [
      "Fluffal Owl",
      "Fluffal Wings",
      "Edge Imp Frightfuloid",
      "Toy Vendor",
      "Frightfur Patchwork"
    ],
    plan: [
      "Use Fluffal Bear, Dog, and Owl to find or Special Summon Edge Imp Frightfuloid.",
      "Activate Frightfur Fusion with Bear and the required Frightfur material to Summon Sabertooth, Chimera, or another Fusion target.",
      "Use Toy Vendor and Fluffal Wings to keep material available and extend the Fusion turn.",
      "Recover with Patchwork after the first boss is answered, then use Tiger or Wolf for follow-up pressure."
    ],
    source: "Zuzu Boyle pack — A Date with Fate (ARC-V Challenge)"
  },
  {
    name: "Toon Gemini Beatdown",
    archetype: "Toon",
    era: "DM/GX",
    style: "Toon control / beatdown",
    power: "fun",
    difficulty: "easy",
    summary: "A cross-era Toon beatdown shell that uses Toon World and searchers to deploy efficient cartoon threats. Toon Cannon Soldier and defensive Spells let it control the pace until the larger Toon monsters take over.",
    core: [
      "Toon Gemini Elf",
      "Toon Summoned Skull",
      "Toon Barrel Dragon",
      "Toon Dark Magician Girl",
      "Toon World",
      "Toon Table of Contents",
      "Toon Cannon Soldier",
      "Toon Kingdom"
    ],
    flex: [
      "Toon Masked Sorcerer",
      "Toon Mermaid",
      "Toon Defense",
      "Toon Rollback",
      "Book of Moon"
    ],
    plan: [
      "Use Toon World and Toon Table of Contents to find the Toon pieces needed for the matchup.",
      "Use Gemini Elf as the efficient early attacker and protect it with Toon Defense.",
      "Use Toon Kingdom to protect the field and Toon Table of Contents to access Toon Cannon Soldier, Mermaid, or another utility monster.",
      "Use Summoned Skull and Barrel Dragon as finishers after opposing removal has been spent."
    ],
    source: "Bakura pack — Attack from the Deep (DM Challenge)"
  },
  {
    name: "Six Samurai United We Stand",
    archetype: "Six Samurai",
    era: "5D’s",
    style: "Swarm / beatdown",
    power: "strong",
    difficulty: "medium",
    summary: "A classic Six Samurai tempo shell that uses Gateway of the Six and Six Samurai United to maintain card advantage. It mixes efficient Warriors with Grandmaster and Legendary Six Samurai to keep pressure through removal.",
    core: [
      "The Six Samurai - Irou",
      "The Six Samurai - Yaichi",
      "The Six Samurai - Kamon",
      "The Six Samurai - Yariza",
      "The Six Samurai - Nisashi",
      "The Six Samurai - Zanji",
      "Six Samurai United",
      "Gateway of the Six"
    ],
    flex: [
      "Grandmaster of the Six Samurai",
      "Legendary Six Samurai - Kizan",
      "Legendary Six Samurai - Mizuho",
      "Six Samurai - Shadow Shien"
    ],
    plan: [
      "Use Gateway and Six Samurai United to turn a small Samurai board into continuous card advantage.",
      "Use Yaichi, Yariza, and Nisashi to answer the opponent’s key resources without overextending.",
      "Use Shadow Shien as the primary boss and Grandmaster to revive a Samurai after a trade.",
      "Use Kizan and Mizuho to convert extra Warriors into pressure on the following turn."
    ],
    source: "Tetsu Trudge pack — Ready, Set, Duel (5D’s Challenge)"
  },
  {
    name: "Cyber Dragon Machine Beatdown",
    archetype: "Cyber Dragon",
    era: "GX",
    style: "Machine beatdown / Fusion",
    power: "fun",
    difficulty: "easy",
    summary: "A cross-era Machine beatdown shell using Syrus’s Cyber Dragon support. Core and Herz provide easy access, while the Xyz and Fusion bosses reward a board that survives one turn.",
    core: [
      "Cyber Dragon",
      "Cyber Dragon Core",
      "Cyber Dragon Herz",
      "Cyber Dragon Drei",
      "Cyber Dragon Vier",
      "Cyber Dragon Zwei",
      "Cyber Dragon Infinity",
      "Cyber Dragon Nova"
    ],
    flex: [
      "Cyber Dragon Sieger",
      "Cyber Repair Plant",
      "Cyber Network",
      "Power Bond",
      "Book of Moon"
    ],
    plan: [
      "Use Cyber Dragon Core, Herz, and Cyber Repair Plant to access the main Cyber Dragon bodies.",
      "Use Zwei and the other Cyber Dragon names to build a Machine board, using Power Bond for a high-ATK Fusion push.",
      "Use Cyber Dragon Nova to rebuild from the Graveyard and Cyber Dragon Infinity to negate opposing effects.",
      "Use Sieger for a Link Summon and Cyber Network to recover banished Machine monsters."
    ],
    source: "Syrus Truesdale pack — Field of Screams (GX Challenge)"
  },
  {
    name: "Crystal Beast Rainbow Dragon",
    archetype: "Crystal Beast",
    era: "GX",
    style: "Backrow beatdown / Synchro",
    power: "fun",
    difficulty: "medium",
    summary: "A cross-era Crystal Beast shell that treats monsters as Continuous Spells to enable the archetype’s search, protection, and ultimate payoffs. It is slower than modern combo decks but has distinctive reach and resilience.",
    core: [
      "Crystal Beast Sapphire Pegasus",
      "Crystal Beast Amber Mammoth",
      "Crystal Beast Ruby Carbuncle",
      "Crystal Beast Cobalt Eagle",
      "Crystal Beast Topaz Tiger",
      "Crystal Beast Rainbow Dragon",
      "Crystal Abundance",
      "Hamon, Lord of Striking Thunder"
    ],
    flex: [
      "Crystal Beast Emerald Tortoise",
      "Crystal Beast Amethyst Cat",
      "Rainbow Path",
      "Crystal Blessing",
      "Book of Moon"
    ],
    plan: [
      "Use Sapphire Pegasus from the Spell & Trap Zone to search the Crystal Beast needed for the turn.",
      "Use Amber Mammoth and Emerald Tortoise to survive combat while Ruby Carbuncle rebuilds the board.",
      "Use Topaz Tiger and Cobalt Eagle to give the Crystal Beast field extra pressure.",
      "Use Hamon, Rainbow Dragon, or Crystal Abundance only after the backrow engine is stocked."
    ],
    source: "Jesse Anderson pack — A Reason to Win (GX Challenge)"
  },
  {
    name: "Exodia Stall",
    archetype: "Exodia",
    era: "DM/GX",
    style: "Stall / alternate win",
    power: "fun",
    difficulty: "easy",
    summary: "A cross-era stall shell built around the alternate win condition. It uses draw power and defensive cards to survive long enough to assemble all five pieces, with no reliance on post–Link Evolution draw support.",
    core: [
      "Exodia the Forbidden One",
      "Left Arm of the Forbidden One",
      "Right Arm of the Forbidden One",
      "Left Leg of the Forbidden One",
      "Right Leg of the Forbidden One",
      "Upstart Goblin",
      "Pot of Desires",
      "Swords of Revealing Light"
    ],
    flex: [
      "Pot of Duality",
      "Magical Mallet",
      "Battle Fader",
      "Scapegoat",
      "Gravity Bind"
    ],
    plan: [
      "Draw rapidly with Pot of Duality, Pot of Desires, Upstart Goblin, and Magical Mallet while using defensive cards to survive.",
      "Use Scapegoat, Battle Fader, and Gravity Bind to buy the extra turns needed to find the last Exodia piece.",
      "Keep Swords of Revealing Light and other defensive Spells for the turn you assemble all five pieces.",
      "Do not spend removal needed to stall merely to accelerate a draw line."
    ],
    source: "Grandpa Muto pack (DM/GX; Exodia)"
  }
];