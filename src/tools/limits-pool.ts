// Pack locations: https://www.linkevolutionpro.com/updated-card-shop-guide
// Pool: https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=exist
// English names and types cross-checked against the Link Evolution ID table in
// https://github.com/yamyi/Yu-Gi-Oh-LOTD-LE-Save-Editor/tree/23b29115b464ae44c5a1ed28f947428682e9d023
// Corrected 23 name variants. Spirit Elimination has no playable ID in this edition.
import type { DeckRecipeCard } from "../types";

const shop = new Map<string, string>();
const types = new Map<string, DeckRecipeCard["kind"]>();
function pack(title: string, kind: DeckRecipeCard["kind"], names: string) {
  for (const name of names.trim().split("\n")) {
    shop.set(name, title);
    types.set(name, kind);
  }
}

pack("Syrus Truesdale Booster Pack", "monster", `
Abaki
Ambulanceroid
Angel O7
Armored Cybern
Armoroid
B.E.S. Big Core
Bean Soldier
Beast Machine King Barbaros Ür
Biofalcon
Bokoichi the Freightening Car
Card Blocker
Card Trooper
Carrierroid
Cloudian - Acid Cloud
Cloudian - Altus
Cloudian - Cirrostratus
Cloudian - Eye of the Typhoon
Cloudian - Ghost Fog
Cloudian - Nimbusman
Cloudian - Poison Cloud
Cloudian - Sheep Cloud
Cloudian - Smoke Ball
Cloudian - Storm Dragon
Cloudian - Turbulence
Crystal Seer
Cyber Barrier Dragon
Cyber Dinosaur
Cyber Dragon
Cyber Dragon Core
Cyber Dragon Drei
Cyber Dragon Herz
Cyber Dragon Vier
Cyber Dragon Zwei
Cyber Eltanin
Cyber Falcon
Cyber Kirin
Cyber Larva
Cyber Laser Dragon
Cyber Ogre
Cyber Ouroboros
Cyber Pharos
Cyber Phoenix
Cyber Soldier
Cyber Valley
Cyberdark Cannon
Cyberdark Claw
Cyberdark Edge
Cyberdark Horn
Cyberdark Keel
Cybernetic Cyclopean
Cybernetic Magician
Cycroid
Dark Bat
Darklord Amdusc
Darklord Asmodeus
Darklord Desire
Darklord Edeh Arae
Darklord Ixchel
Darklord Morningstar
Darklord Nasten
Darklord Superbia
Darklord Tezcatlipoca
Darklord Ukoback
Darklord Zerato
Decoyroid
Delta Tri
Des Mosquito
Desert Twister
Drillroid
DUCKER Mobile Cannon
Dystopia the Despondent
Exploder Dragon
Expressroid
Falchion Beta
Fiendish Engine Omega
Fire Trooper
Flame Ogre
Fog King
Goka, the Pyre of Malice
Gora Turtle of Illusion
Gorgon Egg
Gradius
Gradius' Option
Grave Squirmer
Gravity Behemoth
Great Spirit
Grinder Golem
Guardian of the Throne Room
Gyroid
Helping Robo for Combat
Infernal Dragon
Infernal Flame Emperor
Inferno Hammer
Jetroid
Jumbo Drill
King Fog
Leng Ling
Lord British Space Fighter
Lucky Trinket
Malefic Cyber End Dragon
Masked Chopper
Maximum Six
Mecha Bunny
Mei-Kou, Master of Barriers
Metal Shooter
Mixeroid
Moai Interceptor Cannons
Morinphen
Mutant Mindmaster
Patroid
Phantom Cricket
Plague Wolf
Proto-Cyber Dragon
Razor Lizard
Rescueroid
Ritual Beast Tamer Elder
Ritual Beast Tamer Lara
Ritual Beast Tamer Wen
Robotic Knight
Rocket Jumper
Royal Firestorm Guards
Sage of Silence
Sage of Stillness
Servant of Catabolism
Shreddder
Solar Flare Dragon
Soul of Purity and Light
Space Mambo
Spell Strider
Spell Striker
Spiritual Beast Apelio
Spiritual Beast Cannahawk
Spiritual Beast Pettlephin
Spiritual Beast Rampengu
Spiritual Beast Tamer Winda
Stealthroid
Steamroid
Stray Asmodian
Submarineroid
Teva
The Dark - Hex-Sealed Fusion
The Earth - Hex-Sealed Fusion
The Light - Hex-Sealed Fusion
The Statue of Easter Island
Thunder Nyan Nyan
Trigon
Truckroid
UFOroid
Victory Viper XX03
Volcanic Blaster
Volcanic Counter
Volcanic Doomfire
Volcanic Hammerer
Volcanic Queen
Volcanic Rat
Volcanic Rocket
Volcanic Scattershot
Volcanic Shell
Volcanic Slicer
Wingweaver
Witch Doctor of Sparta
Witty Phantom
Dekoichi the Battlechanted Locomotive
`);

pack("Syrus Truesdale Booster Pack", "spell", `
7
Acid Rain
Banishment of the Darklords
Blaze Accelerator
Boogie Trap
Breath of Light
Buster Rancher
Cloudian Squall
Cyber Emergency
Cyber Repair Plant
Cyber Revsystem
Cyberdark Impact!
Cyberdark Inferno
Cyberload Fusion
Cybernetic Fusion Support
Cybernetic Zone
Cyclon Laser
Dangerous Machine Type-6
Darklord Contact
Diamond-Dust Cyclone
Dimension Explosion
Dragon Laser
Eradicating Aerosol
Eternal Drought
Eternal Rest
Evolution Burst
Fog Control
Hand Destruction
Limiter Removal
Lucky Cloud
Lucky Iron Axe
Machine Assembly Line
Machine Duplication
Megaroid City
Overload Fusion
Paralyzing Potion
Phalanx Pike
Photon Generator Unit
Power Bond
Pyramid of Wonders
Ritual Beast Return
Ritual Beast's Bond
Ruthless Denial
Shield Crush
Soul of Fire
Spell Economics
Summon Cloud
Super Strident Blaze
The Humble Sentry
Tornado
Tri-Blaze Accelerator
Vehicroid Connection Zone
Warrior Elimination
Weapon Change
Wild Fire
`);

pack("Syrus Truesdale Booster Pack", "trap", `
Altar for Tribute
An Unfortunate Report
Arsenal Robber
Attack Reflector Unit
Blaze Accelerator Reload
Born from Draconis
Brutal Potion
Byroad Sacrifice
Cloak and Dagger
Counter Counter
Cyber Network
Cyber Shadow Gardna
Cyber Summon Blaster
Cybernetic Hidden Technology
Cybernetic Overflow
Cybernetic Revolution
D2 Shield
Damage Condenser
Damage Polarizer
Dark Cure
Dark Mirror Force
Darklord Descent
Darklord Enchantment
Darklord Rebellion
Destructive Draw
Dimensional Barrier
Disarm
Disturbance Strategy
Double Tag Team
Eliminating the League
Emergeroid Call
Energy-Absorbing Monolith
Firewall
Flashbang
Frozen Soul
Generation Shift
Introduction to Gallantry
Karma Cut
Micro Ray
Natural Disaster
Next to be Lost
Ominous Fortunetelling
Option Hunter
Parry
Power Wall
Present Card
Pulling the Rug
Radiant Mirror Force
Raging Cloudian
Rain Storm
Rare Metalmorph
Ray of Hope
Really Eternal Rest
Return
Return Soul
Ritual Beast Ambush
Ritual Beast Steeds
Secret Barrel
Shield Spear
Spell Vanishing
Supercharge
Terrible Deal
The Gift of Greed
The Sanctified Darklord
Trap Jammer
Triggered Summon
Updraft
Volcanic Recharge
Wonder Garage
`);

pack("Syrus Truesdale Booster Pack", "extra", `
Ambulance Rescueroid
Barbaroid, the Ultimate Battle Machine
Chimeratech Fortress Dragon
Chimeratech Megafleet Dragon
Chimeratech Overdragon
Chimeratech Rampage Dragon
Cyber Dragon Infinity
Cyber Dragon Nova
Cyber Dragon Sieger
Cyber End Dragon
Cyber Eternity Dragon
Cyber Ogre 2
Cyber Twin Dragon
Cyberdark Dragon
Cyberdarkness Dragon
Infernal Flame Vixen
Pair Cycroid
Ritual Beast Ulti-Apelio
Ritual Beast Ulti-Cannahawk
Ritual Beast Ulti-Gaiapelio
Ritual Beast Ulti-Kimunfalcos
Ritual Beast Ulti-Pettlephin
Steam Gyroid
Super Vehicroid - Mobile Base
Super Vehicroid - Stealth Union
Super Vehicroid Jumbo Drill
UFOroid Fighter
`);

pack("Ai Booster Pack", "monster", `
Abominable Unchained Soul
Achichi @Ignister
Ancient Warriors - Eccentric Lu Jing
Ancient Warriors - Graceful Zhou Gong
Ancient Warriors - Loyal Guan Yun
Ancient Warriors - Masterful Sun Mou
Ancient Warriors - Valiant Zhang De
Ancient Warriors - Virtuous Liu Xuan
Arcjet Lightcraft
Astra Ghouls
Basilius, Familiar of the Evil Eye
Bururu @Ignister
Catoblepas, Familiar of the Evil Eye
Code Generator
Code Radiator
Cross Debug
Cyberse Converter
Danger! Bigfoot!
Danger! Chupacabra!
Danger! Dogman!
Danger! Mothman!
Danger! Nessie!
Danger! Ogopogo!
Danger! Thunderbird!
Danger!? Jackalope?
Danger!? Tsuchinoko?
Defcon Bird
Dimension Shifter
Donyoribo @Ignister
Doshin @Ignister
Dovelgus, Generaider Boss of Iron
Doyon @Ignister
Dragonmaid Ernus
Dragonmaid Lorpar
Dragonmaid Nudyarl
Dragonmaid Tinkhec
Firewall Guardian
Formud Skipper
Frodi, Generaider Boss of Swords
Hela, Generaider Boss of Doom
Hiyari @Ignister
Infinitrack Anchor Drill
Infinitrack Brutal Dozer
Infinitrack Crab Crane
Infinitrack Drag Shovel
Infinitrack Harvester
Infinitrack Trencher
Infinitrack Tunneller
Kitchen Dragonmaid
Latency
Laundry Dragonmaid
Malefic Paradox Gear
Mardel, Generaider Boss of Light
Mathmech Addition
Mathmech Division
Mathmech Multiplication
Mathmech Nabla
Mathmech Sigma
Mathmech Subtraction
Medusa, Watcher of the Evil Eye
Micro Coder
Naelshaddoll Ariel
Naglfar, Generaider Boss of Fire
Nibiru, the Primal Being
Nidhogg, Generaider Boss of Ice
Nurse Dragonmaid
Parlor Dragonmaid
Pikari @Ignister
Prohibit Snake
Qadshaddoll Keios
Reeshaddoll Wendi
Rescue Interlacer
Serziel, Watcher of the Evil Eye
Suppression Collider
Swap Cleric
Time Thief Bezel Ship
Time Thief Chronocorder
Time Thief Regulator
Time Thief Winder
Transcicada
Unchained Soul of Disaster
Unchained Twins - Aruha
Unchained Twins - Rakea
Utgarda, Generaider Boss of Delusion
Water Leviathan @Ignister
Witchcrafter Edel
Witchcrafter Genni
Witchcrafter Golem Aruru
Witchcrafter Haine
Witchcrafter Madame Verre
Witchcrafter Pittore
Witchcrafter Potterie
Witchcrafter Schmietta
`);

pack("Ai Booster Pack", "spell", `
A.I. Love Fusion
A.I.'s Ritual
A.I.dle Reborn
Abomination's Prison
Ancient Warriors Saga - Sun-Liu Alliance
Ancient Warriors Saga - Three Visits
Cubic Dharma
Cynet Codec
Cynet Mining
Cynet Optimization
Danger! Excitement! Mystery!
Danger! Feets of Strength!
Danger! Response Team
Dark Ruler No More
Decode Destruction
Dragonmaid Changeover
Dragonmaid Hospitality
Dragonmaid Send-Off
Dragonmaid Welcome
Evil Eye Awakening
Evil Eye Confrontation
Evil Eye Domain - Pareidolia
Evil Eye of Gorgoneio
Evil Eye of Selene
Evil Eye Repose
Generaider Boss Loot
Generaider Boss Quest
Generaider Boss Stage
Grid Rod
Ignister A.I.Land
Kuji-Kiri Curse
Malefic Divide
Malefic Selector
Malefic Territory
Mathmech Billionblade Nayuta
Mathmech Equation
Old Mind
Outrigger Extension
Realm of Danger!
Sextet Summon
Spool Code
TA.I. Strike
Time Thief Hack
Time Thief Startup
Wailing of the Unchained Souls
Witchcrafter Bystreet
Witchcrafter Collaboration
Witchcrafter Creation
Witchcrafter Draping
Witchcrafter Holiday
Witchcrafter Scroll
`);

pack("Ai Booster Pack", "trap", `
A.I. Shadow
Abominable Chamber of the Unchained
Ancient Warriors Saga - Defense of Changban
Consolation Prize
Crusher Run
Cubic Ascension
Cubic Causality
Cynet Conflict
Danger! Zone
Dragonmaid Downtime
Escape of the Unchained
Evil Eye Defeat
Evil Eye Mesmerism
Evil Eye Retribution
Generaider Boss Bite
Generaider Boss Fight
Generaider Boss Room
Graveyard of Wandering Souls
Malefic Tune
Mathmech Induction
Mathmech Superfactorial
Resh Shaddoll Incarnation
Second Expedition into Danger!
Soul Levy
Spin Turn
Time Thief Flyback
Time Thief Retrograde
Witchcrafter Masterpiece
You're in Danger!
`);

pack("Ai Booster Pack", "extra", `
Apollousa, Bow of the Goddess
Armillyre, the Starleader Dragon
Baba Barber
Backup Supervisor
Clock Lizard
Code Talker
Code Talker Inverted
Cross-Sheep
Cyberse Accelerator
Cyberse Enchanter
Cyberse Integrator
Cyberse Quantum Dragon
Cyberse Reminder
Cyberse Wicckid
Dark Templar @Ignister
Decode Talker Extended
Detonate Deleter
Doublebyte Dragon
Earth Golem @Ignister
El Shaddoll Apkallone
Elphase
Fire Phoenix @Ignister
Firewall Dragon Darkfluid
Firewall eXceed Dragon
Five-Headed Link Dragon
Geomathmech Final Sigma
Geomathmech Magma
Gorgon, Empress of the Evil Eyed
Gravity Controller
House Dragonmaid
I:P Masquerena
Infinitrack Earth Slicer
Infinitrack Fortress Megaclops
Infinitrack Goliath
Infinitrack Mountain Smasher
Infinitrack River Stormer
Jormungandr, Generaider Boss of Eternity
Light Dragon @Ignister
Linguriboh
Linkerbell
Primathmech Alembertian
Primathmech Laplacian
Progleo
Protocol Gardna
Rasterliger
Security Dragon
Shootingcode Talker
Talkback Lancer
Time Thief Perpetua
Time Thief Redoer
Unchained Abomination
Unchained Soul of Anguish
Unchained Soul of Rage
Update Jammer
Wind Pegasus @Ignister
Zerrziel, Ruler of the Evil Eyed
`);

pack("Akiza Izinski Booster Pack", "monster", `
Abyss Flower
Arcane Archer of the Forest
Armored Axon Kicker
Aroma Jar
Aromage Bergamot
Aromage Cananga
Aromage Jasmine
Aromage Rosemary
Aromaseraphy Angelica
Aurkus, Lightsworn Druid
Bio Plant
Bird of Roses
Blue Rose Dragon
Botanical Girl
Botanical Lion
Bri Synchron
Caam, Serenity of Gusto
Cactus Bouncer
Cactus Fighter
Celestia, Lightsworn Angel
Chirubimé, Princess of Autumn Leaves
Copy Plant
Cupid Volley
Cure Mermaid
D.D. Telepon
Dark Verger
Destructotron
Doctor Cranium
Dragon Queen of Tragic Endings
Ehren, Lightsworn Monk
Electric Snake
Esper Girl
Evil Thorn
Fallen Angel of Roses
Felis, Lightsworn Archer
Final Psychic Ogre
Fleur Synchron
Gabrion, the Timelord
Garoth, Lightsworn Warrior
Genetic Woman
Ghost Fairy Elfobia
Gigantic Cephalotus
Gigaplant
Glow-Up Bulb
Gragonith, Lightsworn Dragon
Grapple Blocker
Gusto Codor
Gusto Egul
Gusto Falco
Gusto Griffin
Gusto Gulldo
Gusto Squirro
Gusto Thunbolt
Hailon, the Timelord
Hedge Guard
Holograh
Horseytail
Hushed Psychic Cleric
Hyper Psychic Blaster/Assault Mode
Hyper Synchron
Jain, Lightsworn Paladin
Jain, Twilightsworn General
Jenis, Lightsworn Mender
Judgment Dragon
Kamion, the Timelord
Kamui, Hope of Gusto
Krebons
Lazion, the Timelord
Lonefire Blossom
Lord Poison
Lumina, Lightsworn Summoner
Lumina, Twilightsworn Shaman
Lyla, Lightsworn Sorceress
Lyla, Twilightsworn Enchantress
Man-Eating Plant
Mariña, Princess of Sunflowers
Master Gig
Memory Crush King
Mental Seeker
Metaion, the Timelord
Michion, the Timelord
Mind Master
Mind Protector
Minerva, Lightsworn Maiden
Moon Envoy
Musto, Oracle of Gusto
Necro Fleur
Necro Linker
Necrolancer the Time-lord
Overdrive Teleporter
Pandaborg
Phoenixian Cluster Amaryllis
Phoenixian Seed
Pilica, Descendant of Gusto
Power Injector
Psi-Beast
Psi-Blocker
Psychic Ace
Psychic Commander
Psychic Emperor
Psychic Jumper
Psychic Snail
Punishment Dragon
Queen Angel of Roses
Queen of Autumn Leaves
Rafflesia Seduction
Raiden, Hand of the Lightsworn
Raphion, the Timelord
Red Hared Hasty Horse
Reeze, Whirlwind of Gusto
Regenerating Rose
Reinforced Human Psychic Borg
Reptilianne Gardna
Reptilianne Gorgon
Reptilianne Medusa
Reptilianne Naga
Reptilianne Scylla
Reptilianne Servant
Reptilianne Vaskii
Reptilianne Viper
Revival Rose
Rinyan, Lightsworn Rogue
Risebell the Star Psycher
Rosaria, the Stately Fallen Angel
Rose Archer
Rose Fairy
Rose Lover
Rose Paladin
Rose Tentacles
Rose Witch
Rose, Warrior of Revenge
Ryko, Lightsworn Hunter
Ryko, Twilightsworn Fighter
Sadion, the Timelord
Samsara Lotus
Sandaion, the Timelord
Seed of Flame
Sengenjin
Serene Psychic Witch
Shire, Lightsworn Spirit
Silent Psychic Wizard
Sky Scout
Snyffus
Sorciere de Fleur
Spore
Storm Caller
Sweet Corn
Talaya, Princess of Cherry Blossoms
Telekinetic Shocker
Tentacle Plant
The Immortal of Thunder
Time Escaper
Time Maiden
Twilight Rose Knight
Tytannial, Princess of Camellias
Violet Witch
Wall of Ivy
Winda, Priestess of Gusto
Windaar, Sage of Gusto
Witch of the Black Rose
Wodan the Resident of the Forest
World Carrotweight Champion
Wulf, Lightsworn Beast
Yokotuner
Zaphion, the Timelord
Sephylon, the Ultimate Timelord
`);

pack("Akiza Izinski Booster Pack", "spell", `
Advance Force
Aroma Garden
Attack Pheromones
Black Garden
Brain Research Lab
Card of the Soul
Contact with Gusto
Dark Room of Nightmare
Emergency Teleport
ESP Amplifier
Fragrance Storm
Future Glow
Gather Your Mind
Leeching the Light
Light of Redemption
Lightsworn Sabre
Lightsworn Sanctuary
Lightwave Tuning
Magic Planter
March of the Dark Brigade
Mark of the Rose
Mass Driver
Miracle Fertilizer
Molting Escape
Mystical Cards of Light
Overdone Burial
Poison of the Old Man
Premature Burial
Psi-Impulse
Psi-Station
Psychic Feel Zone
Psychic Path
Psychic Sword
Psychokinesis
Quill Pen of Gulldos
Raging Mad Plants
Realm of Light
Reptilianne Poison
Reptilianne Rage
Reptilianne Spawn
Seal of the Ancients
Seed Cannon
Seed of Deception
Senri Eye
Six Scrolls of the Samurai
Solar Recharge
Soul Charge
Super Solar Nutrient
Sword of Dark Destruction
Telekinetic Charging Cell
Telekinetic Power Well
Teleport
The World Tree
Thorn of Malice
Trading Places
Twilight Twin Dragons
Vengeful Servant
Viper's Rebirth
Wave-Motion Cannon
Wonder Clover
Z-ONE
Charge of the Light Brigade
`);

pack("Akiza Izinski Booster Pack", "trap", `
Attack and Receive
Bamboo Scrap
Barrel Behind the Door
Battle Teleportation
Blessings for Gusto
Blossom Bombardment
Brain Hazard
Bright Future
Ceasefire
Curse of Darkness
Dimension Wall
Doppelganger
Dried Winds
Dust Storm of Gusto
Empty Machine
Glorious Illusion
Graceful Tear
Gravity Bind
Half Counter
Humid Winds
Infinite Light
Infinite Machine
Ivy Shackles
Liberty at Last!
Light Spiral
Lightsworn Barrier
Lightsworn Judgment
Magical Thorn
Mind Over Matter
Mirror of Oaths
Nature's Reflection
Overdoom Line
Parallel Selection
Past Image
Plant Food Chain
Pollinosis
Psi-Curse
Psychic Overload
Psychic Reactor
Psychic Rejuvenation
Psychic Soul
Psychic Trigger
Psychic Tuning
Serpent Suppression
Side Effects?
Star Siphon
Supernatural Regeneration
Synchro Ejection
Telepathic Power
Twilight Cloth
Twilight Eraser
Unending Nightmare
Vanquishing Light
Wall of Thorns
Whirlwind of Gusto
Wicked Rebirth
`);

pack("Akiza Izinski Booster Pack", "extra", `
Angel of Zera
Aromaseraphy Rosemary
Beelze of the Diabolic Dragons
Beelzeus of the Diabolic Dragons
Black Rose Dragon
Black Rose Moonlight Dragon
Celestial Double Star Shaman
Chevalier de Fleur
Curious, the Lightsworn Dominion
Daigusto Eguls
Daigusto Emeral
Daigusto Falcos
Daigusto Gulldos
Daigusto Phoenix
Daigusto Sphreez
Gaia Knight, the Force of Earth
HTS Psyhemuth
Hyper Psychic Blaster
Magical Android
Michael, the Arch-Lightsworn
Minerva, the Exalted Lightsworn
Overmind Archfiend
Psychic Lifetrancer
Psychic Nightmare
Queen of Thorns
Reptilianne Hydra
Samsara, Dragon of Rebirth
Splendid Rose
Thought Ruler Archfiend
Ultimate Axon Kicker
`);

pack("Alexis Rhodes Booster Pack", "monster", `
Air Eater
Amazon of the Seas
Ancient Brain
Ancient Elf
Aquarian Alessa
Archfiend Cavalry
Archfiend Commander
Archfiend Emperor, the First Lord of Horror
Archfiend Empress
Archfiend General
Archfiend Giant
Archfiend Heiress
Archfiend Interceptor
Archfiend Soldier
Ariel, Priestess of the Nekroz
Armaill
Beautiful Headhuntress
Behegon
Blackland Fire Dragon
Blade Skater
Blast Juggler
Blazewing Butterfly
Blizzard Princess
Blue-Winged Crown
Bottom Dweller
Cannon Soldier
Cannon Soldier MK-2
Condemned Witch
Cosmo Brain
Creeping Doom Manta
Creepy Coney
Cyber Angel Benten
Cyber Angel Dakini
Cyber Angel Idaten
Cyber Angel Natasha
Cyber Angel Vrash
Cyber Esper
Cyber Gymnast
Cyber Petit Angel
Cyber Prima
Cyber Tutu
Cyber Tutubon
Cyber-Tech Alligator
Dance Princess of the Nekroz
Dark Scorpion - Chick the Yellow
Dark Scorpion - Cliff the Trap Remover
Dark Scorpion - Gorg the Strong
Dark Scorpion - Meanae the Thorn
Dark Scorpion Burglars
Darkbishop Archfiend
Darklord Marie
Darkstorm Dragon
Darkworld Thorns
Dawnbreak Gardna
Desrook Archfiend
Don Zaloog
Doom Shaman
Dragard
Dragon Zombie
Duck Dummy
Eagle Eye
Embryonic Beast
Emissary of the Afterlife
Emissary of the Oasis
Enchanting Mermaid
Energy Bravery
Enraged Battle Ox
Etoile Cyber
Evocator Chevalier
Exa, Enforcer of the Nekroz
Fairy Dragon
Fairy of the Fountain
Fairywitch
Faith Bird
Featherizer
Fireyarou
Fungi of the Musk
Fusion Devourer
Future Samurai
Gemini Elf
Gemini Lancer
Gemini Scorpion
Gemini Soldier
Gemini Summoner
Ghost Charon, the Underworld Boatman
Giga-Tech Wolf
Goddess with the Third Eye
Goggle Golem
Grasschopper
Great Sorcerer of the Nekroz
Gruesome Goo
Guardian of the Labyrinth
Hibikime
Hinotama Soul
Humanoid Slime
Hyosube
Ice Queen
Il Blud
Imprisoned Queen Archfiend
Infernalqueen Archfiend
Infinity Dark
Invader from Another Dimension
Invasion of Flames
Kagemusha of the Blue Flame
King Pyron
Knight of the Red Lotus
Lady of Faith
Lancer Archfiend
Legacy Hunter
Lesser Dragon
Lord of the Lamp
Lucky Pied Piper
Mad Archfiend
Madjinn Gunn
Magical Reflect Slime
Man-Thro' Tro'
Mathematician
Mech Mole Zombie
Mega Thunderball
Mind on Air
Mist Archfiend
Monster Egg
Monster Eye
Mystic Lamp
Nekroz of Brionac
Nekroz of Catastor
Nekroz of Clausolas
Nekroz of Decisive Armor
Nekroz of Gungnir
Nekroz of Sophia
Nekroz of Trishula
Nekroz of Unicore
Nekroz of Valkyrus
Niwatori
Ocubeam
One-Eyed Shield Dragon
Oppressed People
People Running About
Phantom Dragonray Bronto
Phoenix Gearfried
Queen's Double
Rhaimundos of the Red Sword
Roboyarou
Sea Kamen
Sentinel of the Seas
Shadow Delver
Shadowknight Archfiend
Shurit, Strategist of the Nekroz
Skelesaurus
Skull Archfiend of Lightning
Skull Red Bird
Sonic Maid
Spirit Caller
Steel Ogre Grotto #1
Steel Ogre Grotto #2
Supply
Tactical Espionage Expert
Tainted Wisdom
Terrifying Toddler of Torment
Terrorking Archfiend
The All-Seeing White Tiger
The Forgiving Maiden
The Snake Hair
Tongyo
Trance Archfiend
Tuned Magician
Tyhone #2
United Resistance
Vilepawn Archfiend
Water Magician
White Night Dragon
White Night Queen
Winged Dragon, Guardian of the Fortress #2
Woodland Archer
Worm Drake
Wretched Ghost of the Attic
Emes the Infinity
Robolady
`);

pack("Alexis Rhodes Booster Pack", "spell", `
Amulet of Ambition
Archfiend Palabyrinth
Archfiend's Oath
Banner of Courage
Branch!
Catalyst Field
Checkmate
Creature Seizure
Dark Factory of Mass Production
De-Fusion
Delta Attacker
Dust Barrier
Falling Down
Faustian Bargain
Flash Fusion
Flint
Flint Missile
Forbidden Chalice
Forbidden Dress
Forbidden Lance
Forbidden Scripture
Fusion Gate
Fusion Recovery
Fusion Recycling Plant
Fusion Sage
Fusion Weapon
Future Fusion
Gemini Spark
Herculean Power
Instant Fusion
Last Will
Machine Angel Absolute Ritual
Machine Angel Ritual
Magnet Circle LV2
Metalsilver Armor
Metamorphosis
Mustering of the Dark Scorpions
Nekroz Cycle
Nekroz Kaleidoscope
Nekroz Mirror
Non-Spellcasting Area
Order to Charge
Pandemonium
Polymerization
Raregold Armor
Revoke Fusion
Special Hurricane
Super Double Summon
Supervise
Swing of Memories
Sword of the Soul-Eater
Symbols of Duty
The Law of the Normal
Thousand Energy
Triangle Power
Unleash Your Power!
`);

pack("Alexis Rhodes Booster Pack", "trap", `
A Major Upset
A Rival Appears!
Anti-Fusion Device
Archfiend's Roar
Astral Barrier
Attack of the Cornered Rat
Battle-Scarred
Blast with Chain
Call of the Archfiend
Common Charity
Dark Scorpion Combination
Doble Passe
Final Fusion
Fusion Guard
Gemini Booster
Gemini Counter
Gemini Trap Hole
Hallowed Life Barrier
Huge Revolution
Human-Wave Tactics
Life Equalizer
Meteorain
Order to Smash
Over Limit
Parthian Shot
Secrets of the Gallant
Solemn Judgment
Solemn Scolding
Solemn Strike
Solemn Warning
Soul Resurrection
Spell Shield Type-8
Success Probability 0%
Synthetic Seraphim
The League of Uniform Nomenclature
The Revenge of the Normal
Zero Gravity
Gift of The Mystical Elf
Non-Fusion Area
`);

pack("Alexis Rhodes Booster Pack", "extra", `
Amphibious Bugroth
Aqua Dragon
Black Brutdrago
Blaze Fenix, the Burning Bombardment Bird
Charubin the Fire Knight
Crimson Sunbird
Cyber Blader
Cyber Saurus
Deepsea Shark
Dragonecro Nethersoul Dragon
Dragoness the Wicked Knight
Empress Judge
First of the Dragons
Flower Wolf
Giltia the D. Knight
Great Mammoth of Goldfine
Humanoid Worm Drake
Ignition Beast Volcannon
Kaiser Dragon
Kaminari Attack
Kamionwizard
Labyrinth Tank
Man-Eating Black Shark
Marine Beast
Masterking Archfiend
Metal Dragon
Musician King
Mystical Sand
Panzer Dragon
Punished Eagle
Rare Fish
Roaring Ocean Snake
Skelgon
Skull Knight
Soul Hunter
St. Joan
Super Robolady
Super Roboyarou
Superalloy Beast Raptinus
Vermillion Sparrow
Warrior of Tradition
`);

pack("Bakura Booster Pack", "monster", `
4-Starred Ladybug of Doom
Acid Crawler
Airknight Parshath
Archfiend Marmot of Nefariousness
Archlord Zerato
Armored Zombie
Banisher of the Light
Banisher of the Radiance
Baron of the Fiend Sword
Berserk Dragon
Blindly Loyal Goblin
Blue-Eyes Toon Dragon
Bone Crusher
Bountiful Artemis
Bowganian
Castle of Dark Illusions
Clown Zombie
Coach Goblin
Crass Clown
Curtain of the Dark Ones
Cyber Archfiend
Cyber Soldier of Darkworld
Dark Armed Dragon
Dark Jeroid
Dark King of the Abyss
Dark Necrofear
Dark Prisoner
Dark Ruler Ha Des
Dark Titan of Terror
Dark-Eyes Illusionist
Darkness Destroyer
Des Volstgalph
Diabolos, King of the Abyss
Diabound Kernel
Doma The Angel of Silence
Doomcaliber Knight
Doomking Balerdroch
Double Coston
Dream Clown
Earthbound Spirit
Electric Lizard
Emissary from Pandemonium
Empress Mantis
Enraged Muka Muka
Eva
Fairy Guardian
Fairy's Gift
Fiend Reflection #1
Fiend Scorpion
Fiend Sword
Flame Champion
Fushioh Richie
Gellenduo
Gernia
Getsu Fuhma
Ghoul with an Appetite
Glow-Up Bloom
Goblin Attack Force
Goblin Black Ops
Goblin Decoy Squad
Goblin Elite Attack Force
Goblin King
Goblin Marauding Squad
Goblin of Greed
Goblin Pothole Squad
Goblin Recon Squad
Goblin Zombie
Golden Homunculus
Gozuki
Graveyard and the Hand of Invitation
Great Dezard
Great Maju Garzett
Gren Maju Da Eiza
Guardian Angel Joan
Guiding Ariadne
Harvest Angel of Wisdom
Headless Knight
Hecatrice
Helpoemer
High Tide Gyojin
Holding Arms
Holding Legs
Honest
Humpty Grumpty
Illusionist Faceless Magician
Immortal Ruler
Jar Turtle
Jigen Bakudan
Jowgen the Spiritualist
King of Yamimakai
Lava Golem
Layard the Liberator
Legendary Maju Garzett
Leghul
Lich Lord, King of the Underworld
Maju Garzett
Man-Eater Bug
Man-Eating Treasure Chest
Manga Ryu-Ran
Marionette Mite
Master Hyperion
Mazera DeVille
Meltiel, Sage of the Sky
Metal Guardian
Mezuki
Minerva, Scholar of the Sky
Molten Behemoth
Molten Zombie
Morphing Jar
Morphing Jar #2
Muka Muka
Mystical Shine Ball
Necroface
Necroworld Banshee
Nefarious Archfiend Eater of Nefariousness
Neo Aqua Madoor
Neo-Parshath, the Sky Paladin
Newdoria
Nobleman-Eater Bug
Nova Summoner
Pandemonium Watchbear
Phantom Ghost
Phantom Skyblaster
Power Angel Valkyria
Prometheus, King of the Shadows
Pumpking the King of Ghosts
Pumprincess the Princess of Ghosts
Puppet King
Puppet Master
Pyramid Turtle
Ra's Disciple
Radiant Jeral
Reaper of the Cards
Red-Eyes Toon Dragon
Relinquished
Revival Jam
Rogue Doll
Sacred Arch-Airknight Parshath
Samurai Skull
Sangan
Scrounging Goblin
Serpent Night Dragon
Shutendoji
Skull Mariner
Soul-Absorbing Bone Tower
Souls of the Forgotten
Spirit of the Books
The 13th Grave
The Agent of Creation - Venus
The Agent of Entropy - Uranus
The Agent of Force - Mars
The Agent of Judgment - Saturn
The Agent of Miracles - Jupiter
The Agent of Mystery - Earth
The Agent of Wisdom - Mercury
The Earl of Demise
The Gross Ghost of Fled Dreams
The Illusory Gentleman
The Portrait's Secret
The Wicked Avatar
The Wicked Dreadroot
The Wicked Eraser
The Winged Dragon of Ra
The Winged Dragon of Ra - Immortal Phoenix
The Winged Dragon of Ra - Sphere Mode
Thousand Needles
Thousand-Eyes Idol
Toon Alligator
Toon Ancient Gear Golem
Toon Barrel Dragon
Toon Buster Blader
Toon Cannon Soldier
Toon Cyber Dragon
Toon Dark Magician
Toon Dark Magician Girl
Toon Gemini Elf
Toon Goblin Attack Force
Toon Masked Sorcerer
Toon Mermaid
Toon Summoned Skull
Twin Long Rods #1
Twin Long Rods #2
Twin-Headed Wolf
Violent Rain
Viser Des
Voltanis the Adjudicator
Wandering Mummy
Warrior of Atlantis
Warrior of Zera
White Magical Hat
Winged Sage Falcos
Witch of the Black Forest
Wolf Axwielder
Yormungarde
Zeradias, Herald of Heaven
Zombie Mammoth
Zombie Master
Zombina
Zombino
Fear from the Dark
Millennium-Eyes Illusionist
`);

pack("Bakura Booster Pack", "spell", `
A Deal with Dark Ruler
Axe of Despair
Black Illusion Ritual
Black Pendant
Call of the Mummy
Chain Energy
Change of Heart
Comic Hand
Creature Swap
Dark Designator
Dark Sanctuary
Darkness Approaches
Dimensional Fissure
Everliving Underworld Cannon
Exchange
Exile of the Wicked
Field Barrier
Final Countdown
Final Destiny
Final Flame
Fires of Doomsday
Goblin Circus
Goblin's Secret Remedy
Hinotama
Jam Breeding Machine
Last Day of Witch
Mimicat
Mound of the Bound Creator
Nobleman of Crossout
Nobleman of Extermination
Overpowering Eye
Parallel Twister
Peeking Goblin
Pot of Greed
Precious Cards from Beyond
Relinquished Fusion
Shadow Toon
Snatch Steal
Soul Absorption
Soul Release
Spirit Message "A"
Spirit Message "I"
Spirit Message "L"
Spirit Message "N"
The Cheerful Coffin
The Fountain in the Sky
The Puppet Magic of Dark Ruler
The Sanctuary in the Sky
The Sanctum of Parshath
Toon Kingdom
Toon Rollback
Toon Table of Contents
Toon World
Tribute Burial
Valhalla, Hall of the Fallen
Vengeful Bog Spirit
Zombie Power Struggle
Zombie World
`);

pack("Bakura Booster Pack", "trap", `
Aqua Chorus
Armageddon Designator
Bark of Dark Ruler
Beckoning Light
Call of the Haunted
Dark Smog
Dark Spirit of the Silent
Destiny Board
Divine Punishment
Driving Snow
Fiend's Hand Mirror
Goblin Out of the Frying Pan
Good Goblin Housekeeping
Gorgon's Eye
Gust
Hard-sellin' Goblin
Hard-sellin' Zombie
Haunted Shrine
Imperial Order
Jam Defender
Jar of Greed
Life Absorbing Machine
Light of Judgment
Metal Detector
Metal Reflect Slime
Minor Goblin Official
Multiple Destruction
Mystic Probe
Needlebug Nest
Nightmare Archfiends
Nightmare Wheel
Overwhelm
Proof of Powerlessness
Rebirth of Parshath
Robbin' Zombie
Rocket Hand
Rope of Life
Royal Decree
Seven Tools of the Bandit
Sinister Yorishiro
Skull Lair
Strike Slash
Subsurface Stage Divers
Toon Briefcase
Toon Defense
Toon Mask
Transmigration Break
Trap of the Imperial Tomb
Tutan Mask
World Suppression
Zoma the Spirit
`);

pack("Bakura Booster Pack", "extra", `
Bickuribox
Millennium-Eyes Restrict
Sanwitch
Thousand-Eyes Restrict
`);

pack("Bastion Misawa Booster Pack", "monster", `
Ahrima, the Wicked Warden
Akz, the Pumer
Aqua Spirit
Avalanching Aussa
B.E.S. Big Core MK-2
B.E.S. Big Core MK-3
B.E.S. Covered Core
B.E.S. Crystal Core
B.E.S. Tetran
Babycerasaurus
Balloon Lizard
Beast King Barbaros
Beast Striker
Beastking of the Swamps
Beelze Frog
Behemoth the King of All Animals
Beiige, Vanguard of Dark World
Big Koala
Big-Tusked Mammoth
Black Brachios
Black Ptera
Black Stego
Black Tyranno
Blade Rabbit
Blazing Hiita
Blazing Inpachi
Block Dragon
Block Golem
Blood Sucker
Blowback Dragon
Broww, Huntsman of Dark World
Brron, Mad King of Dark World
Byser Shock
Caninetaur
Carboneddon
Cave Dragon
Centerfrog
Ceruli, Guru of Dark World
Charcoal Inpachi
Cyber-Stein
Dark Driceratops
Darkest Diabolos, Lord of the Lair
Des Dendle
Des Frog
Des Kangaroo
Des Koala
Des Wombat
Destroyersaurus
Dino-Sewing
Dinowrestler Capaptera
Dinowrestler Capoeiraptor
Dinowrestler Pankratops
Dinowrestler Systegosaur
Doki Doki
Drillago
Duke Shade, the Sinister Shadow Lord
Duoterion
Dupe Frog
Element Doom
Element Dragon
Element Magician
Element Saurus
Element Soldier
Element Valkyrie
Elementsaber Aina
Elementsaber Lapauila
Elementsaber Lapauila Mana
Elementsaber Makani
Elementsaber Malo
Elementsaber Molehu
Elementsaber Nalu
Elephant Statue of Blessing
Elephant Statue of Disaster
Fenrir
Flip Flop Frog
Fossil Tusker
Frontier Wiseman
Gaia Plate the Earth Giant
Garuda the Wind Spirit
Gigantes
Gigastone Omega
Goldd, Wu-Lord of Dark World
Gora Turtle
Grapha, Dragon Lord of Dark World
Gren, Tactician of Dark World
Helios - The Primordial Sun
Helios Duo Megistus
Helios Trice Megistus
Hydrogeddon
Hyena
Hyper Hammerhead
Inferno
Inpachi
Kabazauls
Kahkki, Guerilla of Dark World
Kangaroo Champ
King of the Beasts
King of the Swamp
Latinum, Exarch of Dark World
Lesser Fiend
Lilith, Lady of Lament
Litmus Doom Swordsman
Lost Guardian
Lucent, Netherlord of Dark World
Mad Lobster
Magical Scientist
Manticore of Darkness
Maryokutai
Master Kyonshee
Megalosmasher X
Megarock Dragon
Miracle Jurassic Egg
Miscellaneousaurus
Moja
Mokey Mokey
Mormolith
Moulinglacia the Elemental Lord
Mystical Sheep #1
Mystical Sheep #2
Neko Mane King
Nightmare Horse
Oxygeddon
Petiteranodon
Phosphorage the Elemental Lord
Poison Draw Frog
Possessed Dark Soul
Pyrorex the Elemental Lord
Raging Eria
Re: EX
Red Ogre
Reign-Beaux, Overlord of Dark World
Renge, Gatekeeper of Dark World
Revival Golem
Rigorous Reaver
Ronintoadin
Sabersaurus
Sauropod Brachion
Scarr, Scout of Dark World
Sea Koala
Shadow Tamer
Shadow Vampire
Sillva, Warlord of Dark World
Silpheed
Slime Toad
Snoww, Unlight of Dark World
Sonic Duck
Souleating Oviraptor
Spawn Alligator
Spell Canceller
Spirit of Flames
Spirit Reaper
Spirit Ryu
Storming Wynn
Submarine Frog
Substitoad
Super Conductor Tyranno
Super-Ancient Dinobeast
Swap Frog
T.A.D.P.O.L.E.
The Hunter with 7 Weapons
The Rock Spirit
Tradetoad
Tree Otter
Treeborn Frog
Tyranno Infinity
Ultimate Conductor Tyranno
Ultimate Tyranno
Umbramirage the Elemental Lord
Unifrog
Vampire Baby
Vampire Dragon
Vampire Duke
Vampire Familiar
Vampire Fraulein
Vampire Genesis
Vampire Grace
Vampire Grimson
Vampire Hunter
Vampire Lady
Vampire Lord
Vampire Red Baron
Vampire Retainer
Vampire Scarlet Scourge
Vampire Sorcerer
Vampire Vamp
Vampire's Curse
Vampiric Koala
Vampiric Orchis
Water Dragon
Water Dragon Cluster
Windrose the Elemental Lord
Woodborg Inpachi
Zombyra the Dark
Zure, Knight of Dark World
Grandsoil the Elemental Lord
`);

pack("Bastion Misawa Booster Pack", "spell", `
Ayers Rock Sunrise
B.E.F. Zelos
Bait Doll
Bonding - D2O
Bonding - H2O
Book of Life
Boss Rush
Canyon
Card Advance
Catapult Zone
Convulsion of Nature
Dark World Dealings
Dark World Grimoire
Dark World Lightning
Darkworld Shackles
Demotion
Des Croaking
Double Evolution Pill
Double Spell
Dragged Down into the Grave
Earthquake
Ekibyo Drakmord
Fossil Dig
Gateway to Dark World
Grand Convergence
Gravity Lash
Jurassic World
Kaiser Colosseum
Lair of Darkness
Litmus Doom Ritual
Living Fossil
Lost World
Mokey Mokey Smackdown
Palace of the Elemental Lords
Poison Fangs
Rush Recklessly
Scroll of Bewitchment
Slash Draw
Smoke Grenade of the Thief
Spacetime Transcendence
Spiritualism
Tail Swipe
The Big Cattle Drive
The Big March of Animals
The Gates of Dark World
Unstable Evolution
Vampire Kingdom
Vampire's Desire
Vampire's Domain
Veil of Darkness
Wild Nature's Release
World Dino Wrestling
After the Struggle
`);

pack("Bastion Misawa Booster Pack", "trap", `
Beast Soul Swap
Blast Held by a Tribute
Blind Destruction
Blind Obliteration
Bonding - DHO
Bubble Crash
Cross Counter
Dark Deal
Dark Scheme
Dark World Brainwashing
Deal of Phantom
Destruction Punch
Disappear
Drop Off
Elemental Burst
Elemental Training
Fatal Abacus
Fossil Excavation
Froggy Forcefield
Fuh-Rin-Ka-Zan
Gozen Match
Hunting Instinct
Imperial Iron Wall
Infinite Impermanence
Jurassic Impact
Macro Cosmos
Miniaturize
Mispolymerization
Muko
Release from Stone
Riryoku Field
Rock Bombardment
Sakuretsu Armor
Seismic Shockwave
Soul Demolition
Spell Reclamation
Spirit Barrier
Super Rush Recklessly
Survival Instinct
Survival of the Fittest
Survival's End
The Emperor's Holiday
The Forces of Darkness
Threatening Roar
Trap Reclamation
Vampire Awakening
Vampire Domination
Vampire Takeover
Volcanic Eruption
Ready for Intercepting
`);

pack("Bastion Misawa Booster Pack", "extra", `
Crimson Knight Vampire Bram
D.3.S. Frog
Dhampir Vampire Sheridan
Dinowrestler King T Wrextle
Fiend Skull Dragon
Five-Headed Dragon
Gatling Dragon
Koalo-Koala
Master of Oz
Mokey Mokey King
Reaper on the Nightmare
Ryu Senshi
Toadally Awesome
Vampire Sucker
Dark Balter the Terrible
The Last Warrior from Another Planet
`);

pack("Blue Angel Booster Pack", "monster", `
Archfiend's Awakening
B.E.S. Blaster Cannon Core
Beatraptor
Brinegir
Chaos Betrayer
Checksum Dragon
Curse Necrofear
D.D. Patrol Plane
Dark Spirit of Banishment
Dark Spirit of Malice
Emperor Maju Garzett
Endymion, the Mighty Master of Magic
Exodia, the Legendary Defender
Extraceratops
Firebrand Hymnist
Fortune Chariot
Ghost Sister & Spooky Dogwood
Gigarays Gandora the Dragon of Destruction
Gizmek Orochi, the Serpentron Sky Slasher
Gnomaterial
Grid Sweeper
Handigallop
Harpie Oracle
Harpie Perfumer
Ipiria
Luna the Dark Spirit
Magician of Black Chaos MAX
Magician of Chaos
Magicians' Souls
Magister of Endymion
Marincess Blue Tang
Marincess Crown Tail
Marincess Mandarin
Marincess Pascalus
Marincess Sea Horse
Marincess Sea Star
Megalith Aratron
Megalith Bethor
Megalith Hagith
Megalith Och
Megalith Ophiel
Megalith Phaleg
Megistric Maginician
Mimikuril
Neo Kaiser Glider
Nine-Tailed Fox
Omni Dragon Brotaur
Overflow Dragon
Palladium Oracle Mana
Ranryu
Red-Eyes Alternative Black Dragon
Reflection of Endymion
Reversible Beetle
Rogue of Endymion
Servant of Endymion
Simorgh of Darkness
Simorgh, Bird of Beginning
Simorgh, Bird of Bringing
Simorgh, Bird of Calamity
Simorgh, Bird of Protection
Simorgh, Lord of the Storm
Squirt Squid
Super Armored Robot Armed Black Iron "C"
Tenyi Spirit - Adhara
Tenyi Spirit - Ashuna
Tenyi Spirit - Mapura
Tenyi Spirit - Nahata
Tenyi Spirit - Shthana
Tenyi Spirit - Vishuda
Thunderclap Monk
Trickstar Corobane
Valkyrie Brunhilde
Valkyrie Chariot
Valkyrie Dritte
Valkyrie Erda
Valkyrie Erste
Valkyrie Funfte
Valkyrie Sechste
Valkyrie Vierte
Valkyrie Zweite
Vic Viper T301
Yellow Dragon Ninja
Yellow Ninja
`);

pack("Blue Angel Booster Pack", "spell", `
Alluring Mirror Split
Awakening of the Possessed
Blockout Curtain
Bond Between Teacher and Student
Bownty
Cauldron of the Old Man
Child's Play
Dark Magic Twin Burst
Dark Spirit's Mastery
Dirge of the Lost Dragon
Disposable Learner Device
Double-Edged Sword
Draw of Fate
Dwimmered Path
Edge of the Ring
Elborz, the Sacred Lands of Simorgh
Endymion's Lab
Final Light
Flawless Perfection of the Tenyi
Gingerbread House
Goddess Skuld's Oracle
Goddess Urd's Verdict
Goddess Verdande's Guidance
Gold Moon Coin
Harpie's Feather Rest
Hidden Village of Ninjitsu Arts
Hypernova Burst
Lightning Storm
Magic Gate of Miracles
Magicalized Fusion
Marincess Battle Ocean
Megalith Portal
Mischief of the Time Goddess
Mystic Mine
Pegasus Wing
Pot of Extravagance
Ride of the Valkyries
Secrets of Dark Magic
Simorgh Onslaught
Simorgh Repulsion
Soul Servant
Spell Power Mastery
Spiritual Entanglement
Stand In
Summon Over
Trickstar Fusion
Trickstar Live Stage
Trickstar Magical Laurel
Valkyrie's Embrace
Vessel for the Dragon Cycle
Water of Life
Whitefish Salvage
`);

pack("Blue Angel Booster Pack", "trap", `
Apple of Enlightenment
Armory Call
Boompoline!!
Chain Hole
Crackdown
Dances with Beasts
Dark Factory of More Production
Dark Sacrifice
Dice It
Draw Discharge
Dwimmered Glimmer
Fateful Hour
Fiendish Portrait
Fighting Dirty
Fists of the Unrivaled Tenyi
Get Out!
Harpie Lady Elegance
Head Judging
Jelly Cannon
Loge's Flame
Loss Time
Magicians' Combination
Marincess Cascade
Marincess Current
Marincess Snow
Marincess Wave
Megalith Emergence
Megalith Promotion
Mutually Affured Destruction
Ninjitsu Art of Mirage-Transformation
Peaceful Burial
Sales Pitch
Sentence of Doom
Setuppercut
Simorgh Sky Battle
Snowman Effect
Storm Dragon's Return
The Return to the Normal
White Howling
Witch's Strike
`);

pack("Blue Angel Booster Pack", "extra", `
Ancient Gear Ballista
Archfiend's Ascent
Archfiend's Call
Archfiend's Manifestation
Aussa the Earth Charmer, Immovable
Beat Cop from the Underworld
Bellcat Fighter
Berserker of the Tenyi
Black Luster Soldier - Soldier of Chaos
Bloom Harmonist the Melodious Composer
Blue-Eyes Alternative Ultimate Dragon
Celestial Knightlord Parshath
Condemned Darklord
Dark Armed, the Dragon of Annihilation
Dark Cavalry
Darkness Metal, the Dragon of Dark Steel
Day-Breaker the Shining Magical Warrior
Defender of the Labyrinth
Draco Berserker of the Tenyi
Draco Masters of the Tenyi
Ferocious Flame Swordsman
Harpie Conductor
Herald of Mirage Lights
Hiita the Fire Charmer, Ablaze
Linkmail Archfiend
Marincess Blue Slug
Marincess Coral Anemone
Marincess Crystal Heart
Marincess Marbled Rock
Marincess Sea Angel
Marincess Wonder Heart
Mermail Abyssalacia
Monk of the Tenyi
Ninja Grandmaster Saizo
Ojama Emperor
Platinum Gadget
Protector Whelp of the Destruction Swordsman
Quintet Magician
Relinquished Anima
Selene, Queen of the Master Magicians
Shaman of the Tenyi
Simorgh, Bird of Sovereignty
Tenyi Spirit - Sahasrara
The Dark Magicians
Thunder Dragon Thunderstormech
Traptrix Sera
Trickstar Band Sweet Guitar
Trickstar Crimson Heart
Trickstar Divaridis
Trickstar Foxglove Witch
Union Carrier
V-LAN Hydra
White Aura Bihamut
White Aura Monoceros
Wynn the Wind Charmer, Verdant
`);

pack("Cathy Katherine Booster Pack", "monster", `
Absorbing Jar
Anarchist Monk Ranshin
Athena
Aye-Iron
Baby Raccoon Ponpoko
Baby Raccoon Tantan
Beast-Warrior Puma
Blue Duston
Box of Friends
Brotherhood of the Fire Fist - Bear
Brotherhood of the Fire Fist - Boar
Brotherhood of the Fire Fist - Buffalo
Brotherhood of the Fire Fist - Caribou
Brotherhood of the Fire Fist - Coyote
Brotherhood of the Fire Fist - Dragon
Brotherhood of the Fire Fist - Gorilla
Brotherhood of the Fire Fist - Hawk
Brotherhood of the Fire Fist - Leopard
Brotherhood of the Fire Fist - Raven
Brotherhood of the Fire Fist - Rhino
Brotherhood of the Fire Fist - Rooster
Brotherhood of the Fire Fist - Snake
Brotherhood of the Fire Fist - Spirit
Brotherhood of the Fire Fist - Swallow
Brotherhood of the Fire Fist - Wolf
Bujin Arasuda
Bujin Hiruko
Bujin Hirume
Bujin Mikazuchi
Bujin Yamato
Bujingi Boar
Bujingi Centipede
Bujingi Crane
Bujingi Crow
Bujingi Fox
Bujingi Hare
Bujingi Ibis
Bujingi Ophidian
Bujingi Pavo
Bujingi Peacock
Bujingi Quilin
Bujingi Raven
Bujingi Sinyou
Bujingi Swallow
Bujingi Turtle
Bujingi Warg
Bujingi Wolf
Cat's Ear Tribe
Catnipped Kitty
Cherry Inmato
Chewbone
Chow Len the Prophet
Coach Captain Bearman
Coach Soldier Wolfbark
Condemned Maiden
Consecrated Light
Construction Train Signal Red
D.D. Esper Star Sparrow
D.D. Jet Iron
Dark Cat with White Tail
Dark Desertapir
Desmanian Devil
Droll & Lock Bird
Drooling Lizard
Evolsaur Cerato
Evolsaur Darwino
Evolsaur Diplo
Evolsaur Elias
Evolsaur Pelta
Evolsaur Terias
Evolsaur Vulcano
Evoltile Casinerio
Evoltile Elginero
Evoltile Gephyro
Evoltile Lagosucho
Evoltile Najasho
Evoltile Odonto
Evoltile Pleuro
Evoltile Westlo
Express Train Trolley Olley
Fencing Fire Ferret
Fire King Avatar Arvata
Fire King Avatar Barong
Fire King Avatar Garunix
Fire King Avatar Kirin
Fire King Avatar Yaksha
Fire King High Avatar Garunix
Flame Tiger
Freya, Spirit of Victory
Frostosaurus
Gearspring Spirit
Gene-Warped Warwolf
Ghostrick Doll
Ghostrick Ghoul
Ghostrick Jackfrost
Ghostrick Jiangshi
Ghostrick Lantern
Ghostrick Mary
Ghostrick Mummy
Ghostrick Nekomusume
Ghostrick Skeleton
Ghostrick Specter
Ghostrick Stein
Ghostrick Warwolf
Ghostrick Witch
Ghostrick Yeti
Ghostrick Yuki-onna
Green Duston
Hanewata
Hazy Flame Cerbereus
Hazy Flame Griffin
Hazy Flame Hydra
Hazy Flame Hyppogrif
Hazy Flame Mantikor
Hazy Flame Peryton
Hazy Flame Sphynx
Heavy Freight Train Derricrane
House Duston
Illusory Snatcher
Inmato
Ironhammer the Giant
Kujakujaku
Lionhearted Locomotive
Little Fairy
Little Trooper
Lock Cat
Madolche Anjelly
Madolche Baaple
Madolche Butlerusk
Madolche Chickolates
Madolche Chouxvalier
Madolche Cruffssant
Madolche Hootcake
Madolche Magileine
Madolche Marmalmaide
Madolche Messengelato
Madolche Mewfeuille
Madolche Puddingcess
Malevolent Mech - Goku En
Milla the Temporal Magician
Minoan Centaur
Missing Force
Mystical Fairy Elfuria
Night Express Knight
Nomadic Force
Nubian Guard
Numen erat Testudo
Overdrive
Overtex Qoatlus
Phoenix Beast Gairuda
Protector of the Sanctuary
Pyrotech Mech - Shiryu
Red Duston
Rescue Cat
Rocket Arrow Express
Ruffian Railcar
Saambell the Summoner
Santa Claws
Silver Sentinel
Skull Meister
Snow Plow Hustle Rustle
Starduston
Subterror Behemoth Dragossuary
Subterror Behemoth Phospheroglacier
Subterror Behemoth Speleogeist
Subterror Behemoth Stalagmo
Subterror Behemoth Stygokraken
Subterror Behemoth Ultramafus
Subterror Behemoth Umastryx
Subterror Behemoth Voltelluric
Subterror Fiendess
Subterror Nemesis Archer
Subterror Nemesis Defender
Subterror Nemesis Warrior
Three Thousand Needles
Tin Goldfish
Tour Bus From the Underworld
Tour Bus To Forbidden Realms
Tour Guide From the Underworld
Triple Star Trion
Watch Cat
White Duston
Yellow Duston
`);

pack("Cathy Katherine Booster Pack", "spell", `
A Wild Monster Appears!
Big Evolution Pill
Bujin Regalia - The Mirror
Bujincarnation
Bujintervention
Bujinunity
Cards from the Sky
Celestial Observatory
Celestial Transformation
Circle of the Fire Kings
Court of Justice
Dark Mambele
Dicephoon
Emerging Emergency Rescute Rescue
Evo-Diversity
Evo-Force
Evo-Karma
Evo-Miracle
Evo-Price
Fire Formation - Gyokkou
Fire Formation - Tenki
Fire Formation - Tensu
Fire Formation - Yoko
Fire King Island
Ghostrick Mansion
Ghostrick Museum
Ghostrick Parade
Hazy Pillar
Heat Wave
Impenetrable Formation
Madolche Chateau
Madolche Ticket
Magicalized Duston Mop
Malice Dispersion
Onslaught of the Fire Kings
Pot of Generosity
Primordial Soup
Rebellion
Revolving Switchyard
Shifting Shadows
Special Schedule
Subterror Cave Clash
That Wacky Magic!
The Hidden City
Tokkosho of Ghost Destroying
Train Connection
Transmodify
Ultra Evolution Pill
Union Attack
Where Arf Thou?
White Elephant's Gift
`);

pack("Cathy Katherine Booster Pack", "trap", `
A Feint Plan
Bujin Regalia - The Jewel
Bujin Regalia - The Sword
Bujincident
Bujinfidel
Darkfall
Degen-Force
Diamond Duston
Duston Roller
Evo-Branch
Evo-Instant
Evo-Singularity
Evolutionary Bridge
Fire Formation - Kaiyo
Fire Formation - Tenken
Fire Formation - Tensen
Five Brothers Explosion
Forced Ceasefire
Ghostrick Break
Ghostrick Night
Ghostrick Renovation
Ghostrick Scare
Ghostrick Vanish
Ghostrick-Go-Round
Hazy Glory
Madolche Lesson
Madolche Nights
Madolche Tea Break
Madolche Waltz
Madolchepalooza
Miraculous Descent
Mischief of the Yokai
Pineapple Blast
Royal Prison
Smashing Horn
Soul Drain
Spiritual Light Art - Hijiri
Subterror Behemoth Burrowing
Subterror Final Battle
Ultimate Fire Formation - Seito
Wall of Revealing Light
Xing Zhen Hu
`);

pack("Cathy Katherine Booster Pack", "extra", `
Armored Kappa
Brotherhood of the Fire Fist - Cardinal
Brotherhood of the Fire Fist - Horse Prince
Brotherhood of the Fire Fist - Kirin
Brotherhood of the Fire Fist - Lion Emperor
Brotherhood of the Fire Fist - Tiger King
Bujinki Amaterasu
Bujintei Kagutsuchi
Bujintei Susanowo
Bujintei Tsukuyomi
Coach King Giantrainer
CXyz Coach Lord Ultimatrainer
CXyz Dark Fairy Cheer Girl
Diamond Dire Wolf
Evolzar Dolkka
Evolzar Laggia
Evolzar Solda
Fairy Cheer Girl
Ghostrick Alucard
Ghostrick Angel of Mischief
Ghostrick Dullahan
Ghostrick Socuteboss
Grenosaurus
Hazy Flame Basiltrice
Heavy Armored Train Ironwolf
King of the Feral Imps
Madolche Fresh Sistart
Madolche Puddingcess Chocolat-a-la-Mode
Madolche Queen Tiaramisu
Number 27: Dreadnought Dreadnoid
Number 64: Ronin Raccoon Sandayu
Number 7: Lucky Straight
Number 81: Superdreadnought Rail Cannon Super Dora
Number 83: Galaxy Queen
Princess Cologne
Shining Elf
Superdreadnought Rail Cannon Gustav Max
Tin Archduke
`);

pack("Chazz Princeton Booster Pack", "monster", `
Abare Ushioni
Aitsu
Allure Queen LV3
Allure Queen LV5
Allure Queen LV7
Amano-Iwato
Amaterasu
Ameba
Anti-Aircraft Flower
Aratama
Arcana Force 0 - The Fool
Arcana Force EX - The Dark Ruler
Arcana Force EX - The Light Ruler
Arcana Force I - The Magician
Arcana Force III - The Empress
Arcana Force IV - The Emperor
Arcana Force VI - The Lovers
Arcana Force VII - The Chariot
Arcana Force XIV - Temperance
Arcana Force XVIII - The Moon
Arcana Force XXI - The World
Archlord Kristya
Armed Dragon LV10
Armed Dragon LV3
Armed Dragon LV5
Armed Dragon LV7
Armor Breaker
Arsenal Summoner
Asura Priest
Beetron
Blizzard Dragon
Burning Algae
Burning Beast
Castle Gate
Chaos Necromancer
Chthonian Emperor Dragon
Chthonian Soldier
Clear Vice Dragon
Cosmo Queen
D.D. Assailant
D.D. Crazy Beast
D.D. Crow
D.D. Destroyer
D.D. Guide
D.D. Scout Plane
D.D. Seeker
D.D. Survivor
D.D. Trainer
D.D. Unicorn Knight
D.D. Warrior
D.D. Warrior Lady
D.D.M. - Different Dimension Master
Dark Dust Spirit
Dark Lucius LV4
Dark Lucius LV6
Dark Lucius LV8
Dark Mimic LV1
Dark Mimic LV3
Dark Plant
Dark Simorgh
Darkness Neosphere
Decayed Commander
Deep Diver
Disc Fighter
Disk Magician
Doitsu
Don Turtle
Fenghuang
Firegrass
Fox Fire
Freezing Beast
Fushi No Tori
Gambler of Legend
Gemini Imps
Giant Orc
Goddess of Whim
Granadora
Great Long Nose
Griggle
Gundari
Heavy Mech Support Platform
Hebo, Lord of the River
Hino-Kagu-Tsuchi
Horus the Black Flame Dragon LV4
Horus the Black Flame Dragon LV6
Horus the Black Flame Dragon LV8
Horus' Servant
Hunter Dragon
Inaba White Rabbit
Indomitable Fighter Lei Lei
Infernal Incinerator
Izanagi
Izanami
Jirai Gumo
KA-2 Des Scissors
Kai-Den Kendo Spirit
Kattapillar
Kinka-byo
Koitsu
Kryuel
Kuro-Obi Karate Spirit
Lancer Lindwurm
Light and Darkness Dragon
Ma'at
Mad Dog of Darkness
Mad Reloader
Maharaghi
Malice Doll of Demise
Mecha-Dog Marron
Mefist the Infernal General
Mekanikal Arkfiend
Meotoko
Metallizing Parasite - Lunatite
Metallizing Parasite - Soltite
Mirage Dragon
Mystic Swordsman LV2
Mystic Swordsman LV4
Mystic Swordsman LV6
Mystical Capture Chain
Needle Burrower
Nikitama
Ojama Black
Ojama Blue
Ojama Green
Ojama Red
Ojama Yellow
Otohime
Outstanding Dog Marron
Petit Angel
Petit Dragon
Phantom Beast Cross-Wing
Phantom Beast Rock-Lizard
Phantom Beast Thunder-Pegasus
Phantom Beast Wild-Horn
Pitch-Black Warwolf
Prank-Kids Dropsies
Prank-Kids Fansies
Prank-Kids Lampsies
Princess of Tsurugi
Protective Soul Ailin
Queen's Bodyguard
Rasetsu
Reborn Zombie
Return Zombie
Ryu Kokki
Sacred Crane
Sasuke Samurai
Sasuke Samurai #2
Sasuke Samurai #3
Sasuke Samurai #4
Satellite Cannon
Scapeghost
Sea Serpent Warrior of Darkness
Second Goblin
Serpent Marauder
Shinobaron Peacock
Shinobaroness Peacock
Shinobird Crane
Shinobird Crow
Shinobird Pigeon
Simorgh, Bird of Ancestry
Simorgh, Bird of Divinity
Skull Knight #2
Soitsu
Soul Tiger
Spirit of the Breeze
Summoner of Illusions
Susa Soldier
The Bistro Butcher
The Thing in the Crater
The Unhappy Girl
The Unhappy Maiden
Three-Headed Geedo
Tsukuyomi
Ultimate Insect LV1
Ultimate Insect LV3
Ultimate Insect LV5
Ultimate Insect LV7
Union Rider
Versago the Destroyer
Vortex Trooper
Whirlwind Prodigy
Wilmee
Yaksha
Yamata Dragon
Yata-Garasu
Yoko-Zuna Sumo Spirit
Zombie Tiger
Chiron the Mage
Despair from the Dark
Yamato-no-Kami
`);

pack("Chazz Princeton Booster Pack", "spell", `
Ante
Armed Changer
Burial from a Different Dimension
Card of Sanctity
Centrifugal Field
Chaos End
Chaos Greed
Chthonian Alliance
Clear World
Combination Attack
Continuous Destruction Punch
Creeping Darkness
Cup of Ace
D.D. Borderline
D.D. Designator
D.D.R. - Different Dimension Reincarnation
Dark Core
Dark Snake Syndrome
Dimension Distortion
Enchanting Fitting Room
Fengsheng Mirror
Frontline Base
Ground Collapse
Inferno Reckless Summon
Inferno Tempest
Jackpot 7
Kishido Spirit
Level Down!?
Level Modulation
Level Up!
Light Barrier
Lightning Vortex
Magical Mallet
Mirror of Yata
Ojama Country
Ojama Delta Hurricane!!
Ojamagic
Ojamassimilation
Ojamatch
Ojamuscle
Orb of Yasaka
Painful Choice
Painful Decision
Painful Return
Pot of Acquisitiveness
Prank-Kids Pandemonium
Prank-Kids Place
Prank-Kids Pranks
Question
Reasoning
Recycle
Ring of Defense
Shinobird Power Spot
Shinobird's Calling
Spell of Pain
Spiritual Energy Settle Machine
Sprite's Blessing
Sword of Kusanagi
The Dark Door
The Graveyard in the Fourth Dimension
Thunder Crash
Tribute Doll
White Veil
`);

pack("Chazz Princeton Booster Pack", "trap", `
Arcana Call
BIG Win!?
Bottomless Shifting Sand
Chain Disappearance
Chain Material
Chthonian Blast
Chthonian Polymer
Curse of Aging
Cursed Seal of the Forbidden Spell
D.D. Dynamite
Different Dimension Encounter
Different Dimension Ground
Dimensional Prison
Disarmament
Energy Drain
Fairy Box
Fiend Comedian
Formation Union
Horn of the Phantom Beast
Legacy of Yata-Garasu
Lucky Chance
Narrow Pass
Needle Wall
Ojama Duo
Ojama Pajama
Ojama Trio
Over Capacity
Painful Escape
Physical Double
Prank-Kids Plan
Premature Return
Pyro Clock of Destiny
Relieve Monster
Return from the Different Dimension
Reversal of Fate
Roll Out!
Shinobird Salvation
Spatial Collapse
Spirit's Invitation
Staunch Defender
Super Team Buddy Force Unite!
The Grave of Enkindling
The Spell Absorbing Life
Thunder of Ruler
Toll Hike
Tour of Doom
Treasure Map
Treaty on Uniform Nomenclature
Type Zero Magic Crusher
`);

pack("Chazz Princeton Booster Pack", "extra", `
Armed Dragon Catapult Cannon
Darkfire Dragon
Fusionist
Ojama King
Ojama Knight
Prank-Kids Battle Butler
Prank-Kids Bow-Wow-Bark
Prank-Kids Dodo-Doodle-Doo
Prank-Kids Rip-Roarin-Roaster
Prank-Kids Rocket Ride
Prank-Kids Weather Washer
`);

pack("Crow Booster Pack", "monster", `
Alector, Sovereign of Birds
Ancient Lizard Warrior
Assault Blackwing - Kunai the Drizzle
Barrel Lily
Battlestorm
Black Salvo
Blackwing - Abrolhos the Megaquake
Blackwing - Aurora the Northern Lights
Blackwing - Auster the South Wind
Blackwing - Blizzard the Far North
Blackwing - Bora the Spear
Blackwing - Boreas the Sharp
Blackwing - Breeze the Zephyr
Blackwing - Brisote the Tailwind
Blackwing - Calima the Haze
Blackwing - Damascus the Polar Night
Blackwing - Decay the Ill Wind
Blackwing - Elphin the Raven
Blackwing - Etesian of Two Swords
Blackwing - Fane the Steel Chain
Blackwing - Gale the Whirlwind
Blackwing - Ghibli the Searing Wind
Blackwing - Gladius the Midnight Sun
Blackwing - Gofu the Vague Shadow
Blackwing - Gust the Backblast
Blackwing - Harmattan the Dust
Blackwing - Hillen the Tengu-wind
Blackwing - Hurricane the Tornado
Blackwing - Jetstream the Blue Sky
Blackwing - Jin the Rain Shadow
Blackwing - Kalut the Moon Shadow
Blackwing - Kochi the Daybreak
Blackwing - Kogarashi the Wanderer
Blackwing - Kris the Crack of Dawn
Blackwing - Mistral the Silver Shield
Blackwing - Oroshi the Squall
Blackwing - Pinaki the Waxing Moon
Blackwing - Shura the Blue Flame
Blackwing - Simoon the Poison Wind
Blackwing - Sirocco the Dawn
Blackwing - Steam the Cloak
Blackwing - Tornado the Reverse Wind
Blackwing - Vayu the Emblem of Honor
Blackwing - Zephyros the Elite
Bunilla
Cheepcheepcheep
Cockadoodledoo
Crow Goblin
D. Human
Darksea Float
Darksea Rescue
Dharma Cannon
Dverg of the Nordic Alfar
Elephun
Eyearmor
Fabled Ashenveil
Fabled Dianaira
Fabled Dyf
Fabled Gallabas
Fabled Grimro
Fabled Krus
Fabled Kushano
Fabled Lurrie
Fabled Miztoji
Fabled Oltro
Fabled Raven
Fabled Soulkius
Fabled Topi
Fabled Urustos
Fenrir the Nordic Wolf
Firebird
Firewing Pegasus
Flying Fortress SKY FIRE
Gaia Soul the Combustible Collective
Garmr of the Nordic Beasts
Genin
Ghost Bird of Bewitchment
Giant Kozaky
Goblin Calligrapher
Guldfaxe of the Nordic Beasts
Haniwa
Happy Lover
Hunter of Black Feathers
Hunter Owl
Jester Confit
Jester Lord
Jormungardr the Nordic Serpent
Kageningen
Kayenn, the Master Magma Blacksmith
Key Mace
Key Mace #2
Kozaky
Kurama
Laval Blaster
Laval Burner
Laval Cannon
Laval Coatl
Laval Forest Sprite
Laval Judgment Lord
Laval Lakeside Lady
Laval Lancelord
Laval Magma Cannoneer
Laval Miller
Laval Phlogis
Laval Volcano Handmaiden
Laval Warrior
Ljosalf of the Nordic Alfar
Mara of the Nordic Alfar
Mikazukinoyaiba
Mimir of the Nordic Ascendant
Minefieldriller
Mist Condor
Mist Valley Apex Avian
Mist Valley Baby Roc
Mist Valley Executor
Mist Valley Falcon
Mist Valley Shaman
Mist Valley Soldier
Mist Valley Thunderbird
Mist Valley Watcher
Mist Valley Windmaster
Mr. Volcano
Mystic Macrocarpa Seed
Naturia Antjaw
Naturia Bamboo Shoot
Naturia Beans
Naturia Beetle
Naturia Butterfly
Naturia Cherries
Naturia Cliff
Naturia Cosmobeet
Naturia Dragonfly
Naturia Eggplant
Naturia Fruitfly
Naturia Guardian
Naturia Horneedle
Naturia Hydrangea
Naturia Ladybug
Naturia Mantis
Naturia Marron
Naturia Mosquito
Naturia Pineapple
Naturia Pumpkin
Naturia Ragweed
Naturia Rock
Naturia Rosewhip
Naturia Spiderfang
Naturia Stag Beetle
Naturia Stinkbug
Naturia Strawberry
Naturia Sunflower
Naturia Tulip
Naturia Vein
Naturia White Oak
Needle Soldier
Pale Beast
Peacock
Pot the Trick
Prime Material Falcon
Prominence, Molten Swordsman
Rainbow Marine Mermaid
Rallis the Star Bird
Reed Butterfly
Shadow Specter
Soaring Eagle Above the Searing Land
Sonic Shooter
Spell Reactor・RE
Spikebot
Summon Reactor・SK
Svartalf of the Nordic Alfar
Swarm of Crows
Swift Birdman Joe
Tanngnjostr of the Nordic Beasts
Tanngrisnir of the Nordic Beasts
The Fabled Catsith
The Fabled Cerburrel
The Fabled Chawa
The Fabled Ganashia
The Fabled Kokkator
The Fabled Nozoochee
The Fabled Peggulsus
The Fabled Rubyruda
Tornado Bird
Trap Reactor・Y FI
Troposphere
Tyr of the Nordic Champions
Ultimate Obedient Fiend
Valerifawn, Mystical Beast of the Forest
Valkyrie of the Nordic Ascendant
Vanadis of the Nordic Ascendant
Whiptail Crow
Zarigun
Zushin the Sleeping Giant
`);

pack("Crow Booster Pack", "spell", `
Against the Wind
Ancient Leaf
Barkion's Bark
Black Whirlwind
Black-Winged Strafe
Cards for Black Feathers
Dark-Piercing Light
Divine Wind of Mist Valley
Extra Net
Gift Exchange
Glowing Crossbow
Gotterdammerung
Landoise's Luminous Moss
Leodrake's Mane
March Towards Ragnarok
Molten Conduction Field
Naturia Forest
Nordic Relic Draupnir
Obedience Schooled
Raptor Wing Strike
Searing Fire Wall
Share the Pain
Shrine of Mist Valley
Star Blast
Swallow's Nest
Synchro Boost
The Nordic Lights
`);

pack("Crow Booster Pack", "trap", `
Ballista Squad
Berserking
Black Feather Beacon
Black Return
Black Sonic
Black Thunder
Black Wing Revenge
Blackback
Blackbird Close
Blackboost
Blackwing - Backlash
Blackwing - Bombardment
Blackwing - Boobytrap
Burgeoning Whirlflame
Cash Back
Damage Translation
Defenders Intersect
Delta Crow - Anti Reverse
Depth Amulet
Divine Relic Mjollnir
Dustflame Blast
Exterio's Fang
Fake Explosion
Fake Feather
Fruits of Kozaky's Studies
Gleipnir, the Fetters of Fenrir
Gravity Collapse
Guard Mines
Hidden Soldiers
Imperial Custom
Kickfire
Kozaky's Self-Destruct Button
Malfunction
Molten Whirlwind Wall
Naturia Sacred Tree
Nordic Relic Brisingamen
Nordic Relic Gungnir
Nordic Relic Laevateinn
Nordic Relic Megingjord
Odin's Eye
Onikuji
Reckless Greed
Skill Successor
Solemn Authority
The Golden Apples
Tuner's Scheme
Two-Pronged Attack
Unified Front
`);

pack("Crow Booster Pack", "extra", `
Assault Blackwing - Chidori the Rain Sprinkling
Assault Blackwing - Onimaru the Divine Thunder
Assault Blackwing - Raikiri the Rain Shower
Assault Blackwing - Sayo the Rain Hider
Assault Blackwing - Sohaya the Rain Storm
Black-Winged Dragon
Blackfeather Darkrage Dragon
Blackwing - Gram the Shining Star
Blackwing - Nothung the Starlight
Blackwing - Silverwind the Ascendant
Blackwing Armed Wing
Blackwing Armor Master
Blackwing Full Armor Master
Blackwing Tamer - Obsidian Hawk Joe
Blood Mefist
Chaos Goddess
Chaos King Archfiend
Dark Flattop
Dark Strike Fighter
Fabled Leviathan
Fabled Ragin
Fabled Valkyrus
Gullveig of the Nordic Ascendant
Laval Dual Slasher
Laval Stennon
Laval the Greater
Lavalval Chain
Lavalval Dragon
Lavalval Dragun
Lavalval Ignis
Leo, the Keeper of the Sacred Tree
Loki, Lord of the Aesir
Mist Bird Clausolas
Mist Valley Thunder Lord
Naturia Barkion
Naturia Beast
Naturia Exterio
Naturia Gaiastrio
Naturia Landoise
Naturia Leodrake
Odin, Father of the Aesir
The Fabled Kudabbi
The Fabled Unicore
Thor, Lord of the Aesir
Vortex the Whirlwind
Vulcan the Divine
`);

pack("Declan Akaba Booster Pack", "monster", `
Abyss Actor - Comic Relief
Abyss Actor - Curtain Raiser
Abyss Actor - Evil Heel
Abyss Actor - Extras
Abyss Actor - Funky Comedian
Abyss Actor - Leading Lady
Abyss Actor - Mellow Madonna
Abyss Actor - Sassy Rookie
Abyss Actor - Superstar
Abyss Actor - Trendy Understudy
Abyss Actor - Wild Hope
Amorphactor Pain, the Imagination Dracoverlord
Amorphage Envy
Amorphage Gluttony
Amorphage Goliath
Amorphage Greed
Amorphage Lechery
Amorphage Pride
Amorphage Sloth
Amorphage Wrath
Angmarl the Fiendish Monarch
Apoqliphort Skybase
Apoqliphort Towers
Berlineth the Firestorm Vassal
Caius the Mega Monarch
Caius the Shadow Monarch
D/D Berfomet
D/D Cerberus
D/D Ghost
D/D Lamia
D/D Lilith
D/D Necro Slime
D/D Nighthowl
D/D Orthros
D/D Pandora
D/D Proud Chevalier
D/D Proud Ogre
D/D Savant Copernicus
D/D Savant Galilei
D/D Savant Kepler
D/D Savant Newton
D/D Savant Nikola
D/D Savant Thomas
D/D Swirl Slime
D/D Vice Typhon
D/D/D Chaos King Apocalypse
D/D/D Doom King Armageddon
D/D/D Dragon King Pendragon
D/D/D Oblivion King Abyss Ragnarok
D/D/D Rebel King Leonidas
D/D/D Supreme King Kaiser
Delg the Dark Monarch
Dinomight Knight, the True Dracofighter
Dinomist Ankylos
Dinomist Brachion
Dinomist Ceratops
Dinomist Plesios
Dinomist Pteran
Dinomist Rex
Dinomist Spinos
Dinomist Stegosaur
Dogoran, the Mad Flame Kaiju
Dragoons of Draconia
Dreiath III, the True Dracocavalry General
Edea the Heavenly Squire
Ehther the Heavenly Monarch
Eidos the Underworld Squire
Erebus the Underworld Monarch
Escher the Frost Vassal
Gadarla, the Mystery Dust Kaiju
Gameciel, the Sea Turtle Kaiju
Garum the Storm Vassal
Ghost Beef
Granmarg the Mega Monarch
Granmarg the Rock Monarch
Igknight Cavalier
Igknight Champion
Igknight Crusader
Igknight Gallant
Igknight Lancer
Igknight Margrave
Igknight Paladin
Igknight Squire
Igknight Templar
Igknight Veteran
Ignis Heat, the True Dracowarrior
Jizukiru, the Star Destroying Kaiju
Kozmo Dark Destroyer
Kozmo Dark Eclipser
Kozmo Dark Planet
Kozmo Delta Shuttle
Kozmo DOG Fighter
Kozmo Farmgirl
Kozmo Forerunner
Kozmo Goodwitch
Kozmo Landwalker
Kozmo Scaredy Lion
Kozmo Sliprider
Kozmo Soartroopers
Kozmo Strawman
Kozmo Tincan
Kozmoll Dark Lady
Kozmoll Wickedwitch
Kumongous, the Sticky String Kaiju
Kuraz the Light Monarch
Landrobe the Rock Vassal
Lector Pendulum, the Dracoverlord
Lucius the Shadow Vassal
Luster Pendulum, the Dracoslayer
Magical Something
Majespecter Cat - Nekomata
Majespecter Crow - Yata
Majespecter Fox - Kyubi
Majespecter Raccoon - Bunbuku
Majespecter Toad - Ogama
Majespecter Unicorn - Kirin
Majesty Maiden, the True Dracocaster
Mariamne, the True Dracophoenix
Master Peace, the True Dracoslayer
Master Peace, the True Dracoslaying King
Master Pendulum, the Dracoslayer
Mayosenju Daibak
Metaltron XII, the True Dracombatant
Metrognome
Mild Turkey
Mithra the Thunder Vassal
Mobius the Frost Monarch
Mobius the Mega Monarch
Mythical Beast Bashilisk
Mythical Beast Garuda
Mythical Beast Jackal
Mythical Beast Jackal King
Mythical Beast Master Cerberus
Mythical Beast Medusa
P.M. Captor
Palladium Oracle Mahad
Pandora's Jewelry Box
Phantom Dewan
Phantom Gryphon
Pot of The Forbidden
Qliphort Carrier
Qliphort Cephalopod
Qliphort Disk
Qliphort Helix
Qliphort Monolith
Qliphort Scout
Qliphort Shell
Qliphort Stealth
Radian, the Multidimensional Kaiju
Raiza the Mega Monarch
Raiza the Storm Monarch
Ray & Temperature
Ritual Beast Tamer Zeframpilica
Ritual Beast Tamer Zefrawendi
Satellarknight Zefrathuban
Sea Dragoons of Draconia
Shaddoll Zefracore
Shaddoll Zefranaga
Sky Dragoons of Draconia
Spirit of the Fall Wind
Spiritual Whisper
Stellarknight Zefraxciton
Super Anti-Kaiju War Machine Mecha-Dogoran
Thestalos the Firestorm Monarch
Thestalos the Mega Monarch
Thunder King, the Lightningstrike Kaiju
Tierra, Source of Destruction
True King Agnimazud, the Vanisher
True King Bahrastos, the Fathomer
True King Lithosagym, the Disaster
Vector Pendulum, the Dracoverlord
Yosenju Kama 1
Yosenju Kama 2
Yosenju Kama 3
Yosenju Kodam
Yosenju Magat
Yosenju Misak
Yosenju Oyam
Yosenju Shinchu L
Yosenju Shinchu R
Yosenju Tsujik
Zaborg the Mega Monarch
Zaborg the Thunder Monarch
Zefraath
Zefraniu, Secret of the Yang Zing
Zefrasaber, Swordmaster of the Nekroz
Zefraxa, Flame Beast of the Nekroz
Zefraxi, Treasure of the Yang Zing
`);

pack("Declan Akaba Booster Pack", "spell", `
Abyss Playhouse - Fantastic Theater
Abyss Prop - Wild Wagon
Abyss Script - Abysstainment
Abyss Script - Fantasy Magic
Abyss Script - Fire Dragon's Lair
Abyss Script - Opening Ceremony
Abyss Script - Rise of the Abyss King
Abyss Script - Romantic Terror
Amorphage Infection
Amorphous Persona
Called by the Grave
Dark Contract with the Entities
Dark Contract with the Gate
Dark Contract with the Swamp King
Dark Contract with the Yamimakai
Dinomic Powerload
Dinomist Charge
Disciples of the True Dracophoenix
Domain of the True Monarchs
Dragonic Diagram
Forbidden Dark Contract with the Swamp King
Forbidden Trapezohedron
Forge of the True Dracos
Frost Blast of the Monarchs
Igknight Reload
Igknights Unite
Ignition Phoenix
Interrupted Kaiju Slumber
Kozmo Lightsword
Kozmotown
Kyoutou Waterfront
Laser Qlip
Majespecter Cyclone
Majespecter Sonics
Majespecter Storm
Majesty's Pegasus
March of the Monarchs
Mythical Bestiary
Oracle of Zefra
Pantheism of the Monarchs
Pendulum Impenetrable
Pendulum Paradox
Power of the Guardians
Pre-Preparation of Rites
Restoration of the Monarchs
Return of the Monarchs
Saqlifice
Strike of the Monarchs
Tenacity of the Monarchs
The Kaiju Files
The Monarchs Stormforth
True Draco Heritage
Yosen Training Grounds
Yosen Whirlwind
Zefra Path
Zefra Providence
`);

pack("Declan Akaba Booster Pack", "trap", `
Abyss Actors Back Stage
Abyss Actors' Curtain Call
Amorphage Lysis
Chosen of Zefra
Contract Laundering
D/D Recruits
D/D Reroll
D/D/D Contract Change
D/D/D Human Resources
Dark Contract with Errors
Dark Contract with the Eternal Darkness
Dark Contract with the Witch
Dinomist Eruption
Dinomist Rush
Dinomists Howling
Escalation of the Monarchs
Goblin Fan
Igknight Burst
Kaiju Capture Mission
Kozmojo
Kozmourning
Majespecter Gust
Majespecter Supercell
Majespecter Tempest
Majespecter Tornado
Mythical Bestiamorph
Pendulum Hole
Pendulum Reborn
Qlife's End
Qlimate Change
Qlipper Launch
The First Monarch
The Monarchs Awaken
The Monarchs Erupt
The Prime Monarch
True Draco Apocalypse
True King's Return
Urgent Ritual Art
Yosenjus' Secret Move
Zefra Divine Strike
Zefra War
Re-qliate
`);

pack("Declan Akaba Booster Pack", "extra", `
D/D/D Cursed King Siegfried
D/D/D Dragonbane King Beowulf
D/D/D Duo-Dawn King Kali Yuga
D/D/D Flame High King Genghis
D/D/D Flame King Genghis
D/D/D Gust High King Alexander
D/D/D Gust King Alexander
D/D/D Marksman King Tell
D/D/D Oracle King d'Arc
D/D/D Stone King Darius
D/D/D Super Doom King Bright Armageddon
D/D/D Super Doom King Dark Armageddon
D/D/D Super Doom King Purple Armageddon
D/D/D Wave High King Caesar
D/D/D Wave King Caesar
D/D/D Wave Oblivion King Caesar Ragnarok
Dinoster Power, the Mighty Dracoslayer
Elder Entity N'tss
Elder Entity Norden
Ignister Prominence, the Blasting Dracoslayer
Majester Paladin, the Ascending Dracoslayer
Old Entity Cthugua
Old Entity Hastorr
Outer Entity Azathot
Outer Entity Nyarla
Qliphort Genius
True King of All Calamities
Zefra Metaltron
`);

pack("Gong Strong Booster Pack", "monster", `
Al-Lumi'raj
Angel Trumpeter
Archfiend Eccentrick
Beat, Bladesman Fur Hire
Bird of Paradise Lost
Bravo, Fighter Fur Hire
Burning Skull Head
Commander Gottoms, Swordmaster
Crystron Citree
Crystron Prasiortle
Crystron Quan
Crystron Rion
Crystron Rosenix
Crystron Smiger
Crystron Sulfefnir
Crystron Thystvern
Dark Doriado
Deskbot 001
Deskbot 002
Deskbot 003
Deskbot 004
Deskbot 005
Deskbot 006
Deskbot 007
Deskbot 008
Deskbot 009
Dicelops
Donpa, Marksman Fur Hire
Dragon Core Hexer
Dragong
Dwarf Star Dragon Planeter
Dyna, Hero Fur Hire
Flower Cardian Cherry Blossom with Curtain
Flower Cardian Clover with Boar
Flower Cardian Maple with Deer
Flower Cardian Paulownia
Flower Cardian Paulownia with Phoenix
Flower Cardian Peony with Butterfly
Flower Cardian Pine
Flower Cardian Pine with Crane
Flower Cardian Willow
Flower Cardian Willow with Calligrapher
Flower Cardian Zebra Grass
Flower Cardian Zebra Grass with Moon
Fusion Parasite
Giant Pairfish
Graydle Alligator
Graydle Cobra
Graydle Eagle
Graydle Slime
Graydle Slime Jr.
Guerilla Kite
Helmer, Helmsman Fur Hire
Juragedo
Kabuki Dragon
Legion the Fiend Jester
Magical Abductor
Magical Cavalry of Cxulub
Magma Dragon
Mahjong Munia Maidens
Mandragon
Mystery Shell Dragon
Prediction Princess Arrowsylph
Prediction Princess Astromorrigan
Prediction Princess Coinorma
Prediction Princess Crystaldine
Prediction Princess Petalelf
Prediction Princess Tarotrei
PSY-Frame Driver
PSY-Frame Multi-Threader
PSY-Framegear Alpha
PSY-Framegear Beta
PSY-Framegear Delta
PSY-Framegear Epsilon
PSY-Framegear Gamma
Rafale, Champion Fur Hire
Recon, Scout Fur Hire
Risebell the Summoner
Ryu Okami
Sagitta, Maverick Fur Hire
Samurai Cavalry of Reptier
Scrap Beast
Scrap Breaker
Scrap Chimera
Scrap Goblin
Scrap Golem
Scrap Hunter
Scrap Kong
Scrap Mind Reader
Scrap Orthros
Scrap Recycler
Scrap Searcher
Scrap Shark
Scrap Soldier
Scrap Worm
Seal, Strategist Fur Hire
Shiranui Samurai
Shiranui Smith
Shiranui Solitaire
Shiranui Spectralsword
Shiranui Spiritmaster
Skull Conductor
Skull Flame
Speedroid Den-Den Daiko Duke
Speedroid Dominobutterfly
Speedroid Double Yoyo
Speedroid Gum Prize
Speedroid Horse Stilts
Speedroid Maliciousmagnet
Speedroid Menko
Speedroid Ohajikid
Speedroid Pachingo-Kart
Speedroid Passinglider
Speedroid Razorang
Speedroid Red-Eyed Dice
Speedroid Rubberband Plane
Speedroid Skull Marbles
Speedroid Taketomborg
Speedroid Terrortop
Speedroid Tri-Eyed Dice
Sphere Kuriboh
Steel Cavalry of Dinon
Superheavy Samurai Battleball
Superheavy Samurai Big Benkei
Superheavy Samurai Big Waraji
Superheavy Samurai Blowtorch
Superheavy Samurai Blue Brawler
Superheavy Samurai Drum
Superheavy Samurai Fist
Superheavy Samurai Flutist
Superheavy Samurai General Coral
Superheavy Samurai General Jade
Superheavy Samurai Gigagloves
Superheavy Samurai Helper
Superheavy Samurai Kabuto
Superheavy Samurai Magnet
Superheavy Samurai Prepped Defense
Superheavy Samurai Scales
Superheavy Samurai Soulbang Cannon
Superheavy Samurai Soulbeads
Superheavy Samurai Soulbreaker Armor
Superheavy Samurai Soulbuster Gauntlet
Superheavy Samurai Soulclaw
Superheavy Samurai Soulfire Suit
Superheavy Samurai Soulhorns
Superheavy Samurai Soulpeacemaker
Superheavy Samurai Soulpiercer
Superheavy Samurai Soulshield Wall
Superheavy Samurai Swordsman
Superheavy Samurai Thief
Superheavy Samurai Transporter
Superheavy Samurai Trumpeter
Supersonic Skull Flame
Tenmataitei
Torque Tune Gear
Triamid Dancer
Triamid Hunter
Triamid Master
Triamid Sphinx
Tuning Gum
White Moray
White Stingray
Wicked Acolyte Chilam Sabak
Windwitch - Glass Bell
Windwitch - Ice Bell
Windwitch - Snow Bell
Wiz, Sage Fur Hire
X-Saber Airbellum
X-Saber Anu Piranha
X-Saber Axel
X-Saber Galahad
X-Saber Palomuro
X-Saber Pashuul
X-Saber Uruz
XX-Saber Boggart Knight
XX-Saber Darksoul
XX-Saber Emmersblade
XX-Saber Faultroll
XX-Saber Fulhelmknight
XX-Saber Gardestrike
XX-Saber Garsem
XX-Saber Ragigura
Zany Zebra
`);

pack("Gong Strong Booster Pack", "spell", `
Bashing Shield
Card of Demise
Crystolic Potential
Deskbot Base
Dragoroar
Earthshattering Event
Fandora, the Flying Furtress
Flower Gathering
Flower Stacking
Gottoms' Second Call
Graydle Impact
Guts of Steel
Harmonic Oscillation
Hi-Speed Re-Level
Left Arm Offering
Magical Mid-Breaker Field
Mayhem Fur Hire
Pendulum Storm
Prediction Ritual
PSY-Frame Circuit
Psychic Blade
Recardination
Saber Reflection
Saber Slash
Saber Vault
Scrap Factory
Scrap Lube
Scrap Sheen
Scrapstorm
Scrapyard
Shiranui Style Synthesis
Shock Surprise
Smile World
Speed Recovery
Super Koi Koi
Super Rush Headlong
Supply Squad
Sword of Sparkles
Symbol of Friendship
Synchro Cracker
Triamid Cruiser
Triamid Fortress
Triamid Kingolem
Tuner's High
Wavering Eyes
`);

pack("Gong Strong Booster Pack", "trap", `
At One With the Sword
Balance of Judgment
Black Cat-astrophe
Blazing Mirror Force
Booby Trap E
Crystron Entry
Crystron Impact
Dice Roll Battle
Diceversity
Dig of Destiny
Double Magical Arm Bind
Drowning Mirror Force
Ferret Flames
First-Aid Squad
Follow Wing
Forbidden Apocrypha
Fraud Freeze
Gottoms' Emergency Call
Graydle Combat
Graydle Parasite
Graydle Split
Lost Wind
Oops!
Pendulum Area
PSY-Frame Accelerator
PSY-Frame Overload
Quaking Mirror Force
Re-dyce-cle
Reverse Reuse
Saber Hole
Scrap Crash
Scrap Rage
Secret Blast
Shiranui Style Samsara
Shiranui Style Swallow's Slash
Storming Mirror Force
Training Fur Hire, Fur All Your Training Needs
Triamid Pulse
Unwavering Bond
`);

pack("Gong Strong Booster Pack", "extra", `
Atomic Scrap Dragon
Clear Wing Synchro Dragon
Coral Dragon
Crystal Wing Synchro Dragon
Crystron Ametrix
Crystron Phoenix
Crystron Quandax
Crystron Quariongandrax
Deskbot Jet
Dragocytos Corrupted Nethersoul Dragon
Flower Cardian Boardefly
Flower Cardian Lightflare
Flower Cardian Lightshower
Flower Cardian Moonflowerviewing
Folgo, Justice Fur Hire
Graydle Dragon
Hi-Speedroid Chanbara
Hi-Speedroid Hagoita
Hi-Speedroid Kendama
Hi-Speedroid Puzzle
M-X-Saber Invoker
PSY-Framelord Omega
PSY-Framelord Zeta
Samurai Destroyer
Scrap Archfiend
Scrap Dragon
Scrap Twin Dragon
Shiranui Samuraisaga
Shiranui Shogunsaga
Shiranui Sunsaga
Superheavy Samurai Beast Kyubi
Superheavy Samurai Ninja Sarutobi
Superheavy Samurai Ogre Shutendoji
Superheavy Samurai Stealth Ninja
Superheavy Samurai Steam Train King
Superheavy Samurai Warlord Susanowo
Tatsunoko
Underworld Fighter Balmung
White Aura Dolphin
White Aura Whale
Windwitch - Crystal Bell
Windwitch - Winter Bell
X-Saber Souza
X-Saber Urbellum
X-Saber Wayne
XX-Saber Gottoms
XX-Saber Hyunlei
`);

pack("Grandpa Muto Booster Pack", "monster", `
A Cat of Ill Omen
Akakieisu
Alinsection
Ancient Jar
Ancient One of the Deep Forest
Ancient Sorcerer
Archfiend Mirror
Arlownay
Barrel Rock
Bat
Beaked Snake
Beautiful Beast Trainer
Big Eye
Binding Chain
Bio-Mage
Bite Shoes
Bitelon
Bladefly
Bolt Escargot
Bone Mouse
Boneheimer
Boo Koo
Brave Scizzar
Burglar
Candle of Fate
Card Ejector
Charm of Shabti
Command Knight
Dancing Elf
Dancing Fairy
Dark Artist
Dark Assailant
Dark Chimera
Dark Elf
Dark Gray
Dark Shade
Dice Armadillo
Dig Beak
Dokuroizo the Grim Reaper
Dokuroyaiba
Dungeon Worm
Dweller in the Depths
Eldeen
Exodia Necross
Exodia the Forbidden One
Exodius the Ultimate Forbidden Lord
Fiend Reflection #2
Fire Eye
Fire Reaper
Flame Dancer
Flying Kamakiri #1
Ganigumo
Gate Deeg
Giant Mech-Soldier
Giant Rat
Giant Scorpion of the Tundra
Giant Turtle Who Feeds on Flames
Golgoil
Gravekeeper's Ambusher
Gravekeeper's Assailant
Gravekeeper's Cannonholder
Gravekeeper's Chief
Gravekeeper's Commandant
Gravekeeper's Curse
Gravekeeper's Descendant
Gravekeeper's Guard
Gravekeeper's Headman
Gravekeeper's Heretic
Gravekeeper's Nobleman
Gravekeeper's Oracle
Gravekeeper's Priestess
Gravekeeper's Recruiter
Gravekeeper's Shaman
Gravekeeper's Spear Soldier
Gravekeeper's Spiritualist
Gravekeeper's Spy
Gravekeeper's Vassal
Gravekeeper's Visionary
Gravekeeper's Watcher
Great Bill
Hade-Hane
Hane-Hane
Hard Armor
Hero of the East
Hitodenchak
Hoshiningen
Hourglass of Courage
Hourglass of Life
Hysteric Fairy
Ice Water
Ill Witch
Injection Fairy Lily
Invader of Darkness
Job-Change Mirror
Korogashi
LaLa Li-oon
Larvas
Left Arm of the Forbidden One
Left Leg of the Forbidden One
Legendary Jujitsu Master
Leo Wizard
Leogun
Lightning Conger
Liquid Beast
Lisark
Little Chimera
Living Vase
Lizard Soldier
Lord of Zemia
Lunar Queen Elzaim
Machine Attacker
Maiden of the Moonlight
Marauding Captain
Marmiting Captain
Masked Sorcerer
Master & Expert
Mechanical Snail
Meda Bat
Megirus Light
Mighty Guard
Millennium Golem
Millennium Shield
Milus Radiant
Mine Golem
Misairuzame
Moisture Creature
Monster Tamer
Mosaic Manticore
Mother Grizzly
Muse-A
Mushroom Man
Mushroom Man #2
Mysterious Guard
Mysterious Puppeteer
Mystic Tomato
Neck Hunter
Nightmare Scorpion
Obese Marmot of Nefariousness
Octoberser
One Who Hunts Souls
Ooguchi
Orion the Battle King
Prisman
Raging Flame Sprite
Rainbow Flower
Rescue Ferret
Right Leg of the Forbidden One
Rock Ogre Grotto #1
Rock Ogre Grotto #2
Rock Spirit
Sand Stone
Science Soldier
Sectarian of Secrets
Shapesnatch
Shining Angel
Shovel Crusher
Skelengel
Slate Warrior
Sorcerer of the Doomed
Souleater
Spiked Snail
Spirit of the Mountain
Spirit of the Pot of Greed
Star Boy
Stone Ghost
Succubus Knight
Supporter in the Shadows
Sword Hunter
Swordsman of Landstar
Synchar
Tatsunootoshigo
Tenderness
That Which Feeds on Life
The Accumulator
The Drdek
The End of Anubis
The Furious Sea King
The Melting Red Shadow
The Shadow Who Controls the Dark
The Wandering Doomed
Thunderclap Skywolf
Toad Master
Togex
Trial of Nightmare
Tripwire Beast
Turtle Tiger
UFO Turtle
Unknown Warrior of Fiend
Vishwar Randi
Waterdragon Fairy
Weather Control
Wetha
Wicked Dragon with the Ersatz Head
Winged Cleaver
Witch's Apprentice
Wood Remains
Wow Warrior
Yaiba Robo
Yamadron
Zanki
30,000-Year White Turtle
Avatar of The Pot
Right Arm of the Forbidden One
`);

pack("Grandpa Muto Booster Pack", "spell", `
Acidic Downpour
Backup Squad
Big Bang Shot
Brain Control
Burning Spear
Cold Wave
Contract with Exodia
Dark Hole
Divine Sword - Phoenix Blade
Elf's Light
Enemy Controller
Finite Cards
Fissure
Gaia Power
Germ Infection
Graceful Charity
Gravekeeper's Servant
Gravekeeper's Stele
Gust Fan
Heart of Clear Water
Hidden Temples of Necrovalley
Horn of Light
Invigoration
Jar Robber
Level Limit - Area B
Luminous Spark
Megamorph
Meteor of Destruction
Molten Destruction
Mystic Plasma Zone
Necrovalley
Necrovalley Throne
Ookazi
Opti-Camouflage Armor
Parallel Panzer
Pot of Duality
Raigeki
Raimei
Reinforcement of the Army
Remove Trap
Restructer Revolution
Rising Air Current
Royal Tribute
Salamandra
Scapegoat
Secret Pass to the Treasures
Shine Palace
Silent Doom
Smashing Ground
Solitary Sword of Poison
Soul of the Pure
Sparks
Steel Shell
Stray Lambs
Sword of Deep-Seated
Terraforming
The A. Forces
The Shallow Grave
The Warrior Returning Alive
Tremendous Fire
Umiiruka
Unity
Yellow Luster Shield
`);

pack("Grandpa Muto Booster Pack", "trap", `
Aegis of Gaia
Anti Raigeki
Anti-Spell Fragrance
Big Burn
Birthright
Breakthrough Skill
Call of Darkness
Call of the Grave
Castle Walls
Cry Havoc!
Destruction Ring
Divine Wrath
DNA Surgery
DNA Transplant
Dust Tornado
Eatgaboon
House of Adhesive Tape
Imperial Tombs of Necrovalley
Justi-Break
Level Limit - Area A
Lone Wolf
Memory of an Adversary
Michizure
Minefield Eruption
Necrovalley Temple
Needle Ceiling
Negate Attack
Ordeal of a Traveler
Raigeki Break
Rite of Spirit
Rivalry of Warlords
Robbin' Goblin
Scrum Force
Skill Drain
There Can Be Only One
Ultimate Offering
Waboku
White Hole
`);

pack("Grandpa Muto Booster Pack", "extra", `
Duelittle Chimera
Fire Fighting Daruma Doll
Gravekeeper's Supernaturalist
Greatfly
Hip Hoshiningen
Missus Radiant
Mistar Boy
Reprodocus
Some Summer Summoner
Wee Witch's Apprentice
`);

pack("Jack Atlas Booster Pack", "monster", `
Ally Mind
Ally of Justice Clausolas
Ally of Justice Core Destroyer
Ally of Justice Cosmic Gateway
Ally of Justice Cycle Reader
Ally of Justice Cyclone Creator
Ally of Justice Enemy Catcher
Ally of Justice Garadholg
Ally of Justice Nullfier
Ally of Justice Omni-Weapon
Ally of Justice Quarantine
Ally of Justice Reverse Break
Ally of Justice Rudra
Ally of Justice Searcher
Ally of Justice Thousand Arms
Ally of Justice Thunder Armor
Ally of Justice Unknown Crusher
Ally of Justice Unlimiter
Ally Salvo
Ambitious Gofer
Attack Gainer
Axe Dragonute
Barrier Resonator
Batteryman 9-Volt
Batteryman AA
Batteryman AAA
Batteryman C
Batteryman Charger
Batteryman D
Batteryman Fuel Cell
Batteryman Industrial Strength
Batteryman Micro-Cell
Batteryman Solar
Bi'an, Earth of the Yang Zing
Bicorn Re'em
Big Piece Golem
Bixi, Water of the Yang Zing
Blue Thunder T-45
Bubonic Vermin
Card Guard
Catoblepas and the Witch of Fate
Chain Resonator
Chaos-End Master
Chiwen, Light of the Yang Zing
Clock Resonator
Counselor Lily
Creation Resonator
Crimson Sentry
Dakki, the Graceful Mayakashi
Dark Bug
Dark Resonator
Delta Flyer
Double Resonator
Dragonic Guard
Dread Dragon
Extra Veiler
Fiendish Rhino Warrior
Flamvell Archer
Flamvell Baby
Flamvell Commando
Flamvell Dragnov
Flamvell Fiend
Flamvell Firedog
Flamvell Grunika
Flamvell Guard
Flamvell Magician
Flamvell Poun
Flare Resonator
Flint Lock
Force Resonator
Fortune Lady Dark
Fortune Lady Earth
Fortune Lady Fire
Fortune Lady Light
Fortune Lady Water
Fortune Lady Wind
G.B. Hunter
Gash the Dust Lord
Hajun, the Winged Mayakashi
Hypnocorn
Infernity Archer
Infernity Archfiend
Infernity Avenger
Infernity Beast
Infernity Beetle
Infernity Destroyer
Infernity Dwarf
Infernity General
Infernity Guardian
Infernity Knight
Infernity Mirage
Infernity Necromancer
Infernity Patriarch
Infernity Randomizer
Influence Dragon
Jade Knight
Jiaotu, Darkness of the Yang Zing
Key Mouse
Labradorite Dragon
Lava Dragon
Magic Hole Golem
Magical King Moonstar
Mare Mare
Medium Piece Golem
Mine Mole
Mirror Resonator
Monoceros
Neo Flamvell Garuda
Neo Flamvell Hedgehog
Neo Flamvell Origin
Neo Flamvell Sabre
Neo Flamvell Shaman
Nimble Momonga
Nimble Musasabi
Ogre of the Scarlet Sorrow
Paladin of the Cursed Dragon
Phantom King Hydride
Playful Possum
Power Breaker
Power Giant
Power Invader
Power Supplier
Pulao, Wind of the Yang Zing
Red Dragon Archfiend/Assault Mode
Red Gardna
Red Mirror
Red Nova
Red Resonator
Red Sprinter
Red Warg
Rhinotaurus
Shafu, the Wheeled Mayakashi
Shiny Black "C"
Sinister Sprocket
Skilled Red Magician
Small Piece Golem
Solitaire Magician
Sphere of Chaos
Suanni, Fire of the Yang Zing
Super-Electromagnetic Voltech Dragon
Super-Nimble Mega Hamster
Sword Master
Synkron Resonator
Taotie, Shadow of the Yang Zing
Tatsunecro
The Bewitching Phantom Thief
The Dragon Dwelling in the Deep
Tiger Dragon
Top Runner
Totem Five
Transforming Sphere
Trident Warrior
Trust Guardian
Tsukahagi, the Poisonous Mayakashi
Tune Warrior
Twin-Sword Marauder
Ultimate Baseball Kid
Uni-Horned Familiar
Unibird
Vice Dragon
Wandering King Wildwind
Water Spirit
Wattberyx
Wattbetta
Wattcobra
Wattdragonfly
Wattfox
Wattgiraffe
Watthopper
Wattkinetic Puppeteer
Wattkiwi
Wattlemur
Wattmole
Wattpheasant
Wattsquirrel
Wattsychic Fighter
Wattwoodpecker
White-Horned Dragon
Winged Rhynos
Yasha, the Skeletal Mayakashi
`);

pack("Jack Atlas Booster Pack", "spell", `
Battery Charger
Beast Rage
Calming Magic
Electromagnetic Shield
Fortune's Future
Future Visions
Infernity Launcher
Into the Void
Mayakashi Return
Mind Trust
Pot of Benevolence
Power Capsule
Quick Charger
Recycling Batteries
Red Dragon Vase
Rekindling
Resonant Destruction
Resonator Call
Resonator Engine
Scarlet Security
Short Circuit
Soundproofed
Supremacy Berry
Temple of the Sun
Time Passage
Unicorn Beacon
Wattcastle
Wattcine
Wattcube
Wattjustment
Wattkey
Wave-Motion Inferno
Yang Zing Path
Yang Zing Prana
ZERO-MAX
Zombie Necronize
`);

pack("Jack Atlas Booster Pack", "trap", `
Appointer of the Red Lotus
Assault Spirits
Battle of the Elements
Beast Rising
Bending Destiny
Bone Temple Block
Chain Whirlwind
Changing Destiny
Crimson Fire
Dragon's Bind
Fiend Griefing
Fiendish Chain
Flamvell Counter
Full Salvo
Grave of the Super Ancient Organism
Infernity Barrier
Infernity Break
Infernity Force
Infernity Inferno
Infernity Reflector
Inherited Fortune
Inverse Universe
Judgment of Thunder
King Scarlet
King's Consonance
King's Synchro
Level Retuner
Limit Impulse
Lineage of Destruction
Mayakashi Metamorphosis
Nine Pillars of Yang Zing
Phantom Hand
Portable Battery Pack
Powerful Rebirth
Prideful Roar
Reanimation Wave
Red Carpet
Red Cocoon
Red Screen
Red Supremacy
Reject Reborn
Return of the Zombies
Revival Gift
Seal of Wickedness
Slip of Fortune
Swallow Flip
Synchro Call
Trap Stun
Waterfall of Dragon Souls
Wattcancel
Wattcannon
Wattkeeper
Widespread Dud
Yang Zing Brutality
Yang Zing Creation
Yang Zing Unleashed
`);

pack("Jack Atlas Booster Pack", "extra", `
Ally of Justice Catastor
Ally of Justice Decisive Armor
Ally of Justice Field Marshal
Ally of Justice Light Gazer
Ancient Flamvell Deity
Baxia, Brightness of the Yang Zing
Chaofeng, Phantom of the Yang Zing
Dark End Dragon
Dark Highlander
Denglong, First of the Yang Zing
Flamvell Uruquizas
Gaia Drake, the Universal Force
Gashadokuro, the Skeletal Mayakashi
Hot Red Dragon Archfiend
Hot Red Dragon Archfiend Abyss
Hot Red Dragon Archfiend Bane
Hot Red Dragon Archfiend King Calamity
Infernity Doom Dragon
Light End Dragon
Lightning Tricorn
Majestic Red Dragon
Multiple Piece Golem
Oboro-Guruma, the Wheeled Mayakashi
Phonon Pulse Dragon
Puralis, the Purple Pyrotile
Red Dragon Archfiend
Red Nova Dragon
Red Wyvern
Scarlight Red Dragon Archfiend
Sea Dragon Lord Gishilnodon
Tengu, the Winged Mayakashi
Thunder Unicorn
Trident Dragion
Tsuchigumo, the Poisonous Mayakashi
Tyrant Red Dragon Archfiend
Void Ogre Dragon
Voltic Bicorn
Wattchimera
Watthydra
Yazi, Evil of the Yang Zing
Yoko, the Graceful Mayakashi
Yuki-Onna, the Ice Mayakashi
`);

pack("Jaden Yuki Booster Pack", "monster", `
Atomic Firefly
Belial - Marquis of Darkness
Chain Thrasher
Chrysalis Chicky
Chrysalis Dolphin
Chrysalis Larva
Chrysalis Mole
Chrysalis Pantail
Chrysalis Pinny
Cross Porter
D Cubed
Dandylion
Dark Catapulter
Dark Summoning Beast
Destiny HERO - Blade Master
Destiny HERO - Captain Tenacious
Destiny HERO - Celestial
Destiny HERO - Dark Angel
Destiny HERO - Dasher
Destiny HERO - Decider
Destiny HERO - Defender
Destiny HERO - Departed
Destiny HERO - Diamond Dude
Destiny HERO - Disk Commander
Destiny HERO - Dogma
Destiny HERO - Doom Lord
Destiny HERO - Double Dude
Destiny HERO - Dread Servant
Destiny HERO - Dreadmaster
Destiny HERO - Dreamer
Destiny HERO - Drilldark
Destiny HERO - Dunker
Destiny HERO - Dynatag
Destiny HERO - Fear Monger
Destiny HERO - Malicious
Destiny HERO - Plasma
Disciple of the Forbidden Spell
Divine Serpent Geh
Elemental HERO Avian
Elemental HERO Bladedge
Elemental HERO Blazeman
Elemental HERO Bubbleman
Elemental HERO Burstinatrix
Elemental HERO Captain Gold
Elemental HERO Clayman
Elemental HERO Flash
Elemental HERO Heat
Elemental HERO Honest Neos
Elemental HERO Ice Edge
Elemental HERO Knospe
Elemental HERO Lady Heat
Elemental HERO Necroshade
Elemental HERO Neo Bubbleman
Elemental HERO Neos
Elemental HERO Neos Alius
Elemental HERO Ocean
Elemental HERO Poison Rose
Elemental HERO Prisma
Elemental HERO Shadow Mist
Elemental HERO Solid Soldier
Elemental HERO Sparkman
Elemental HERO Stratos
Elemental HERO Voltic
Elemental HERO Woodsman
Endless Decay
Evil HERO Infernal Gainer
Evil HERO Infernal Prodigy
Evil HERO Malicious Edge
Grass Phantom
Hamon, Lord of Striking Thunder
Hero Kid
Kumootoko
Malice Ascendant
Mechanical Hound
Memory Crusher
Midnight Fiend
Nanobreaker
Necro Gardna
Neo Space Pathfinder
Neo-Spacian Air Hummingbird
Neo-Spacian Aqua Dolphin
Neo-Spacian Dark Panther
Neo-Spacian Flare Scarab
Neo-Spacian Glow Moss
Neo-Spacian Grand Mole
Neos Wiseman
Night Lizard
Oscillo Hero
Parasitic Ticky
Phantom Magician
Phantom of Chaos
Raviel, Lord of Phantasms
Sand Moth
Searchlightman
Splendid Venus
Stone Dragon
Tethys, Goddess of Light
The Big Saturn
The Blazing Mars
The Creator
The Creator Incarnate
The Dark Creator
The Despair Uranus
The Grand Jupiter
The Suppression Pluto
The Supremacy Sun
The Tripper Mercury
The Tyrant Neptune
Thunder King Rai-Oh
Tragoedia
Twinheaded Beast
Uria, Lord of Searing Flames
Vision HERO Vyon
Winged Kuriboh
Winged Kuriboh LV10
Winged Kuriboh LV9
Wroughtweiler
Yubel
Yubel - Terror Incarnate
Yubel - The Ultimate Nightmare
Elemental HERO Wildheart
Vision HERO Witch Raider
`);

pack("Jaden Yuki Booster Pack", "spell", `
A Hero Lives
Assault Armor
Berserker Crush
Bubble Blaster
Bubble Illusion
Bubble Shuffle
Burst Return
Clock Tower Prison
Cocoon Party
Cocoon Rebirth
Common Soul
Contact
Contact Out
Convert Contact
Cyclone Blade
Cyclone Boomerang
D - Formation
D - Spirit
Dark Calling
Dark City
Dark Fusion
Destiny Draw
Different Dimension Capsule
E - Emergency Call
Emergency Provisions
Fake Hero
Fallen Paradise
Feather Shot
Fifth Hope
Form Change
Guard Penalty
H - Heated Heart
Hero Flash!!
Hero Heart
Hero Mask
HERO's Bond
Instant Neo Space
Legacy of a HERO
Magical Stone Excavation
Mask Change
Mask Change II
Mask Charge
Mausoleum of the Emperor
Miracle Contact
Miracle Fusion
Misfortune
Mist Body
Neo Space
Neos Force
NEX
O - Oversoul
Over Destiny
Parallel World Fusion
Phantasmal Martyrs
Pseudo Space
R - Righteous Justice
Re-Fusion
Reload
Reverse of Neos
Ring of Magnetism
Rose Bud
Sabatiel - The Philosopher's Stone
Savage Colosseum
Skydive Scorcher
Skyscraper
Skyscraper 2 - Hero City
Space Gift
Spark Blaster
Spell Chronicle
Super Polymerization
Symbol of Heritage
System Down
The Flute of Summoning Kuriboh
Transcendent Wings
Vicious Claw
Wiseman's Chalice
Wrath of Neos
`);

pack("Jaden Yuki Booster Pack", "trap", `
A Hero Emerges
Battle Instinct
Change of Hero - Reflector Ray
Chaos Burst
Clay Charge
Cocoon Veil
Conscription
D - Chain
D - Counter
D - Fortune
D - Shield
D - Time
D-Fusion
Dark Bribe
Destiny Mirage
Destiny Signal
Destruction of Destiny
Draining Shield
Edge Hammer
Elemental Absorber
Elemental Recharge
Eternal Dread
Evil Blast
Feather Wind
Fire Darts
Hate Buster
Hero Barrier
Hero Blast
Hero Counterattack
Hero Medal
Hero Ring
Hero Signal
Hero Spirit
Hero's Rule 2
Kid Guard
Last Resort
Limit Reverse
Magical Explosion
Miracle Kids
Mirror Gate
Necro Fusion
Paradox Fusion
Rising Energy
Simultaneous Loss
Sinister Seeds
Super Junior Confrontation
Terra Firma Gravity
The Selection
Weed Out
`);

pack("Jaden Yuki Booster Pack", "extra", `
Armityle the Chaos Phantasm
Contrast HERO Chaos
Destiny End Dragoon
Destiny HERO - Dangerous
Destiny HERO - Dusktopia
Destiny HERO - Dystopia
Elemental HERO Absolute Zero
Elemental HERO Air Neos
Elemental HERO Aqua Neos
Elemental HERO Chaos Neos
Elemental HERO Core
Elemental HERO Dark Neos
Elemental HERO Darkbright
Elemental HERO Divine Neos
Elemental HERO Electrum
Elemental HERO Escuridao
Elemental HERO Flame Wingman
Elemental HERO Flare Neos
Elemental HERO Gaia
Elemental HERO Glow Neos
Elemental HERO Grand Neos
Elemental HERO Great Tornado
Elemental HERO Inferno
Elemental HERO Magma Neos
Elemental HERO Marine Neos
Elemental HERO Mariner
Elemental HERO Mudballman
Elemental HERO Nebula Neos
Elemental HERO Necroid Shaman
Elemental HERO Neos Knight
Elemental HERO Nova Master
Elemental HERO Phoenix Enforcer
Elemental HERO Plasma Vice
Elemental HERO Rampart Blaster
Elemental HERO Shining Flare Wingman
Elemental HERO Shining Phoenix Enforcer
Elemental HERO Steam Healer
Elemental HERO Storm Neos
Elemental HERO Tempest
Elemental HERO Terra Firma
Elemental HERO The Shining
Elemental HERO Thunder Giant
Elemental HERO Wild Wingman
Elemental HERO Wildedge
Evil HERO Dark Gaia
Evil HERO Infernal Sniper
Evil HERO Inferno Wing
Evil HERO Lightning Golem
Evil HERO Malicious Fiend
Evil HERO Wild Cyclone
Masked HERO Acid
Masked HERO Anki
Masked HERO Blast
Masked HERO Dark Law
Masked HERO Dian
Masked HERO Divine Wind
Masked HERO Goka
Masked HERO Koga
Masked HERO Vapor
Neo-Spacian Marine Dolphin
Neo-Spacian Twinkle Moss
Rainbow Neos
Vision HERO Adoration
Vision HERO Trinity
Xtra HERO Dread Decimator
Xtra HERO Wonder Driver
`);

pack("Jesse Anderson Booster Pack", "monster", `
3-Hump Lacooda
8-Claws Scorpion
A-Team: Trap Disposal Unit
Absorbing Kid from the Sky
Altitude Knight
Armageddon Knight
Aswan Apparition
Aussa the Earth Charmer
Barrier Statue of the Abyss
Barrier Statue of the Drought
Barrier Statue of the Heavens
Barrier Statue of the Inferno
Barrier Statue of the Stormwinds
Barrier Statue of the Torrent
Black Veloci
Blockman
Brushfire Knight
Chaos Hunter
Cobra Jar
Crystal Beast Amber Mammoth
Crystal Beast Amethyst Cat
Crystal Beast Cobalt Eagle
Crystal Beast Emerald Tortoise
Crystal Beast Ruby Carbuncle
Crystal Beast Sapphire Pegasus
Crystal Beast Topaz Tiger
Crystal Keeper
Crystal Master
Dark Crusader
Dark Effigy
Dark Grepher
Dark Horus
Desertapir
Destruction Cyclone
Dharc the Dark Charmer
Doomsday Horror
Dummy Golem
Dust Knight
Earth Effigy
Eria the Water Charmer
Evil Dragon Ananta
Fairy Tail - Luna
Fairy Tail - Rella
Fairy Tail - Sleeper
Fairy Tail - Snow
Familiar Knight
Familiar-Possessed - Aussa
Familiar-Possessed - Dharc
Familiar-Possessed - Eria
Familiar-Possessed - Hiita
Familiar-Possessed - Lyna
Familiar-Possessed - Wynn
Firestorm Prominence
Flame Ruler
Frost and Flame Dragon
Ghost Knight of Jackal
Grave Ohja
Grave Protector
Guardian Statue
Hiita the Fire Charmer
Homunculus the Alchemic Being
Knight Day Grepher
Koa'ki Meiru Beetle
Koa'ki Meiru Bergzak
Koa'ki Meiru Boulder
Koa'ki Meiru Crusader
Koa'ki Meiru Doom
Koa'ki Meiru Drago
Koa'ki Meiru Ghoulungulate
Koa'ki Meiru Gravirose
Koa'ki Meiru Guardian
Koa'ki Meiru Hydro Barrier
Koa'ki Meiru Ice
Koa'ki Meiru Maximus
Koa'ki Meiru Overload
Koa'ki Meiru Powerhand
Koa'ki Meiru Prototype
Koa'ki Meiru Rooklord
Koa'ki Meiru Sandman
Koa'ki Meiru Sea Panther
Koa'ki Meiru Speeder
Koa'ki Meiru Tornado
Koa'ki Meiru Urnight
Koa'ki Meiru Valafar
Koa'ki Meiru Wall
Koa'ki Meiru War Arms
Light Effigy
Lightning Rod Lord
Lightray Daedalus
Lightray Diabolos
Lightray Gearfried
Lightray Grepher
Lightray Madoor
Lightray Sorcerer
Lion Alligator
Lyna the Light Charmer
Majestic Mech - Goryu
Majestic Mech - Ohka
Majestic Mech - Senku
Malefic Rainbow Dragon
Medusa Worm
Mid Shield Gardna
Millennium Scorpion
Obsidian Dragon
Orbital Hydralander
Penumbral Soldier Lady
Radiant Spirit
Raging Earth
Rainbow Dark Dragon
Rainbow Dragon
Rare Metal Dragon
Regenerating Mummy
Roc from the Valley of Haze
Sealmaster Meisei
Serpentine Princess
Shaddoll Beast
Shaddoll Dragon
Shaddoll Falco
Shaddoll Hedgehog
Shaddoll Hound
Shaddoll Squamata
Shadowpriestess of Ohm
Shore Knight
Silent Abyss
Spellstone Sorcerer Karood
The Trojan Horse
Theban Nightmare
Umbral Soul
Unshaven Angler
Vennominaga the Deity of Poisonous Snakes
Vennominon the King of Poisonous Snakes
Venom Boa
Venom Cobra
Venom Serpent
Venom Snake
Warrior Dai Grepher
Wind Effigy
Worm Apocalypse
Worm Barses
Worm Cartaros
Worm Dimikles
Worm Erokin
Worm Falco
Worm Gulse
Worm Hope
Worm Illidan
Worm Jetelikpse
Worm King
Worm Linx
Worm Millidith
Worm Noble
Worm Opera
Worm Prince
Worm Queen
Worm Rakuyeh
Worm Solid
Worm Tentacles
Worm Ugly
Worm Victory
Worm Warlord
Worm Xex
Worm Yagan
Wynn the Wind Charmer
`);

pack("Jesse Anderson Booster Pack", "spell", `
Abyssal Designator
Advanced Dark
Allure of Darkness
Ancient City - Rainbow Ruins
Arrivalrivals
Back to Square One
Ballista of Rampart Smashing
Blessings of the Nile
Card Trader
Chain Summoning
Core Blaster
Core Compression
Core Overclock
Core Transport Unit
Crystal Abundance
Crystal Beacon
Crystal Blessing
Crystal Bond
Crystal Promise
Crystal Release
Crystal Tree
Curse of the Shadow Prison
Dark Eruption
Diamond Core of Koa'ki Meiru
El Shaddoll Fusion
Gift of the Martyr
Hammer Shot
Iron Core Armor
Iron Core Immediate Disposal
Iron Core of Koa'ki Meiru
Iron Core Specimen Lab
Koa'ki Meiru Initialize!
Koa'ki Ring
Lighten the Load
Mind Wipe
Mirage Tube
Monster Gate
Mystik Wok
Necklace of Command
Nephe Shaddoll Fusion
Nitro Unit
Owner's Seal
Rainbow Bridge
Rainbow Refraction
Rainbow Veil
Rare Value
Serial Spell
Shaddoll Fusion
Snake Rain
Soul Reversal
Talisman of Trap Sealing
That Grass Looks Greener
The Beginning of the End
Unexpected Dai
Urgent Synthesis
Venom Shot
Venom Swamp
Worm Call
`);

pack("Jesse Anderson Booster Pack", "trap", `
Absolute End
Alchemy Cycle
All-Out Attacks
Ambush Fangs
Armor Break
Asleep at the Switch
Assault on GHQ
Automatic Laser
Begone, Knave!
Cemetary Bomb
Core Blast
Core Reinforcement
Crystal Conclave
Counter Gem
Crystal Pair
Crystal Raigeki
Curse of Anubis
Dai Dance
Damage = Reptile
Dark Illusion
Dark Spirit Art - Greed
Des Counterblow
Desert Sunlight
Dora of Fate
Double Payback
Drastic Drop Off
Enervating Mist
Escape from the Dark Dimension
Fine
Gem Flash Energy
Grave Lure
Greed
Heavy Slump
Iron Core Luster
Judgment of the Desert
Koa'ki Meiru Shield
Labyrinth of Nightmare
Light-Imprisoning Mirror
Mind Haxorz
Monster Rebone
Nega-Ton Corepanel
Offering to the Snake Deity
Penalty Game!
Powersink Stone
Purushaddoll Aeon
Rainbow Gravity
Rainbow Life
Rainbow Path
Reckoned Power
Retort
Rise of the Snake Deity
Royal Surrender
Sealing Ceremony of Katon
Sealing Ceremony of Mokuton
Sealing Ceremony of Raiton
Sealing Ceremony of Suiton
Shaddoll Core
Shadow-Imprisoning Mirror
Shattered Axe
Sinister Shadow Games
Snake Deity's Command
Snake Fang
Snake Whistle
Solar Ray
Solemn Wishes
Spell Purification
Spell-Stopping Statute
Spikeshield with Chain
Spiritual Earth Art - Kurogane
Spiritual Fire Art - Kurenai
Spiritual Water Art - Aoi
Spiritual Wind Art - Miyabi
Talisman of Spell Sealing
The Huge Revolution is Over
Turnabout
Tyrant's Tantrum
Tyrant's Temper
Tyrant's Throes
Tyrant's Tirade
Tyrant's Tummyache
Ultimate Crystal Magic
Unpossessed
Venom Burn
W Nebula Meteorite
`);

pack("Jesse Anderson Booster Pack", "extra", `
El Shaddoll Anoyatyllis
El Shaddoll Construct
El Shaddoll Grysta
El Shaddoll Shekhinaga
El Shaddoll Wendigo
El Shaddoll Winda
Rainbow Overdragon
Shaddoll Construct
Worm Zero
`);

pack("Joey Wheeler Booster Pack", "monster", `
Alligator's Sword
Ancient Tool
Anthrosaurus
Arma Knight
Armored Lizard
Axe Raider
B. Dragon Jungle King
Barrel Dragon
Battle Steer
Battle Warrior
Battleguard King
Black Dragon's Chick
Black Metal Dragon
Blade Knight
Blast Sphere
Blue Flame Swordsman
BM-4 Blast Spider
Brain Jacker
Chakra
Claw Reacher
Comrade Swordsman of Landstar
Copycat
Crab Turtle
Cuben
Cyber Jar
Cyber Raider
Cú Chulainn the Awakened
Dark General Freed
Dark Master - Zorc
Dark Rabbit
Darklord Nurse Reficule
Demise, Agent of Armageddon
Demise, King of Armageddon
Demise, Supreme King of Armageddon
Desperado Barrel Dragon
Dice Jar
Divine Grace - Northwemko
Divine Knight Ishzark
Djinn Cursenchanter of Rituals
Djinn Demolisher of Rituals
Djinn Disserere of Rituals
Djinn Presider of Rituals
Djinn Prognosticator of Rituals
Djinn Releaser of Rituals
Dokurorider
Elemental Grace Doriado
Elemental Mistress Doriado
Fiber Jar
Field-Commander Rahz
Fiend's Mirror
Flame Cerebrus
Flame Manipulator
Fortress Whale
Freed the Brave Wanderer
Freed the Matchless General
Gale Dogra
Garlandolf, King of Destruction
Garma Sword
Garnecia Elefantis
Garoozis
Gate Guardian
Gatekeeper
Gear Golem the Moving Fortress
Gearfried the Iron Knight
Gearfried the Red-Eyes Iron Knight
Gearfried the Swordmaster
Giganto
Gilford the Legend
Gilford the Lightning
Grand Tiki Elder
Ground Attacker Bugroth
Hungry Burger
Impcantation Bookstone
Impcantation Candoll
Impcantation Penciplume
Impcantation Talismandra
Iron Blacksmith Kotetsu
Javelin Beetle
Jerry Beans Man
Jinzo
Jinzo #7
Jinzo - Jector
Jinzo - Lord
Jinzo - Returner
Kazejin
Keeper of the Shrine
Kiseitai
Kojikocy
Labyrinth Wall
Launcher Spider
Lava Battleguard
Legendary Flame Lord
Little-Winguard
Lord of the Red
Lycanthrope
M-Warrior #1
M-Warrior #2
Machine King
Machine King Prototype
Maha Vailo
Majesty's Fiend
Makyura the Destructor
Malefic Red-Eyes Black Dragon
Manju of the Ten Thousand Hands
Masaki the Legendary Swordsman
Mask of Darkness
Masked Beast Des Gardius
Mechanicalchaser
Megasonic Eye
Melchid the Four-Face Beast
Metal Armored Bug
Metalzoa
Meteor Dragon
Meteor Dragon Red-Eyes Impact
Nekogal #1
Nekogal #2
Neo the Magic Swordsman
Obnoxious Celtic Guard
Orgoth the Relentless
Paladin of Dark Dragon
Panther Warrior
Pendulum Machine
Perfect Machine King
Performance of Sword
Pixie Knight
Red-Eyes Archfiend of Lightning
Red-Eyes Black Dragon
Red-Eyes Baby Dragon
Red-Eyes Black Flare Dragon
Red-Eyes Black Metal Dragon
Red-Eyes Darkness Dragon
Red-Eyes Darkness Metal Dragon
Red-Eyes Retro Dragon
Red-Eyes Wyvern
Red-Eyes Zombie Dragon
Reflect Bounder
Reshef the Dark Being
Ritual Raven
Rocket Warrior
Roulette Barrel
Ruin, Angel of Oblivion
Ruin, Queen of Oblivion
Ruin, Supreme Queen of Oblivion
Saffira, Queen of Dragons
Sanga of the Thunder
Sauravis, the Ancient and Ascended
Seiyaryu
Senju of the Thousand Hands
Shadow Ghoul
Shadowslayer
Shinato, King of a Higher Plane
Skull Guardian
Snipe Hunter
Sonic Bird
Suijin
Super War-Lion
Swamp Battleguard
Sword Slasher
The Black Stone of Legend
The Dragon Dwelling in the Cave
The Fiend Megacyber
The Little Swordsman of Aile
The Masked Beast
The Stern Mystic
Throwstone Unit
Tiger Axe
Time Wizard
Timeater
Trance the Magic Swordsman
Twin-Barrel Dragon
Vanity's Fiend
Vanity's Ruler
Vennu, Bright Bird of Divinity
Wall Shadow
Warrior Lady of the Wasteland
Wolf
Woodland Sprite
Yado Karu
Zera the Mant
Zoa
`);

pack("Joey Wheeler Booster Pack", "spell", `
7 Completed
Advanced Ritual Art
Amplifier
Ascending Soul
Beastly Mirror Ritual
Breaking of the World
Cards of the Red Stone
Commencement Dance
Contract with the Abyss
Contract with the Dark Master
Curse of Fiend
Curse of the Masked Beast
Cycle of the World
Dark Dragon Ritual
Delinquent Duo
Different Dimension Gate
Doriado's Blessing
Dragonic Attack
Earth Chant
Emblem of the Awakening
End of the World
Fairy of the Spring
Feast of the Wild LV5
Final Ritual of the Ancients
Fortress Whale's Oath
Fulfillment of the Contract
Fusion Sword Murasame Blade
Garma Sword Oath
Graceful Dice
Gryphon's Feather Duster
Hamburger Recipe
Heavy Metal Raiders
Hieroglyph Lithograph
Hymn of Light
Incandescent Ordeal
Inferno Fire Blast
Inspection
Javelin Beetle Pact
Light Laser
Lightning Blade
Machine Conversion Factory
Magical Labyrinth
Mask of Brutality
Mask of Dispel
Mask of the Accursed
Novox's Prayer
Preparation of Rites
Primal Cry
Prohibition
Red-Eyes Fusion
Red-Eyes Insight
Red-Eyes Transmigration
Release Restraint
Resurrection of Chakra
Revival of Dokurorider
Ritual Cage
Ritual Foregone
Ritual of Destruction
Ritual of Grace
Ritual Sanctuary
Ritual Weapon
Roulette Spider
Samsara
Second Coin Toss
Shield & Sword
Shinato's Ark
Summon Dice
Sword of Dragon's Soul
Synthesis Spell
The Claw of Hermos
The Forceful Sentry
The Mask of Remnants
Toll
Tribute to the Doomed
Turning of the World
Turtle Oath
War-Lion Ritual
Zera Ritual
My Body as a Shield
`);

pack("Joey Wheeler Booster Pack", "trap", `
Battleguard Howling
Battleguard Rage
Collected Power
Dice Re-Roll
Dice Try!
Earthshaker
Gamble
Gift Card
Graverobber
Graverobber's Retribution
Invincibility Barrier
Kunai with Chain
Lucky Punch
Machine King - 3000 B.C.
Magical Arm Shield
Mask of Restrict
Mask of Weakness
Metalmorph
Numinous Healer
Proton Blast
Psychic Shockwave
Red-Eyes Burn
Red-Eyes Fang with Chain
Red-Eyes Spirit
Renewal of the World
Return of the Red-Eyes
Ritual Buster
Ritual Sealing
Royal Command
Royal Oppression
Sixth Sense
Skull Dice
Solomon's Lawbook
The Eye of Truth
The Forceful Checkpoint
Time Machine
Trap Dustshoot
Vanity's Call
Vanity's Emptiness
`);

pack("Joey Wheeler Booster Pack", "extra", `
Alligator's Sword Dragon
Archfiend Black Skull Dragon
Black Skull Dragon
Baby Tiragon
Flame Swordsman
Goddess Bow
Karbonala Warrior
Meteor Black Dragon
Meteor Black Comet Dragon
Red-Eyes Black Dragon Sword
Red-Eyes Flare Metal Dragon
Red-Eyes Slash Dragon
Red-Eyes Zombie Necro Dragon
Rocket Hermos Cannon
Thousand Dragon
Time Magic Hammer
`);

pack("Kite Tenjo Booster Pack", "monster", `
Arkbrave Dragon
Armed Protector Dragon
Armored Rat
Blade Bounzer
Blue Mountain Butterspy
Cipher Etranger
Cipher Mirror Knight
Cipher Twin Raptor
Cipher Wing
Darkblaze Dragon
Daybreaker
Dimension Wanderer
Divine Dragon - Excelion
Divine Dragon Apocralyph
Divine Dragon Aquabizarre
Divine Dragon Lord Felgrand
Divine Dragon Ragnarok
Dodger Dragon
Doom Donuts
Dragon Knight of Creation
Dragon Manipulator
Eater of Millions
Evilswarm Azzathoth
Evilswarm Castor
Evilswarm Coppelia
Evilswarm Golem
Evilswarm Hraesvelg
Evilswarm Kerykeion
Evilswarm O'lantern
Evilswarm Thunderbird
Evilswarm Zahak
Feedback Warrior
Felgrand Dragon
Fire Cracker
Galaxy Brave
Galaxy Cleric
Galaxy Dragon
Galaxy Knight
Galaxy Mirror Sage
Galaxy Serpent
Galaxy Soldier
Galaxy Tyranno
Galaxy Wizard
Galaxy Worm
Galaxy-Eyes Cloudragon
Galaxy-Eyes Photon Dragon
Garbage Lord
Garbage Ogre
Gravitic Orb
Guardian of Felgrand
Hammer Bounzer
Heliosphere Dragon
Heraldic Beast Aberconway
Heraldic Beast Amphisbaena
Heraldic Beast Basilisk
Heraldic Beast Berners Falcon
Heraldic Beast Eale
Heraldic Beast Leo
Heraldic Beast Twin-Headed Eagle
Heraldic Beast Unicorn
Hieratic Dragon of Asar
Hieratic Dragon of Eset
Hieratic Dragon of Gebeb
Hieratic Dragon of Nebthet
Hieratic Dragon of Nuit
Hieratic Dragon of Su
Hieratic Dragon of Sutekh
Hieratic Dragon of Tefnuit
Hieratic Seal of the Dragon King
Hieratic Seal of the Sun Dragon Overlord
Interplanetarypurplythorny Beast
Interplanetarypurplythorny Dragon
Inzektor Ant
Inzektor Centipede
Inzektor Dragonfly
Inzektor Earwig
Inzektor Firefly
Inzektor Giga-Cricket
Inzektor Giga-Mantis
Inzektor Giga-Weevil
Inzektor Hopper
Inzektor Hornet
Inzektor Ladybug
Key Man the Key Warrior
Kidmodo Dragon
Kuriphoton
Lancer Dragonute
Lightserpent
Lillybot
Moonlit Papillon
Morpho Butterspy
Mythic Tree Dragon
Mythic Water Dragon
Numeral Hunter
Orbital 7
Overlay Booster
Overlay Sentinel
Paladin of Felgrand
Paladin of Photon Dragon
Parrot Dragon
Parsec, the Interstellar Dragon
Phantom Bounzer
Photon Caesar
Photon Cerberus
Photon Chargeman
Photon Circle
Photon Crusher
Photon Leo
Photon Lizard
Photon Orbital
Photon Pirate
Photon Sabre Tiger
Photon Satellite
Photon Slasher
Photon Thrasher
Photon Vanisher
Photon Wyvern
Plasma Ball
Poki Draco
Primitive Butterfly
Radius, the Half-Moon Dragon
Reverse Buster
Schwarzschild Limit Dragon
Shine Knight
Sky Dragon
Soul Drain Dragon
Star Drawing
Star Seraph Sage
Star Seraph Scale
Star Seraph Scepter
Star Seraph Scout
Star Seraph Sovereignty
Star Seraph Sword
Steelswarm Caller
Steelswarm Caucastag
Steelswarm Cell
Steelswarm Gatekeeper
Steelswarm Genome
Steelswarm Girastag
Steelswarm Hercules
Steelswarm Longhorn
Steelswarm Mantis
Steelswarm Moth
Steelswarm Scout
Steelswarm Sentinel
Steelswarm Sting
Stone Ogre Grotto
Super Defense Robot Elephan
Super Defense Robot Lio
Super Defense Robot Monki
Swallowtail Butterspy
Swordsman of Revealing Light
Tenshin
The Atmosphere
The Thing That Hides in the Mud
Trent
Turu-Purun
Two-Mouth Darkruler
Umbral Horror Ghost
Umbral Horror Ghoul
Umbral Horror Unform
Umbral Horror Will o' the Wisp
Winged Egg of New Life
`);

pack("Kite Tenjo Booster Pack", "spell", `
Accellight
Advanced Heraldry Art
Armor Blast
Augmented Heraldry
Berserk Scales
Clashing Souls
Contract with Don Thousand
Don Thousand's Throne
Draconnection
Final Inzektion
First Step Towards Infestation
Galactic Charity
Galaxy Expedition
Galaxy Storm
Galaxy Trance
Galaxy Wave
Galaxy Zero
Harmonic Waves
Heraldry Reborn
Hieratic Seal of Convocation
Hieratic Seal of Supremacy
Infestation Pandemic
Inzektor Axe - Zektahawk
Inzektor Crossbow - Zektarrow
Inzektor Sword - Zektkaliber
Luminous Dragon Ritual
Message in a Bottle
Overlay Capture
Overlay Regen
Photon Booster
Photon Hand
Photon Lead
Photon Sanctuary
Photon Stream of Destruction
Photon Trident
Photon Veil
Rank-Up-Magic Astral Force
Rank-Up-Magic Barian's Force
Rank-Up-Magic Cipher Ascension
Recurring Nightmare
Return of the Dragon Lords
Ruins of the Divine Dragon Lords
Self-Mummification
Single Purchase
Spirit Converter
Star Changer
Summoning Curse
Sword of Dark Rites
`);

pack("Kite Tenjo Booster Pack", "trap", `
Anti-Magic Prism
Bounzer Guard
Butterflyoke
Butterspy Protection
Chivalry
Cipher Bit
Cipher Spectrum
Corrupted Keys
Debunk
Double Cipher
Eternal Galaxy
Explosive Urchin
Foolish Revival
Heraldry Change
Heraldry Record
Hieratic Seal From the Ashes
Hieratic Seal of Banishment
Hieratic Seal of Reflection
Infestation Infection
Infestation Ripples
Infestation Terminus
Infestation Tool
Infestation Wave
Inzektor Gauntlet
Inzektor Orb
Light of Destruction
Localized Tornado
Lumenize
Photon Change
Photon Current
Recall
Reinforced Space
Safe Zone
Tachyon Chaos Hole
Tachyon Transmigration
Variable Form
Zekt Conversion
Crevice Into the Different Dimension
`);

pack("Kite Tenjo Booster Pack", "extra", `
Battlecruiser Dianthus
CXyz Battleship Cherry Blossom
CXyz Skypalace Babylon
Divine Dragon Knight Felgrand
Evilswarm Bahamut
Evilswarm Exciton Knight
Evilswarm Nightmare
Evilswarm Ophion
Evilswarm Ouroboros
Evilswarm Thanatos
Gaia Dragon, the Thunder Charger
Galaxy Stealth Dragon
Galaxy-Eyes Cipher Blade Dragon
Galaxy-Eyes Cipher Dragon
Galaxy-Eyes Full Armor Photon Dragon
Galaxy-Eyes Solflare Dragon
Hieratic Dragon King of Atum
Hieratic Sun Dragon Overlord of Heliopolis
Inzektor Exa-Beetle
Inzektor Exa-Stag
Inzektor Picofalena
Kachi Kochi Dragon
Lightning Chidori
Neo Galaxy-Eyes Cipher Dragon
Neo Galaxy-Eyes Photon Dragon
Night Papilloperative
Number 102: Star Seraph Sentry
Number 103: Ragnazero
Number 104: Masquerade
Number 107: Galaxy-Eyes Tachyon Dragon
Number 18: Heraldry Patriarch
Number 38: Hope Harbinger Dragon Titanic Galaxy
Number 42: Galaxy Tomahawk
Number 46: Dragluon
Number 52: Diamond Crab King
Number 53: Heart-eartH
Number 58: Burner Visor
Number 62: Galaxy-Eyes Prime Photon Dragon
Number 69: Heraldry Crest
Number 80: Rhapsody in Berserk
Number 8: Heraldic King Genom-Heritage
Number 90: Galaxy-Eyes Photon Lord
Number 92: Heart-eartH Dragon
Number 95: Galaxy-Eyes Dark Matter Dragon
Number C102: Archfiend Seraph
Number C103: Ragnafinity
Number C104: Umbral Horror Masquerade
Number C107: Neo Galaxy-Eyes Tachyon Dragon
Number C69: Heraldry Crest of Horror
Number C92: Heart-eartH Chaos Dragon
Photon Alexandra Queen
Photon Papilloperative
Photon Strike Bounzer
Powered Inzektron
Queen Dragun Djinn
Skypalace Gangaridai
Starliege Lord Galaxion
Starliege Paladynamo
Starliege Photon Blast Dragon
Steelswarm Origin
Steelswarm Roach
Sword Breaker
Twin Photon Lizard
Googly-Eyes Drum Dragon
Number C80: Requiem in Berserk
`);

pack("Leo/Luna Booster Pack", "monster", `
Acrobat Monkey
Ancient Crimson Ape
Ancient Dragon
Ancient Tree of Enlightenment
Ape Fighter
Ape Magician
Ash Blossom & Joyous Spring
Beast of the Pharaoh
Bee List Soldier
Berserk Gorilla
Change Slime
Commander Covington
Cross-Sword Beetle
Cursed Fig
Dark Hunter
Desert Protector
Dimension Fortress Weapon
Dimensional Alchemist
Dragunity Aklys
Dragunity Angusticlavii
Dragunity Arma Leyvaten
Dragunity Arma Mystletainn
Dragunity Brandistock
Dragunity Corsesca
Dragunity Couse
Dragunity Darkspear
Dragunity Dux
Dragunity Javelin
Dragunity Legionnaire
Dragunity Militum
Dragunity Partisan
Dragunity Phalanx
Dragunity Pilum
Dragunity Primus Pilus
Dragunity Senatus
Dragunity Tribus
Dreamsprite
Egotistical Ape
Emperor of the Land and Sea
Emperor Sem
Fairy Archer
Fairy King Truesdale
Flame Spirit Ignis
Gaap the Divine Soldier
Gadget Arms
Gadget Driver
Gadget Hauler
Gallis the Star Beast
Genex Ally Bellflame
Genex Ally Birdman
Genex Ally Changer
Genex Ally Chemistrer
Genex Ally Crusher
Genex Ally Duradark
Genex Ally Powercell
Genex Ally Reliever
Genex Ally Remote
Genex Ally Solid
Genex Ally Volcannon
Genex Army
Genex Blastfan
Genex Controller
Genex Doctor
Genex Furnace
Genex Gaia
Genex Neutron
Genex Power Planner
Genex Recycled
Genex Searcher
Genex Solar
Genex Spare
Genex Turbine
Genex Undine
Genex Worker
Genomix Fighter
Ghost Belle & Haunted Mansion
Ghost Ogre & Snow Rabbit
Ghost Reaper & Winter Cherries
Golem Sentry
Green Baboon, Defender of the Forest
Green Phantom King
Guardian of Order
Ido the Supreme Magical Force
Insect Knight
Jurrac Aeolo
Jurrac Brachis
Jurrac Dino
Jurrac Gallim
Jurrac Guaiba
Jurrac Herra
Jurrac Iguanon
Jurrac Monoloph
Jurrac Protops
Jurrac Ptera
Jurrac Spinos
Jurrac Stauriko
Jurrac Titano
Jurrac Tyrannus
Jurrac Velo
Kaiser Sea Snake
Kasha
Kuribon
Lifeforce Harmonizer
Machina Cannon
Machina Defender
Machina Force
Machina Fortress
Machina Gearframe
Machina Megaform
Machina Peacekeeper
Machina Sniper
Machina Soldier
Machine Lord Ür
Magna Drago
Magnetic Mosquito
Mana Dragon Zirnitron
Maniacal Servant
Masked Chameleon
Montage Dragon
Morphtronic Boarden
Morphtronic Boomboxen
Morphtronic Cameran
Morphtronic Celfon
Morphtronic Clocken
Morphtronic Datatron
Morphtronic Lantron
Morphtronic Magnen
Morphtronic Magnen Bar
Morphtronic Radion
Morphtronic Remoten
Morphtronic Scopen
Morphtronic Slingen
Morphtronic Smartfon
Morphtronic Staplen
Morphtronic Vacuumen
Morphtronic Videon
Mucus Yolk
Nettles
Night Dragolich
Noisy Gnat
Oni Tank T-34
Oyster Meister
Phantasm Spiral Dragon
Powered Tuner
Prevent Rat
Protector of the Throne
R-Genex Accelerator
R-Genex Crusher
R-Genex Magma
R-Genex Oracle
R-Genex Overseer
R-Genex Turbo
R-Genex Ultimum
Regulus
Risebell the Star Adjuster
Samsara Kaiser
Scanner
Shiba-Warrior Taro
Silent Strider
Soldier Dragons
Solitude
Space-Time Police
Spiral Serpent
Spirit of the Harp
Sunlight Unicorn
Sunny Pixie
Symphonic Warrior Basses
Symphonic Warrior Drumss
Symphonic Warrior Guitaar
Symphonic Warrior Miccs
Symphonic Warrior Piaano
Symphonic Warrior Synthess
Synchro Magnet
Three-Legged Zombies
Tongue Twister
Trap Eater
Twin-Shield Defender
Unmasked Dragon
Victoria
Voltic Kong
Vylon Charger
Vylon Cube
Vylon Hept
Vylon Ohm
Vylon Pentachloro
Vylon Prism
Vylon Soldier
Vylon Sphere
Vylon Stella
Vylon Stigma
Vylon Tesseract
Vylon Tetra
Vylon Vanguard
Yellow Baboon, Archer of the Forest
Bazoo the Soul-Eater
`);

pack("Leo/Luna Booster Pack", "spell", `
Ancient Forest
Autonomous Action Unit
Axe of Fools
Battle Tuned
Break! Draw!
Celestia
Closed Forest
Concentrating Current
Cursed Armaments
De-Synchro
Double Tool C&D
Downbeat
Dracocension
Dragon Mastery
Dragon Ravine
Dragunity Divine Lance
Emergency Assistance
Factory of 100 Machines
Hidden Armory
Iron Call
Iron Draw
Junk Box
Machina Armored Unit
Messenger of Peace
Morphtronic Accelerator
Morphtronic Cord
Morphtronic Engine
Morphtronic Map
Morphtronic Repair Unit
Morphtronic Rusty Engine
Natural Tune
Omega Goggles
Pacifis, the Phantasm City
Phantasm Spiral Crash
Phantasm Spiral Grip
Phantasm Spiral Wave
Poison Chain
Pot of Avarice
Power Filter
Power Pickaxe
Ribbon of Rebirth
Rocket Pilder
Silent Graveyard
Spirit Burner
Spiritual Forest
Symph Amplifire
Twister
Verdant Sanctuary
Vylon Component
Vylon Element
Vylon Filament
Vylon Material
Vylon Matter
Vylon Polytope
Vylon Segment
`);

pack("Leo/Luna Booster Pack", "trap", `
By Order of the Emperor
DNA Checkup
Dragunity Legion
Ebon Arrow
Fairy Wind
Half or Nothing
Intercept
Jurrac Impact
Just Desserts
Lightforce Sword
Morphtransition
Morphtronic Bind
Morphtronic Forcefield
Morphtronic Monitron
Morphtronics, Scramble!
Oasis of Dragon Souls
Overworked
Phantasm Spiral Assault
Phantasm Spiral Battle
Phantasm Spiral Power
Pixie Ring
Power Break
Power-Up Adapter
Remote Revenge
Roaring Earth
Spacegate
Synchro Deflector
Morphtronic Mix-up
`);

pack("Leo/Luna Booster Pack", "extra", `
Ancient Fairy Dragon
Ancient Pixie Dragon
Ancient Sacred Wyvern
Armades, Keeper of Boundaries
Dragunity Knight - Ascalon
Dragunity Knight - Barcha
Dragunity Knight - Gae Bulg
Dragunity Knight - Gae Dearg
Dragunity Knight - Luin
Dragunity Knight - Trident
Dragunity Knight - Vajrayana
Genex Ally Axel
Genex Ally Triarm
Genex Ally Triforce
Geo Genex
Hydro Genex
Jurrac Giganoto
Jurrac Meteor
Jurrac Velphito
Life Stream Dragon
Locomotion R-Genex
Martial Metal Marcher
Mist Wurm
Orient Dragon
Power Tool Dragon
Power Tool Mecha Dragon
Thermal Genex
Vindikite R-Genex
Vylon Alpha
Vylon Delta
Vylon Disigma
Vylon Epsilon
Vylon Omega
Vylon Sigma
Windmill Genex
Zeman the Ape King
`);

pack("Mai Valentine Booster Pack", "monster", `
Abyss Soldier
Amazoness Archer
Amazoness Baby Tiger
Amazoness Blowpiper
Amazoness Chain Master
Amazoness Fighter
Amazoness Paladin
Amazoness Princess
Amazoness Queen
Amazoness Sage
Amazoness Scouts
Amazoness Spy
Amazoness Swords Woman
Amazoness Tiger
Amazoness Trainee
Amphibian Beast
Amphibious Bugroth MK-3
Ansatsu
Anteatereatingant
Armed Samurai - Ben Kei
Armored Bee
Armored Starfish
Arsenal Bug
Aztekipede, the Worm Warrior
Basic Insect
Big Insect
Birdface
Boar Soldier
Bombardment Beetle
Boulder Tortoise
Boycotton
Cannonball Spear Shellfish
Chainsaw Insect
Chu-Ske the Mouse Fighter
Citadel Whale
Cockroach Knight
Cocoon of Evolution
Codarus
Corroding Shark
Crawling Dragon
Crawling Dragon #2
Cyber Commander
Cyber Harpie Lady
Danipon
Deepsea Macrotrema
Deepsea Warrior
Destroyer Golem
Doom Dozer
Drill Bug
Droll Bird
Ebon Magician Curran
Fiend Kraken
Fire Kraken
Flame Viper
Flash Assailant
Flying Fish
Flying Kamakiri #2
Fossil Dyna Pachycephalo
Gale Lizard
Giant Flea
Giant Red Seasnake
Giant Rex
Gilasaurus
Girochin Kuwagata
Gokibore
Gokipole
Gokipon
Golden Flying Fish
Golden Ladybug
Gorz the Emissary of Darkness
Great Moth
Great Poseidon Beetle
Great White
Greenkappa
Guardian Baou
Guardian Ceal
Guardian Dreadscythe
Guardian Eatos
Guardian Elma
Guardian Grarl
Guardian Kay'est
Guardian Tryce
Hand-Holding Genie
Harpie Channeler
Harpie Dancer
Harpie Girl
Harpie Harpist
Harpie Lady
Harpie Lady 1
Harpie Lady 2
Harpie Lady 3
Harpie Lady Sisters
Harpie Queen
Harpie's Pet Baby Dragon
Harpie's Pet Dragon
Hercules Beetle
Howling Insect
Hunter Spider
Hurricail
Insect Princess
Insect Queen
Insect Soldiers of the Sky
Invader of the Throne
Island Turtle
Jellyfish
Kairyu-Shin
Kamakiriman
Kanan the Swordmistress
Killer Needle
Kotodama
Kuwagata α
Lady Assailant of Flames
LaMoon
Larvae Moth
Levia-Dragon - Daedalus
Little D
Maiden of the Aqua
Masked Clown
Master Monk
Megazowler
Mermaid Knight
Metamorphosed Insect Queen
Minar
Mon Larvas
Monk Fighter
Monstrous Bird
Mountain Warrior
Needle Ball
Needle Worm
Nemuriko
Ocean Dragon Lord - Neo-Daedalus
Orca Mega-Fortress of Darkness
Orichalcos Shunoros
Parasite Paracide
Parasite Paranoid
Perfectly Ultimate Great Moth
Petit Moth
Pinch Hopper
Prickle Fairy
Princess Curran
Princess Pikeru
Psychic Kappa
Queen Bird
Resonance Insect
Saber Beetle
Scary Moth
Shield Worm
Shining Abyss
Silent Insect
Sinister Serpent
Skull-Mark Ladybug
Sky Scourge Enrise
Sky Scourge Invicil
Sky Scourge Norleras
Slot Machine
Spear Cretin
Spherous Lady
Stealth Bird
Superancient Deepsea King Coelacanth
Swarm of Locusts
Swarm of Scarabs
Sword Arm of Dragon
Takuhee
Temple of Skulls
Terrorking Salmon
The Ascended of Thunder
The Legendary Fisherman
The Legendary Fisherman II
The Legendary Fisherman III
The Unfriendly Amazon
Torpedo Fish
Trakodon
Turtle Bird
Twin-Headed Behemoth
Twin-Headed Fire Dragon
Two-Headed King Rex
Uraby
Warm Worm
Water Omotics
White Magician Pikeru
Wing Eagle
Wing Egg Elf
Djinn the Watcher of the Wind
`);

pack("Mai Valentine Booster Pack", "spell", `
A Feather of the Phoenix
A Legendary Ocean
Amazoness Call
Amazoness Fighting Spirit
Amazoness Heirloom
Amazoness Spellcaster
Amazoness Village
Ancient Telescope
Beast Fangs
Blue Medicine
Book of Secret Arts
Burden of the Mighty
Butterfly Dagger - Elma
Celestial Sword - Eatos
Chorus of Sanctuary
Cocoon of Ultra Evolution
Confiscation
Cyber Shield
Dark Energy
Dian Keto the Cure Master
Dragon Treasure
Ectoplasmer
Electro-Whip
Elegant Egotist
Follow Wind
Forest
Giant Ballpark
Giant Trunade
Gravedigger Ghoul
Gravity Axe - Grarl
Harpie Lady Phoenix Formation
Harpie's Feather Duster
Harpies' Hunting Ground
Hey, Trunade!
Hysteric Sign
Insect Armor with Laser Cannon
Insect Barrier
Insect Imitation
Insect Neglect
Jade Insect Whistle
Kaminote Blow
Laser Cannon Armor
Legendary Black Belt
Legendary Sword
Lemuria, the Forgotten City
Malevolent Nuzzler
Mind Control
Mooyan Curry
Morale Boost
Mountain
Multiplication of Ants
Mystical Moon
Power of Kaishin
Rage of Kairyu-Shin
Rain of Mercy
Raise Body Heat
Reaper Scythe - Dreadscythe
Red Medicine
Rod of Silence - Kay'est
Rod of the Mind's Eye
Set Rotation
Shooting Star Bow - Ceal
Silver Bow and Arrow
Sogen
Soul Taker
Spell Reproduction
Tailor of the Fickle
Temple of the Mind's Eye
The Inexperienced Spy
The Reliable Guardian
The Seal of Orichalcos
Trial of the Princesses
Triangle Ecstasy Spark
Twin Swords of Flashing Light - Tryce
Umi
Upstart Goblin
Vile Germs
Violet Crystal
Wasteland
Wicked-Breaking Flamberge - Baou
Worm Bait
Yami
`);

pack("Mai Valentine Booster Pack", "trap", `
Abyss-strom
Aegis of the Ocean Dragon Lord
Amazoness Archers
Amazoness Onslaught
Amazoness Shamanism
Amazoness Willpower
Appropriate
Bad Reaction to Simochi
Chain Destruction
Coffin Seller
Corrosive Scales
Dramatic Rescue
Enchanted Javelin
Fairy's Hand Mirror
Forced Requisition
Forgotten Temple of the Deep
Gryphon Wing
Harpie's Feather Storm
Heartless Drop Off
Hysteric Party
Icarus Attack
Major Riot
Massivemorph
Mirror Wall
Phoenix Wing Wind Blast
Pikeru's Circle of Enchantment
Pikeru's Second Sight
Queen's Pawn
Reinforcements
Sea Stealth Attack
Shadow of Eyes
Skill Prisoner
Skull Invitation
Switcheroroo
The Deep Grave
The Regulation of Tribe
Tornado Wall
Torrential Reborn
Torrential Tribute
Trap of Darkness
Wall of Disruption
`);

pack("Mai Valentine Booster Pack", "extra", `
Amazoness Empress
Amazoness Pet Liger
Bracchio-raidus
Harpie's Pet Phantasmal Dragon
Kwagar Hercules
Pragtical
Skullbird
Summon Sorceress
`);

pack("Playmaker Booster Pack", "monster", `
Altergeist Kunquery
Altergeist Marionetter
Altergeist Meluseek
Altergeist Multifaker
Altergeist Pixiel
Altergeist Silquitous
Anesthrokket Dragon
Antialian
Autorokket Dragon
Background Dragon
Backlinker
Backup Operator
Backup Secretary
Balancer Lord
Beckoned by the World Chalice
Bitron
Bitrooper
Boot Staggered
Capacitor Stalker
Chosen by the World Chalice
Cliant
Clock Wyvern
Cluster Congester
Cracking Dragon
Crowned by the World Chalice
Crusadia Arboria
Crusadia Draco
Crusadia Leonis
Crusadia Maximus
Crusadia Reclusia
Cyberse Gadget
Cyberse Magician
Cyberse White Hat
Cyberse Wizard
Dark Angel
Datacorn
Defect Compiler
Defrag Dragon
Degrade Buster
Digitron
Dotscaper
Draconnet
Dual Assembwurm
Flame Bufferlo
Flick Clown
Garbage Collector
Gateway Dragon
Gouki Bearhug
Gouki Headbatt
Gouki Moonsault
Gouki Octostretch
Gouki Ringtrainer
Gouki Riscorpio
Gouki Suprex
Gouki Tagpartner
Gouki Twistcobra
Hack Worm
Hibernation Dragon
Inspector Boarder
Interrupt Resistor
Jack Wyvern
Knightmare Corruptor Iblee
Krawler Axon
Krawler Dendrite
Krawler Glial
Krawler Ranvier
Krawler Receptor
Krawler Spine
Lady Debug
Launcher Commander
Lee the World Chalice Fairy
Leotron
Link Infra-Flier
Link Streamer
Linkbelt Wall Dragon
Linkslayer
Lockout Gardna
Magnarokket Dragon
Mekk-Knight Avram
Mekk-Knight Blue Sky
Mekk-Knight Green Horizon
Mekk-Knight Indigo Eclipse
Mekk-Knight Orange Sunset
Mekk-Knight Purple Nightfall
Mekk-Knight Red Moon
Mekk-Knight Yellow Star
Metalrokket Dragon
Orcust Brass Bombard
Orcust Cymbal Skeleton
Orcust Harp Horror
Paladin of Storm Dragon
Prompthorn
Protron
RAM Clouder
Revendread Executor
Revendread Slayer
ROM Cloudia
Salamangreat Emerald Eagle
Salamangreat Falco
Salamangreat Foxy
Salamangreat Jack Jaguar
Salamangreat Meer
Salvagent Driver
Sea Archiver
Segmental Dragon
Shelrokket Dragon
SIMM Tablir
Sniffer Dragon
Stack Reviver
Storm Cipher
Striping Partner
Texchanger
Three Trolling Trolls
Tindangle Angel
Tindangle Base Gardna
Tindangle Hound
Tindangle Intruder
Tindangle Protector
Tindangle Trinity
Trickstar Candina
Trickstar Lilybell
Trickstar Lycoris
Trickstar Mandrake
Trickstar Narkissus
Trickstar Nightshade
Trickstar Rhodode
Triggering Wurm
Vendread Anima
Vendread Battlelord
Vendread Chimera
Vendread Core
Vendread Houndhorde
Vendread Revenants
Vendread Striges
Widget Kid
World Chalice Guardragon
World Legacy - "World Armor"
World Legacy - "World Chalice"
World Legacy - "World Crown"
World Legacy - "World Lance"
World Legacy - "World Shield"
World Legacy - "World Wand"
`);

pack("Playmaker Booster Pack", "spell", `
Air Cracking Storm
Boot Sector Launch
Borrel Regenerator
Castle Link
Crusadia Power
Crusadia Revival
Cybersal Cyclone
Cynet Backdoor
Cynet Fusion
Cynet Recovery
Cynet Ritual
Cynet Storm
Cynet Universe
Dragonoid Generator
Euler's Circuit
Fire Prison
Gouki Face Turn
Gouki Re-Match
Link Bound
Link Hole
Nagel's Protection
One-Time Passcode
Orcustrated Babel
Orcustrated Einsatz
Orcustrated Return
Quick Launch
Revendread Evolution
Revendread Origin
Rise of the Salamangreat
Salamangreat Sanctuary
Security Block
Squib Draw
Trickstar Bouquet
Trickstar Light Arena
Trickstar Light Stage
Vendread Charge
Vendread Nightmare
Vendread Nights
Will of the Salamangreat
World Legacy Clash
World Legacy Discovery
World Legacy in Shadow
World Legacy Key
World Legacy Scars
World Legacy Succession
World Legacy Survivor
World Legacy's Corruption
World Legacy's Heart
World Legacy's Memory
World Legacy's Nightmare
Zero Extra Link
`);

pack("Playmaker Booster Pack", "trap", `
Altergeist Camouflage
Altergeist Emulatelf
Altergeist Manifestation
Altergeist Protocol
Borrel Cooling
Crusadia Krawler
Crusadia Vanguard
Cyberse Beacon
Cynet Refresh
Cynet Regression
Gergonne's End
Heavy Storm Duster
Limit Code
Link Restart
Link Turret
Orcustrated Attack
Orcustrated Core
Packet Link
Parallel Port Armor
Personal Spoofing
Pulse Mines
Recoded Alive
Red Reboot
Remote Rebirth
Salamangreat Gift
Shield Handler
Showdown of the Secret Sense Scroll Techniques
Three Strikes Barrier
Tindangle Delaunay
Trickstar Reincarnation
Vendread Daybreak
Vendread Reorigin
Vendread Reunion
Vendread Revolution
World Legacy Awakens
World Legacy Landmark
World Legacy Pawns
World Legacy Struggle
World Legacy Trap Globe
World Legacy Whispers
World Legacy's Mind Meld
World Legacy's Secret
World Legacy's Sorrow
`);

pack("Playmaker Booster Pack", "extra", `
Akashic Magician
Altergeist Hexstia
Altergeist Kidolga
Altergeist Primebanshee
Auram the World Chalice Blademaster
Binary Sorceress
Borrelguard Dragon
Borreload Dragon
Borrelsword Dragon
Clara & Rushka, the Ventriloduo
Clock Spartoi
Crusadia Equimax
Crusadia Magius
Crusadia Regulex
Crusadia Spatha
Cyberse Clock Dragon
Cyberse Witch
Decode Talker
Diplexer Chimera
Encode Talker
Excode Talker
Firewall Dragon
Flame Administrator
Flash Charge Dragon
Galatea, the Orcust Automaton
Gouki Heel Ogre
Gouki The Giant Ogre
Gouki The Great Ogre
Gouki The Master Ogre
Gouki Thunder Ogre
Honeybot
Imduk the World Chalice Dragon
Knightmare Cerberus
Knightmare Goblin
Knightmare Gryphon
Knightmare Mermaid
Knightmare Phoenix
Knightmare Unicorn
LANphorhynchus
Link Bumper
Link Devotee
Link Disciple
Link Spider
Linkuriboh
Longirsu, the Orcust Orchestrator
Mekk-Knight of the Morning Star
Mekk-Knight Spectrum Supreme
Miniborrel Dragon
Ningirsu the World Chalice Warrior
Orcustrion
Pentestag
Powercode Talker
Proxy Dragon
Recovery Sorcerer
Restoration Point Guard
Salamangreat Heatleo
Saryuja Skull Dread
Secure Gardna
Space Insulator
Subterror Behemoth Fiendess
Tindangle Acute Cerberus
Topologic Bomber Dragon
Topologic Gumblar Dragon
Topologic Trisbaena
Traffic Ghost
Transcode Talker
Tri-Gate Wizard
Trickstar Bella Madonna
Trickstar Black Catbat
Trickstar Bloom
Trickstar Delfiendium
Trickstar Holly Angel
Triple Burst Dragon
Twin Triangle Dragon
Underclock Taker
Vector Scare Archfiend
Vorticular Drumgon
X-Krawler Neurogos
X-Krawler Qualiark
X-Krawler Synaphysis
Ib the World Chalice Priestess
`);

pack("Quinton Booster Pack", "monster", `
Absolute Crusader
Akihiron
Artifact Achilleshield
Artifact Aegis
Artifact Beagalltach
Artifact Caduceus
Artifact Chakram
Artifact Failnaught
Artifact Labrys
Artifact Lancea
Artifact Mjollnir
Artifact Moralltach
Artifact Scythe
Artifact Vajra
Aurora Paragon
Baobaboon
Blue-Blooded Oni
Brohunder
Caligo Claw Crow
Ceremonial Bell
Chronomaly Aztec Mask Golem
Chronomaly Cabrera Trebuchet
Chronomaly Colossal Head
Chronomaly Crystal Bones
Chronomaly Crystal Skull
Chronomaly Golden Jet
Chronomaly Gordian Knot
Chronomaly Mayan Machine
Chronomaly Moai
Chronomaly Moai Carrier
Chronomaly Mud Golem
Chronomaly Nebra Disk
Chronomaly Sol Monolith
Chronomaly Tula Guardian
Chronomaly Winged Sphinx
Cyborg Doctor
Darkfire Soldier #1
Darkfire Soldier #2
Deep-Space Cruiser IX
Diana the Light Spirit
Dorover
Dreadscythe Harvester
Duck Fighter
Evilswarm Heliotrope
Evilswarm Ketos
Evilswarm Mandragora
Evilswarm Obliviwisp
Evilswarm Salamandra
Flying Elephant
Frenzied Panda
Fusilier Dragon, the Dual-Mode Beast
Gagagigo
Ghost Ship
Giant Germ
Giga Gagagigo
Gigobyte
Gimmick Puppet Des Troy
Gimmick Puppet Dreary Doll
Gimmick Puppet Egg Head
Gimmick Puppet Gear Changer
Gimmick Puppet Humpty Dumpty
Gimmick Puppet Magnet Doll
Gimmick Puppet Nightmare
Gimmick Puppet Scissor Arms
Gimmick Puppet Shadow Feeler
Gimmick Puppet Twilight Joker
Gogiga Gagagigo
Gwenhwyfar, Queen of Noble Arms
Gyaku-Gire Panda
Hayabusa Knight
Heroic Challenger - Ambush Soldier
Heroic Challenger - Assault Halberd
Heroic Challenger - Clasp Sword
Heroic Challenger - Double Lance
Heroic Challenger - Extra Sword
Heroic Challenger - Night Watchman
Heroic Challenger - Spartan
Heroic Challenger - Swordshield
Heroic Challenger - Thousand Blades
Heroic Challenger - War Hammer
Hundred-Footed Horror
Ignoble Knight of Black Laundsallyn
Isolde, Belle of the Underworld
Jigabyte
Lady of the Lake
Mahunder
Maji-Gire Panda
Malicevorous Fork
Malicevorous Knife
Malicevorous Spoon
Mecha Phantom Beast Aerosguin
Mecha Phantom Beast Blackfalcon
Mecha Phantom Beast Blue Impala
Mecha Phantom Beast Coltwing
Mecha Phantom Beast Hamstrat
Mecha Phantom Beast Harrliard
Mecha Phantom Beast Kalgriffin
Mecha Phantom Beast Megaraptor
Mecha Phantom Beast O-Lion
Mecha Phantom Beast Raiten
Mecha Phantom Beast Sabre Hawk
Mecha Phantom Beast Stealthray
Mecha Phantom Beast Tetherwolf
Mecha Phantom Beast Turtletracer
Mecha Phantom Beast Warbluran
Merlin
Motivating Captain
Neo Bug
Nin-Ken Dog
Noble Knight Artorigus
Noble Knight Bedwyr
Noble Knight Borz
Noble Knight Brothers
Noble Knight Drystan
Noble Knight Eachtar
Noble Knight Gawayn
Noble Knight Gwalchavad
Noble Knight Joan
Noble Knight Medraut
Noble Knight Peredur
Pahunder
Parry Knights
Perditious Puppeteer
Planet Pathfinder
Raidraptor - Vanishing Lanius
Red-Headed Oni
Royal Guard
Secret Sect Druid Dru
Secret Sect Druid Wid
Self-Destruct Ant
Sishunder
Snapdragon
Solar Wind Jammer
Speed Bird
Starship Spy Plane
Stone Statue of the Aztecs
Tardy Orc
Terra the Terrible
The Calibrator
Thunder Kid
Thunder Sea Horse
Trancefamiliar
Treasure Panda
Trifortressops
Tristan, Knight of the Underworld
Valkyrian Knight
Vivid Knight
Wind-Up Bat
Wind-Up Dog
Wind-Up Honeybee
Wind-Up Hunter
Wind-Up Juggler
Wind-Up Kitten
Wind-Up Knight
Wind-Up Magician
Wind-Up Rabbit
Wind-Up Rat
Wind-Up Shark
Wind-Up Snail
Wind-Up Soldier
Wind-Up Warrior
Winged Minion
Wood Clown
Wrecker Panda
Yellow-Bellied Oni
Zombowwow
`);

pack("Quinton Booster Pack", "spell", `
Artifact Ignition
Artifacts Unleashed
Black and White Wave
Broken Bamboo Sword
Burning Bamboo Sword
Card Shuffle
Chronomaly City Babylon
Chronomaly Pyramid Eye Tablet
Chronomaly Technology
Corridor of Agony
Cosmic Cyclone
Cursed Bamboo Sword
Double Attack
Extra Gate
Foolish Return
Galaxy Queen's Light
Glory of the Noble Knights
Golden Bamboo Sword
Gravity Blaster
Heroic Chance
Junk Puppet
Last Chapter of the Noble Knights
Legendary Wind-Up Key
Murmur of the Forest
Noble Arms - Arfeudutyr
Noble Arms - Caliburn
Noble Arms - Excaliburn
Noble Arms - Gallatin
Noble Arms of Destiny
Noble Knights of the Round Table
One Day of Peace
Out of the Blue
Poisonous Winds
Puppet Ritual
Raidraptor - Nest
Rank-Up-Magic Argent Chaos Force
Resonance Device
Scramble!! Scramble!!
Shard of Greed
Soul Devouring Bamboo Sword
Stoic Challenge
Swords at Dawn
Tannhauser Gate
Terminal World
Terminal World NEXT
Vertical Landing
Weights & Zenmaisures
Wind-Up Factory
Xyz Energy
Xyz Override
Zenmailfunction
`);

pack("Quinton Booster Pack", "trap", `
Aerial Recharge
Armored Glass
Artifact Sanctum
Attention!
Avalon
Blasting the Ruins
Broken Line
Compulsory Escape Device
Compulsory Evacuation Device
Counterforce
Covering Fire
Damage Gate
Dark Coffin
Dealer's Choice
Dimension Slice
Do a Barrel Roll
Full House
Fuse Line
Graceful Revival
Gravelstorm
Heroic Advance
Heroic Gift
Heroic Retribution Sword
Level Conversion Lab
Light of Intervention
Malevolent Catastrophe
Marshalling Field
Mind Drain
Moon Dance Ritual
Mystical Refpanel
Non Aggression Area
Overwind
Raidraptor - Readiness
Raigeki Bottle
Respect Play
Sonic Boom
Statue of the Wicked
Stonehenge Methods
Summon Gate
Three of a Kind
Trap of Board Eraser
Tri-and-Guess
United Front
Xing Zhen Hu Replica
Xyz Effect
Zenmaiday
Zenmailstrom
Zenmairch
Sound the Retreat!
`);

pack("Quinton Booster Pack", "extra", `
Adreus, Keeper of Armageddon
Artifact Durendal
Artorigus, King of the Noble Knights
Chronomaly Crystal Chrononaut
Comics Hero King Arthur
CXyz Comics Hero Legend Arthur
CXyz Mechquipped Djinn Angeneral
CXyz Simon the Great Moral Leader
Heroic Champion - Excalibur
Heroic Champion - Gandiva
Heroic Champion - Kusanagi
Ignoble Knight of High Laundsallyn
Isolde, Two Tales of the Noble Knights
Mecha Phantom Beast Concoruda
Mecha Phantom Beast Dracossack
Mecha Phantom Beast Jaculuslan
Mechquipped Angineer
Norito the Moral Leader
Number 15: Gimmick Puppet Giant Grinder
Number 23: Lancelot, Dark Knight of the Underworld
Number 33: Chronomaly Machu Mech
Number 36: Chronomaly Chateau Huyuk
Number 40: Gimmick Puppet of Strings
Number 43: Manipulator of Souls
Number 6: Chronomaly Atlandis
Number 86: Heroic Champion - Rhongomyniad
Number 88: Gimmick Puppet of Leo
Number 91: Thunder Spark Dragon
Number 96: Dark Mist
Number 9: Dyson Sphere
Number C15: Gimmick Puppet Giant Hunter
Number C40: Gimmick Puppet of Dark Strings
Number C43: High Manipulator of Chaos
Number C6: Chronomaly Chaos Atlandis
Number C88: Gimmick Puppet Disaster Leo
Number C96: Dark Storm
Number C9: Chaos Dyson Sphere
Raidraptor - Rise Falcon
Sacred Noble Knight of King Artorigus
Superdimensional Robot Galaxy Destroyer
Tiras, Keeper of Genesis
Tornado Dragon
Totem Bird
Wind-Up Arsenal Zenmaioh
Wind-Up Carrier Zenmaity
Wind-Up Zenmaines
Wind-Up Zenmaintenance
Wind-Up Zenmaister
`);

pack("Seto Kaiba Booster Pack", "monster", `
A-Assault Core
Agido
An Owl of Luck
Ancient Lamp
Apprentice Piper
Aqua Madoor
Assault Wyvern
B-Buster Drake
Battle Footballer
Battle Ox
Beast of Talwar
Blade Garoodia the Cubic Beast
Blue-Eyed Silver Zombie
Blue-Eyes Alternative White Dragon
Blue-Eyes Chaos Dragon
Blue-Eyes Chaos MAX Dragon
Blue-Eyes Shining Dragon
Blue-Eyes Solid Dragon
Blue-Eyes White Dragon
Buster Gundil the Cubic Behemoth
C-Crush Wyvern
Cipher Soldier
Cobraman Sakuzy
Crimson Nova the Dark Cubic Lord
Dark Blade
Dark Blade the Captain of the Evil World
Dark Garnex the Cubic Beast
Dark Zebra
Decoy Dragon
Deep-Eyes White Dragon
Des Feral Imp
Des Lacooda
Different Dimension Dragon
Doriado
Dragon Piper
Dragon Seeker
Dragon Spirit of White
Dragon Statue
Duza the Meteor Cubic Vessel
Exarion Universe
Gadget Soldier
Geira Guile the Cubic King
Genesis Dragon
Giant Axe Mummy
Glife the Phantom Bird
Golem Dragon
Grappler
Gravi-Crush Dragon
Gray Wing
Great Angus
Greed Quasar
Guiding Light
Gyakutenno Megami
Heavy Mech Support Armor
Herald of Creation
Herald of Green Light
Herald of Orange Light
Herald of Perfection
Herald of Purple Light
Herald of Ultimateness
Hexe Trude
Hiro's Shadow Scout
Hitotsu-Me Giant
Hyo
Hyozanryu
Illusionist Faceless Mage
Indiora Doom Volt the Cubic Emperor
Invitation to a Dark Sleep
Iron Hans
Iron Knight
Jowls of Dark Demise
Judge Man
Kaibaman
Kaiser Glider
Kaiser Sea Horse
Kaiser Vorse Raider
Keeper of Dragon Magic
Kelbek
Keldo
King Tiger Wanghu
Kiryu
Krokodilus
Krystal Dragon
La Jinn the Mystical Genie of the Lamp
Lady of D.
Lady Panther
Legendary Fiend
Lord of D.
Luminous Soldier
Luster Dragon #2
Mad Sword Beast
Magical Ghost
Magna-Slash Dragon
Maiden with Eyes of Blue
Malefic Blue-Eyes White Dragon
Man Eater
Masked Dragon
Master with Eyes of Blue
Maxx "C"
Ms. Judge
Mudora
Mystic Clown
Mystic Horseman
Mystical Beast of Serket
Mystical Knight of Jackal
Nuvia the Wicked
Obelisk the Tormentor
Oilman
Paladin of White Dragon
Pandemic Dragon
Patrician of Darkness
Peten the Dark Clown
Pitch-Dark Dragon
Poison Mummy
Priestess with Eyes of Blue
Prime Material Dragon
Prinzessin
Protector with Eyes of Blue
Pumpkin Carriage
Rabidragon
Red Archery Girl
Rider of the Storm Winds
Royal Keeper
Rude Kaiser
Ryu-Kishin
Ryu-Kishin Clown
Ryu-Kishin Powered
Ryu-Ran
Sage with Eyes of Blue
Saggi the Dark Clown
Seismic Crasher
Spear Dragon
Stone Armadiller
Swordstalker
The Judgement Hand
The King of D.
The White Stone of Ancients
The White Stone of Legend
The Wicked Worm Beast
Thunder Dragon
Thunder Dragondark
Thunder Dragonduo
Thunder Dragonhawk
Thunder Dragonmatrix
Thunder Dragonroar
Total Defense Shogun
Totem Dragon
Trap Master
Tribe-Infecting Virus
Tribe-Shocking Virus
Troop Dragon
Tyhone
Tyrant Dragon
V-Tiger Jet
Vanguard of the Dragon
Vijam the Cubic Seed
Vorse Raider
Vulcan Dragni the Cubic King
W-Wing Catapult
Wall of Illusion
Wattaildragon
Wattkid
Wings of Wicked Flame
X-Head Cannon
Y-Dragon Head
Yashinoki
Yomi Ship
Z-Metal Tank
Zeta Reticulant
Zolga
`);

pack("Seto Kaiba Booster Pack", "spell", `
A Wingbeat of Giant Dragon
Ancient Rules
Anti-Magic Arrows
Beacon of White
Bingo Machine, Go!!!
Block Attack
Burst Stream of Destruction
Card of Safe Return
Cestus of Dagla
Chaos Form
Cost Down
Cubic Karma
Cubic Wave
Dawn of the Herald
De-Spell
Dimension Fusion
Draco Face-Off
Dragon Revival Rhapsody
Dragon Shield
Dragon Shrine
Dragon's Fighting Spirit
Dragon's Gunfire
Dragon's Mirror
Dragonic Tactics
Fairy Meteor Crush
Glass Slippers
Golden Castle of Stromberg
Herald of the Abyss
Infinite Cards
Iron Cage
Legacy of the Duelist
Lullaby of Obedience
Majesty with Eyes of Blue
Mausoleum of White
Mesmeric Control
Mirage of Nightmare
Monster Reborn Reborn
Monster Recovery
Neutron Blast
Nightmare's Steelcage
Offerings to the Doomed
Oracle of the Herald
Rage with Eyes of Blue
Return of the Doomed
Riryoku
Sacred Sword of Seven Stars
Sebek's Blessing
Shrink
Silver's Cry
Solidarity
Soul Exchange
Spell Absorption
Spring of Rebirth
Stamping Destruction
Stop Defense
Super Rejuvenation
Temple of the Kings
The Fang of Critias
The Flute of Summoning Dragon
The Melody of Awakening Dragon
Thunder Dragon Fusion
Timidity
Trade-In
Trial and Tribulation
Two-Man Cell Battle
Union Hangar
Wetlands
White Dragon Ritual
`);

pack("Seto Kaiba Booster Pack", "trap", `
Burst Breath
Castle of Dragon Souls
Champion's Vigilance
Cloning
Counter Gate
Crush Card Virus
Cubic Mandala
Cubic Rebirth
D. Tribe
Deck Devastation Virus
Dragon Capture Jar
Dragon's Rage
Dragon's Rebirth
Dragoncarnation
Embodiment of Apophis
Eradicator Epidemic Virus
Evenly Matched
Exchange of the Spirit
Final Attack Orders
Full Force Virus
Grinning Grave Virus
Induced Explosion
Infinite Dismissal
Interdimensional Matter Transporter
Judgment of Anubis
Krystal Avatar
Last Turn
Loop of Destruction
Magic Drain
Mind Crush
Mirror Force
Mirror Force Launcher
Ring of Destruction
Shadow Spell
Soul Transition
The Dragon's Bead
The Ultimate Creature of Destruction
Thunder Dragon Discharge
Thunder Dragons' Hundred Thunders
Tyrant Wing
Unification of the Cubic Lords
Union Scramble
Virus Cannon
Waking the Dragon
Widespread Ruin
Windstorm of Etaqua
`);

pack("Seto Kaiba Booster Pack", "extra", `
A-to-Z-Dragon Buster Cannon
ABC-Dragon Buster
Agave Dragon
Azure-Eyes Silver Dragon
Barox
Blue-Eyes Spirit Dragon
Blue-Eyes Twin Burst Dragon
Blue-Eyes Ultimate Dragon
Crimson Nova Trinity the Dark Cubic Lord
Dark Blade the Dragon Knight
Destruction Dragon
Doom Virus Dragon
Herald of Pure Light
Herald of the Arc Light
King Dragun
Mavelus
Mirror Force Dragon
Neo Blue-Eyes Ultimate Dragon
Rabid Horseman
Thunder Dragon Colossus
Thunder Dragon Titan
Thunder End Dragon
Twin-Headed Thunder Dragon
Tyrant Burst Dragon
VW-Tiger Catapult
VWXYZ-Dragon Catapult Cannon
XY-Dragon Cannon
XYZ-Dragon Cannon
XZ-Tank Cannon
YZ-Tank Dragon
`);

pack("Shark Booster Pack", "monster", `
7 Colored Fish
Abyss Warrior
Abyssal Kingshark
Airorca
Aqua Snake
Armed Sea Hunter
Atlantean Attack Squad
Atlantean Dragoons
Atlantean Heavy Infantry
Atlantean Marksman
Atlantean Pikeman
Aurora Wing
Battlin' Boxer Big Bandage
Battlin' Boxer Counterpunch
Battlin' Boxer Glassjaw
Battlin' Boxer Headgeared
Battlin' Boxer Rabbit Puncher
Battlin' Boxer Rib Gardna
Battlin' Boxer Shadow
Battlin' Boxer Sparrer
Battlin' Boxer Switchitter
Battlin' Boxer Veil
Beautunaful Princess
Big Jaws
Big Whale
Blaster, Dragon Ruler of Infernos
Blizzard Falcon
Blizzard Thunderbird
Blizzard Warrior
Bolt Penguin
Bonfire Colossus
Burner, Dragon Ruler of Sparks
Contact "C"
Cranium Fish
Crazy Fish
Cyber Shark
Deep Sea Diva
Deep Sweeper
Depth Shark
Dimension Jar
Double Fin Shark
Double Shark
Dragon Ice
Drill Barnacle
Eagle Shark
Evigishki Gustkraken
Evigishki Levianima
Evigishki Mind Augus
Evigishki Soul Ogre
Evigishki Tetrogre
Fiend's Hand
Fire Hand
Fishborg Archer
Fishborg Blaster
Fishborg Doctor
Fishborg Launcher
Fishborg Planter
Flyfang
Flying "C"
Flying Penguin
Friller Rabca
Gazer Shark
Gishki Abyss
Gishki Ariel
Gishki Avance
Gishki Beast
Gishki Chain
Gishki Diviner
Gishki Emilia
Gishki Marker
Gishki Mollusk
Gishki Natalia
Gishki Noellia
Gishki Psychelone
Gishki Reliever
Gishki Shadow
Gishki Vanity
Gishki Vision
Gishki Zielgigas
Gorgonic Cerberus
Gorgonic Gargoyle
Gorgonic Ghoul
Gorgonic Golem
Guard Penguin
Hammer Shark
Hydra Viper
Hyper-Ancient Shark Megalodon
Ice Hand
Imairuka
Jawsman
Kanikabuto
Kappa Avenger
Laughing Flower
Legendary Atlantean Tridon
Lekunga
Lightning, Dragon Ruler of Drafts
Lost Blue Breaker
Magic Hand
Master of the Flaming Dragonswords
Mech Bass
Mecha Sea Dragon Plesion
Mechaleon
Mermaid Archer
Mermaid Shark
Mermail Abyssbalaen
Mermail Abyssdine
Mermail Abyssgunde
Mermail Abysshilde
Mermail Abyssleed
Mermail Abysslinde
Mermail Abysslung
Mermail Abyssmander
Mermail Abyssmegalo
Mermail Abyssnerei
Mermail Abyssnose
Mermail Abyssocea
Mermail Abysspike
Mermail Abyssteus
Mermail Abyssturge
Metabo-Shark
Metal Fish
Monsturtle
Mystery Hand
Needle Sunfish
Neptabyss, the Atlantean Prince
Nightmare Penguin
Nimble Angler
Nimble Beaver
Nimble Manta
Nimble Sunfish
Nopenguin
Ocean's Keeper
Opticlops
Panther Shark
Penguin Knight
Penguin Soldier
Piercing Moray
Piranha Army
Poseidra, the Atlantean Dragon
Prominence Hand
Puny Penguin
Rage of the Deep Sea
Reactan, Dragon Ruler of Pebbles
Redox, Dragon Ruler of Boulders
Root Water
Royal Swamp Eel
Saber Shark
Sea King Dragon
Sea Lancer
Shark Cruiser
Shark Stickers
Sharkraken
Shocktopus
Silent Angler
Silent Wobby
Skreech
Skull Kraken
Skystarray
Slushy
Snow Dragon
Snowdust Dragon
Snowman Creator
Spear Shark
Spearfish Soldier
Spined Gillman
Starfish
Stream, Dragon Ruler of Droplets
Takriminos
Tao the Chanter
Tempest, Dragon Ruler of Storms
The Great Emperor Penguin
The Weather Painter Aurora
The Weather Painter Cloud
The Weather Painter Rain
The Weather Painter Snow
The Weather Painter Sun
The Weather Painter Thunder
Thousand-Eyes Jellyfish
Tidal, Dragon Ruler of Waterfalls
Tripod Fish
Turtle Raccoon
Two Thousand Needles
Uminotaurus
Water Element
Water Girl
White Dolphin
Wingtortoise
Xyz Remora
Xyz-Raypierce
`);

pack("Shark Booster Pack", "spell", `
Abyss-scale of Cetus
Abyss-scale of the Kraken
Abyss-scale of the Mizuchi
Advance Zone
After the Storm
Aqua Jet
Battlin' Boxing Spirits
Big Wave Small Wave
Call of the Atlanteans
Cold Feet
Contact with the Aquamirror
Cracking
Cursed Bill
Different Dimension Deepsea Trench
Falling Current
Final Gesture
Fish and Kicks
Fish and Swaps
Forbidden Arts of the Gishki
Gishki Aquamirror
Gishki Photomirror
Hydro Pressure Cannon
Infected Mail
Jewels of the Valiant
Mind Pollutant
Miracle Dig
Moray of Greed
Quick Booster
Rank-Up-Magic - The Seventh One
Salvage
Sargasso Lighthouse
Sargasso the D.D. Battlefield
Sea Lord's Amulet
Space Cyclone
Spell Wall
Storm
Summon Breaker
Surface
The Weather Cloudy Canvas
The Weather Rainy Canvas
The Weather Snowy Canvas
The Weather Sunny Canvas
Water Hazard
`);

pack("Shark Booster Pack", "trap", `
Abyss-scorn
Abyss-sphere
Abyss-squall
Aquamirror Cycle
Aquamirror Illusion
Aquamirror Meditation
Bubble Bringer
Damage Vaccine Omega MAX
Diamond Dust
Dice-nied
Eisbahn
Fish Depth Charge
Fish Rain
High Tide on Fire Island
Icy Crevasse
Jolt Counter
Last Counter
Oh F!sh!
Poseidon Wave
Rebound
Soul Strike
Splash Capture
The Weather Auroral Canvas
The Weather Thundery Canvas
Underworld Egg Clutch
Universal Adapter
Vain Betrayer
Xyz Dimension Splash
`);

pack("Shark Booster Pack", "extra", `
Abyss Dweller
Bahamut Shark
Battlin' Boxer Cheat Commissioner
Battlin' Boxer Lead Yoke
Black Ray Lancer
Cairngorgon, Antiluminescent Knight
Cat Shark
CXyz Barian Hope
Evigishki Merrowgeist
Full Armored Black Ray Lancer
Full Armored Crystalzero Lancer
Giant Soldier of Steel
Gorgonic Guardian
Ice Beast Zerofyne
Ice Princess Zereort
Leviair the Sea Dragon
Mermail Abyssgaios
Mermail Abysstrite
Number 105: Battlin' Boxer Star Cestus
Number 106: Giant Hand
Number 14: Greedy Sarameya
Number 17: Leviathan Dragon
Number 21: Frozen Lady Justice
Number 22: Zombiestein
Number 24: Dragulas the Vampiric Dragon
Number 28: Titanic Moth
Number 32: Shark Drake
Number 34: Terror-Byte
Number 35: Ravenous Tarantula
Number 37: Hope Woven Dragon Spider Shark
Number 45: Crumble Logos the Prophet of Demolition
Number 47: Nightmare Shark
Number 51: Finisher the Strong Arm
Number 59: Crooked Cook
Number 70: Malevolent Sin
Number 71: Rebarian Shark
Number 72: Shogi Rook
Number 73: Abyss Splash
Number 75: Bamboozling Gossip Shadow
Number 77: The Seven Sins
Number 78: Number Archive
Number 79: Battlin' Boxer Nova Kaiser
Number 84: Pain Gainer
Number 94: Crystalzero
Number C105: Battlin' Boxer Comet Cestus
Number C106: Giant Red Hand
Number C32: Shark Drake Veiss
Number C73: Abyss Supra Splash
Shark Caesar
Shark Fortress
Snowdust Giant
Submersible Carrier Aero Shark
The Weather Painter Rainbow
Unformed Void
`);

pack("Shay Booster Pack", "monster", `
Air Armor Ninja
Alich, Malebranche of the Burning Abyss
Aqua Armor Ninja
Armed Ninja
Barbar, Malebranche of the Burning Abyss
Bearblocker
Black Dragon Ninja
Blue Dragon Ninja
Cagna, Malebranche of the Burning Abyss
Calcab, Malebranche of the Burning Abyss
Chemicritter Carbo Crab
Chemicritter Hydron Hawk
Chemicritter Oxy Ox
Cir, Malebranche of the Burning Abyss
Constellar Acubens
Constellar Aldebaran
Constellar Algiedi
Constellar Alrescha
Constellar Antares
Constellar Kaus
Constellar Leonis
Constellar Pollux
Constellar Rasalhague
Constellar Sheratan
Constellar Siat
Constellar Sombre
Constellar Virgo
Constellar Zubeneschamali
Crimson Ninja
Digital Bug Centibit
Digital Bug Cocoondenser
Digital Bug LEDybug
Digital Bug Websolder
Draghig, Malebranche of the Burning Abyss
Earth Armor Ninja
Farfa, Malebranche of the Burning Abyss
Flame Armor Ninja
Flowerbot
Geargiaccelerator
Geargianchor
Geargiano
Geargiano Mk-II
Geargiano Mk-III
Geargiarmor
Geargiarsenal
Geargiattacker
Geargiauger
Goe Goe the Gallant Ninja
Graff, Malebranche of the Burning Abyss
Kunoichi
Lady Ninja Yae
Libic, Malebranche of the Burning Abyss
Lyrilusc - Cobalt Sparrow
Lyrilusc - Sapphire Swallow
Lyrilusc - Turquoise Warbler
Magical Musket Mastermind Zakiel
Magical Musketeer Calamity
Magical Musketeer Caspar
Magical Musketeer Doc
Magical Musketeer Kidbrave
Magical Musketeer Starfire
Magical Musketeer Wild
Malacoda, Netherlord of the Burning Abyss
Masked Ninja Ebisu
Ninja Grandmaster Hanzo
Ninja Grandmaster Sasuke
Poly-Chemicritter Dioxogre
Poly-Chemicritter Hydragon
Raidraptor - Avenge Vulture
Raidraptor - Booster Strix
Raidraptor - Fuzzy Lanius
Raidraptor - Last Strix
Raidraptor - Mimicry Lanius
Raidraptor - Napalm Dragonius
Raidraptor - Necro Vulture
Raidraptor - Pain Lanius
Raidraptor - Rudder Strix
Raidraptor - Sharp Lanius
Raidraptor - Singing Lanius
Raidraptor - Skull Eagle
Raidraptor - Tribute Lanius
Raidraptor - Wild Vulture
Red Dragon Ninja
Relinkuriboh
Rubic, Malebranche of the Burning Abyss
Satellarknight Alsahm
Satellarknight Altair
Satellarknight Betelgeuse
Satellarknight Capella
Satellarknight Deneb
Satellarknight Procyon
Satellarknight Rigel
Satellarknight Sirius
Satellarknight Unukalhai
Satellarknight Vega
Scarm, Malebranche of the Burning Abyss
Senior Silver Ninja
Sky Striker Ace - Raye
Strike Ninja
Super Quantal Fairy Alphan
Super Quantum Blue Layer
Super Quantum Green Layer
Super Quantum Red Layer
Sylvan Bladefender
Sylvan Cherubsprout
Sylvan Flowerknight
Sylvan Guardioak
Sylvan Hermitree
Sylvan Komushroomo
Sylvan Lotuswain
Sylvan Marshalleaf
Sylvan Mikorange
Sylvan Peaskeeper
Sylvan Princessprout
Sylvan Sagequoia
Sylvan Snapdrassinagon
The Phantom Knights of Ancient Cloak
The Phantom Knights of Cloven Helm
The Phantom Knights of Fragile Armor
The Phantom Knights of Ragged Gloves
The Phantom Knights of Silent Boots
Traptrix Atrax
Traptrix Dionaea
Traptrix Mantis
Traptrix Myrmeleo
Traptrix Nepenthes
Twilight Ninja Getsuga, the Shogun
Twilight Ninja Jogen
Twilight Ninja Kagen
Twilight Ninja Nichirin, the Chunin
Twilight Ninja Shingetsu
Upstart Golden Ninja
White Dragon Ninja
White Ninja
Zoodiac Bunnyblast
Zoodiac Kataroost
Zoodiac Ramram
Zoodiac Ratpier
Zoodiac Thoroughblade
Zoodiac Whiptail
`);

pack("Shay Booster Pack", "spell", `
Armor Ninjitsu Art of Alchemy
Bug Matrix
Bug Signal
Chain Summon
Column Switch
Constellar Belt
Constellar Star Chart
Constellar Star Cradle
Constellar Tempest
Constellar Twinkle
Fuhma Shuriken
Geargia Change
Good & Evil in the Burning Abyss
Hexatellarknight
Magical Musket - Cross-Domination
Magical Musket - Steady Hands
Mount Sylvania
Ninjitsu Art Notebook
Phantom Knights' Spear
Quarantine
Raidraptor - Call
Rank-Up-Magic Doom Double Force
Rank-Up-Magic Raid Force
Rank-Up-Magic Raptor's Force
Rank-Up-Magic Revolution Force
Rank-Up-Magic Skip Force
Rank-Up-Magic Soul Shave Force
Raptor's Ultimate Mace
Satellarknight Skybridge
Sky Striker Airspace - Area Zero
Sky Striker Maneuver - Afterburners!
Sky Striker Maneuver - Jamming Waves!
Sky Striker Maneuver - Vector Blast
Sky Striker Mecha - Eagle Booster
Sky Striker Mecha - Hornet Drones
Sky Striker Mecha - Shark Cannon
Sky Striker Mecha - Widow Anchor
Sky Striker Mecha Modules - Multirole
Sky Striker Mecharmory - Hercules Base
Sky Striker Mobilize - Engage!
Stellarknight Alpha
Super Quantal Alphan Spike
Super Quantal Mech Ship Magnacarrier
Sylvan Charity
Tellarknight Genesis
The Phantom Knights' Rank-Up-Magic Launch
The Terminus of the Burning Abyss
Zodiac Sign
Zoodiac Barrage
`);

pack("Shay Booster Pack", "trap", `
Acid Trap Hole
Adhesion Trap Hole
Armor Ninjitsu Art of Freezing
Armor Ninjitsu Art of Rust Mist
Bottomless Trap Hole
Break Off Trap Hole
Bug Emergency
Burnout
Chaos Trap Hole
Constellar Meteor
D.D. Trap Hole
Darklight
Deep Dark Trap Hole
Double Trap Hole
Fire Lake of the Burning Abyss
Floodgate Trap Hole
Geargiagear
Giant Trap Hole
Magical Musket - Dancing Needle
Magical Musket - Desperado
Magical Musket - Fiendish Deal
Magical Musket - Last Stand
Network Trap Hole
Ninjitsu Art of Decoy
Ninjitsu Art of Duplication
Ninjitsu Art of Shadow Sealing
Ninjitsu Art of Super-Transformation
Ninjitsu Art of Transformation
Paleozoic Canadia
Paleozoic Dinomischus
Paleozoic Eldonia
Paleozoic Hallucigenia
Paleozoic Leanchoilia
Paleozoic Marrella
Paleozoic Olenoides
Paleozoic Pikaia
Phantom Knights' Fog Blade
Phantom Knights' Sword
Phantom Knights' Wing
Raidraptor - Return
Raidraptor Replica
Raptor's Gust
Stellarnova Alpha
Stellarnova Wave
Super Quantal Mech Sword - Magnaslayer
Sylvan Blessing
Sylvan Waterslide
The Paths of Destiny
The Phantom Knights of Dark Gauntlets
The Phantom Knights of Lost Vambrace
The Phantom Knights of Mist Claws
The Phantom Knights of Shade Brigandine
The Phantom Knights of Shadow Veil
The Phantom Knights of Tomb Shield
The Phantom Knights of Wrong Magnetring
The Traveler and the Burning Abyss
Time-Space Trap Hole
Transmission Gear
Trap Hole
Trap Hole of Spikes
Trap Trick
Traptrix Trap Hole Nightmare
Treacherous Trap Hole
Void Trap Hole
Zoodiac Combo
Zoodiac Gathering
`);

pack("Shay Booster Pack", "extra", `
Alsei, the Sylvan High Protector
Beatrice, Lady of the Eternal
Blade Armor Ninja
Constellar Hyades
Constellar Omega
Constellar Pleiades
Constellar Praesepe
Constellar Ptolemy M7
Dante, Pilgrim of the Burning Abyss
Dante, Traveler of the Burning Abyss
Dark Rebellion Xyz Dragon
Dark Requiem Xyz Dragon
Darktellarknight Batlamyus
Digital Bug Corebage
Digital Bug Rhinosebus
Digital Bug Scaradiator
Gear Gigant X
Geargiagear Gigant XG
Lyrilusc - Assembled Nightingale
Lyrilusc - Independent Nightingale
Lyrilusc - Recital Starling
Number 12: Crimson Shadow Armor Ninja
Orea, the Sylvan High Arbiter
Paleozoic Anomalocaris
Paleozoic Opabinia
Raidraptor - Blade Burner Falcon
Raidraptor - Blaze Falcon
Raidraptor - Fiend Eagle
Raidraptor - Final Fortress Falcon
Raidraptor - Force Strix
Raidraptor - Revolution Falcon
Raidraptor - Satellite Cannon Falcon
Raidraptor - Stranger Falcon
Raidraptor - Ultimate Falcon
Sky Striker Ace - Hayate
Sky Striker Ace - Kagari
Sky Striker Ace - Shizuku
Stellarknight Constellar Diamond
Stellarknight Delteros
Stellarknight Triverr
Super Quantal Mech Beast Aeroboros
Super Quantal Mech Beast Grampulse
Super Quantal Mech Beast Magnaliger
Super Quantal Mech King Great Magnus
Sylvan Princessprite
Tellarknight Ptolemaeus
The Phantom Knights of Break Sword
The Phantom Knights of Cursed Javelin
The Phantom Knights of Rusty Bardiche
Traptrix Rafflesia
Virgil, Rock Star of the Burning Abyss
Vola-Chemicritter Methydraco
Zoodiac Boarbow
Zoodiac Broadbull
Zoodiac Chakanine
Zoodiac Drident
Zoodiac Hammerkong
Zoodiac Tigermortar
Castel, the Skyblaster Musketeer
`);

pack("Soulburner Booster Pack", "monster", `
Abyss Actor - Twinkle Little Star
All-Eyes Phantom Dragon
Alviss of the Nordic Alfar
Angraecum Umbrella
Battlewasp - Arbalest the Rapidfire
Battlewasp - Dart the Hunter
Battlewasp - Pin the Bullseye
Battlewasp - Sting the Poison
Battlewasp - Twinbow the Attacker
Bonze Alone
Cataclysmic Cryonic Coldo
Cataclysmic Scorching Sunburner
Chronomaly Tuspa Rocket
Cyber Angel Izana
Cyber Dragon Nachster
Cyber Egg Angel
D/D/D Destiny King Zero Laplace
D/D/D Supersight King Zero Maxwell
Daruma Dropper
Destiny HERO - Drawhand
Dinowrestler Coelasilat
Dinowrestler Eskrimamenchi
Dinowrestler Martial Ampelo
Dinowrestler Martial Anga
Dinowrestler Martial Ankylo
Dinowrestler Rambrachio
Dinowrestler Valeonyx
DMZ Dragon
Dodododwarf Gogogoglove
Elemental HERO Liquid Soldier
Evil HERO Adusted Gold
Evil HERO Sinister Necrom
Fire Opal Head
Fluffal Angel
Flying Pegasus Railroad Stampede
Frightfur Meister
Gagaga Head
Galactic Spiral Dragon
Gimmick Puppet Bisque Doll
Gimmick Puppet Terror Baby
Gizmek Yata, the Gleaming Vanguard
Gladiator Beast Attorix
Gladiator Beast Sagittarii
Gladiator Beast Vespasius
Loud Cloud the Storm Serpent
Lunalight Emerald Bird
Lunalight Yellow Marten
Mayosenju Hitot
Nebula Dragon
Neo Flamvell Lady
Neo Space Connector
Odd-Eyes Advance Dragon
Odd-Eyes Phantasma Dragon
Odd-Eyes Wizard Dragon
Performapal Card Gardna
Performapal Celestial Magician
Performapal Clay Breaker
Performapal Kuribohble
Performapal Smile Sorcerer
Photon Advancer
Predaplant Heliamphorhynchus
Predaplant Spider Orchid
Primineral Kongreat
Prometeor, the Burning Star
Psychic Tracker
Psychic Wheeleder
Rain Bozu
Red Blossoms from Underroot
Reptilianne Lamia
Salamangreat Beat Bison
Salamangreat Coyote
Salamangreat Fennec
Salamangreat Fowl
Salamangreat Foxer
Salamangreat Gazelle
Salamangreat Mole
Salamangreat Parro
Salamangreat Raccoon
Salamangreat Spinny
Salamangreat Wolvie
Speedroid Hexasaucer
Speedroid Marble Machine
Starliege Seyfert
Super Express Bullet Train
Super Heavy Samurai Wagon
Utopic Onomatopoeia
Vision HERO Faris
Vision HERO Gravito
Vision HERO Increase
Vision HERO Minimum Ray
Vision HERO Multiply Guy
Vision HERO Poisoner
Xyz Slidolphin
Yosenju Izna
Yosenju Sabu
Zubababancho Gagagacoat
`);

pack("Soulburner Booster Pack", "spell", `
Action Magic - Double Banking
Action Magic - Full Turn
Cloudian Aerosol
Condolence Puppet
Contact Gate
Double Hero Attack
Evil Mind
Favorite Hero
Fury of Fire
Fusion Destiny
Fusion of Fire
Future Drive
Generation Next
Gladiator Beast United
Gladiator Beast's Comeback
Gladiator Rejection
Gouki Cage Match
Incarnated Machine Angel
Lunalight Fusion
Magnificent Machine Angel
Memories of Hope
Merciful Machine Angel
Neos Fusion
Onomatopickup
Pendulum Halt
Perform Puppet
Performapal Popperup
Pinpoint Landing
Predapractice
Predaprime Fusion
Psychic Fervor
Revival Swarm
Rising Fire
Salamangreat Burning Shell
Salamangreat Circle
Salamangreat Claw
Salamangreat Recureance
Salamangreat Transcendence
Shining Draw
Smile Action
Soul Pendulum
Speedlift
Summoning Swarm
Supreme King's Castle
Tyrant Dino Fusion
Urgent Schedule
Vision Fusion
Vision Release
Yosenju Oroshi Channeling
Yosenju Wind Worship
`);

pack("Soulburner Booster Pack", "trap", `
Apparition
Barrage Blast
Battlewasp - Nest
D - Tactics
Gladiator Beast Charge
Gladiator Naumachia
Kingyo Sukui
Lunalight Serenade Dance
Magistery Alchemist
NEXT
Pendulum Dimension
Predaplanning
Puppet Parade
Resurgam Xyz
Salamangreat Rage
Salamangreat Roar
Smile Potion
Tachyon Spiral Galaxy
Yosenju's Sword Sting
`);

pack("Soulburner Booster Pack", "extra", `
Abyss Actor - Hyper Director
Battlewasp - Azusa the Ghost Bow
Battlewasp - Ballista the Armageddon
Battlewasp - Halberd the Charge
Battlewasp - Hama the Conquering Bow
Clear Wing Fast Dragon
D/D/D Abyss King Gilgamesh
Dangerous Frightfur Nightmary
Dark Anthelion Dragon
Destiny HERO - Dominance
Dinowrestler Chimera T Wrextle
Dinowrestler Giga Spinosavate
Dinowrestler Terra Parkourio
Elemental HERO Brave Neos
Elemental HERO Cosmo Neos
Elemental HERO Grandmerge
Elemental HERO Sunrise
Evil HERO Malicious Bane
Gagagaga Magician
Galaxy Satellite Dragon
Gallant Granite
Gimmick Puppet Chimera Doll
Gimmick Puppet Gigantes Doll
Gladiator Beast Domitianus
Gouki Destroy Ogre
Gouki Jet Ogre
Gouki The Solid Ogre
Hi-Speedroid Kitedrake
Hi-Speedroid Rubber Band Shooter
Hyper Psychic Riser
Kikinagashi Fucho
Lunalight Sabre Dancer
Magician of Hope
Mecha Phantom Beast Auroradon
Number 26: Spaceway Octobypass
Number 29: Mannequin Cat
Number 39: Utopia Double
Number 5: Doom Chimera Dragon
Number 60: Dugares the Timeless
Number 76: Harmonizer Gradielle
Number 93: Utopia Kaiser
Number 97: Draglubion
Number F0: Utopic Future Slash
Number XX: Utopic Dark Infinity
Odd-Eyes Wing Dragon
Performapal Odd-Eyes Metal Claw
Predaplant Triphyoverutum
Predaplant Verte Anaconda
Raidraptor - Arsenal Falcon
Raidraptor - Revolution Falcon - Air Raid
Raidraptor - Wise Strix
Reptilianne Echidna
Salamangreat Almiraj
Salamangreat Balelynx
Salamangreat Miragestallio
Salamangreat Pyro Phoenix
Salamangreat Sunlight Wolf
Salamangreat Violet Chimera
Starving Venemy Lethal Dose Dragon
Superdreadnought Rail Cannon Juggernaut Liebe
Superheavy Samurai Swordmaster Musashi
Test Panther
Xtra HERO Cross Crusader
Gouki The Blade Ogre
Xtra HERO Infernal Devicer
`);

pack("Tetsu Trudge Booster Pack", "monster", `
Adhesive Explosive
Alien Ammonite
Alien Dog
Alien Grey
Alien Hunter
Alien Hypno
Alien Infiltrator
Alien Kid
Alien Mars
Alien Mother
Alien Overlord
Alien Psychic
Alien Shocktrooper
Alien Skull
Alien Telepath
Alien Warrior
Assault Dog
Blast Asmodian
Blizzed, Defender of the Ice Barrier
Blocker
Brain Crusher
Brain Golem
Caravan of the Ice Barrier
Chain Dog
Chamberlain of the Six Samurai
Charming Resort Staff
Combo Fighter
Combo Master
Cosmic Horror Gangi'el
Cryomancer of the Ice Barrier
Dai-sojo of the Ice Barrier
Dance Princess of the Ice Barrier
Dark Tinker
Dark Voltanis
Darknight Parshath
Defender of the Ice Barrier
Dewdark of the Ice Barrier
Diskblade Rider
Doomkaiser Dragon/Assault Mode
Dragonic Knight
Elder of the Six Samurai
Enishi, Shien's Chancellor
F.A. Auto Navigator
F.A. Dark Dragster
F.A. Sonic Meister
F.A. Turbo Charger
F.A. Whip Crosser
Fantastic Striborg
Flying Saucer Muusik'i
General Gantala of the Ice Barrier
General Grunard of the Ice Barrier
General Raiho of the Ice Barrier
Geomancer of the Ice Barrier
Gonogo
Grandmaster of the Six Samurai
Grappler Angler
Great Shogun Shien
Guard Dog
Hand of the Six Samurai
Handcuffs Dragon
Interplanetary Invader "A"
Iris, the Earth Mother
Iron Chain Blaster
Iron Chain Coil
Iron Chain Repairman
Iron Chain Snake
Jutte Fighter
Kagemusha of the Six Samurai
Karakuri Barrel mdl 96 "Shinkuro"
Karakuri Bushi mdl 6318 "Muzanichiha"
Karakuri Komachi mdl 224 "Ninishi"
Karakuri Merchant mdl 177 "Inashichi"
Karakuri Muso mdl 818 "Haipa"
Karakuri Ninja mdl 339 "Sazank"
Karakuri Ninja mdl 7749 "Nanashick"
Karakuri Ninja mdl 919 "Kuick"
Karakuri Soldier mdl 236 "Nisamu"
Karakuri Spider
Karakuri Strategist mdl 248 "Nishipachi"
Karakuri Watchdog mdl 313 "Saizan"
Legendary Six Samurai - Enishi
Legendary Six Samurai - Kageki
Legendary Six Samurai - Kizan
Legendary Six Samurai - Mizuho
Legendary Six Samurai - Shinai
Lightning Punisher
Magicat
Majioshaleon
Majiosheldon
Man Beast of Ares
Medium of the Ice Barrier
Metabo Globster
Minomushi Warrior
Night's End Sorcerer
Oshaleon
Pain Painter
Patrol Robo
Phantom Dragon
Pilgrim of the Ice Barrier
Plaguespreader Zombie
Prior of the Ice Barrier
Pursuit Chaser
Quick-Span Knight
Rai-Jin
Rai-Mei
Rampaging Rhynos
Reese the Ice Mistress
Royal Knight
Royal Knight of the Ice Barrier
Sacred Spirit of the Ice Barrier
Samurai of the Ice Barrier
Samurai Sword Baron
Search Striker
Secret Guards of the Ice Barrier
Secret Six Samurai - Doji
Secret Six Samurai - Fuma
Secret Six Samurai - Genba
Secret Six Samurai - Hatsume
Secret Six Samurai - Kizaru
Sergeant Electro
Shien's Advisor
Shien's Daredevil
Shien's Footsoldier
Shien's Squire
Shock Troops of the Ice Barrier
Sonic Jammer
Spellbreaker of the Ice Barrier
Spike Seadra
Spirit of the Six Samurai
SPYGAL Misty
SPYRAL GEAR - Drone
SPYRAL GEAR - Last Resort
SPYRAL Master Plan
SPYRAL Quik-Fix
SPYRAL Sleeper
SPYRAL Super Agent
SPYRAL Tough
Storm Shooter
Strategist of the Ice Barrier
Stygian Security
Stygian Street Patrol
Synchro Soldier
Tenkabito Shien
Testudo erat Numen
The Immortal Bushi
The Six Samurai - Irou
The Six Samurai - Kamon
The Six Samurai - Nisashi
The Six Samurai - Yaichi
The Six Samurai - Yariza
The Six Samurai - Zanji
Torapart
Tualatin
U.A. Blockbacker
U.A. Dreadnought Dunker
U.A. Goalkeeper
U.A. Midfielder
U.A. Mighty Slugger
U.A. Perfect Ace
U.A. Playmaker
U.A. Rival Rebounder
Uni-Zombie
Ushi Oni
Vengeful Shinobi
Vice Berserker
Warlock of the Ice Barrier
Whirlwind Weasel
Electromagnetic Bagworm
F.A. Hang On Mach
Gate Blocker
Numbing Grub in the Ice Barrier
`);

pack("Tetsu Trudge Booster Pack", "spell", `
"A" Cell Breeding Device
"A" Cell Incubator
"A" Cell Recombination Device
"A" Cell Scatter Burst
Asceticism of the Six Samurai
Chain Strike
Code A Ancient Ruins
Corruption Cell "A"
Counter Cleaner
Cunning of the Six Samurai
Deck Lockdown
Defense Zone
Degenerate Circuit
Demise of the Land
F.A. Circuit Grand Prix
F.A. City Grand Prix
F.A. Downforce
F.A. Off-Road Grand Prix
F.A. Pit Stop
F.A. Test Run
F.A. Winners
Flash of the Forbidden Spell
Gateway of the Six
Golden Gearbox
Karakuri Anatomy
Karakuri Cash Cache
Karakuri Gold Dust
Karakuri Showdown Castle
Legendary Ebon Steed
Level Tuning
Linear Accelerator Cannon
Magic Triangle of the Ice Barrier
Medallion of the Ice Barrier
Miraculous Rebirth
Mirror of the Ice Barrier
Mysterious Triangle
Mystical Wind Typhoon
Otherworld - The "A" Zone
Paralyzing Chain
Pestilence
Pride of the Weak
Runaway Karakuri
Secret Skills of the Six Samurai
Senet Switch
Shien's Castle of Mist
Shien's Dojo
Shien's Smoke Signal
Shien's Spy
Six Samurai United
Six Strike - Triple Impact
Spell Calling
SPYRAL GEAR - Big Red
SPYRAL GEAR - Fully Armed
SPYRAL MISSION - Assault
SPYRAL Resort
Temple of the Six
U.A. Powered Jersey
U.A. Signing Deal
U.A. Stadium
U.A. Turnover Tactics
`);

pack("Tetsu Trudge Booster Pack", "trap", `
Accumulated Fortune
Alien Brain
Backs to the Wall
Brainwashing Beam
Breakthrough!
Broken Blocker
Chain Burst
Chain Detonation
Chain Healing
Crop Circles
Destruction Jammer
Detonator Circle "A"
Dimensional Inversion
Double-Edged Sword Technique
F.A. Dead Heat
F.A. Overheat
Fake Trap
Forced Back
Interdimensional Warp
Karakuri Cash Shed
Karakuri Klock
Karakuri Trick House
Mass Hypnosis
Musakani Magatama
No Entry!!
Orbital Bombardment
Planet Pollutant Virus
Regretful Rebirth
Remove Brainwashing
Return of the Six Samurai
Royal Writ of Taxation
Sanguine Swamp
Security Orb
Shien's Scheme
Six Strike - Thunder Blast
Six Style - Dual Wield
Space Dragster
SPYRAL GEAR - Utility Wire
SPYRAL MISSION - Recapture
SPYRAL MISSION - Rescue
Straight Flush
Stygian Dirge
Swift Samurai Storm!
Swiftstrike Armor
The Six Shinobi
Trojan Blast
U.A. Penalty Box
Wiretap
Blasting Fuse
Cell Explosion Virus
`);

pack("Tetsu Trudge Booster Pack", "extra", `
Archfiend Zombie-Skull
Avenging Knight Parshath
Brionac, Dragon of the Ice Barrier
Cosmic Fortress Gol'gar
Crimson Blader
Dark Diviner
Dewloren, Tiger King of the Ice Barrier
Doomkaiser Dragon
Driven Daredevil
F.A. Dawn Dragster
F.A. Motorhome Transport
Frozen Fitzgerald
Giganticastle
Goyo Chaser
Goyo Defender
Goyo Emperor
Goyo Guardian
Goyo King
Goyo Predator
Gungnir, Dragon of the Ice Barrier
Iron Chain Dragon
Karakuri Shogun mdl 00 "Burei"
Karakuri Steel Shogun mdl 00X "Bureido"
Legendary Six Samurai - Shi En
Revived King Ha Des
Secret Six Samurai - Rihan
Seven Swords Warrior
Shadow of the Six Samurai - Shien
SPYRAL Double Helix
Stygian Sergeants
Trishula, Dragon of the Ice Barrier
Vermillion Dragon Mech
Cloudcastle
`);

pack("Varis Booster Pack", "monster", `
Absorouter Dragon
Aloof Lupine
Altergeist Fifinellag
Aromage Laurel
Aromage Marjoram
Ascator, Dawnwalker
Assault Sentinel
Avida, Rebuilder of Worlds
Battle Survivor
Bayonater, the Baneful Barrel
Cataclysmic Crusted Calcifida
Catche Eve L2
Chobham Armor Dragon
Crealtar, the Impcantation Originator
Cupid Dunk
Cupid Serve
Cyberse Synchron
Dark Rose Fairy
Deus X-Krawler
Earthbound Greater Linewalker
Evoltile Megachirella
Exploderokket Dragon
Fantastical Dragon Phantazmay
Filo, Messenger Fur Hire
Fortune Fairy Ann
Fortune Fairy Chee
Fortune Fairy En
Fortune Fairy Hikari
Fortune Fairy Hu
Fortune Fairy Swee
Fortune Lady Past
Ghostrick Fairy
Gizmek Kaku, the Supreme Shining Sky Stag
Guardragon Andrake
Guardragon Garmides
Guardragon Justicia
Guardragon Promineses
Hop Ear Squadron
Ibicella Lutea
Impcantation Chalislime
Jack-o-Bolan
Junk Converter
Karakuri Bonze mdl 9763 "Kunamzan"
Karakuri Gama mdl 4624 "Shirokunishi"
Knightmare Incarnation Idlee
Lappis Dragon
Lefty Driver
Legendary Secret of the Six Samurai
Madolche Petingcessoeur
Magicalibra
Morgan, the Enchantress of Avalon
Noble Knight Custennin
Noble Knight Iyvanne
Noble Knight Pellinore
Obsessive Uvualoop
Orcust Knightmare
Prank-Kids Rocksies
Psi-Reflector
Red Rose Dragon
Righty Driver
Rokket Recharger
Rokket Synchron
Rokket Tracer
Satellite Synchron
Shinobi Necro
Shiny Black "C" Squadder
Shiranui Spectralsword Shade
Shiranui Squire
Shiranui Swordmaster
Silverrokket Dragon
Sky Striker Ace - Roze
Speedburst Dragon
Spirit Sculptor
Squeaknight
Star Staring Starling
Subterror Guru
Supay, Duskwalker
Super Anti-Kaiju War Machine Mecha-Thunder-King
Super Quantum White Layer
T.G. Booster Raptor
T.G. Drill Fish
T.G. Gear Zombie
T.G. Halberd Cannon/Assault Mode
T.G. Metal Skeleton
T.G. Screw Serpent
T.G. Tank Grub
Tlakalel, His Malevolent Majesty
Voltester
White Rose Dragon
World Legacy - "World Ark"
World Legacy - "World Key"
World Legacy Guardragon Mardark
Yuki-Musume, the Ice Mayakashi
`);

pack("Varis Booster Pack", "spell", `
Aroma Gardening
Assault Mode Zero
Borrel Supplier
Card of Fate
Charged-Up Heraldry
Crusadia Testament
Earthbound Geoglyph
Fortune Lady Calling
Fortune Vision
Frozen Rose
Ghost Meets Girl - A Mayakashi's Manuscript
Ghost Meets Girl - A Shiranui's Story
Guardragon Reincarnation
Guardragon Shield
Heritage of the Chalice
Impcantation Inception
Impcantation Thanatosis
Karakuri Gama Oil
Link Back
Link Party
Lucky Loan
Mayakashi Winter
Miracle Stone
Mordschlag
Noble Arms - Clarent
Packet Swap
Rapid Trigger
Rose Bell of Revelation
Shiranui Style Solemnity
Sky Striker Maneuver - Scissors Cross
Super Quantal Alphancall Appeal
Synchro Chase
Synchro Transcend
The World Legacy
Unacceptable Result
Uni-Song Tuning
Wattrain
World Legacy Guardragon
World Legacy Monstrosity
`);

pack("Varis Booster Pack", "trap", `
Altergeist Haunted Rock
Assault Reboot
Blessed Winds
Blooming of the Darkest Rose
Bye Bye Damage
Enma's Judgment
Execute Protocols
Fortune Lady Rewind
Guardragon Cataclysm
Guardragon Corewakening
Karakuri Cash Inn
Magical Musket - Crooked Crown
Matching Outfits
Orcust Crescendo
Orcustrated Release
Saryuja's Shackles
Scrap-Iron Signal
Shiranui Style Success
Sonic Stun
Stardust Mirage
Stardust Wish
Subterror Succession
Super Quantal Union - Magnaformation
Tactical Exchanger
The Weather Rainbowed Canvas
Ultimate Earthbound Immortal
Until Noble Arms are Needed Once Again
World Legacy Bestowal
World Legacy Cliffhanger
World Legacy Collapse
World Reassembly
Zero-Day Blaster
`);

pack("Varis Booster Pack", "extra", `
Alien Shocktrooper M-Frame
Altergeist Dragvirion
Amphibious Swarmship Amblowhale
Aromaseraphy Jasmine
Aromaseraphy Sweet Marjoram
Artifact Dagda
Avendread Savior
Battle Shogun of the Six Samurai
Booster Dragon
Borreload eXcharge Dragon
Borreload Furious Dragon
Borreload Savage Dragon
Brotherhood of the Fire Fist - Eagle
Bujinki Ahashima
Cherubini, Ebon Angel of the Burning Abyss
Crossrose Dragon
Crystron Halqifibrax
Dillingerous Dragon
Dingirsu, the Orcust of the Evening Star
Double Headed Anger Knuckle
Dragunity Knight - Romulus
F.A. Shining Star GT
Fortune Lady Every
Garden Rose Maiden
Guardragon Agarpain
Guardragon Elpy
Guardragon Pisty
Hieratic Seal of the Heavenly Spheres
Ib the World Chalice Justiciar
Judgment, the Dragon of Heaven
Karakuri Super Shogun mdl 00N "Bureibu"
Lib the World Key Blademaster
Madolche Teacher Glassouffle
Magical Musketeer Max
Mekk-Knight Crusadia Avramax
Muddy Mudragon
Neo Super Quantal Mech King Blaster Magna
Overburst Dragon
Phantasm Emperor Trilojig
PSY-Framelord Lambda
Puzzlomino, the Drop-n-Deleter
Quadborrel Dragon
Red Rising Dragon
Sacred Noble Knight of King Custennin
Satellite Warrior
Scrap Wyvern
Seraphim Papillion
Shiranui Skillsaga Supremacy
Shiranui Squiresaga
Shiranui Swordsaga
Shooting Riser Dragon
Signal Warrior
Sky Striker Ace - Kaina
Sky Striker Ace - Zeke
Striker Dragon
Super Quantal Mech Beast Lusterrex
T.G. Star Guardian
T.G. Trident Launcher
Timelord Progenitor Vorpgate
Topologic Zeroboros
Trishula, the Dragon of Icy Imprisonment
World Chalice Guardragon Almarduke
World Gears of Theurlogical Demiurgy
Yuki-Onna, the Absolute Zero Mayakashi
Crowley, the First Propheseer
`);

pack("Yugi Booster Pack", "monster", `
A Man with Wdjat
Alchemist of Black Spells
Alpha The Electromagnet Warrior
Alpha The Magnet Warrior
Andro Sphinx
Apple Magician Girl
Apprentice Illusion Magician
Apprentice Magician
Archfiend of Gilfer
Arisen Gaia the Fierce Knight
Armor Exe
Beaver Warrior
Beginning Knight
Berfomet
Berry Magician Girl
Berserkion the Electromagna Warrior
Beta The Electromagnet Warrior
Big Shield Gardna
Black Dragon Collapserpent
Black Luster Soldier
Black Luster Soldier - Envoy of the Beginning
Black Luster Soldier - Envoy of the Evening Twilight
Black Luster Soldier - Sacred Soldier
Black Luster Soldier - Super Soldier
Blast Magician
Boot-Up Soldier - Dread Dynamo
Breaker the Magical Warrior
Buster Blader
Buster Blader, the Destruction Swordmaster
Buster Whelp of the Destruction Swordsman
Catapult Turtle
Celtic Guard of Noble Arms
Celtic Guardian
Chaos Command Magician
Chaos Dragon Levianeer
Chaos Emperor Dragon - Envoy of the End
Chaos Sorcerer
Charging Gaia the Fierce Knight
Chocolate Magician Girl
Clear Kuriboh
Criosphinx
Crusader of Endymion
Curse of Dragon
Dark Eradicator Warlock
Dark Magician
Dark Magician Girl
Dark Magician Knight
Dark Magician of Chaos
Dark Red Enchanter
Dark Sage
Dark Valkyria
Defender, the Magical Knight
Delta The Magnet Warrior
Disenchanter
Dissolverock
Dragon Buster Destruction Sword
Dunames Dark Witch
Electromagnetic Turtle
Endymion, the Master Magician
Envoy of Chaos
Evening Twilight Knight
Feral Imp
Fire Princess
Fire Sorcerer
Gaia, the Mid-Knight Sun
Gaia, the Polar Knight
Gamma The Electromagnet Warrior
Gandora the Dragon of Destruction
Gandora-X the Dragon of Demolition
Gazelle the King of Mythical Beasts
Giant Soldier of Stone
Gil Garth
Gold Gadget
Green Gadget
Griffore
Guardian Sphinx
Hannibal Necromancer
Hieracosphinx
Horn Imp
Jack's Knight
King of the Skull Servants
King's Knight
Kiwi Magician Girl
Koumori Dragon
Kuribandit
Kuriboh
Kuribohrn
Kycoo the Ghost Destroyer
Legendary Knight Critias
Legendary Knight Hermos
Legendary Knight Timaeus
Lemon Magician Girl
Lord Gaia the Fierce Knight
Luster Dragon
Magical Exemplar
Magical Marionette
Magical Plant Mandragola
Magician of Black Chaos
Magician of Dark Illusion
Magician of Faith
Magician's Robe
Magician's Rod
Magician's Valkyria
Maiden of Macabre
Mammoth Graveyard
Marshmacaron
Marshmallon
Mirage Knight
Mystical Elf
Mythical Beast Cerberus
Old Vindictive Magician
Pharaoh's Servant
Pharaonic Protector
Queen's Knight
Rapid-Fire Magician
Red Gadget
Robot Buster Destruction Sword
Royal Magical Library
Sentry Soldier of Stone
Shining Friendship
Silent Magician
Silent Magician LV4
Silent Magician LV8
Silent Paladin
Silent Swordsman
Silent Swordsman LV3
Silent Swordsman LV5
Silent Swordsman LV7
Silver Fang
Silver Gadget
Skilled Blue Magician
Skilled Dark Magician
Skilled White Magician
Skull Dog Marron
Skull Servant
Skull Stalker
Slifer the Sky Dragon
Snakeyashi
Sorcerer of Dark Magic
Sphinx Teleia
Spirit of the Pharaoh
Summoned Skull
Super Soldier Soul
Swift Gaia the Fierce Knight
The Lady in Wight
The Legendary Exodia Incarnate
The Tricky
Theinen the Great Sphinx
Torike
Toy Magician
Valkyrion the Magna Warrior
Van'Dalgyon the Dark Dragon Lord
Watapon
Weather Report
White Dragon Wyverburster
Wightmare
Wightprince
Wightprincess
Winged Dragon, Guardian of the Fortress #1
Witch Doctor of Chaos
Wizard Buster Destruction Sword
Yellow Gadget
Beta The Magnet Warrior
Exxod, Master of The Guard
Gaia The Fierce Knight
Gamma the Magnet Warrior
`);

pack("Yugi Booster Pack", "spell", `
Arcane Barrier
Array of Revealing Light
Attack the Moon!
Beast Magic Attack
Black Luster Ritual
Black Magic Ritual
Burning Land
Card Destruction
Chaos Scepter Blast
Chaos Zone
Chosen One
Dark Burning Attack
Dark Burning Magic
Dark Magic Attack
Dark Magic Curtain
Dark Magic Expanded
Dark Magic Inheritance
Dark Magic Veil
Dark Magical Circle
Destruction Swordsman Fusion
Detonate
Diffusion Wave-Motion
Dimensionhole
Double Snare
Emblem of Dragon Destroyer
Fiend's Sanctuary
Gateway to Chaos
Gold Sarcophagus
Heart of the Underdog
Heavy Storm
Horn of the Unicorn
Illusion Magic
Karma of the Destruction Swordsman
Knight's Title
Legend of Heart
Mage Power
Magic Formula
Magic Reflector
Magical Blast
Magical Citadel of Endymion
Magical Contract Door
Magical Dimension
Magicians Unite
Magnet Reverse
Magnetic Field
Makiu, the Magical Mist
Marshmallon Glasses
Mega Ton Magical Cannon
Monster Reborn
Monster Reincarnation
Multiply
Mystic Box
Mystical Space Typhoon
Mythical Institution
Primal Seed
Pyramid Energy
Sage's Stone
Secret Sanctuary of the Spellcasters
Secret Village of the Spellcasters
Silent Burning
Silent Sword Slash
Spell Power Grasp
Spell Shattering Arrow
Spiral Spear Strike
Summoner's Art
Super Soldier Ritual
Super Soldier Synthesis
Swords of Concealing Light
Swords of Revealing Light
The Eye of Timaeus
The Second Sarcophagus
The Third Sarcophagus
The True Name
Thousand Knives
Ties of the Brethren
Tri-Wight
Tricky Spell 4
Yu-Jo Friendship
Dedication through Light and Darkness
`);

pack("Yugi Booster Pack", "trap", `
Anti-Spell
Beginning of Heaven and Earth
Black Horn of Heaven
Black Illusion
Curse of Royal
Curse of the Circle
Dark Horizon
Dark Renewal
Destruction Sword Flash
Destruction Sword Memories
Dimension Guardian
Dimension Mirage
Dimension Reflector
Dimension Sphinx
Enlightenment
Eternal Soul
Exhausting Spell
Extra Buck
Final Geas
Horn of Heaven
Judgment of the Pharaoh
Magic Cylinder
Magic Jammer
Magical Hats
Magician's Circle
Magicians' Defense
Magnet Conversion
Magnet Force
Metalhold the Moving Blockade
Metamorphortress
Miracle Restoring
Obliterate!!!
Pharaoh's Treasure
Pitch-Black Power Stone
Prologue of the Destruction Swordsman
Pyramid of Light
Self-Destruct Button
Shift
Soul Rope
Spellbinding Circle
Spiritual Swords of Revealing Light
Stronghold the Moving Fortress
Super Soldier Rebirth
Super Soldier Shield
That Wacky Alchemy!
The First Sarcophagus
Time Seal
Tower of Babel
`);

pack("Yugi Booster Pack", "extra", `
Amulet Dragon
Arcana Extra Joker
Arcana Knight Joker
Buster Blader, the Dragon Destroyer Swordsman
Buster Dragon
Chimera the Flying Mythical Beast
Dark Flare Knight
Dark Magician Girl the Dragon Knight
Dark Magician the Dragon Knight
Dark Paladin
Dragon Master Knight
Ebon High Magician
Ebon Illusion Magician
Flame Ghost
Gaia Saber, the Lightning Shadow
Gaia the Dragon Champion
Imperion Magnum the Superconductive Battlebot
Rose Spectre of Dunn
Sky Galloping Gaia the Dragon Champion
Timaeus the Knight of Destiny
Zombie Warrior
`);

pack("Yuma Tsukumo Booster Pack", "monster", `
Achacha Archer
Achacha Chanbara
Acorno
Alpacaribou, Mystical Beast of the Forest
Amarylease
Amores of Prophecy
Baby Dragon
Bachibachibachi
Bacon Saver
Big Belly Knight
Bite Bug
Bull Blader
Cameraclops
Cardcar D
Chachaka Archer
Charioteer of Prophecy
Chow Chow Chan
Crane Crane
Crashbug X
Crashbug Y
Crashbug Z
D-Boyz
Damage Mage
Dark Witch
Darklon
Dododo Bot
Dododo Buster
Dododo Driver
Dododo Swordsman
Dododo Warrior
Dododo Witch
Doggy Diver
Doron
Dotedotengu
DZW - Chimera Clad
Eco, Mystical Spirit of the Forest
Emperor of Prophecy
Explossum
Flelf
Fool of Prophecy
Gagaga Caesar
Gagaga Child
Gagaga Clerk
Gagaga Gardna
Gagaga Girl
Gagaga Magician
Gagaga Mancer
Gagaga Sister
Ganbara Knight
Ganbara Lancer
Garvas
Gentlemander
Gillagillancer
Goblindbergh
Gogogo Aristera & Dexia
Gogogo Ghost
Gogogo Giant
Gogogo Gigas
Gogogo Golem
Gogogo Golem - Golden Form
Gogogo Goram
Grandram
Hermit of Prophecy
High Priestess of Prophecy
Inari Fire
Interceptomato
Iron Dragon Tiamaton
Justice of Prophecy
Kagemucha Knight
Kagetokage
Kalantosa, Mystical Beast of the Forest
Kurivolt
Leotaur
Mabarrel
Magical Undertaker
Mimimic
Mogmole
Muscle Medic
Ogre of the Black Shadow
Overlay Eater
Overlay Owl
Papa-Corn
Pinecono
Prophecy Destroyer
Rai Rider
Rainbow Kuriboh
Reaper of Prophecy
Rodenut
Spell Recycler
Spellbook Magician of Prophecy
Stinging Swordsman
Stoic of Prophecy
Strength of Prophecy
Stuffed Animal
Summoner Monk
Super Crashbug
SZW - Fenrir Sword
Tasuke Knight
Tatakawa Knight
Temperance of Prophecy
The Calculator
Token Collector
Toy Knight
Uniflora, Mystical Beast of the Forest
V Salamander
Wheel of Prophecy
World of Prophecy
Xyz Agent
Xyz Avenger
Yajiro Invader
Yamatano Dragon Scroll
Zap Mustung
ZS - Vanish Sage
Zubaba Buster
Zubaba Knight
ZW - Asura Strike
ZW - Eagle Claw
ZW - Lightning Blade
ZW - Phoenix Bow
ZW - Sleipnir Mail
ZW - Tornado Bringer
ZW - Ultimate Shield
ZW - Unicorn Spear
`);

pack("Yuma Tsukumo Booster Pack", "spell", `
Attraffic Control
Blustering Winds
Bound Wand
Crashbug Road
Cross Attack
Dodododraw
Double Defender
Double or Nothing!
Ego Boost
Extra-Foolish Burial
Foolish Burial
Foolish Burial Goods
Full-Force Strike
Gagaga Academy Emergency Network
Gagagaback
Gagagabolt
Gagagadraw
Gagagarevenge
Gagagatag
Gagagawind
Generation Force
Glorious Numbers
Gogogo Talisman
Level Lifter
Light Wing Shield
Magnum Shield
Mini-Guts
Monster Slots
Night Beam
One-Shot Wand
Onomatopaira
Onomatopia
Pot of Desires
Rank-Down-Magic Numeron Fall
Rank-Up-Magic Admiration of the Thousands
Rank-Up-Magic Limited Barian's Force
Rank-Up-Magic Numeron Force
Rank-Up-Magic Quick Chaos
Reverse Breaker
Rising Sun Slash
Shining Hope Road
Spellbook Library of the Crescent
Spellbook Library of the Heliosphere
Spellbook of Eternity
Spellbook of Fate
Spellbook of Judgment
Spellbook of Knowledge
Spellbook of Life
Spellbook of Miracles
Spellbook of Power
Spellbook of Secrets
Spellbook of the Master
Spellbook of Wisdom
Spellbook Organization
Spellbook Star Hall
Star Light, Star Bright
Staring Contest
Super Hippo Carnival
Swords of Burning Light
The Grand Spellbook Tower
Thunder Short
Token Sundae
Token Thanksgiving
Tsukumo Slash
Utopia Buster
Wonder Wand
Xyz Burst
Xyz Change Tactics
Xyz Double Back
Xyz Encore
Xyz Gift
Xyz Reception
Xyz Revenge
Xyz Shift
Xyz Territory
Xyz Unit
Zerozerock
`);

pack("Yuma Tsukumo Booster Pack", "trap", `
Back to the Front
Battle Break
Burst Rebirth
Commander of Swords
Copy Knight
Damage Diet
Dimension Gate
Fiery Fervor
Gagagaguard
Gagagarush
Gagagashield
Gamushara
Guard Go!
Half Unbreak
Halfway to Forever
Heartfelt Appeal
Hi-Five the Sky
Hidden Spellbook
Impenetrable Attack
Memory Loss
Mirror Mail
Nitwit Outwit
Number Wall
Numbers Overlay Boost
Oh Tokenbaum!
Pinpoint Guard
Planckton
Purge Ray
Puzzle Reborn
Release, Reverse, Burst
Reverse Glasses
The Door of Destiny
The Transmigration Prophecy
Token Feastevil
Token Stampede
Utopian Aura
Wonder Xyz
Xyz Block
Xyz Reborn
Xyz Reflect
Xyz Revenge Shuffle
Xyz Reversal
Xyz Soul
Xyz Tribalrivals
Xyz Universe
Xyz Veil
Xyz Wrath
Xyz Xtreme !!
`);

pack("Yuma Tsukumo Booster Pack", "extra", `
Alchemic Magician
Downerd Magician
Empress of Prophecy
Gachi Gachi Gantetsu
Gagaga Cowboy
Gagaga Samurai
Gagagigo the Risen
Gauntlet Launcher
Hierophant of Prophecy
Humhumming the Key Djinn
Maestroke the Symphony Djinn
Melomelody the Brass Djinn
Mira the Star-Bearer
Muzurhythm the String Djinn
Nirvana High Paladin
Number 100: Numeron Dragon
Number 101: Silent Honor ARK
Number 10: Illumiknight
Number 11: Big Eye
Number 13: Embodiment of Crime
Number 16: Shock Master
Number 19: Freezadon
Number 20: Giga-Brilliant
Number 25: Force Focus
Number 30: Acid Golem of Destruction
Number 31: Embodiment of Punishment
Number 39: Utopia
Number 39: Utopia Beyond
Number 39: Utopia Roots
Number 41: Bagooska the Terribly Tired Tapir
Number 44: Sky Pegasus
Number 48: Shadow Lich
Number 49: Fortune Tune
Number 50: Blackship of Corn
Number 54: Lion Heart
Number 55: Gogogo Goliath
Number 56: Gold Rat
Number 57: Tri-Head Dust Dragon
Number 61: Volcasaurus
Number 63: Shamoji Soldier
Number 65: Djinn Buster
Number 66: Master Key Beetle
Number 67: Pair-a-Dice Smasher
Number 68: Sanaphond the Sky Prison
Number 74: Master of Blades
Number 82: Heartlandraco
Number 85: Crazy Box
Number 87: Queen of the Night
Number 98: Antitopian
Number 99: Utopic Dragon
Number C101: Silent Honor DARK
Number C39: Utopia Ray
Number C39: Utopia Ray V
Number C39: Utopia Ray Victory
Number C5: Chaos Chimera Dragon
Number C65: King Overfiend
Number F0: Utopic Future
Number S0: Utopic ZEXAL
Number S39: Utopia Prime
Number S39: Utopia the Lightning
One-Eyed Skill Gainer
Sky Cavalry Centaurea
Slacker Magician
Temtempo the Percussion Djinn
Zubaba General
ZW - Leo Arms
`);

pack("Yusei Fudo Booster Pack", "monster", `
A/D Changer
Alexandrite Dragon
Apocatequil
Arcane Apprentice
Arcanite Magician/Assault Mode
Assault Beast
Assault Mercenary
Backup Warrior
Battle Fader
Bicular
Big One Warrior
Boost Warrior
Bright Star Dragon
Buster Blaster
Card Breaker
Changer Synchron
Chaosrider Gustaph
Chopman the Desperate Outlaw
Clear Effector
Colossal Fighter/Assault Mode
Cosmic Compass
D.D. Sprite
Damage Eater
Dark Spider
Dash Warrior
Debris Dragon
Destrudo the Lost Dragon's Frisson
Doppelwarrior
Drill Synchron
Earthbound Immortal Aslla piscu
Earthbound Immortal Ccapac Apu
Earthbound Immortal Ccarayhua
Earthbound Immortal Chacu Challhua
Earthbound Immortal Cusillu
Earthbound Immortal Uru
Earthbound Immortal Wiraqocha Rasca
Earthbound Linewalker
Earthquake Giant
Eccentric Boy
Effect Veiler
Exiled Force
Fire Ant Ascator
Fortress Warrior
Frequency Magician
Gauntlet Warrior
Ghost Gardna
Great Phantom Thief
Ground Spider
Hardened Armed Dragon
Healing Wave Generator
Informer Spider
Jet Synchron
Junk Anchor
Junk Blader
Junk Breaker
Junk Changer
Junk Collector
Junk Defender
Junk Forward
Junk Giant
Junk Servant
Junk Synchron
Junkuriboh
Justice Bringer
Karate Man
Level Eater
Level Warrior
Magical Merchant
Magidog
Majestic Dragon
Malefic Parallel Gear
Malefic Stardust Dragon
Malefic Truth Dragon
Mataza the Zapper
Max Warrior
Meklord Army of Granel
Meklord Army of Skiel
Meklord Army of Wisel
Meklord Astro Dragon Asterisk
Meklord Astro Mekanikle
Meklord Emperor Granel
Meklord Emperor Skiel
Meklord Emperor Wisel
Mirror Ladybug
Mono Synchron
Mother Spider
Mystic Piper
Mystrick Hulder
Necro Defender
Night Assailant
Night Wing Sorceress
Nitro Synchron
Oracle of the Sun
Quickdraw Synchron
Quillbolt Hedgehog
Rapid Warrior
Relinquished Spider
Rescue Warrior
Road Synchron
Rockstone Warrior
Rush Warrior
Salvage Warrior
Sand Gambler
Second Booster
Shield Warrior
Shield Wing
Sonic Chick
Sonic Warrior
Speed Warrior
Spyder Spider
Stardust Dragon/Assault Mode
Stardust Phantom
Stardust Xiaolong
Steam Synchron
Strong Wind Dragon
Stronghold Guardian
Supay
Swift Scarecrow
Synchro Fusionist
Synchron Carrier
Synchron Explorer
T.G. Catapult Dragon
T.G. Cyber Magician
T.G. Jet Falcon
T.G. Rush Rhino
T.G. Striker
T.G. Warwolf
The Kick Man
Tri-Horned Dragon
Tricular
Tuningware
Turbo Booster
Turbo Rocket
Turbo Synchron
Turret Warrior
Two-for-One Team
Unicycular
Unknown Synchron
Weeping Idol
Yaranzo
Zero Gardna
`);

pack("Yusei Fudo Booster Pack", "spell", `
Advance Draw
Assault Overload
Assault Revival
Assault Teleport
Battle Waltz
Blind Spot Strike
Boon of the Meklord Emperor
Card Rotator
Cards of Consonance
Cosmic Flare
Cross Breed
Domino Effect
Double Cyclone
Double Summon
Earthbound Immortal Revival
Earthbound Whirlwind
Fighting Spirit
Fortissimo the Mobile Fortress
Goblin Thief
Half Shut
Junk Barrage
Ledger of Legerdemain
Limit Overdrive
Malefic World
Meklord Fortress
Miracle Synchro Fusion
Necroid Synchro
One for One
Prevention Star
Reboot
Release Restraint Wave
Reversal Quiz
Scrap Fist
Silver Wing
Spider Web
Spiders' Lair
Stardust Shimmer
Starlight Junktion
Stim-Pack
Stumbling
Synchro Blast Wave
Synchro Change
Synchro Control
Synchro Gift
Synchronized Realm
TGX1-HL
TGX300
The Resolute Meklord Army
The Secret of the Bandit
Tuning
United We Stand
Variety Comes Out
`);

pack("Yusei Fudo Booster Pack", "trap", `
Assault Counter
Assault Mode Activate
Assault Slash
Backfire
Backup Soldier
Barrier Wave
Battle Mania
Call of the Earthbound
Call of the Reaper
Card of Sacrifice
Chaos Infinity
Confusion Chaff
Converging Wishes
Defense Draw
Descending Lost Star
Desperate Tag
Destruct Potion
Discord
Earthbound Wave
Equip Shot
Give and Take
Hope for Escape
Howl of the Wild
Lair Wire
Limiter Overload
Malefic Claw Stream
Meklord Factory
Mektimed Blast
Meteor Flare
Miracle Locus
Nutrient Z
Offering to the Immortals
Power Frame
Prepare to Strike Back
Reinforce Truth
Reverse Trap
Revival of the Immortals
Roar of the Earthbound Immortal
Scramble Egg
Scrap-Iron Scarecrow
Scrap-Iron Statue
Scrubbed Raid
Shining Silver Force
Shooting Star
Slip Summon
Spider Egg
Spirit Force
Stardust Flash
Stardust Re-Spark
Starlight Road
Summon Limit
Synchro Barrier
Synchro Material
Synchro Strike
Taunt
TG-SX1
TG1-EM1
TGX3-DX2
Tragedy
Tuner Capture
Tuner's Barrier
Unification
Urgent Tuning
Wild Tornado
Wolf in Sheep's Clothing
Zero Force
`);

pack("Yusei Fudo Booster Pack", "extra", `
Accel Synchron
Arcanite Magician
Armory Arm
Ascension Sky Dragon
Catapult Warrior
Celestial Wolf Lord, Blue Sirius
Colossal Fighter
Cosmic Blazar Dragon
Dragon Knight Draco-Equiste
Drill Warrior
Exploder Dragonwing
Explosive Magician
Formula Synchron
Gravity Warrior
Hundred Eyes Dragon
Jet Warrior
Junk Archer
Junk Berserker
Junk Connector
Junk Destroyer
Junk Gardna
Junk Speeder
Junk Warrior
Lightning Warrior
Majestic Star Dragon
Malefic Paradox Dragon
Mighty Warrior
Moon Dragon Quilla
Nitro Warrior
Phantasmal Lord Ultimitl Bishbaalkin
Road Warrior
Scarred Warrior
Shooting Quasar Dragon
Shooting Star Dragon
Star Eater
Stardust Assault Warrior
Stardust Charge Warrior
Stardust Chronicle Spark Dragon
Stardust Dragon
Stardust Sifr Divine Dragon
Stardust Spark Dragon
Stardust Warrior
Sun Dragon Inti
Supreme Arcanite Magician
T.G. Blade Blaster
T.G. Halberd Cannon
T.G. Hyper Librarian
T.G. Power Gladiator
T.G. Recipro Dragonfly
T.G. Wonder Magician
Tempest Magician
Turbo Cannon
Turbo Warrior
Ultimaya Tzolkin
Underground Arachnid
`);

pack("Yuya Sakaki Booster Pack", "monster", `
Acrobatic Magician
Aether, the Empowering Dragon
Aether, the Evil Empowering Dragon
Arnis, the Empowered Warrior
Astrograph Sorcerer
Black Fang Magician
Black Potan
Block Spider
Blue Dragon Summoner
Breaker the Dark Magical Warrior
Buten
Cerulean Sacred Phoenix of Nephthys
Chronicler of Nephthys
Chronograph Sorcerer
Cold Enchanter
Confronting the "C"
Dark Nephthys
Darkflare Dragon
Dawn Knight
Defender of Nephthys
Denko Sekka
Devotee of Nephthys
Dharma-Eye Magician
Disciple of Nephthys
Dogu
Doomstar Magician
Double Iris Magician
Dragodies, the Empowered Warrior
Dragon Dowser
Dragon Horn Hunter
Dragoncaller Magician
Dragonox, the Empowered Warrior
Dragonpit Magician
Dragonpulse Magician
Dynatherium
Eclipse Wyvern
Electric Virus
Engraver of the Mark
Flash Knight
Foucault's Cannon
Frontline Observer
Gendo the Ascetic Monk
Goddess of Sweet Revenge
Golden Dragon Summoner
Green Turtle Summoner
Hallohallo
Hand of Nephthys
Harmonizing Magician
Hydrotortoise, the Empowered Warrior
Hypnosister
Ice Master
Lancephorhynchus
Lightpulsar Dragon
Lindbloom
Master Craftsman Gamil
Matriarch of Nephthys
Metaphys Armed Dragon
Metaphys Daedalus
Metaphys Decoy Dragon
Metaphys Executor
Metaphys Nephthys
Metaphys Ragnarok
Metaphys Tyrant Dragon
Miracle Flipper
Nobledragon Magician
Oafdragon Magician
Odd-Eyes Arc Pendulum Dragon
Odd-Eyes Dragon
Odd-Eyes Gravity Dragon
Odd-Eyes Lancer Dragon
Odd-Eyes Mirage Dragon
Odd-Eyes Pendulum Dragon
Odd-Eyes Persona Dragon
Odd-Eyes Phantom Dragon
Odd-Eyes Saber Dragon
Pendulumucho
Performage Damage Juggler
Performage Flame Eater
Performage Hat Tricker
Performage Mirror Conductor
Performage Plushfire
Performage Stilts Launcher
Performage Trick Clown
Performapal Ballad
Performapal Barracuda
Performapal Bit Bite Turtle
Performapal Bot-Eyes Lizard
Performapal Bowhopper
Performapal Bubblebowwow
Performapal Camelump
Performapal Changeraffe
Performapal Cheermole
Performapal Coin Dragon
Performapal Corn
Performapal Dag Daggerman
Performapal Drummerilla
Performapal Elephammer
Performapal Extra Slinger
Performapal Fire Mufflerlion
Performapal Fireflux
Performapal Five-Rainbow Magician
Performapal Flip Hippo
Performapal Friendonkey
Performapal Gold Fang
Performapal Gongato
Performapal Guitartle
Performapal Gumgumouton
Performapal Handsamuraiger
Performapal Handstandaccoon
Performapal Helpprincess
Performapal Hip Hippo
Performapal Inflater Tapir
Performapal Kaleidoscorp
Performapal King Bear
Performapal Laugh Maker
Performapal Lebellman
Performapal Life Swordsman
Performapal Lizardraw
Performapal Longphone Bull
Performapal Momoncarpet
Performapal Monkeyboard
Performapal Odd-Eyes Dissolver
Performapal Odd-Eyes Light Phoenix
Performapal Odd-Eyes Minitaurus
Performapal Odd-Eyes Synchron
Performapal Odd-Eyes Unicorn
Performapal Parrotrio
Performapal Partnaga
Performapal Pendulum Sorcerer
Performapal Radish Horse
Performapal Rain Goat
Performapal Revue Dancer
Performapal Salutiger
Performapal Seal Eel
Performapal Secondonkey
Performapal Sellshell Crab
Performapal Silver Claw
Performapal Skeeter Skimmer
Performapal Skullcrobat Joker
Performapal Sky Magician
Performapal Sky Pupil
Performapal Sleight Hand Magician
Performapal Spikeagle
Performapal Splashmammoth
Performapal Springoose
Performapal Stamp Turtle
Performapal Swincobra
Performapal Sword Fish
Performapal Teeter Totter Hopper
Performapal Thunderhino
Performapal Trampolynx
Performapal Trump Girl
Performapal Trump Witch
Performapal Trumpanda
Performapal Turn Toad
Performapal U Go Golem
Performapal Uni
Performapal Whim Witch
Performapal Whip Snake
Puppet Plant
Purple Poison Magician
Re-Cover
Reborn Tengu
Red Sparrow Summoner
Rescue Hamster
Sacred Phoenix of Nephthys
Shogi Knight
Shogi Lance
Sirenorca
Snowman Eater
Sophia, Goddess of Rebirth
Spy-C-Spy
Stargazer Magician
Stegocyber
Supreme King Dragon Darkwurm
Supreme King Dragon Odd-Eyes
Supreme King Gate Infinity
Supreme King Gate Zero
Tackle Crusader
Terratiger, the Empowered Warrior
Terrene Toothed Tsuchinoko
Timebreaker Magician
Timegazer Magician
Tuning Magician
Ventdra, the Empowered Warrior
Watch Dog
White Potan
White Tiger Summoner
White Wing Magician
Wisdom-Eye Magician
Xiangke Magician
Xiangsheng Magician
`);

pack("Yuya Sakaki Booster Pack", "spell", `
Amazing Pendulum
Asymmetaphys
Berserker Soul
Book of Eclipse
Book of Moon
Book of Taiyou
Bubble Barrier
Chaos Seed
Draw Muscle
Duelist Alliance
Dueltaining
Empowerment
Greed Grado
Guarded Treasure
Hippo Carnival
Illusion Balloons
Intercept Wave
Last Hope of Nephthys
Magical Spring
Magical Star Illusion
Magician's Left Hand
Magician's Restage
Magician's Right Hand
Metaphys Factor
Mimiclay
Odd-Eyes Advent
Odd-Eyes Fusion
Pendulum Call
Pendulum Rising
Pendulum Shift
Performance Hurricane
Performapal Dramatic Theater
Performapal Recasting
Pop-Up
Pot of Dichotomy
Pot of Riches
Quiet Life
Rebirth of Nephthys
Sacred Serpent's Wake
Sekka's Light
Shared Ride
Sky Iris
Smile Universe
Sorcerous Spell Wall
Spiral Flame Strike
Stand-Off
Star Pendulumgraph
Wonder Balloons
Oni-Gami Combo
`);

pack("Yuya Sakaki Booster Pack", "trap", `
And the Band Played On
Awakening of Nephthys
Bad Luck Blast
Break Away
Chain Dispel
Chain Ignition
Command Performance
Double Dragon Descent
Echo Oscillation
Exchange of Night and Day
Face-Off
Ghost of a Grudge
Grisaille Prison
Inspiration
Intrigue Shield
Last Minute Cancel
Magic Deflector
Magician Navigation
Mamemaki
Metaphys Ascension
Metaphys Dimension
Metaverse
Miracle's Wake
Mistake
Oath of Companionship
Pendulum Back
Pendulum Switch
Performapal Call
Performapal Pinch Helper
Performapal Revival
Performapal Show Down
Punch-in-the-Box
Quantum Cat
Relay Soul
Shadow Impulse
Shapesister
Supreme Rage
Swamp Mirrorer
That Six
Tiki Curse
Tiki Soul
Time Pendulumgraph
Trick Box
Typhoon
Unbreakable Spirit
Ghosts From the Past
`);

pack("Yuya Sakaki Booster Pack", "extra", `
Beast-Eyes Pendulum Dragon
Brave-Eyes Pendulum Dragon
Enlightenment Paladin
Fairy King Albverdich
Fairy Knight Ingunar
Meliae of the Trees
Metaphys Horus
Nephthys, the Sacred Flame
Nephthys, the Sacred Preserver
Odd-Eyes Absolute Dragon
Odd-Eyes Meteorburst Dragon
Odd-Eyes Raging Dragon
Odd-Eyes Rebellion Dragon
Odd-Eyes Venom Dragon
Odd-Eyes Vortex Dragon
Performage Trapeze Magician
Performapal Gatlinghoul
Phantom Fortress Enterblathnir
Pilgrim Reaper
Rune-Eyes Pendulum Dragon
Soul of Silvermountain
Supreme King Dragon Clear Wing
Supreme King Dragon Dark Rebellion
Supreme King Dragon Starving Venom
Supreme King Z-ARC
Timestar Magician
Tri-Edge Levia
`);

pack("Zuzu Boyle Booster Pack", "monster", `
Absolute King Back Jack
Aleister the Invoker
Ancient Gear
Ancient Gear Beast
Ancient Gear Box
Ancient Gear Cannon
Ancient Gear Engineer
Ancient Gear Frame
Ancient Gear Gadget
Ancient Gear Gadjiltron Chimera
Ancient Gear Gadjiltron Dragon
Ancient Gear Golem
Ancient Gear Golem - Ultimate Pound
Ancient Gear Hunting Hound
Ancient Gear Hydra
Ancient Gear Knight
Ancient Gear Reactor Dragon
Ancient Gear Soldier
Ancient Gear Wyvern
Aquaactress Arowana
Aquaactress Guppy
Aquaactress Tetra
Aria the Melodious Diva
BOXer
Canon the Melodious Diva
Crystal Rose
Curse of Dragonfire
Doomdog Octhros
Dr. Frankenderp
Edge Imp Chain
Edge Imp Cotton Eater
Edge Imp Frightfuloid
Edge Imp Sabres
Edge Imp Saw
Edge Imp Tomahawk
Elegy the Melodious Diva
Fluffal Bear
Fluffal Cat
Fluffal Dog
Fluffal Leo
Fluffal Mouse
Fluffal Octopus
Fluffal Owl
Fluffal Penguin
Fluffal Rabbit
Fluffal Sheep
Fluffal Wings
Gem-Armadillo
Gem-Elephant
Gem-Knight Alexandrite
Gem-Knight Amber
Gem-Knight Crystal
Gem-Knight Emerald
Gem-Knight Garnet
Gem-Knight Iolite
Gem-Knight Lapis
Gem-Knight Lazuli
Gem-Knight Obsidian
Gem-Knight Sapphire
Gem-Knight Sardonyx
Gem-Knight Tourmaline
Gem-Merchant
Gem-Turtle
Gladiator Beast Alexander
Gladiator Beast Andal
Gladiator Beast Augustus
Gladiator Beast Bestiari
Gladiator Beast Darius
Gladiator Beast Dimacari
Gladiator Beast Equeste
Gladiator Beast Hoplomus
Gladiator Beast Lanista
Gladiator Beast Laquari
Gladiator Beast Murmillo
Gladiator Beast Noxious
Gladiator Beast Octavius
Gladiator Beast Retiari
Gladiator Beast Samnite
Gladiator Beast Secutor
Gladiator Beast Spartacus
Gladiator Beast Torax
Gladiator Beast Tygerius
Hayate the Earth Star
Heavy Knight of the Flame
Infernoid Antra
Infernoid Attondel
Infernoid Decatron
Infernoid Devyaty
Infernoid Harmadik
Infernoid Onuncu
Infernoid Patrulea
Infernoid Piaty
Infernoid Pirmais
Infernoid Seitsemas
Infernoid Sjette
Kaiki the Unity Star
Lunalight Black Sheep
Lunalight Blue Cat
Lunalight Crimson Fox
Lunalight Kaleido Chick
Lunalight Purple Butterfly
Lunalight Tiger
Lunalight White Rabbit
Lunalight Wolf
Metalfoes Goldriver
Metalfoes Silverd
Metalfoes Steelen
Metalfoes Volflame
Mozarta the Melodious Maestra
Opera the Melodious Diva
Patchwork Fluffal
Peropero Cerperus
Predaplant Banksiogre
Predaplant Chlamydosundew
Predaplant Cordyceps
Predaplant Darlingtonia Cobra
Predaplant Drosophyllum Hydra
Predaplant Flytrap
Predaplant Moray Nepenthes
Predaplant Ophrys Scorpio
Predaplant Pterapenthes
Predaplant Sarraceniant
Predaplant Spinodionaea
Predaplant Squid Drosera
Putrid Pudding Body Buddies
Raremetalfoes Bismugear
Rescue Rabbit
Retaliating "C"
Score the Melodious Diva
Serenade the Melodious Diva
Shopina the Melodious Maestra
Sleeping Lion
Solo the Melodious Songstress
Sonata the Melodious Diva
Soprano the Melodious Songstress
Spirit of the Winds
Tamtam the Melodious Diva
Tenma the Sky Star
Test Ape
Test Tiger
Tomozaurus
`);

pack("Zuzu Boyle Booster Pack", "spell", `
1st Movement Solo
Absorb Fusion
Ancient Gear Castle
Ancient Gear Catapult
Ancient Gear Drill
Ancient Gear Explosive
Ancient Gear Factory
Ancient Gear Fist
Ancient Gear Fortress
Ancient Gear Fusion
Ancient Gear Tank
Ancient Gear Workshop
Aquarium Lighting
Aquarium Set
Aquarium Stage
Back-Up Rider
Battle Fusion
Brilliant Fusion
Cattle Call
Chicken Game
Colosseum - Cage of the Gladiator Beasts
Dreamland
Fortissimo
Frightfur Factory
Frightfur Fusion
Frightfur Patchwork
Frightfur Reborn
Frightfur Sanctuary
Fullmetalfoes Fusion
Fusion Conscription
Fusion Substitute
Fusion Tag
Galaxy Cyclone
Geartown
Gem-Knight Fusion
Gladiator Beast's Battle Archfiend Shield
Gladiator Beast's Battle Gladius
Gladiator Beast's Battle Halberd
Gladiator Beast's Battle Manica
Gladiator Beast's Respite
Gladiator Proving Ground
Gladiator Taming
Gladiator's Return
Indomitable Gladiator Beast
Invocation
Luna Light Perfume
Magical Meltdown
Metalfoes Fusion
Metamorformation
Mistaken Accusation
Mistaken Arrest
Moon Mirror Shield
Ostinato
Particle Fusion
Pendulum Fusion
Pianissimo
Predaplast
Predaponics
Predapruning
Shuffle Reborn
Spell Gear
Suture Rebirth
The Book of the Law
Toy Vendor
Twin Twisters
Ultra Polymerization
Void Expansion
Void Imagination
Void Seer
Void Vanishment
`);

pack("Zuzu Boyle Booster Pack", "trap", `
Abyss Stungray
Ancient Gear Reborn
Aqua Story - Urashima
Bad Aim
Brilliant Spark
Cross-Dimensional Duel
Dark Advance
Defensive Tactics
Designer Frightfur
Dizzying Winds of Yosen Village
Extinction on Schedule
Eye of the Void
Fluffal Crane
Fragment Fusion
Frightfur March
Fusion Fright Waltz
Fusion Reserve
Gem-Enhancement
Gladiator Beast War Chariot
Gladiator Lash
Grand Horn of Heaven
Jar of Avarice
Lose 1 Turn
Lunalight Reincarnation Dance
Melodious Illusion
Metalfoes Combination
Metalfoes Counter
Mischief of the Gnomes
Omega Summon
Predaplanet
Pyroxene Fusion
Rise to Full Height
Statue of Anguish Pattern
Trojan Gladiator Beast
Ultimate Providence
Void Feast
Void Launch
Void Purification
`);

pack("Zuzu Boyle Booster Pack", "extra", `
Aegaion the Sea Castrum
Aleister the Invoker of Madness
Ancient Gear Howitzer
Ancient Gear Megaton Golem
Bloom Diva the Melodious Choir
Bloom Prima the Melodious Choir
Chaos Ancient Gear Giant
Digvorzhak, King of Heavy Industry
Frightfur Bear
Frightfur Chimera
Frightfur Daredevil
Frightfur Kraken
Frightfur Leo
Frightfur Sabre-Tooth
Frightfur Sheep
Frightfur Tiger
Frightfur Wolf
Fullmetalfoes Alkahest
Gem-Knight Amethyst
Gem-Knight Aquamarine
Gem-Knight Citrine
Gem-Knight Lady Brilliant Diamond
Gem-Knight Lady Lapis Lazuli
Gem-Knight Master Diamond
Gem-Knight Pearl
Gem-Knight Phantom Quartz
Gem-Knight Prismaura
Gem-Knight Ruby
Gem-Knight Seraphinite
Gem-Knight Topaz
Gem-Knight Zirconia
Gladiator Beast Andabata
Gladiator Beast Dragases
Gladiator Beast Essedarii
Gladiator Beast Gaiodiaz
Gladiator Beast Gyzarus
Gladiator Beast Heraklinos
Gladiator Beast Nerokius
Gladiator Beast Tamer Editor
Greedy Venom Fusion Dragon
Heavymetalfoes Electrumite
Idaten the Conqueror Star
Infernoid Tierra
Invoked Caliga
Invoked Cocytus
Invoked Elysium
Invoked Magellanica
Invoked Mechaba
Invoked Purgatrio
Invoked Raidjin
Lunalight Cat Dancer
Lunalight Leo Dancer
Lunalight Panther Dancer
Metalfoes Adamante
Metalfoes Crimsonite
Metalfoes Mithrilium
Metalfoes Orichalc
Mudragon of the Swamp
Predaplant Chimerafflesia
Predaplant Dragostapelia
Schuberta the Melodious Maestra
Sea Monster of Theseus
Shura the Combat Star
Starving Venom Fusion Dragon
Ultimate Ancient Gear Golem
`);

export const rankedShop: ReadonlyMap<string, string> = shop;
export const cardTypes: ReadonlyMap<string, DeckRecipeCard["kind"]> = types;
