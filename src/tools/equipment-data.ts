// Curated base-game comparisons. Stages are itinerary stops, not hard story locks.
// Gold prices and stock conditions come from the linked merchant inventories.
// The Dragonforged trades in crystals. His gold-equivalent list values are never used.
export const vocations: string[] = ["Fighter", "Archer", "Thief", "Mage", "Warrior", "Sorcerer", "Mystic Spearhand", "Trickster", "Magick Archer", "Warfarer"];
export const stops = ["Borderlands", "Vernworth I", "Vernworth II", "Vernworth III", "Battahl", "Island & Arbor", "Endgame", "Unmoored World"];
export const slots = ["Weapon", "Shield", "Head", "Body", "Legs"] as const;
export type Slot = (typeof slots)[number];
export const isWeapon = (slot: Slot) => slot === "Weapon" || slot === "Shield";
const weaponStats = "https://wiki.eso-ui.com/index.php/Category%3ADragon%27s_Dogma_2_-_Weapons";
const armorStats = "https://wiki.eso-ui.com/index.php/Category%3ADragon%27s_Dogma_2_-_Armor";
const classLists: Partial<Record<Slot, string>> = {
  Head: "https://samurai-gamers.com/dragons-dogma-2/dd2-head-armor-list/",
  Body: "https://samurai-gamers.com/dragons-dogma-2/dd2-body-armor-list/",
  Legs: "https://samurai-gamers.com/dragons-dogma-2/dd2-leg-armor-list/",
};
const weaponCosts = "https://gamemaps.gg/game/dragons-dogma-2/guides/weapon";
const armorCosts = "https://dotesports.com/dragons-dogma/guides/dragons-dogma-2-all-dragonforged-armor-and-accessories-listed";
const merchants = {
  Run: { stage: 0, name: "Runne’s Apothecary · Melve", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/2157781a35a272924c2fe222/" },
  Rod: { stage: 1, name: "Roderick’s Smithy · Vernworth", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/9ea6d9cf9db47fa4913a86df/" },
  Bjo: { stage: 1, name: "Bjorn’s Armory · Vernworth", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/6478e74adfa3050b956ce213/" },
  Cha: { stage: 2, name: "Chandler · Harve Village", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/060c3a60c08f13c99eddebba/" },
  Cel: { stage: 3, name: "Celeste’s Smithy · Checkpoint Rest Town", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/61f8020254219c07774138a0/" },
  Awa: { stage: 4, name: "Awaran’s Arms · Bakbattahl", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/npc/8894a8d3735af5cdb793aeaa/" },
  Bod: { stage: 4, name: "Bodas’s Armory · Bakbattahl", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/808c2a2a03ee3e4be957ef38/" },
  Gri: { stage: 5, name: "Grisha’s Armory · Sacred Arbor", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/be922c4b7ec79b07bff24be8/" },
  Vul: { stage: 5, name: "Gautstafr · Windwalker’s Home", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/236e6dd74e258efaaff03578/" },
  Sar: { stage: 5, name: "Brokkr’s Smithy · Bakbattahl", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/730b04de21cd3281245a7575/" },
  Dra: { stage: 7, name: "The Dragonforged · Seafloor Shrine", url: "https://questlog.casual-heroes.com/soulslike/database/dragons-dogma-2/merchant/f3b9e849128cbb0b8cda6321/" },
};
const conditions = {
  stock: "",
  guild: "Finish Vocation Frustration to expand the shop’s stock.",
  spring: "Complete Put a Spring in Thy Step to unlock this offer.",
  forge: "Complete Steeled Resolve, Blazing Forge to unlock this shop.",
  postgame: "Check the expanded stock in the Unmoored World. After evacuation, look for the merchant at Seafloor Shrine.",
  crystals: "Trade Wyrmslife Crystals (WLC) in the Unmoored World.",
};
type Offer = { stage: number; location: string; condition: string; cost: number; unit: "G" | "WLC" | "Reward"; url: string };
function shop(key: keyof typeof merchants, cost: number, gate: keyof typeof conditions = "stock"): Offer {
  const { stage, name, url } = merchants[key];
  const required = gate === "postgame" ? 7 : gate === "spring" ? 5 : stage;
  return { stage: required, location: name, condition: conditions[gate], cost, unit: "G", url };
}
function dragon(slot: Slot): Offer {
  const cost = { Weapon: 110, Shield: 40, Head: 20, Body: 70, Legs: 30 }[slot];
  return { stage: 7, location: merchants.Dra.name, condition: conditions.crystals, cost, unit: "WLC", url: isWeapon(slot) ? weaponCosts : armorCosts };
}
function reward(stage: number, location: string, condition: string, url: string): Offer {
  return { stage, location, condition, cost: 0, unit: "Reward", url };
}
const weaponTypes = { Swords: "Fighter", Shields: "Fighter", Maces: "Fighter", Greatswords: "Warrior", Hammers: "Warrior", Bows: "Archer", Daggers: "Thief", Staves: "Mage", Archistaves: "Sorcerer", Duospears: "Mystic Spearhand", "Magickal Bows": "Magick Archer", Censers: "Trickster" };
type Family = keyof typeof weaponTypes;
export type Gear = Offer & {
  id: string; name: string; slot: Slot; family?: Family; forVocations: string[];
  physical: number; magick: number; knockdown: number; weight: number;
  statsUrl: string; classUrl?: string;
};
function gear(name: string, slot: Slot, allowed: string[], physical: number, magick: number, knockdown: number, weight: number, offer: Offer, family?: Family): Gear {
  const id = name.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-");
  const exceptions: Record<string, string> = {
    "heroic-coat": "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AHeroic_Coat",
    "scholars-breeches": "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AScholar%27s_Breeches",
    "stygian-omen": armorCosts,
  };
  return { id, name, slot, family, forVocations: [...allowed, "Warfarer"], physical, magick, knockdown, weight,
    statsUrl: family ? weaponStats : armorStats, classUrl: exceptions[id] ?? classLists[slot], ...offer };
}
function weapon(name: string, type: Family, str: number, mag: number, kd: number, kg: number, offer: Offer) {
  return gear(name, type === "Shields" ? "Shield" : "Weapon", [weaponTypes[type]], str, mag, kd, kg, offer, type);
}
function armor(name: string, slot: "Head" | "Body" | "Legs", classes: string[], def: number, mdef: number, res: number, kg: number, offer: Offer) {
  return gear(name, slot, classes, def, mdef, res, kg, offer);
}

export const equipment: Gear[] = [
  weapon("Almace", "Swords", 162, 80, 140, 2.6, shop("Cel", 20800)),
  weapon("Battahli Shotel", "Swords", 200, 0, 187, 2.77, shop("Awa", 26800)),
  weapon("Broadsword", "Swords", 96, 0, 139, 2, shop("Rod", 4800)),
  weapon("Carnation", "Swords", 313, 0, 245, 3.73, shop("Rod", 58500, "postgame")),
  weapon("Cutlass", "Swords", 101, 0, 99, 1.87, shop("Rod", 5650)),
  weapon("Dragon’s Dogma", "Swords", 351, 0, 300, 4, dragon("Weapon")),
  weapon("Iron Sword", "Swords", 69, 0, 112, 1.73, shop("Run", 1480)),
  weapon("Silver Cinquedea", "Swords", 235, 0, 212, 3.47, shop("Awa", 39200)),
  weapon("Stalwart Sword", "Swords", 280, 0, 245, 3.32, shop("Vul", 47200, "spring")),
  weapon("Vermundian Brand", "Swords", 140, 0, 140, 2.4, shop("Rod", 13800, "guild")),
  weapon("Battahli Shield", "Shields", 80, 0, 223, 2.11, shop("Awa", 12500)),
  weapon("Continental Shield", "Shields", 95, 0, 248, 2.4, shop("Awa", 17800)),
  weapon("Daughter of the Evening", "Shields", 80, 0, 290, 4.4, reward(3, "Vernworth Castle vault", "Take the Makeshift Vault Key from the Ancient Battleground and open the vault when the guard leaves.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3ADaughter_of_the_Evening")),
  weapon("Dragon’s Aegis", "Shields", 186, 0, 304, 3.4, dragon("Shield")),
  weapon("Dread Aspis", "Shields", 156, 0, 298, 3.2, shop("Rod", 38000, "postgame")),
  weapon("Feather-Light Pelta", "Shields", 47, 0, 192, 1.2, shop("Rod", 3800)),
  weapon("Iron Shield", "Shields", 38, 0, 172, 2, shop("Rod", 1600)),
  weapon("Round Shield", "Shields", 29, 0, 100, 1.47, shop("Run", 530)),
  weapon("Shield of Vernworth", "Shields", 57, 0, 212, 2.4, shop("Rod", 8700, "guild")),
  weapon("Molten Fury", "Maces", 275, 200, 265, 5.73, reward(5, "Mountain Base Cave", "Check the chest to the right of the forge for this fire mace.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AMolten_Fury")),
  weapon("The Exalted", "Maces", 260, 120, 100, 5.25, shop("Rod", 43800, "postgame")),
  weapon("Threaded Cudgel", "Maces", 240, 0, 300, 7.4, shop("Awa", 38500)),
  weapon("Dragon’s Bite", "Greatswords", 380, 0, 412, 9.31, dragon("Weapon")),
  weapon("Dragon’s Flight", "Greatswords", 368, 0, 479, 10.6, shop("Rod", 55000, "postgame")),
  weapon("Flamberge", "Greatswords", 207, 0, 252, 6, shop("Cel", 24800)),
  weapon("Gryphic Victory", "Greatswords", 272, 0, 279, 6.89, shop("Awa", 36600)),
  weapon("Lifetaker", "Greatswords", 151, 0, 220, 5.64, reward(1, "Beren’s Final Lesson", "Finish Beren’s training quests and speak to him again for the sword. Celeste’s Smithy also sells it for 17,000 G.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3ALifetaker")),
  weapon("Two-Hander", "Greatswords", 80, 0, 161, 4, shop("Rod", 1600, "guild")),
  weapon("War Blade", "Greatswords", 140, 0, 209, 4.88, shop("Rod", 15400, "guild")),
  weapon("Wounded Heart", "Greatswords", 308, 0, 317, 8.68, shop("Vul", 48000, "spring")),
  weapon("Cinderspine", "Hammers", 300, 210, 323, 9.55, reward(5, "Mountain Base Cave", "Climb to the upper ledge and open the chest for this fire hammer.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3ACinderspine")),
  weapon("Eyecrusher", "Hammers", 180, 0, 300, 8.67, shop("Cel", 19900)),
  weapon("Steel Urchin", "Hammers", 103, 0, 236, 6.33, shop("Rod", 6300, "guild")),
  weapon("Bespoke Bow", "Bows", 112, 0, 128, 1.33, shop("Rod", 10500)),
  weapon("Dinistrydd", "Bows", 233, 0, 180, 2.7, shop("Gri", 38900)),
  weapon("Dragon’s Blink", "Bows", 256, 0, 190, 2.67, shop("Awa", 48500)),
  weapon("Dragon’s Rancor", "Bows", 308, 0, 215, 2.37, dragon("Weapon")),
  weapon("Hunter’s Bow", "Bows", 89, 0, 102, 0.93, shop("Rod", 4240)),
  weapon("Hydra Husk", "Bows", 340, 0, 268, 3.53, shop("Rod", 75000, "postgame")),
  weapon("Lupine Bow", "Bows", 74, 0, 95, 0.8, shop("Run", 1800)),
  weapon("Medusan Spellbow", "Bows", 300, 0, 268, 15.27, reward(4, "Medusa’s lair in Battahl", "Possible drop from Medusa. Check the bow’s unusually high weight before taking it on a long trip.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AMedusan_Spellbow")),
  weapon("Myfyr", "Bows", 120, 0, 180, 1.2, shop("Gri", 13500)),
  weapon("Predator", "Bows", 204, 0, 220, 1.33, shop("Awa", 33500)),
  weapon("Repeller Bow", "Bows", 170, 0, 190, 2.13, reward(5, "A Trial of Archery", "Rescue Doireann and talk to Taliesin after the fight.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3ARepeller_Bow")),
  weapon("Revenant Wail", "Bows", 280, 0, 220, 3.87, shop("Vul", 55000, "spring")),
  weapon("Savage Fang", "Bows", 148, 0, 150, 1.07, shop("Rod", 17800, "guild")),
  weapon("Veteran’s Arc", "Bows", 163, 0, 150, 3.65, shop("Cel", 21200)),
  weapon("Bardiche Daggers", "Daggers", 155, 0, 142, 1.73, shop("Cel", 22300)),
  weapon("Battahli Biters", "Daggers", 219, 0, 131, 1.59, shop("Awa", 36200)),
  weapon("Divine Razors", "Daggers", 237, 0, 155, 1.87, shop("Awa", 45500)),
  weapon("Dragon’s Vein", "Daggers", 330, 0, 172, 2.23, dragon("Weapon")),
  weapon("Framae Blades", "Daggers", 290, 0, 184, 2.27, shop("Vul", 60000, "spring")),
  weapon("Frosted Edges", "Daggers", 206, 350, 145, 1.87, reward(4, "Off the Pilfered Path", "For one route, kill Lanzo before Hugo reaches him and help Hugo find work at the Rose Chateau Bordelrie.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AFrosted_Edges")),
  weapon("Heaven’s Key", "Daggers", 306, 400, 234, 2.4, shop("Rod", 68000, "postgame")),
  weapon("Helmbarte Daggers", "Daggers", 123, 0, 121, 1.65, shop("Cel", 9890)),
  weapon("Peltflayers", "Daggers", 96, 0, 114, 1.33, shop("Cha", 8750)),
  weapon("Snagdaggers", "Daggers", 118, 0, 131, 1.53, shop("Rod", 14800, "guild")),
  weapon("Spite", "Daggers", 162, 0, 156, 2, shop("Cel", 27800)),
  weapon("Stilettos", "Daggers", 74, 0, 89, 1.15, shop("Rod", 5300)),
  weapon("Throatcutters", "Daggers", 60, 0, 75, 1.04, shop("Run", 1360)),
  weapon("Anchor to Heaven", "Staves", 20, 115, 51, 1.47, shop("Rod", 6200)),
  weapon("Battahli Scepter", "Staves", 35, 263, 85, 2.27, shop("Awa", 27300)),
  weapon("Cardinal Blaze", "Staves", 36, 253, 76, 1.87, shop("Gri", 27800)),
  weapon("Cast Stone", "Staves", 75, 201, 80, 2.65, shop("Cel", 20500)),
  weapon("Dragon’s Nous", "Staves", 350, 430, 120, 3.1, dragon("Weapon")),
  weapon("Favored Canopy", "Staves", 28, 125, 60, 1.63, shop("Gri", 9800)),
  weapon("Goblin Bane", "Staves", 280, 220, 131, 3.2, shop("Cel", 25000)),
  weapon("Ironclad Staff", "Staves", 20, 80, 43, 1.33, shop("Run", 1450)),
  weapon("Legion’s Might", "Staves", 130, 400, 134, 3.36, reward(6, "Vocation Guild", "Turn in 180 Seeker’s Tokens in total for this reward. You can earn it earlier if you explore widely.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3ALegion%27s_Might")),
  weapon("Necrotic Shriek", "Staves", 75, 395, 105, 4.33, shop("Rod", 58000, "postgame")),
  weapon("Solar Numen", "Staves", 45, 290, 94, 1.97, shop("Awa", 36800)),
  weapon("Tintreach", "Staves", 36, 253, 75, 2.01, shop("Gri", 27800)),
  weapon("Unfettered Claw", "Staves", 30, 145, 68, 1.85, shop("Rod", 13900, "guild")),
  weapon("Volant White", "Staves", 85, 345, 99, 2.32, shop("Vul", 45600, "spring")),
  weapon("Bane Archistaff", "Archistaves", 65, 345, 100, 3.33, shop("Vul", 48000, "spring")),
  weapon("Caged Fury", "Archistaves", 120, 402, 110, 3.99, shop("Rod", 68000, "postgame")),
  weapon("Craos Tine", "Archistaves", 26, 197, 75, 2.4, shop("Gri", 18700)),
  weapon("Dragon’s Wit", "Archistaves", 126, 440, 120, 4.21, dragon("Weapon")),
  weapon("Grievous Horns", "Archistaves", 26, 80, 43, 2, shop("Rod", 1540, "guild")),
  weapon("Lion-Lord’s Archistaff", "Archistaves", 120, 371, 104, 3.68, shop("Gri", 56900)),
  weapon("Meniscus", "Archistaves", 33, 145, 55, 2.12, shop("Rod", 9600, "guild")),
  weapon("Plucked Heart", "Archistaves", 48, 221, 83, 2.53, shop("Cel", 24500)),
  weapon("Solar Providence", "Archistaves", 50, 299, 88, 2.79, shop("Awa", 36200)),
  weapon("Talarian White", "Archistaves", 120, 263, 86, 3, shop("Gri", 28800)),
  weapon("Dead Ringer", "Duospears", 355, 355, 275, 4.19, shop("Vul", 56000, "spring")),
  weapon("Infernal Edge", "Duospears", 199, 199, 219, 2.2, reward(3, "Ancient Battleground", "Escort Oskar in Tolled to Rest. His key opens a room near the bell containing this fire duospear.", "https://wiki.eso-ui.com/index.php/Dragon%27s_Dogma_2%3AInfernal_Edge")),
  weapon("Initiate’s Blade", "Duospears", 120, 120, 155, 1.6, shop("Rod", 2200)),
  weapon("Lindworm Fang", "Duospears", 430, 405, 283, 3.44, dragon("Weapon")),
  weapon("Percipient Blade", "Duospears", 165, 165, 187, 1.87, shop("Rod", 9900)),
  weapon("Rhewynt", "Duospears", 380, 380, 261, 3.27, shop("Rod", 68000, "postgame")),
  weapon("Soul of Antiquity", "Duospears", 326, 326, 227, 2.67, shop("Awa", 45800)),
  weapon("Tail Trimmer", "Duospears", 240, 240, 255, 2.7, shop("Awa", 25000)),
  weapon("Wings Asunder", "Duospears", 288, 288, 235, 3.3, shop("Awa", 32000)),
  weapon("Blackwing Bow", "Magickal Bows", 0, 380, 268, 2.19, shop("Rod", 65000, "postgame")),
  weapon("Dragon’s Breath", "Magickal Bows", 0, 350, 175, 1.6, shop("Vul", 55900, "spring")),
  weapon("Gimble Gyre", "Magickal Bows", 0, 200, 150, 1.2, shop("Awa", 12800, "spring")),
  weapon("Grianmhar", "Magickal Bows", 0, 420, 268, 2.03, dragon("Weapon")),
  weapon("Herald’s Helix", "Magickal Bows", 0, 310, 201, 1.33, shop("Awa", 36800, "spring")),
  weapon("Magian Crutch", "Magickal Bows", 0, 130, 124, 0.67, shop("Rod", 2860, "spring")),
  weapon("Militant Dove", "Magickal Bows", 0, 330, 210, 1.47, shop("Gri", 48000)),
  weapon("Siocadh", "Magickal Bows", 0, 220, 146, 0.93, shop("Gri", 18800)),
  weapon("Terminal Gyre", "Magickal Bows", 0, 165, 150, 0.93, shop("Rod", 7850, "spring")),
  weapon("Achromic Reverie", "Censers", 150, 300, 50, 2.2, shop("Rod", 65000, "postgame")),
  weapon("Bewitching Balm", "Censers", 75, 180, 50, 1.07, shop("Awa", 12250)),
  weapon("Dragonswail Litany", "Censers", 200, 325, 50, 2.53, dragon("Weapon")),
  weapon("Redolent Whisper", "Censers", 100, 240, 50, 1.32, shop("Awa", 26500)),
  weapon("Resonant Hymn", "Censers", 125, 270, 50, 1.6, shop("Vul", 39000, "spring")),
  weapon("Whimsical Daydream", "Censers", 175, 290, 50, 2.4, reward(6, "Frontier Shrine", "Solve the Sphinx’s Riddle of Differentiation and open its reward chest.", "https://gamemaps.gg/game/dragons-dogma-2/guides/weapon")),
  armor("Aerie’s Watch", "Head", ["Archer", "Thief"], 25, 20, 9, 1.32, shop("Cel", 8900)),
  armor("Ancient Galea", "Head", ["Magick Archer"], 110, 110, 14, 1.88, dragon("Head")),
  armor("Arcane Hat", "Head", ["Mage", "Sorcerer"], 5, 68, 8, 1.19, shop("Gri", 23200)),
  armor("Battahli Turban", "Head", ["Mage", "Archer", "Thief", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 38, 70, 16, 1.94, shop("Bod", 12600)),
  armor("Beseecher’s Hood", "Head", ["Mage", "Sorcerer"], 4, 5, 2, 0.24, shop("Run", 295)),
  armor("Bishop’s Crown", "Head", ["Mage", "Sorcerer"], 24, 52, 17, 2, shop("Cel", 19800)),
  armor("Blazing Soul", "Head", ["Fighter", "Warrior"], 95, 40, 27, 2.89, dragon("Head")),
  armor("Cavalier Hat", "Head", ["Archer"], 90, 50, 22, 1.77, dragon("Head")),
  armor("Cleric’s Hood", "Head", ["Mage"], 65, 120, 15, 1.69, dragon("Head")),
  armor("Confidant’s Hood", "Head", ["Archer", "Thief", "Mystic Spearhand", "Magick Archer"], 88, 73, 18, 1.62, shop("Sar", 33500, "forge")),
  armor("Crown of Insight", "Head", ["Mage", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 30, 45, 5, 0.63, shop("Bod", 15800)),
  armor("Crusader’s Helm", "Head", ["Mystic Spearhand"], 66, 59, 18, 2.33, shop("Bod", 19900)),
  armor("Dawn Hood", "Head", ["Mystic Spearhand", "Magick Archer"], 42, 38, 19, 1.2, shop("Cel", 13800)),
  armor("Deadly Nightshade", "Head", ["Sorcerer"], 60, 125, 24, 2.27, dragon("Head")),
  armor("Devotee’s Hood", "Head", ["Mage"], 13, 25, 8, 0.6, shop("Bjo", 6400)),
  armor("Dragon Knight’s Helm", "Head", ["Mystic Spearhand"], 99, 105, 22, 2.42, dragon("Head")),
  armor("Falconian Beak", "Head", ["Thief"], 44, 18, 14, 2, shop("Cel", 14400)),
  armor("Fiendish Armet", "Head", ["Fighter", "Warrior"], 80, 34, 24, 2.89, shop("Sar", 34600, "forge")),
  armor("Friar’s Hood", "Head", ["Sorcerer", "Mystic Spearhand", "Magick Archer"], 31, 22, 10, 1.24, shop("Bjo", 8100)),
  armor("Galewind Helm", "Head", ["Archer", "Thief"], 74, 50, 14, 1.8, shop("Sar", 34800, "forge")),
  armor("Gladiator’s Helm", "Head", ["Warrior"], 30, 11, 6, 1.69, shop("Bjo", 5800, "guild")),
  armor("Gnostic Wings", "Head", ["Archer", "Fighter", "Thief", "Mage", "Warrior", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 40, 50, 9, 1.32, shop("Bod", 13400)),
  armor("Griffin-Feather Hood", "Head", ["Archer", "Magick Archer"], 60, 30, 18, 1.42, shop("Bod", 23800)),
  armor("Gryphic Helm", "Head", ["Fighter"], 63, 30, 21, 2.54, shop("Bod", 24800)),
  armor("Hard-Leather Helm", "Head", ["Archer", "Thief"], 14, 6, 5, 1.3, shop("Run", 1890)),
  armor("Illuminary Crown", "Head", ["Mage", "Trickster"], 35, 73, 11, 1.25, shop("Bod", 24400)),
  armor("Iron Helm", "Head", ["Fighter", "Warrior"], 20, 9, 15, 1.58, shop("Bjo", 4400)),
  armor("Leafshade Hood", "Head", ["Magick Archer", "Sorcerer"], 32, 41, 6, 0.85, shop("Gri", 12600)),
  armor("Lion-Lord’s Helm", "Head", ["Thief"], 76, 55, 9, 2.45, shop("Sar", 35000, "forge")),
  armor("Living Altar", "Head", ["Trickster"], 70, 120, 15, 1.51, dragon("Head")),
  armor("Midnight Turban", "Head", ["Thief", "Trickster"], 60, 46, 9, 2.26, shop("Bod", 26000)),
  armor("Persecutor’s Horns", "Head", ["Warrior", "Trickster"], 76, 50, 28, 1.45, shop("Sar", 33500, "forge")),
  armor("Plumed Cap", "Head", ["Archer", "Magick Archer"], 20, 14, 10, 0.62, shop("Bjo", 3900)),
  armor("Redstitch Hood", "Head", ["Mage", "Sorcerer"], 15, 35, 8, 1, shop("Cel", 9450)),
  armor("Ruminant Circlet", "Head", ["Mage", "Sorcerer", "Magick Archer"], 30, 30, 12, 0.91, shop("Gri", 9900)),
  armor("Sage’s Hood", "Head", ["Archer", "Sorcerer", "Magick Archer", "Trickster"], 41, 45, 13, 1.33, shop("Cel", 14500)),
  armor("Scout’s Hood", "Head", ["Archer", "Mage", "Mystic Spearhand", "Magick Archer"], 9, 6, 4, 0.62, shop("Run", 1012)),
  armor("Sentry’s Coif", "Head", ["Fighter", "Warrior", "Mystic Spearhand"], 8, 3, 6, 1.04, shop("Run", 710)),
  armor("Sergeant’s Armet", "Head", ["Warrior"], 46, 22, 12, 2.45, shop("Cel", 15400)),
  armor("Serpentine Circlet", "Head", ["Mage", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 11, 26, 6, 0.7, shop("Bjo", 6300)),
  armor("Shrouded Helm", "Head", ["Thief"], 80, 80, 18, 1.85, dragon("Head")),
  armor("Soldier’s Helm", "Head", ["Fighter", "Warrior"], 14, 5, 9, 1.18, shop("Run", 2250)),
  armor("Sorcerer’s Hood", "Head", ["Sorcerer"], 28, 76, 8, 0.75, shop("Bod", 24900)),
  armor("Subjugator’s Sallet", "Head", ["Fighter"], 95, 45, 33, 2.52, dragon("Head")),
  armor("Uncanny Eyes", "Head", ["Trickster"], 72, 105, 13, 1.2, shop("Sar", 37500, "forge")),
  armor("Unseen Shadow", "Head", ["Thief"], 22, 6, 7, 0.99, shop("Bjo", 4500)),
  armor("Valorous Helm", "Head", ["Warrior"], 69, 28, 24, 3.49, shop("Bod", 26000)),
  armor("Veil of Awakening", "Head", ["Trickster"], 35, 60, 5, 0.48, shop("Bod", 2700)),
  armor("Winged Sallet", "Head", ["Fighter"], 42, 21, 27, 2.21, shop("Cel", 13800)),
  armor("Witch’s Hat", "Head", ["Sorcerer"], 60, 99, 14, 1.7, shop("Sar", 39600, "forge")),
  armor("Wizard’s Hat", "Head", ["Mage", "Sorcerer", "Magick Archer"], 7, 11, 5, 0.45, shop("Bjo", 2620)),
  armor("Zodiac Charm", "Head", ["Mage", "Sorcerer", "Trickster"], 50, 70, 9, 0.32, shop("Sar", 22700, "forge")),
  armor("Adept’s Coat", "Body", ["Mystic Spearhand"], 110, 86, 36, 6.03, shop("Sar", 43600, "forge")),
  armor("Animistic Robe", "Body", ["Sorcerer"], 55, 70, 8, 2.31, shop("Bjo", 11800)),
  armor("Arch-Conjuror’s Robe", "Body", ["Trickster"], 130, 182, 36, 3.75, shop("Bjo", 75000, "postgame")),
  armor("Archer’s Vest", "Body", ["Archer", "Magick Archer"], 74, 52, 6, 2.2, shop("Gri", 13900)),
  armor("Ares Morpho Robe", "Body", ["Mage", "Sorcerer", "Trickster"], 115, 162, 14, 2.3, shop("Sar", 42800, "forge")),
  armor("Beastren Pride", "Body", ["Fighter", "Warrior"], 180, 65, 42, 4.45, shop("Sar", 53400, "forge")),
  armor("Bestial Boon", "Body", ["Thief"], 167, 90, 18, 3.6, shop("Sar", 42800, "forge")),
  armor("Bladewielder’s Coat", "Body", ["Mystic Spearhand"], 98, 53, 22, 4.25, shop("Cel", 21500)),
  armor("Burgundy Coat", "Body", ["Magick Archer"], 108, 120, 12, 3.29, shop("Bod", 23800)),
  armor("Cardinal Robe", "Body", ["Sorcerer"], 135, 200, 30, 2.93, shop("Bjo", 75000, "postgame")),
  armor("Chain Mail", "Body", ["Fighter", "Archer", "Thief", "Warrior"], 24, 10, 9, 3.34, shop("Run", 2250)),
  armor("Chanter’s Half Robe", "Body", ["Mage", "Magick Archer"], 65, 50, 14, 2.5, shop("Cel", 9800)),
  armor("Deepwood Jacket", "Body", ["Archer", "Thief", "Magick Archer"], 18, 10, 4, 2.02, shop("Run", 1030)),
  armor("Dominator’s Armor", "Body", ["Warrior"], 215, 86, 75, 6.8, shop("Bjo", 126000, "postgame")),
  armor("Dominion Armor", "Body", ["Fighter", "Mystic Spearhand"], 108, 45, 40, 4.84, shop("Cel", 20800)),
  armor("Duelist’s Coat", "Body", ["Mystic Spearhand"], 179, 123, 50, 6.52, dragon("Body")),
  armor("Edified Vestment", "Body", ["Thief"], 140, 180, 27, 3.18, shop("Bjo", 75000, "postgame")),
  armor("Dvarapala", "Body", ["Thief"], 192, 135, 38, 5.44, dragon("Body")),
  armor("Elven Garb", "Body", ["Magick Archer"], 125, 144, 38, 3.95, shop("Gri", 42000)),
  armor("Enchanter’s Quilted Gown", "Body", ["Mage", "Sorcerer"], 75, 90, 17, 2.2, shop("Cel", 18200)),
  armor("Enshadowed Battle Garb", "Body", ["Thief"], 195, 130, 21, 3.88, shop("Bjo", 80000, "postgame")),
  armor("Eonian Coat", "Body", ["Sorcerer", "Magick Archer"], 120, 132, 33, 3.9, shop("Sar", 38000, "forge")),
  armor("Esoteric Vestment", "Body", ["Sorcerer"], 90, 111, 11, 1.88, shop("Gri", 26600)),
  armor("Fencer’s Jacket", "Body", ["Mystic Spearhand"], 79, 40, 32, 3.7, shop("Bjo", 12800)),
  armor("Final Roar", "Body", ["Warrior"], 130, 52, 24, 3.31, shop("Bod", 29700)),
  armor("Foot Soldier Armor", "Body", ["Fighter", "Warrior"], 16, 7, 9, 2.93, shop("Run", 820)),
  armor("Graceful Tunic", "Body", ["Fighter", "Archer", "Magick Archer"], 93, 70, 26, 1.98, shop("Gri", 21900)),
  armor("Grand Cuirass", "Body", ["Fighter", "Warrior"], 166, 66, 54, 6.25, shop("Bod", 48000)),
  armor("Grand Surcoat", "Body", ["Fighter", "Mystic Spearhand"], 69, 38, 27, 4.2, shop("Bjo", 10900)),
  armor("Guardian Plate Armor", "Body", ["Fighter", "Warrior"], 81, 28, 33, 4.84, shop("Bjo", 12800)),
  armor("Heroic Coat", "Body", ["Archer"], 180, 138, 44, 4.7, dragon("Body")),
  armor("Hunter’s Mail", "Body", ["Archer", "Fighter", "Thief", "Mystic Spearhand"], 27, 18, 8, 2.24, shop("Bjo", 3350)),
  armor("Hyperboreal Lorica", "Body", ["Archer"], 178, 140, 32, 3.85, shop("Bjo", 75000, "postgame")),
  armor("Incanter’s Coat", "Body", ["Sorcerer"], 92, 135, 14, 2.66, shop("Bod", 33600)),
  armor("Intrepid Scalecoat", "Body", ["Warrior"], 98, 40, 21, 4.51, shop("Cel", 19800)),
  armor("Knightly Brigandine", "Body", ["Fighter"], 195, 78, 63, 5.33, shop("Bjo", 75000, "postgame")),
  armor("Lamellar Armor", "Body", ["Archer", "Magick Archer"], 70, 38, 22, 3.19, shop("Bjo", 12400)),
  armor("Magician’s Coat", "Body", ["Mage", "Sorcerer"], 35, 40, 5, 2.2, shop("Bjo", 4520)),
  armor("Majestic Armor", "Body", ["Archer"], 133, 86, 36, 4.1, shop("Bod", 35000)),
  armor("Meadow Cloth", "Body", ["Mage", "Sorcerer"], 16, 22, 3, 1.75, shop("Run", 1250)),
  armor("Meloirean Plate", "Body", ["Fighter", "Warrior"], 115, 43, 36, 5.8, shop("Cel", 20300)),
  armor("Monastic Toga", "Body", ["Mage", "Trickster"], 95, 131, 21, 3.32, shop("Bod", 32800)),
  armor("Mysterial Robe", "Body", ["Trickster"], 110, 158, 25, 3.33, shop("Sar", 39200, "forge")),
  armor("Nirvane", "Body", ["Trickster"], 72, 113, 21, 2.8, shop("Bod", 16600)),
  armor("Noble Jacket", "Body", ["Archer", "Mystic Spearhand", "Magick Archer"], 98, 75, 24, 2.86, shop("Bod", 19500)),
  armor("Orphic Robe", "Body", ["Sorcerer"], 110, 167, 36, 3.16, shop("Sar", 46200, "forge")),
  armor("Outlander’s Garb", "Body", ["Thief"], 52, 50, 17, 2.95, shop("Cel", 8500)),
  armor("Plate Armor", "Body", ["Fighter", "Warrior", "Mystic Spearhand"], 47, 18, 21, 3.97, shop("Bjo", 5650)),
  armor("Priestly Habit", "Body", ["Mage", "Sorcerer", "Trickster"], 75, 94, 27, 2.36, shop("Bod", 19000)),
  armor("Rampart Breaker", "Body", ["Thief"], 97, 70, 25, 2.43, shop("Bod", 22500)),
  armor("Ranger’s Vest", "Body", ["Archer", "Thief"], 41, 25, 18, 2.17, shop("Bjo", 7900)),
  armor("Resonance Armor", "Body", ["Magick Archer"], 155, 164, 29, 4.7, dragon("Body")),
  armor("Sacral Robe", "Body", ["Mage"], 150, 185, 32, 2.58, dragon("Body")),
  armor("Scaled Jacket", "Body", ["Thief", "Warrior"], 66, 22, 17, 2.56, shop("Bjo", 11700)),
  armor("Silhouette of Sorcery", "Body", ["Sorcerer", "Mystic Spearhand"], 145, 205, 27, 2.67, dragon("Body")),
  armor("Soaring Surcoat", "Body", ["Mystic Spearhand"], 184, 118, 44, 7.01, shop("Bjo", 80000, "postgame")),
  armor("Soulskin", "Body", ["Magick Archer"], 78, 90, 26, 4.72, shop("Bod", 12200)),
  armor("Stoutdraw Armor", "Body", ["Archer"], 80, 62, 12, 3.01, shop("Cel", 15200)),
  armor("Stygian Omen", "Body", ["Fighter"], 200, 85, 69, 5.8, dragon("Body")),
  armor("Thrasher’s Surcoat", "Body", ["Fighter", "Warrior"], 176, 70, 57, 5.9, shop("Sar", 54200, "forge")),
  armor("Totemic Shroud", "Body", ["Trickster"], 140, 177, 30, 3.37, dragon("Body")),
  armor("Tribal Brace", "Body", ["Warrior"], 43, 18, 27, 3.79, shop("Bjo", 3800, "guild")),
  armor("Valiant Armor", "Body", ["Fighter"], 134, 40, 42, 5, shop("Bod", 32000)),
  armor("Valkyrian Scalecloth", "Body", ["Archer"], 159, 100, 28, 3.54, shop("Sar", 42200, "forge")),
  armor("Vanquisher’s Armor", "Body", ["Thief"], 140, 84, 35, 5.15, shop("Bod", 37000)),
  armor("Vashara Scaleskin", "Body", ["Warrior", "Mystic Spearhand"], 220, 79, 69, 6.11, dragon("Body")),
  armor("Verger’s Gown", "Body", ["Mage"], 60, 65, 8, 2.15, shop("Bjo", 10200)),
  armor("Wildeagle Padded Armor", "Body", ["Archer", "Thief"], 92, 63, 26, 4.9, shop("Cel", 20800)),
  armor("Arena Breeches", "Legs", ["Archer", "Thief", "Mystic Spearhand", "Trickster"], 103, 63, 18, 2.7, shop("Sar", 33100, "forge")),
  armor("Ascetic Gaiters", "Legs", ["Mage", "Thief", "Trickster"], 55, 70, 15, 2.04, shop("Bod", 15200)),
  armor("Bandit Greaves", "Legs", ["Warrior"], 40, 5, 12, 1.94, shop("Cha", 6800)),
  armor("Beast-Leather Breeches", "Legs", ["Archer", "Thief", "Magick Archer"], 68, 25, 8, 2.2, shop("Cel", 14800)),
  armor("Brutal Cuisses", "Legs", ["Fighter", "Warrior"], 106, 38, 27, 2.9, shop("Bod", 32800)),
  armor("Cliff Leapers", "Legs", ["Thief"], 115, 81, 21, 2.66, dragon("Legs")),
  armor("Combat Breeches", "Legs", ["Archer", "Thief"], 24, 17, 6, 1.63, shop("Bjo", 3200)),
  armor("Crimson Hosen", "Legs", ["Archer", "Sorcerer", "Mystic Spearhand", "Magick Archer"], 99, 70, 20, 2.77, shop("Sar", 32000, "forge")),
  armor("Dapper Chausses", "Legs", ["Archer", "Thief", "Mystic Spearhand", "Magick Archer", "Trickster"], 83, 55, 14, 2.46, shop("Bod", 28000)),
  armor("Dauntless Greaves", "Legs", ["Warrior"], 80, 28, 27, 2.1, shop("Cel", 16800)),
  armor("Diabolic Cuisses", "Legs", ["Warrior"], 108, 39, 36, 3, shop("Sar", 33800, "forge")),
  armor("Eagle-Eye Cuisses", "Legs", ["Archer"], 120, 75, 24, 2.43, dragon("Legs")),
  armor("Epiphanic Waistguard", "Legs", ["Sorcerer"], 68, 97, 20, 2.1, shop("Sar", 35800, "forge")),
  armor("Euphoric Hosen", "Legs", ["Thief"], 40, 53, 18, 1.5, shop("Cel", 13700)),
  armor("Evergreen Greaves", "Legs", ["Archer", "Magick Archer"], 94, 94, 21, 2.86, shop("Gri", 37500)),
  armor("Executioner’s Greaves", "Legs", ["Fighter", "Warrior"], 126, 55, 30, 2.85, dragon("Legs")),
  armor("Guardian Leg Plates", "Legs", ["Fighter"], 52, 18, 18, 2.35, shop("Bjo", 11550)),
  armor("Hillfolk Breeches", "Legs", ["Archer", "Mage", "Thief", "Sorcerer", "Trickster"], 50, 20, 15, 2.21, shop("Cel", 9200)),
  armor("Jewel-Woven Sandals", "Legs", ["Mage", "Sorcerer", "Trickster"], 70, 88, 20, 1.22, shop("Sar", 26600, "forge")),
  armor("Landwalkers", "Legs", ["Archer", "Fighter", "Mage", "Thief", "Warrior", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 11, 10, 3, 1.3, shop("Run", 990)),
  armor("Lionel Hosen", "Legs", ["Archer", "Fighter", "Thief", "Warrior", "Mystic Spearhand", "Magick Archer"], 47, 15, 11, 1.81, shop("Cel", 7200)),
  armor("Mercenary Hosen", "Legs", ["Archer", "Thief", "Mystic Spearhand", "Magick Archer"], 95, 70, 11, 2.02, shop("Sar", 29710, "forge")),
  armor("Mettlesome Cuisses", "Legs", ["Fighter", "Warrior"], 129, 50, 15, 3, dragon("Legs")),
  armor("Miner’s Hosen", "Legs", ["Archer", "Fighter", "Mage", "Thief", "Warrior", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 24, 20, 5, 1.2, shop("Cha", 2450)),
  armor("Monkish Gaiters", "Legs", ["Trickster"], 55, 70, 6, 1.23, shop("Bod", 3900)),
  armor("Napped-Leather Boots", "Legs", ["Archer", "Fighter", "Mage", "Thief", "Warrior", "Sorcerer", "Mystic Spearhand", "Magick Archer", "Trickster"], 13, 15, 4, 1.5, shop("Run", 1240)),
  armor("Neophyte’s Hosen", "Legs", ["Mage", "Trickster"], 65, 80, 12, 2.23, shop("Bod", 24300)),
  armor("Nightfall Greaves", "Legs", ["Archer", "Fighter", "Mage", "Thief", "Warrior", "Sorcerer", "Mystic Spearhand", "Magick Archer"], 70, 34, 8, 1.6, shop("Gri", 15800)),
  armor("Over-Knee Boots", "Legs", ["Archer", "Thief", "Sorcerer", "Mystic Spearhand", "Magick Archer"], 52, 30, 3, 1.56, shop("Gri", 9900)),
  armor("Patroller Knee Guards", "Legs", ["Fighter", "Archer", "Warrior"], 32, 12, 12, 1.9, shop("Bjo", 4210)),
  armor("Peddler’s Boots", "Legs", ["Mage", "Sorcerer"], 16, 19, 3, 1.2, shop("Bjo", 2450)),
  armor("Practitioner’s Hosen", "Legs", ["Sorcerer", "Magick Archer"], 66, 79, 17, 1.95, shop("Bod", 24500)),
  armor("Raptor Claws", "Legs", ["Fighter", "Warrior", "Mystic Spearhand"], 74, 26, 24, 3.1, shop("Cel", 16500)),
  armor("Rapturous Raffia Skirt", "Legs", ["Trickster"], 72, 92, 18, 1.62, shop("Sar", 33800, "forge")),
  armor("Rathe Greaves", "Legs", ["Archer", "Thief", "Mystic Spearhand", "Magick Archer"], 88, 30, 20, 2.16, shop("Bod", 25200)),
  armor("Runic Gaiters", "Legs", ["Mage", "Sorcerer", "Trickster"], 90, 110, 15, 1.56, dragon("Legs")),
  armor("Savant’s Boots", "Legs", ["Mage", "Sorcerer"], 24, 32, 8, 1.16, shop("Bjo", 6770)),
  armor("Scarlet Over-Knee Boots", "Legs", ["Archer", "Fighter", "Mage", "Thief", "Warrior", "Sorcerer", "Mystic Spearhand", "Magick Archer"], 45, 40, 15, 2, shop("Cel", 9800)),
  armor("Scholar’s Breeches", "Legs", ["Mage"], 92, 106, 18, 1.66, dragon("Legs")),
  armor("Sprinter’s Boots", "Legs", ["Archer", "Thief"], 42, 18, 12, 1.88, shop("Bjo", 7900)),
  armor("Strider’s Greaves", "Legs", ["Mystic Spearhand", "Magick Archer"], 102, 99, 24, 3.28, dragon("Legs")),
  armor("Stylish Boots", "Legs", ["Mystic Spearhand", "Magick Archer"], 45, 35, 12, 2.15, shop("Bjo", 7200)),
  armor("Traveler’s Gaiters", "Legs", ["Fighter", "Archer", "Thief", "Warrior"], 20, 8, 6, 1.5, shop("Bjo", 2200, "guild")),
  armor("Venator’s Leggings", "Legs", ["Fighter", "Warrior", "Mystic Spearhand"], 80, 53, 20, 2.84, shop("Sar", 34200, "forge")),
  armor("Vigilant Greaves", "Legs", ["Fighter"], 116, 42, 36, 3.58, shop("Sar", 35800, "forge")),
  armor("Wildland Greaves", "Legs", ["Archer", "Thief", "Magick Archer"], 72, 20, 18, 2.53, shop("Bod", 15600)),
];

export const gearById = new Map(equipment.map(item => [item.id, item]));
export const gearName = (id: string): string => gearById.get(id)?.name ?? id;

export type Stat = "physical" | "magick" | "knockdown" | "weight";
export const unlocks: Record<string, [number, string]> = {
  Warrior: [1, "Turn in a greatsword at the Vernworth Vocation Guild during Vocation Frustration."],
  Sorcerer: [1, "Turn in an archistaff at the Vernworth Vocation Guild during Vocation Frustration."],
  "Mystic Spearhand": [2, "Ask Sigurd about his fighting style on your return to Melve."],
  Trickster: [4, "Visit Luz at the Reverent Shrine in Battahl."],
  "Magick Archer": [5, "Help Gautstafr reach the hot springs in Put a Spring in Thy Step."],
  Warfarer: [5, "Give Lamond three bottles of Newt Liqueur during The Sotted Sage."],
};

export function defaultStat(vocation: string, slot: Slot): Stat {
  if (slot === "Shield") return "knockdown";
  return isWeapon(slot) && ["Mage", "Sorcerer", "Magick Archer", "Trickster"].includes(vocation)
    ? "magick" : "physical";
}

export function rankGear(items: Gear[], stat: Stat, owned: string[]): Gear[] {
  const direction = stat === "weight" ? 1 : -1;
  return [...items].sort((a, b) =>
    direction * (a[stat] - b[stat]) ||
    Number(owned.includes(b.id)) - Number(owned.includes(a.id)) ||
    a.weight - b.weight || a.name.localeCompare(b.name));
}

export function recommendedWeapon(vocation: string, stage: number, equipped: string[], owned: string[]): Gear | undefined {
  if (stage < (unlocks[vocation]?.[0] ?? 0)) return;
  const available = equipment.filter(item => item.slot === "Weapon" && item.forVocations.includes(vocation)
    && (item.stage <= stage || owned.includes(item.id) || equipped.includes(item.id)));
  const stat = defaultStat(vocation, "Weapon");
  const best = rankGear(available, stat, owned)[0];
  if (best && !available.some(item => equipped.includes(item.id) && item[stat] >= best[stat])) return best;
}

export function replaceGear(equipped: string[], item: Gear): string[] {
  const rest = equipped.filter(id => gearById.get(id)?.slot !== item.slot);
  return equipped.includes(item.id) ? rest : [...rest, item.id];
}
