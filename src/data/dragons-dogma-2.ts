import type { Guide } from "../types";
import { earlyWalkthroughSections } from "./walkthrough-early";
import { vernworthWalkthroughSections } from "./walkthrough-vernworth";
import { battahlWalkthroughSections } from "./walkthrough-battahl";
import { endgameWalkthroughSections } from "./walkthrough-endgame";
import { faqWalkthroughSections } from "./walkthrough-faq";
import { darkArisenWalkthroughSections } from "./walkthrough-dark-arisen";
import { dd2PowerSections } from "./dd2-power-route";
import { dd2IntegratedSections } from "./dd2-integrated-route";

const checklistGuide: Guide = {
  gameId: "dragons-dogma-2",
  edition: "Base game",
  spoilerLevel: "Moderate spoilers",
  introduction:
    "A strength-and-completionist route that protects easily missed questlines without requiring a separate grinding session.",
  sections: [
    {
      id: "start-here",
      navLabel: "Start here",
      kicker: "Your party plan",
      title: "Strength without the backtracking",
      summary:
        "A flexible melee build for the Arisen, dependable support for your main pawn, and simple rules for spending your early resources.",
      icon: "compass",
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: "The short version",
          body: "Play Thief into Mystic Spearhand. Keep your main pawn as a Mage. Complete all six of Captain Brant’s early quests, clear Melve and Wilhelmina’s content before Battahl, and treat every hourglass quest as a do-it-now objective.",
        },
        {
          type: "table",
          title: "Default build plan",
          columns: ["Character", "Early game", "Midgame", "Late game"],
          rows: [
            [
              "You",
              "Thief",
              "Mystic Spearhand",
              "Stay Mystic Spearhand; optionally sample Warfarer",
            ],
            ["Main pawn", "Mage", "Mage", "Mage"],
            [
              "Hired pawns",
              "Two Fighters",
              "Fighter + flexible damage",
              "Fighter + Thief, adjusted for weaknesses",
            ],
          ],
        },
        {
          type: "prose",
          title: "Why this works",
          body: [
            "Thief provides excellent early damage and mobility. Mystic Spearhand remains fast, durable, and especially useful against large enemies. A Mage main pawn supplies healing, cleansing, buffs, and elemental damage—things a Sorcerer cannot completely replace because Sorcerers lack the Mage’s healing role.",
            "Your main pawn can only use Fighter, Archer, Mage, Thief, Warrior, and Sorcerer. Mystic Spearhand, Magick Archer, Trickster, and Warfarer are Arisen-only.",
          ],
        },
        {
          type: "table",
          title: "If Thief does not appeal to you",
          columns: ["Preferred style", "Recommended path"],
          rows: [
            ["Heavy melee", "Fighter → Warrior: simple and powerful, but slower."],
            [
              "Bow combat",
              "Archer → Magick Archer: unlocked through Put a Spring in Thy Step.",
            ],
            [
              "Spellcasting",
              "Mage → Sorcerer: make your main pawn a Fighter and hire a Mage for healing.",
            ],
            [
              "Flexible endgame",
              "Warfarer: excellent after collecting weapon skills, but not something you must rush.",
            ],
            [
              "Control and utility",
              "Trickster: interesting, but not the easiest first-playthrough damage dealer.",
            ],
          ],
        },
        {
          type: "steps",
          title: "Resource rules",
          items: [
            {
              title: "Do not buy every vocation immediately",
              body: "Concentrate on your current weapon skills and a few broadly useful augments.",
            },
            {
              title: "Remember what carries between vocations",
              body: "Augments persist; weapon skills do not. Thews helps with carrying capacity, while stamina-management augments become increasingly valuable.",
            },
            {
              title: "Keep the Mage loadout flexible",
              body: "Bring healing, cleansing, support, and an elemental attack appropriate to the enemies ahead.",
            },
            {
              title: "Do not remove your only healer",
              body: "Do not switch your main pawn to Sorcerer unless another party member can reliably heal.",
            },
          ],
        },
      ],
    },
    {
      id: "borderlands",
      navLabel: "Borderlands",
      kicker: "Phase 1",
      title: "Borderlands and Melve",
      summary:
        "Establish your party, collect the inexpensive local quests, and learn the timing rules before the capital opens up.",
      icon: "map",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Complete the opening",
              body: "Proceed toward Borderwatch Outpost. During In Dragon’s Wake, accompany Gregor when the opportunity arises to reach One-Eyed Interloper, a worthwhile optional fight.",
            },
            {
              title: "Collect local quests as they unlock",
              body: "These are inexpensive sources of XP and prevent a larger cleanup later. Do not rush past every cave and roadside ruin.",
            },
            {
              title: "Respect the hourglass",
              body: "If a quest displays an hourglass, either finish it promptly or avoid accepting it until you are ready. Several apparently harmless delays result in dead NPCs or broken quest chains.",
            },
            {
              title: "Activate travel infrastructure",
              body: "Activate fixed town Portcrystals when you find them, and turn in Seeker’s Tokens at inns or guild halls.",
            },
          ],
        },
        {
          type: "checklist",
          id: "borderlands-quests",
          title: "Borderlands quest sweep",
          items: [
            {
              id: "provisioners-plight",
              label: "The Provisioner’s Plight",
              detail: "Borderwatch Outpost",
            },
            {
              id: "ordeals-new-recruit",
              label: "Ordeals of a New Recruit",
              detail: "Borderwatch Outpost · timed",
            },
            {
              id: "claw-them-into-shape",
              label: "Claw Them Into Shape",
              detail: "Moonglow Garden",
            },
            {
              id: "berens-final-lesson",
              label: "Beren’s Final Lesson",
              detail: "After Claw Them Into Shape",
            },
            {
              id: "spellbound",
              label: "Spellbound",
              detail: "Eini’s House",
            },
            {
              id: "medicament-predicament",
              label: "Medicament Predicament",
              detail: "Melve",
            },
            {
              id: "brothers-brave-timid",
              label: "Brothers Brave and Timid",
              detail: "Melve · timed",
            },
            {
              id: "nesting-troubles",
              label: "Nesting Troubles",
              detail: "Melve · timed",
            },
          ],
        },
      ],
    },
    {
      id: "vernworth",
      navLabel: "Vernworth",
      kicker: "Phase 2",
      title: "Vernworth: protect the early questlines",
      summary:
        "The most important stage for completionists. Clear Brant’s assignments, return to Melve at the right time, and establish the hidden quests before the story moves on.",
      icon: "sword",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Do all six—not merely the required five",
          body: "Five of Brant’s assignments can open the next major story step, but completing all six is the safer route for optional quests and outcomes.",
        },
        {
          type: "steps",
          title: "Recommended order",
          items: [
            {
              title: "Establish yourself",
              body: "Activate Vernworth’s Portcrystal, advance Seat of the Sovran, speak to Captain Brant, and start Vocation Frustration through Klaus at the Vocation Guild.",
            },
            {
              title: "Disa’s Plot",
              body: "Complete Brant’s first assignment promptly.",
            },
            {
              title: "Monster Culling + Trevo Mine",
              body: "Combine the culling objective with a full Trevo Mine sweep. Return the greatsword and archistaff to Klaus to unlock Warrior and Sorcerer.",
            },
            {
              title: "Return to Melve now",
              body: "After your first Brant quest, returning to Melve triggers Readvent of Calamity. Drive off the dragon, then speak to Sigurd to unlock Mystic Spearhand.",
            },
            {
              title: "The Caged Magistrate",
              body: "Continue Brant’s assignments and preserve the magistrate’s follow-up quest.",
            },
            {
              title: "The Nameless Village",
              body: "Investigate the village and its depths, including the Thief Maister opportunity.",
            },
            {
              title: "The Stolen Throne",
              body: "Complete the masquerade objective and meet Wilhelmina.",
            },
            {
              title: "An Unsettling Encounter",
              body: "Finish the final early assignment and continue Wilhelmina’s setup.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Do not leave Melve’s chain half-finished",
          body: "After Readvent of Calamity, continue through Trouble on the Cape and return to Melve for Home Is Where the Hearth Is. Missing this sequence can cost Ulrika’s questline and delay Mystic Spearhand.",
        },
        {
          type: "checklist",
          id: "vernworth-side-quests",
          title: "Vernworth side-content sweep",
          description:
            "Start A Place to Call Home early; the house also feeds into later quest content.",
          items: [
            { id: "oxcart-courier", label: "Oxcart Courier", detail: "Timed delivery" },
            { id: "place-to-call-home", label: "A Place to Call Home" },
            {
              id: "heel-of-history",
              label: "The Heel of History → Saint of the Slums",
            },
            { id: "sculptors-block", label: "A Case of Sculptor’s Block" },
            {
              id: "gift-of-giving",
              label: "The Gift of Giving → House of the Blue Sunbright",
            },
            { id: "beggars-tale", label: "A Beggar’s Tale" },
            {
              id: "gift-of-the-bow",
              label: "Gift of the Bow → A Trial of Archery",
            },
            {
              id: "till-death",
              label: "Till Death Do Us Part",
              detail: "Timed",
            },
            {
              id: "ornate-box",
              label: "The Ornate Box → Masked Correspondence",
            },
            { id: "dulled-steel", label: "Dulled Steel, Cold Forge" },
            {
              id: "magisterial-amenity",
              label: "A Magisterial Amenity",
              detail: "After The Caged Magistrate and some elapsed time",
            },
            {
              id: "arisen-shadow",
              label: "The Arisen’s Shadow",
              detail: "Roam the Merchant Quarter until Bermudo approaches",
            },
          ],
        },
        {
          type: "steps",
          title: "Set up Wilhelmina’s hidden quest",
          items: [
            {
              title: "Raise her affinity",
              body: "After The Stolen Throne and An Unsettling Encounter, visit Wilhelmina at the Rose Chateau Bordelrie and give flowers until her dialogue changes.",
            },
            {
              title: "Leave and return",
              body: "Leave the city, allow time to pass, and return. When told she is with a patron, investigate the portrait and peephole scene.",
            },
            {
              title: "Finish Every Rose Has Its Thorn promptly",
              body: "The investigation has a short window. Do not expose Wilhelmina’s plot, and request Brant’s assistance when offered the choice.",
            },
          ],
        },
        {
          type: "checklist",
          id: "checkpoint-rest-quests",
          title: "Checkpoint Rest Town detour",
          items: [
            { id: "sorcerers-appraisal", label: "The Sorcerer’s Appraisal" },
            { id: "jadeite-orb", label: "Hunt for the Jadeite Orb" },
            {
              id: "prey-for-pack",
              label: "Prey for the Pack",
              detail: "Timed once accepted",
            },
          ],
        },
        {
          type: "checklist",
          id: "before-feast",
          title: "Before completing Feast of Deception",
          items: [
            { id: "gate-six-brant", label: "All six Brant quests are complete" },
            {
              id: "gate-ulrika",
              label: "Readvent of Calamity, Trouble on the Cape, and Home Is Where the Hearth Is are complete",
            },
            {
              id: "gate-sigurd",
              label: "You spoke to Sigurd and unlocked Mystic Spearhand",
            },
            { id: "gate-shadow", label: "The Arisen’s Shadow is complete" },
            {
              id: "gate-wilhelmina",
              label: "Every Rose Has Its Thorn is complete or being finished immediately",
            },
            { id: "gate-hourglass", label: "No hourglass quest is unattended" },
            { id: "gate-vocation", label: "Vocation Frustration is complete" },
            {
              id: "gate-portcrystals",
              label: "Every fixed Portcrystal encountered so far is activated",
            },
          ],
        },
      ],
    },
    {
      id: "battahl",
      navLabel: "Battahl",
      kicker: "Phase 3",
      title: "Battahl, the island, and Sacred Arbor",
      summary:
        "Open the second region without rushing the main story. Several chains here depend on one another and can quietly break if ignored.",
      icon: "map",
      blocks: [
        {
          type: "prose",
          body: [
            "Complete Feast of Deception, obtain the border permit, and advance Nation of the Lambent Flame. Once Bakbattahl opens, do not rush directly through Flickering Shadows, Convergence, and A New Godsway.",
          ],
        },
        {
          type: "steps",
          title: "Handle the interdependent chains",
          items: [
            {
              title: "Shadowed Prayers",
              body: "Start promptly after reaching Bakbattahl. Ignoring it can kill Nadinia and break A Candle in the Storm, Crossing in Shadow, and a house purchase.",
            },
            {
              title: "Welcome to Battahl → Tensions on the Highroad",
              body: "Keep this chain moving. Supporting Raghnall preserves the later Clash and Conclusion opportunity.",
            },
            {
              title: "Mercy Among Thieves → Off the Pilfered Path",
              body: "The latter depends on the related jail and quest setup, including Shadowed Prayers. Complete it promptly once available.",
            },
            {
              title: "A Candle in the Storm → Crossing in Shadow",
              body: "The first follows Shadowed Prayers and takes you to the Volcanic Island; the second requires your Vernworth house and the preceding chain.",
            },
            {
              title: "Dulled Steel + A Trial of Archery → The Ailing Arborheart",
              body: "Then complete Out of the Forest, Into the Forge promptly. Do not leave Sacred Arbor’s inhabitants until the Unmoored World.",
            },
            {
              title: "Put a Spring in Thy Step",
              body: "Unlocks Magick Archer. Visit Windwalker’s Home during the day.",
            },
            {
              title: "The Sotted Sage",
              body: "Unlocks Warfarer. Lamond wants three Newt Liqueurs.",
            },
            {
              title: "Finish the remaining regional stories",
              body: "Complete A Veil of Gossamer Clouds, The Phantom Oxcart, A Noble Exchange, and the other outstanding Bakbattahl quests.",
            },
          ],
        },
        {
          type: "checklist",
          id: "battahl-side-quests",
          title: "Battahl quest sweep",
          items: [
            { id: "welcome-battahl", label: "Welcome to Battahl" },
            { id: "shadowed-prayers", label: "Shadowed Prayers", detail: "Timed" },
            { id: "poisonous-proposal", label: "A Poisonous Proposal" },
            {
              id: "steeled-resolve",
              label: "Steeled Resolve, Blazing Forge",
            },
            {
              id: "out-of-forest",
              label: "Out of the Forest, Into the Forge",
              detail: "Timed",
            },
            { id: "short-sighted", label: "Short-Sighted Ambition" },
            { id: "twixt-rock", label: "‘Twixt a Rock and a Hard Place" },
            { id: "mercy-thieves", label: "Mercy Among Thieves" },
            { id: "pilfered-path", label: "Off the Pilfered Path" },
            { id: "candle-storm", label: "A Candle in the Storm" },
            { id: "crossing-shadow", label: "Crossing in Shadow" },
            { id: "phantom-oxcart", label: "The Phantom Oxcart" },
            { id: "gossamer-clouds", label: "A Veil of Gossamer Clouds" },
            { id: "noble-exchange", label: "A Noble Exchange" },
          ],
        },
        {
          type: "checklist",
          id: "island-arbor-quests",
          title: "Volcanic Island and Sacred Arbor sweep",
          items: [
            { id: "spring-step", label: "Put a Spring in Thy Step" },
            { id: "sotted-sage", label: "The Sotted Sage" },
            { id: "ailing-arborheart", label: "The Ailing Arborheart" },
            {
              id: "clash-conclusion",
              label: "Clash and Conclusion",
              detail: "When its story window opens",
            },
            { id: "tolled-rest", label: "Tolled to Rest" },
          ],
        },
        {
          type: "checklist",
          id: "before-new-godsway",
          title: "Before starting A New Godsway",
          description:
            "This is your first major clean-the-map checkpoint. Late content can wait; regional questlines should not.",
          items: [
            { id: "godsway-vermund", label: "All Vernworth and Melve quests are resolved" },
            {
              id: "godsway-nadinia",
              label: "Shadowed Prayers, A Candle in the Storm, and Crossing in Shadow are complete",
            },
            {
              id: "godsway-battahl-roads",
              label: "Welcome to Battahl and Tensions on the Highroad are complete",
            },
            {
              id: "godsway-hugo",
              label: "Mercy Among Thieves and Off the Pilfered Path are complete",
            },
            {
              id: "godsway-arbor",
              label: "The Ailing Arborheart and Out of the Forest, Into the Forge are complete",
            },
            {
              id: "godsway-hybrids",
              label: "Put a Spring in Thy Step and The Sotted Sage are complete",
            },
            { id: "godsway-sphinx", label: "A Game of Wits is complete" },
            {
              id: "godsway-hourglass",
              label: "No outstanding hourglass quests remain",
            },
          ],
        },
      ],
    },
    {
      id: "sphinx-treasure",
      navLabel: "Sphinx & treasure",
      kicker: "Power route",
      title: "The Sphinx and the rewards worth chasing",
      summary:
        "A focused treasure route for mobility, carrying capacity, vocation flexibility, and late-game insurance.",
      icon: "gem",
      blocks: [
        {
          type: "steps",
          title: "A Game of Wits without losing the rewards",
          items: [
            {
              title: "Start at the Mountain Shrine",
              body: "The shrine is north of Checkpoint Rest Town. The Sphinx later relocates to the Frontier Shrine.",
            },
            {
              title: "Solve all ten riddles first",
              body: "Do not attack her before solving every riddle. Take your time and avoid accidental friendly fire.",
            },
            {
              title: "Use the Unmaking Arrow at the finale",
              body: "Defeat her after the riddles to obtain the Key of Sagacity. The major rewards include the Eternal Wakestone, gold, and other useful prizes.",
            },
          ],
        },
        {
          type: "table",
          title: "Treasure priorities",
          columns: ["Reward", "Why it matters"],
          rows: [
            [
              "Trevo Mine weapons and chests",
              "Early gold, equipment, tokens, beetles, and both advanced-vocation unlocks",
            ],
            [
              "Quest Ferrystones",
              "The Caged Magistrate, Trouble on the Cape, A Veil of Gossamer Clouds, and ‘Twixt a Rock and a Hard Place",
            ],
            [
              "Golden Trove Beetles",
              "Permanently increase carrying capacity for you and your main pawn—consume them",
            ],
            [
              "Ring of Accrual",
              "From An Unsettling Encounter; another can be purchased at Bjorn’s Armory",
            ],
            [
              "Ring of Grit and Ring of Reassurance",
              "Useful rewards from the Melve and Ulrika questline",
            ],
            [
              "Ring of Skullduggery + Elite Camping Kit",
              "Rewards from Hunt for the Jadeite Orb",
            ],
            [
              "‘Ware the Corrupted Beasts rewards",
              "Includes a Portcrystal and Wakestone Shard; requires the Vernworth house",
            ],
            [
              "Sphinx rewards",
              "Gold, Rift Crystals, useful items, and the Eternal Wakestone",
            ],
          ],
        },
        {
          type: "steps",
          title: "Spending priorities",
          items: [
            {
              title: "Upgrade active equipment",
              body: "Improve the weapon and armor you are actually using before buying alternatives.",
            },
            {
              title: "Fix encumbrance",
              body: "Buy carrying-capacity improvements if excess weight is slowing you down.",
            },
            {
              title: "Secure houses and travel",
              body: "Houses unlock additional quest content; Portcrystals save time for the rest of the campaign.",
            },
            {
              title: "Stay supplied",
              body: "Maintain healing items and one good camping kit. Avoid buying every item in every shop.",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "No dedicated gold farm required",
          body: "Quest rewards, cave treasure, gems, and monster materials provide enough if you avoid purchasing every piece of equipment in every shop.",
        },
      ],
    },
    {
      id: "endgame",
      navLabel: "Endgame",
      kicker: "Phase 4",
      title: "Final preparation and the Unmoored World",
      summary:
        "Clean up before Moonglint Tower, finish your build, and treat the Unmoored World as a timed rescue operation rather than a victory lap.",
      icon: "flag",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Last reliable cleanup point",
          body: "During The Guardian Gigantus, stop before proceeding past the Riftstone near the top of Moonglint Tower. The following cutscene commits you to the endgame sequence.",
        },
        {
          type: "checklist",
          id: "final-power-check",
          title: "Final power checklist",
          items: [
            {
              id: "final-vocation-rank",
              label: "Your main vocation is highly ranked—ideally rank 9 if used consistently",
            },
            {
              id: "final-mage-rank",
              label: "Your main pawn’s Mage rank and support skills are current",
            },
            {
              id: "final-maisters",
              label: "You obtained Maister teachings for the vocations you actually use",
            },
            {
              id: "final-equipment",
              label: "Your equipped weapon and armor are enhanced",
            },
            {
              id: "final-corrupted",
              label: "‘Ware the Corrupted Beasts is complete",
            },
            {
              id: "final-sphinx",
              label: "The Sphinx riddles and Eternal Wakestone are secured",
            },
            { id: "final-side-quests", label: "Every remaining regional side quest is resolved" },
            {
              id: "final-supplies",
              label: "Healing supplies, a camping kit, and elemental options are packed",
            },
            {
              id: "final-save",
              label: "An interim save was made before the final story sequence",
            },
          ],
        },
        {
          type: "prose",
          title: "True ending",
          body: [
            "For the true ending, follow the Empowered Godsbane Blade route during Legacy: use it on yourself while on the dragon’s back rather than simply abandoning the confrontation. Then speak to the Pathfinder during the credits sequence to reach the Unmoored World.",
          ],
        },
        {
          type: "steps",
          title: "Unmoored World priority order",
          items: [
            {
              title: "Activate fast travel",
              body: "Activate the Seafloor Shrine Portcrystal immediately.",
            },
            {
              title: "Start both opening chains",
              body: "Begin Dreams Apart and Halls of the First Dawn before spending time on optional loot.",
            },
            {
              title: "Advance the rescue and regional chains",
              body: "Complete the associated quests as they unlock, including When Wills Collide, A Scholarly Pursuit, The Regentkin’s Resolve, Wandering Roots, Civil Unrest, The Importance of Aiding Ernesto, and Shepherd of the Pawns.",
            },
            {
              title: "Spend time sparingly",
              body: "Sleep and pass time as little as possible. The encroaching fog can remove settlements and quest opportunities.",
            },
          ],
        },
        {
          type: "checklist",
          id: "unmoored-quests",
          title: "Unmoored World quest sweep",
          items: [
            { id: "dreams-apart", label: "Dreams Apart" },
            { id: "halls-first-dawn", label: "Halls of the First Dawn" },
            { id: "when-wills-collide", label: "When Wills Collide" },
            { id: "scholarly-pursuit", label: "A Scholarly Pursuit" },
            { id: "regentkin-resolve", label: "The Regentkin’s Resolve" },
            { id: "wandering-roots", label: "Wandering Roots" },
            { id: "civil-unrest", label: "Civil Unrest" },
            {
              id: "aiding-ernesto",
              label: "The Importance of Aiding Ernesto",
            },
            { id: "shepherd-pawns", label: "Shepherd of the Pawns" },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "If something goes wrong",
          body: "A dead NPC can sometimes be revived with a Wakestone. Important items accidentally sold may be recoverable through Ibrahim’s Scrap Store in Checkpoint Rest Town. For quest navigation, set the quest as priority and look for pawns displaying the quest-hand icon.",
        },
      ],
    },
    {
      id: "quest-index",
      navLabel: "Quest index",
      kicker: "Completion checklist",
      title: "Base-game quest index",
      summary:
        "A single place to audit the questlines most likely to be missed. Use it before A New Godsway and again before Moonglint Tower.",
      icon: "list",
      blocks: [
        {
          type: "checklist",
          id: "index-borderlands",
          title: "Borderlands, Moonglow, and Eini’s House",
          items: [
            { id: "index-provisioner", label: "The Provisioner’s Plight" },
            { id: "index-recruit", label: "Ordeals of a New Recruit" },
            { id: "index-claw", label: "Claw Them Into Shape" },
            { id: "index-beren", label: "Beren’s Final Lesson" },
            { id: "index-spellbound", label: "Spellbound" },
          ],
        },
        {
          type: "checklist",
          id: "index-melve",
          title: "Melve and Harve",
          items: [
            { id: "index-medicament", label: "Medicament Predicament" },
            { id: "index-brothers", label: "Brothers Brave and Timid" },
            { id: "index-nesting", label: "Nesting Troubles" },
            { id: "index-readvent", label: "Readvent of Calamity" },
            { id: "index-scaly", label: "Scaly Invaders" },
            { id: "index-trouble-cape", label: "Trouble on the Cape" },
            { id: "index-hearth", label: "Home Is Where the Hearth Is" },
          ],
        },
        {
          type: "checklist",
          id: "index-vernworth",
          title: "Vernworth and its outskirts",
          items: [
            { id: "index-oxcart", label: "Oxcart Courier" },
            { id: "index-vocation", label: "Vocation Frustration" },
            { id: "index-home", label: "A Place to Call Home" },
            { id: "index-corrupted", label: "‘Ware the Corrupted Beasts" },
            { id: "index-heel", label: "The Heel of History" },
            { id: "index-saint", label: "Saint of the Slums" },
            { id: "index-sculptor", label: "A Case of Sculptor’s Block" },
            { id: "index-giving", label: "The Gift of Giving" },
            { id: "index-sunbright", label: "House of the Blue Sunbright" },
            { id: "index-shadow", label: "The Arisen’s Shadow" },
            { id: "index-beggar", label: "A Beggar’s Tale" },
            { id: "index-bow", label: "Gift of the Bow" },
            { id: "index-archery", label: "A Trial of Archery" },
            { id: "index-till-death", label: "Till Death Do Us Part" },
            { id: "index-ornate", label: "The Ornate Box" },
            { id: "index-masked", label: "Masked Correspondence" },
            { id: "index-noble", label: "A Noble Exchange" },
            { id: "index-dulled", label: "Dulled Steel, Cold Forge" },
            { id: "index-amenity", label: "A Magisterial Amenity" },
            { id: "index-rose", label: "Every Rose Has Its Thorn" },
            { id: "index-gossamer", label: "A Veil of Gossamer Clouds" },
            { id: "index-phantom", label: "The Phantom Oxcart" },
            { id: "index-tensions", label: "Tensions on the Highroad" },
            { id: "index-crossing", label: "Crossing in Shadow" },
          ],
        },
        {
          type: "checklist",
          id: "index-checkpoint",
          title: "Checkpoint Rest Town, Ancient Battleground, and shrines",
          items: [
            { id: "index-appraisal", label: "The Sorcerer’s Appraisal" },
            { id: "index-jadeite", label: "Hunt for the Jadeite Orb" },
            { id: "index-prey", label: "Prey for the Pack" },
            { id: "index-tolled", label: "Tolled to Rest" },
            { id: "index-sphinx", label: "A Game of Wits" },
          ],
        },
        {
          type: "checklist",
          id: "index-battahl",
          title: "Bakbattahl and the border",
          items: [
            { id: "index-welcome", label: "Welcome to Battahl" },
            { id: "index-prayers", label: "Shadowed Prayers" },
            { id: "index-poison", label: "A Poisonous Proposal" },
            { id: "index-steeled", label: "Steeled Resolve, Blazing Forge" },
            { id: "index-forge", label: "Out of the Forest, Into the Forge" },
            { id: "index-short-sighted", label: "Short-Sighted Ambition" },
            { id: "index-twixt", label: "‘Twixt a Rock and a Hard Place" },
            { id: "index-mercy", label: "Mercy Among Thieves" },
            { id: "index-pilfered", label: "Off the Pilfered Path" },
          ],
        },
        {
          type: "checklist",
          id: "index-island",
          title: "Agamen Volcanic Island",
          items: [
            { id: "index-spring", label: "Put a Spring in Thy Step" },
            { id: "index-sotted", label: "The Sotted Sage" },
            { id: "index-candle", label: "A Candle in the Storm" },
            { id: "index-clash", label: "Clash and Conclusion" },
          ],
        },
        {
          type: "checklist",
          id: "index-arbor",
          title: "Sacred Arbor",
          items: [{ id: "index-arborheart", label: "The Ailing Arborheart" }],
        },
      ],
    },
    {
      id: "sources",
      navLabel: "Sources",
      kicker: "Reference",
      title: "Sources and further reading",
      summary:
        "The guide is an original, paraphrased route. These references are useful when you want more detail about an individual objective.",
      icon: "list",
      blocks: [
        {
          type: "links",
          title: "Walkthrough references",
          items: [
            {
              label: "Game8 — Missables and points of no return",
              url: "https://game8.co/games/Dragons-Dogma-2/archives/447927",
            },
            {
              label: "Game8 — All quests and unlock conditions",
              url: "https://game8.co/games/Dragons-Dogma-2/archives/Quests",
            },
            {
              label: "Game8 — Vocation unlocks",
              url: "https://game8.co/games/Dragons-Dogma-2/archives/446002",
            },
            {
              label: "Powerpyx — Complete side-quest list",
              url: "https://www.powerpyx.com/dragons-dogma-2-all-side-quests/",
            },
            {
              label: "RPG Site — Every Rose Has Its Thorn",
              url: "https://www.rpgsite.net/guide/15670-dragons-dogma-2-every-rose-has-its-thorn-how-to-romance-wilhelmina-complete-her-quest",
            },
            {
              label: "Game8 — Portcrystals",
              url: "https://game8.co/games/Dragons-Dogma-2/archives/Portcrystals",
            },
            {
              label: "PCGamesN — True ending",
              url: "https://www.pcgamesn.com/dragons-dogma-2/true-ending",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Progress stays on this device",
          body: "Checklist state is stored in your browser’s local storage. It is not synced to an account or another device.",
        },
      ],
    },
  ],
};

const questIndexSection = checklistGuide.sections.find(
  (section) => section.id === "quest-index",
);
const sourceSection = checklistGuide.sections.find(
  (section) => section.id === "sources",
);

if (!questIndexSection || !sourceSection) {
  throw new Error("The preserved checklist or source section is missing.");
}

export const dragonsDogmaGuide: Guide = {
  ...checklistGuide,
  edition: "Base game + Dark Arisen · Integrated route",
  spoilerLevel: "Full story, side-quest, and build spoilers",
  introduction:
    "One chronological route from Borderwatch to the Unmoored World. Each story checkpoint includes newly available side quests, how to start and finish them, and the power/build gained before moving on. Dark Arisen is integrated as its own level-appropriate track.",
  sections: [
    ...dd2IntegratedSections,
    ...dd2PowerSections,
    ...earlyWalkthroughSections,
    ...vernworthWalkthroughSections,
    ...battahlWalkthroughSections,
    ...endgameWalkthroughSections,
    ...darkArisenWalkthroughSections,
    ...faqWalkthroughSections,
    questIndexSection,
    sourceSection,
  ],
};