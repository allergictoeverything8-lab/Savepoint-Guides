// Stage indices refer to the main itinerary, including for optional expansion detours.
// Quest names are lookup keys shared with the route. Keep their punctuation intact.
export type Fact = {
  id: string
  gameId: string
  stage: number
  title: string
  claim: string
  category: 'deadline' | 'timer' | 'opportunity' | 'reward' | 'mechanic'
  status: 'verified' | 'reported' | 'disputed' | 'recommended'
  sources: { label: string; url: string }[]
  version: string
  checked: string
  quest?: string
  dlc?: boolean
  section?: string
}

const link = (label: string, url: string) => ({ label, url })
const ddQuest = (slug: string) => link('PowerPyx', 'https://www.powerpyx.com/dragons-dogma-2-' + slug + '-walkthrough/')
const ddGuide = (slug: string) => link('Dragon’s Dogma 2 Guide', 'https://dragonsdogma2.net/' + slug + '/')
const riddles = [
  link('PowerPyx', 'https://www.powerpyx.com/dragons-dogma-2-all-sphinx-riddles-solutions/'),
  link('Push Square', 'https://www.pushsquare.com/guides/dragons-dogma-2-all-sphinx-riddle-answers-locations-and-rewards'),
]
const spy = link('GamesRadar+', 'https://www.gamesradar.com/dragons-dogma-2-arisens-shadow/')
const norgan = link('PC Gamer', 'https://www.pcgamer.com/games/rpg/dragons-dogma-2-how-to-start-dark-arisen/')

// Record the review date with each batch. Builds must never refresh it automatically.
type Entry = Omit<Fact, 'gameId' | 'version' | 'checked'> & { version?: string }
function reviewed(gameId: string, version: string, checked: string, entries: Entry[]): Fact[] {
  return entries.map(entry => ({ gameId, version, checked, ...entry }))
}

const dogma = reviewed('dragons-dogma-2', 'Base game', '2026-12-17', [
  {
    id: 'dd-first-token', stage: 0, section: 'dd2-borderlands',
    title: 'Mark your first Seeker’s Token', category: 'opportunity', status: 'recommended',
    claim: 'Screenshot the exact pickup spot on your map. A later Sphinx riddle gives you seven in-game days to revisit that spot and bring back a Finder’s Token.',
    sources: riddles,
  },
  {
    id: 'dd-flora', stage: 0, section: 'dd2-optional-borderlands', quest: 'Medicament Predicament',
    title: 'Trade one Fruit Roborant for a ring', category: 'reward', status: 'reported',
    claim: 'At the Melve apothecary, hand Flora one Fruit Roborant to earn a Ring of Exultation. Check your pack before buying another.',
    sources: [ddQuest('medicament-predicament')],
  },
  {
    id: 'dd-brothers', stage: 0, section: 'dd2-optional-borderlands', quest: 'Brothers Brave and Timid',
    title: 'Escort both brothers back to Melve', category: 'reward', status: 'reported',
    claim: 'Look for Ian near Lennart’s house. Follow him into the forest, save Norbert from the wolves and return with both brothers for a Homespun Cloak.',
    sources: [ddQuest('brothers-brave-and-timid')],
  },
  {
    id: 'dd-beren', stage: 0, section: 'dd2-optional-borderlands', quest: 'Claw Them Into Shape',
    title: 'Start Beren’s training request early', category: 'opportunity', status: 'recommended',
    claim: 'Give Beren three swords at Moonglow Garden. Once you reach Vernworth, direct Humphrey near Clovis’s Barberie to Beren. Return to the garden for the rest of the training chain.',
    sources: [ddQuest('claw-them-into-shape')],
  },
  {
    id: 'dd-grimoires', stage: 0, section: 'dd2-optional-borderlands', quest: 'Spellbound',
    title: 'Keep the real grimoires for Trysha', category: 'opportunity', status: 'verified',
    claim: 'Before handing over any books, have Ibrahim copy three different requested grimoires. Give Trysha the originals and Myrddin the forgeries to pursue both sets of maister rewards in one run.',
    sources: [ddQuest('spellbound'), link('RPG Site', 'https://www.rpgsite.net/guide/15658-dragons-dogma-2-the-sorcerors-appraisal-spellbound-where-to-find-grimoires')],
  },
  {
    id: 'dd-travel', stage: 1, section: 'dd2-vernworth-early', version: 'June 10, 2026 update or later',
    title: 'Check for the reusable Eternal Ferrystone', category: 'mechanic', status: 'verified',
    claim: 'Talk to Brant during Seat of the Sovran to receive the Eternal Ferrystone. The update also adds Portcrystals at Melve, Checkpoint Rest Town and Volcanic Island Camp, plus a Portcrystal reward for Monster Culling.',
    sources: [
      link('DSOGaming patch notes', 'https://www.dsogaming.com/patches/dragons-dogma-2-june-10-patch-released-fully-detailed/'),
      ddGuide('guides/ferrystones-portcrystals'),
    ],
  },
  {
    id: 'dd-trevo', stage: 1, section: 'dd2-optional-vernworth-1', quest: 'Vocation Frustration',
    title: 'Unlock two vocations on one mine trip', category: 'opportunity', status: 'recommended',
    claim: 'Speak to Klaus before visiting Trevo Mine for Monster Culling. Loot the Two-Hander and Grievous Horns from separate chests, then hand them in at the guild for Warrior and Sorcerer.',
    sources: [ddQuest('vocation-frustration')],
  },
  {
    id: 'dd-waterfall', stage: 1, section: 'dd2-optional-vernworth-1', quest: 'The Sorcerer’s Appraisal',
    title: 'Collect two grimoires from one chest', category: 'opportunity', status: 'reported',
    claim: 'On Waterfall Cave’s second floor, look for the chest containing Nation’s Death Knell and Howling Blizzard. Save both books for the grimoire quests.',
    sources: [ddQuest('the-sorcerers-appraisal')],
  },
  {
    id: 'dd-rodge', stage: 1, section: 'dd2-optional-vernworth-1', quest: 'Prey for the Pack',
    title: 'Go straight to Putrid Cave for Rodge', category: 'timer', status: 'verified',
    claim: 'Once Morris asks for help in Checkpoint Rest Town, follow the blue flowers east toward Putrid Cave. Save Rodge from the wolves and walk him back. Delaying the rescue can cost him his life.',
    sources: [ddQuest('prey-for-the-pack'), link('PC Gamer', 'https://www.pcgamer.com/games/rpg/dragons-dogma-2-prey-for-the-pack-rodge-location/')],
  },
  {
    id: 'dd-oskar', stage: 1, section: 'dd2-optional-vernworth-1', quest: 'Tolled to Rest',
    title: 'Wait for Oskar to ring the bell', category: 'opportunity', status: 'recommended',
    claim: 'At the Ancient Battleground, escort Oskar through the fortress before taking Nation’s Death Knell from the bell room. His key opens the treasure room across the hall.',
    sources: [ddQuest('tolled-to-rest')],
  },
  {
    id: 'dd-gregor', stage: 1, section: 'dd2-optional-vernworth-1', quest: 'Till Death Do Us Part',
    title: 'Prioritize Gregor’s rescue', category: 'timer', status: 'reported',
    claim: 'When Margit asks for help, head for the Illdoers’ Resting Place in the Misty Marshes. Join the fight against the dullahan quickly to keep Gregor alive.',
    sources: [ddQuest('till-death-do-us-part'), ddGuide('walkthrough/till-death-do-us-part')],
  },
  {
    id: 'dd-sigurd', stage: 2, section: 'dd2-optional-vernworth-2', quest: 'Readvent of Calamity',
    title: 'Check Melve before the coronation', category: 'deadline', status: 'recommended',
    claim: 'Revisit Melve between Brant’s assignments, before committing to Feast of Deception. If the dragon attacks, help repel it and ask Sigurd about his fighting style for an early Mystic Spearhand unlock.',
    sources: [ddQuest('readvent-of-calamity'), ddGuide('vocations/mystic-spearhand')],
  },
  {
    id: 'dd-harve', stage: 2, section: 'dd2-optional-vernworth-2', quest: 'Scaly Invaders',
    title: 'Return to Harve after the first defense', category: 'opportunity', status: 'reported',
    claim: 'After leaving Stormwind Cave during Monster Culling, help Harve repel the saurians. Give the village a few in-game days to recover, then return for a second attack to finish the quest.',
    sources: [ddQuest('scaly-invaders')],
  },
  {
    id: 'dd-spy', stage: 2, section: 'dd2-optional-vernworth-2', quest: 'The Arisen’s Shadow',
    title: 'Capture the spy before Feast of Deception', category: 'deadline', status: 'verified',
    claim: 'Grab the man tailing you in Vernworth, refuse his bribe and let Brant take him alive. This can secure a border permit that lets a human Arisen enter Battahl without a mask.',
    sources: [ddQuest('the-arisens-shadow'), spy],
  },
  {
    id: 'dd-key', stage: 3, section: 'dd2-vernworth-feast',
    title: 'Copy Brant’s Gaol Key before returning it', category: 'opportunity', status: 'reported',
    claim: 'While you still hold the borrowed key from The Caged Magistrate, pay Ibrahim at Checkpoint Rest Town 5,000 G to copy it. Keep the working duplicate and return the original to Brant.',
    sources: [link('Twinfinite', 'https://twinfinite.net/guides/how-to-get-infinite-jail-keys-dragons-dogma-2/'), ddQuest('the-caged-magistrate')],
  },
  {
    id: 'dd-hearth', stage: 3, section: 'dd2-optional-vernworth-3', quest: 'Home Is Where the Hearth Is',
    title: 'Bring four swords to occupied Melve', category: 'opportunity', status: 'recommended',
    claim: 'Keep four spare swords for Lennart when soldiers take over Melve. Hand them over to arm the villagers and advance their escape.',
    sources: [ddQuest('home-is-where-the-hearth-is')],
  },
  {
    id: 'dd-wilhelmina', stage: 3, section: 'dd2-optional-vernworth-3', quest: 'Every Rose Has Its Thorn',
    title: 'Reserve three days for Wilhelmina', category: 'timer', status: 'reported',
    claim: 'Once you agree to help Wilhelmina, she gives you three in-game days to gather evidence against Allard. Return to her with the evidence before taking long trips or skipping days.',
    sources: [ddQuest('every-rose-has-its-thorn')],
  },
  {
    id: 'dd-permit', stage: 4, section: 'dd2-battahl',
    title: 'Check the permit before buying a mask', category: 'mechanic', status: 'verified',
    claim: 'A human using the Beastren Border Entry Permit at the checkpoint needs a Beastren Mask. Skip that purchase if you already have an unrestricted permit or play as a beastren.',
    sources: [ddQuest('nation-of-the-lambent-flame'), spy],
  },
  {
    id: 'dd-nadinia', stage: 4, section: 'dd2-optional-battahl', quest: 'Shadowed Prayers',
    title: 'Catch the assassin during the prayer', category: 'timer', status: 'verified',
    claim: 'When Nadinia begins praying, scan the worshippers on the steps for a man with tied-back hair and a wound on his right arm. Grab him before the prayer ends to protect her.',
    sources: [ddQuest('shadowed-prayers'), link('GameSkinny', 'https://www.gameskinny.com/tips/how-to-complete-shadowed-prayers-in-dragons-dogma-2/')],
  },
  {
    id: 'dd-isaac', stage: 4, section: 'dd2-optional-battahl', quest: 'Short-Sighted Ambition',
    title: 'Check the title before giving Isaac the book', category: 'reward', status: 'reported',
    claim: 'Give Isaac the forgery On the Transit of Souls 2 to keep his family alive and earn 16,000 G. Giving him the genuine Transference volume kills his wife and daughter.',
    sources: [ddQuest('short-sighted-ambition')],
  },
  {
    id: 'dd-hugo', stage: 4, section: 'dd2-optional-battahl', quest: 'Off the Pilfered Path',
    title: 'Beat Hugo to Lanzo', category: 'timer', status: 'reported',
    claim: 'If you tell Hugo what Brefft revealed, check back at the gaol. As soon as you learn Hugo escaped, rush to the top of the Ancient Battleground fortress and defeat Lanzo. Hugo can die if you delay.',
    sources: [link('GamesRadar+', 'https://www.gamesradar.com/dragons-dogma-2-off-the-pilfered-path/')],
  },
  {
    id: 'dd-gautstafr', stage: 5, section: 'dd2-optional-island', quest: 'Put a Spring in Thy Step',
    title: 'Escort Gautstafr to unlock Magick Archer', category: 'reward', status: 'verified',
    claim: 'On Agamen Volcanic Island, give Gautstafr three suitable herbs or wildflowers. Visit his home, then escort him to the hot springs at Geyser Hamlet to unlock Magick Archer.',
    sources: [ddQuest('put-a-spring-in-thy-step'), ddGuide('vocations/magick-archer')],
  },
  {
    id: 'dd-lamond', stage: 5, section: 'dd2-optional-island', quest: 'The Sotted Sage',
    title: 'Pack three Newt Liqueurs for Lamond', category: 'reward', status: 'verified',
    claim: 'Give Lamond three Newt Liqueurs in total at Geyser Hamlet to unlock Warfarer. If you gave him one during your first conversation, bring two more.',
    sources: [ddQuest('the-sotted-sage'), ddGuide('vocations/warfarer')],
  },
  {
    id: 'dd-sara', stage: 5, section: 'dd2-optional-island', quest: 'Dulled Steel, Cold Forge',
    title: 'Turn off your lantern in Digger’s Ruins', category: 'mechanic', status: 'reported',
    claim: 'When Sara asks for fuel, look for green deposits in the dark. Collect at least 15 Glimmercoal and return to her in Bakbattahl. The similar-looking Glymercole won’t count.',
    sources: [ddQuest('dulled-steel-cold-forge')],
  },
  {
    id: 'dd-crystals', stage: 6, section: 'dd2-endgame',
    title: 'Budget for the blade and an optional arrow', category: 'opportunity', status: 'recommended',
    claim: 'Set aside 15 Wyrmslife Crystals for Ambrosius in A New Godsway. If you want an Unmaking Arrow for the upcoming Gigantus encounter, keep 8 more for the Dragonforged and bring a bow.',
    sources: [ddQuest('a-new-godsway'), ddQuest('the-guardian-gigantus')],
  },
  {
    id: 'dd-rumination', stage: 6, section: 'dd2-optional-endgame', quest: 'A Game of Wits',
    title: 'Start the seven-day search when ready', category: 'timer', status: 'verified',
    claim: 'The Riddle of Rumination starts a seven-day clock. Look where you picked up your first Seeker’s Token, collect the Finder’s Token and return it to the Sphinx.',
    sources: riddles,
  },
  {
    id: 'dd-sphinx', stage: 6, section: 'dd2-optional-endgame', quest: 'A Game of Wits',
    title: 'Equip a physical bow before the final answer', category: 'opportunity', status: 'recommended',
    claim: 'For the Unmaking Arrow strategy, switch to Archer or Warfarer and equip a bow before finishing the last riddle. Make an inn save first. Firing the arrow triggers an autosave, even if you miss.',
    sources: riddles,
  },
  {
    id: 'dd-legacy', stage: 6, section: 'dd2-endgame',
    title: 'Choose the Unmoored World route in Legacy', category: 'deadline', status: 'reported',
    claim: 'During the dragon ride, climb down to the glowing heart and use the Empowered Godsbane Blade on yourself to enter the Unmoored World. Staying on the dragon until landing leads to the standard battle.',
    sources: [ddQuest('legacy')],
  },
  {
    id: 'dd-talos', stage: 7, section: 'dd2-optional-unmoored', quest: 'When Wills Collide',
    title: 'Bring your main pawn back to Talos', category: 'opportunity', status: 'verified',
    claim: 'After Dreams Apart, check Agamen Volcanic Island for a marker at the spot where you stopped Talos. If the body is still there, approach it with your main pawn to trigger the encounter.',
    sources: [ddQuest('when-wills-collide'), ddGuide('walkthrough/unmoored-world')],
  },
  {
    id: 'dd-henrique', stage: 7, section: 'dd2-optional-unmoored', quest: 'Shepherd of the Pawns',
    title: 'Find Henrique’s staff near the gate', category: 'opportunity', status: 'reported',
    claim: 'After the Magick Golem fight, follow Henrique to the gaol. Take his key back toward the gate, unlock the second hut uphill and return the Diminished Godsway to him to evacuate the Excavation Site.',
    sources: [ddQuest('shepherd-of-the-pawns')],
  },
  {
    id: 'dd-allard', stage: 7, section: 'dd2-optional-unmoored', quest: 'The Regentkin’s Resolve',
    title: 'Free the oxcarts for Vernworth', category: 'opportunity', status: 'reported',
    claim: 'If Allard has taken the oxcarts during Sven’s evacuation, find him at the northwest station. Let him speak, then tackle him to free the carts for the townspeople.',
    sources: [ddQuest('the-regentkins-resolve')],
  },
  {
    id: 'dd-phaesus', stage: 7, section: 'dd2-optional-unmoored', quest: 'A Scholarly Pursuit',
    title: 'Check the crystal payout in Bakbattahl', category: 'reward', status: 'disputed',
    claim: 'After clearing the dragon statue at the palace, check your actual rewards before shopping. PowerPyx lists 30 Wyrmslife Crystals and 10,000 G. Neoseeker lists 35 crystals and 20,000 G.',
    sources: [ddQuest('a-scholarly-pursuit'), link('Neoseeker', 'https://www.neoseeker.com/dragons-dogma-2/guides/A_Scholarly_Pursuit')],
  },
  {
    id: 'dd-last-beacon', stage: 7, section: 'dd2-unmoored',
    title: 'Leave the Seafloor Shrine beacon for last', category: 'deadline', status: 'reported',
    claim: 'Clear the regional trials, evacuate settlements and finish shopping before using the red beacon at the Seafloor Shrine. That final beacon starts the ending sequence.',
    sources: [ddGuide('walkthrough/unmoored-world')],
  },
])

const expansion = reviewed('dragons-dogma-2', 'Dark Arisen expansion', '2026-12-17', [
  {
    id: 'dd-obelisks', stage: 1, dlc: true, section: 'dd2-optional-dark-arisen', quest: 'The Obelisks of Benediction',
    title: 'Collect Offering Flames for permanent upgrades', category: 'mechanic', status: 'verified',
    claim: 'Ask Brant at the tavern about the uncovered ruins. Lost Rite Trials award Offering Flames. Use them at the vocation obelisks in Norgan to unlock permanent stat upgrades for purchase.',
    sources: [
      link('Push Square', 'https://www.pushsquare.com/guides/dragons-dogma-2-dark-arisen-all-obelisk-locations-and-vocation-skill-unlocks'),
      link('KeenGamer', 'https://www.keengamer.com/articles/guides/dragons-dogma-2-dark-arisen-all-obelisk-locations/'),
    ],
  },
  {
    id: 'dd-heatstones', stage: 4, dlc: true, section: 'dd2-optional-dark-arisen', quest: 'Sticks and Stones',
    title: 'Collect three Heatstones for Ryatt', category: 'opportunity', status: 'reported',
    claim: 'After getting the Spirit Compass in Seeking the Sage, speak to Morgus. You can decline his escort and use his map markers to break abandoned firepits. Deliver three Heatstones to Ryatt.',
    sources: [link('GAMES.GG', 'https://games.gg/dragon-s-dogma-2/guides/dragon-s-dogma-2-dark-arisen-sticks-and-stones-quest/')],
  },
  {
    id: 'dd-satanachia', stage: 5, dlc: true, section: 'dd2-optional-dark-arisen', quest: 'Satanachia in Niflhel Depth',
    title: 'Interrupt Satanachia’s hex', category: 'mechanic', status: 'reported',
    claim: 'When Satanachia stops moving and forms a reddish orb overhead, focus damage on its exposed head to interrupt the hex before it lands.',
    sources: [link('Into Indie Games', 'https://intoindiegames.com/walkthroughs/dragons-dogma-2-dark-arisen-into-rancor-walkthrough/')],
  },
  {
    id: 'dd-norgan', stage: 6, dlc: true, section: 'dd2-optional-dark-arisen',
    title: 'Start Dark Arisen before the Unmoored World', category: 'deadline', status: 'verified',
    claim: 'To reach Norgan on this run, talk to Brant at the Stardrop Inn in Vernworth at night about the new Arisen. If you enter the Unmoored World first, starting the expansion on that save must wait until New Game+.',
    sources: [norgan, link('Dragon’s Dogma Guide', 'https://dragonsdogma.website/how-to-start-dark-arisen/')],
  },
])

const paralogues = link('RPG Site', 'https://www.rpgsite.net/guide/21387-fire-emblem-fortunes-weave-paralogues-how-to-access-all-paralogue-battles-where-to-find-them')
const emblem = reviewed('fire-emblem-fortunes-weave', 'Base game', '2026-12-17', [
  {
    id: 'fe-part-one', stage: 0, section: 'fe-missables',
    title: 'Plan paralogues before leaving Part I', category: 'deadline', status: 'reported',
    claim: 'The nine paralogues appear in Part I. Availability depends on your protagonist and the in-game date. Check the current route’s requests each week before advancing the calendar.',
    sources: [paralogues],
  },
  {
    id: 'fe-leda-cai', stage: 4, section: 'fe-optional-leda', quest: 'Great Escape — Cai',
    title: 'Find Cai in City Streets by October 22', category: 'deadline', status: 'reported',
    claim: 'On Leda’s route, pick up Great Escape from Cai between October 16 and 22. Clear it by October 22 to earn a Gem Box and 20,000 G.',
    sources: [paralogues],
  },
  {
    id: 'fe-diversion', stage: 6, section: 'fe-optional-dietrich', quest: 'Diversionary Tactics — Leda',
    title: 'Keep September 8 open for Leda’s battle', category: 'deadline', status: 'reported',
    claim: 'As Dietrich, speak to Leda in Temple Row from September 2 to 8. The battle takes place on September 8 even if you accept early. Victory earns a Silver Shield and 20,000 G.',
    sources: [paralogues],
  },
  {
    id: 'fe-statue', stage: 6, section: 'fe-optional-dietrich', quest: 'Missing Brave-Warrior Statue — Theodora',
    title: 'Accept the statue search by September 12', category: 'deadline', status: 'reported',
    claim: 'On Dietrich’s route, talk to Bonaventure in Temple Row from September 3 to 12. Finish by September 15 to collect the Pilum and 20,000 G.',
    sources: [paralogues],
  },
  {
    id: 'fe-orchel-theodora', stage: 9, section: 'fe-optional-theodora', quest: 'Orchel’s Regret — Orchel',
    title: 'Finish Orchel’s battle by October 24', category: 'deadline', status: 'reported',
    claim: 'On Theodora’s route, visit Orchel in Lower Temple Row from October 18. The quest lists October 27, but Chapter 12 ends on October 24. Clear it before advancing for a Healing Staff.',
    sources: [paralogues],
  },
  {
    id: 'fe-anna-cai', stage: 11, section: 'fe-optional-cai', quest: 'Golden Secret — Anna',
    title: 'Visit Anna for Orichalcum', category: 'reward', status: 'reported',
    claim: 'On Cai’s route, speak to Anna at Dagsion Summit between September 24 and October 5. Clear Golden Secret by October 5 to collect Orichalcum and 20,000 G.',
    sources: [paralogues],
  },
  {
    id: 'fe-orchel-cai', stage: 11, section: 'fe-optional-cai', quest: 'Orchel’s Regret — Orchel',
    title: 'Use Cai’s shorter window for Orchel', category: 'deadline', status: 'reported',
    claim: 'As Cai, accept Orchel’s Regret in Lower Temple Row from October 18 to 20. Complete the battle by October 21 for a Healing Staff and 20,000 G.',
    sources: [paralogues],
  },
  {
    id: 'fe-war', stage: 12, section: 'fe-war-integrated',
    title: 'Bring all four teams into Part III', category: 'mechanic', status: 'reported',
    claim: 'Complete Part II for each team you want in Part III. After one full clear you can skip later War paths. Playing them manually offers more opportunities to earn EXP and Skill EXP.',
    sources: [link('RPG Site', 'https://www.rpgsite.net/guide/21325-fire-emblem-fortunes-weave-part-2-war-walkthrough')],
  },
])

const tracker = link('PowerPyx', 'https://www.powerpyx.com/gta-6-how-to-register-advanced-tracker-cars/')
const replay = link('PowerPyx', 'https://www.powerpyx.com/gta-6-is-there-mission-replay/')
const auto = reviewed('gta-vi', 'Story mode', '2026-12-17', [
  {
    id: 'gta-saves', stage: 0, section: 'gta-missables',
    title: 'Rotate manual saves between chapters', category: 'opportunity', status: 'recommended',
    claim: 'Keep a separate save near each chapter’s start and end. PowerPyx reports no chapter select or mission replay, so an earlier save can preserve access to optional missions.',
    sources: [replay],
  },
  {
    id: 'gta-moses', stage: 1, section: 'gta-integrated-ch2',
    title: 'Register cars without trackers at Moses’s garage', category: 'mechanic', status: 'reported',
    claim: 'Complete the Chapter 2 mission to deliver a vehicle to Moses. His Port Gellhorn garage can then register cars with no tracker.',
    sources: [tracker],
  },
  {
    id: 'gta-list', stage: 2, section: 'gta-optional-ch3', quest: 'Randy: Randy’s Wish List',
    title: 'Use Randy’s live list to count deliveries', category: 'mechanic', status: 'disputed',
    claim: 'Guides count different totals for Randy’s cars. Once the list opens in Chapter 3, check Map → Robberies → Randy’s Wish List for outstanding targets and ask Randy for hints after deliveries.',
    sources: [tracker, link('GTA Top', 'https://gta-top.com/en/guides/gta-6-randys-wish-list')],
  },
  {
    id: 'gta-trackers', stage: 3, section: 'gta-optional-ch4', quest: 'Randy: ¡Dale Mamba!',
    title: 'Watch for Randy’s call after the Mamba GT', category: 'opportunity', status: 'reported',
    claim: 'Deliver wish-list cars until Randy offers the Mamba GT job. Complete it and wait for his call to register Advanced Tracker cars at Pay ’n’ Spray. The entire list can wait.',
    sources: [tracker],
  },
  {
    id: 'gta-finale', stage: 4, section: 'gta-integrated-ch5',
    title: 'Save before starting Protective Custody', category: 'deadline', status: 'recommended',
    claim: 'The last two missions run back to back. Keep a separate save before starting Protective Custody if you want to play the finale again. Free roam returns after the ending.',
    sources: [link('PowerPyx · Finale', 'https://www.powerpyx.com/gta-6-protective-custody-walkthrough/'), replay],
  },
  {
    id: 'gta-finish', stage: 4, section: 'gta-optional-ch5', quest: '100% Completion',
    title: 'Check the completion list after the story', category: 'mechanic', status: 'reported',
    claim: 'Open Progress → Stats → 100% Completion after the finale to see what remains. Earlier progress counts, and you can finish checklist requirements in free roam.',
    sources: [link('PowerPyx', 'https://www.powerpyx.com/gta-6-100-completion-checklist-guide/')],
  },
])

const card = (id: number, name: string) =>
  link('Konami · ' + name, 'https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=' + id + '&ope=2')
const rules = link('Konami rulebook', 'https://img.yugioh-card.com/en/downloads/rulebook/SD_RuleBook_EN_10.pdf#page=27')
const duelist = reviewed('yugioh-legacy-link-evolution', 'Link Evolution', '2026-12-17', [
  {
    id: 'ygo-harpie', stage: 0, section: 'ygo-deck-appendix',
    title: 'Count Harpie Lady variants together', category: 'mechanic', status: 'verified',
    claim: 'Cyber Harpie Lady and Harpie Lady 1 always count as Harpie Lady. Two copies of the former and one of the latter already fill all three slots for that name across your decks.',
    sources: [card(5239, 'Cyber Harpie Lady'), card(6186, 'Harpie Lady 1'), rules],
  },
  {
    id: 'ygo-umi', stage: 1, section: 'ygo-deck-appendix',
    title: 'Include A Legendary Ocean in your Umi count', category: 'mechanic', status: 'verified',
    claim: 'A Legendary Ocean always counts as Umi. If you run three copies, remove any extra Umi. The field spell also lowers WATER monsters’ Levels by one in both hands and on the field.',
    sources: [card(5387, 'A Legendary Ocean'), rules],
  },
  {
    id: 'ygo-navigation', stage: 2, section: 'ygo-deck-appendix',
    title: 'Check both Magician Navigation targets', category: 'mechanic', status: 'verified',
    claim: 'Keep Dark Magician in your hand and a Level 7 or lower DARK Spellcaster in your Deck. Magician Navigation summons the first from your hand, then the second from your Deck.',
    sources: [card(12470, 'Magician Navigation')],
  },
  {
    id: 'ygo-fusion', stage: 4, section: 'ygo-deck-appendix',
    title: 'Use Fusion Substitute with field materials', category: 'mechanic', status: 'verified',
    claim: 'Fusion Substitute shares the Polymerization name and its three-copy limit. Its Fusion effect requires monsters you control, so first move the materials onto the field.',
    sources: [card(11504, 'Fusion Substitute'), rules],
  },
  {
    id: 'ygo-power', stage: 4, section: 'ygo-deck-appendix',
    title: 'Budget for Power Bond’s End Phase damage', category: 'mechanic', status: 'verified',
    claim: 'Fuse two Cyber Dragons into Cyber Twin Dragon for two attacks. Power Bond adds the monster’s original ATK, but you take damage equal to the boost in the End Phase if the duel continues.',
    sources: [card(6398, 'Power Bond'), card(6396, 'Cyber Twin Dragon')],
  },
  {
    id: 'ygo-ranked', stage: 14, section: 'ygo-completion-integrated',
    title: 'Check ranked restrictions in the game', category: 'mechanic', status: 'recommended',
    claim: 'Before queuing for ranked play, check every restricted card in the game’s deck editor. Link Evolution uses a game-specific mix of TCG and OCG restrictions, so a tabletop list alone can mislead.',
    sources: [link('Link Evolution Pro', 'https://www.linkevolutionpro.com/forbidden-limited-list')],
  },
])

export const evidence: Fact[] = [...dogma, ...expansion, ...emblem, ...auto, ...duelist]
