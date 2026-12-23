// A fixed, intentionally easy board. Enumerate only lines whose complete cost,
// remaining search targets and damage can be established from six cards.
import { builds } from "../data/yugioh-deck-recipes";
import { choose, type Counts } from "./openings";

type Line = {
  title: string;
  pieces: string[];
  extra: string[];
  play: string;
  damage: (hand: Counts, main: Counts) => number;
};

const art = "Advanced Ritual Art", white = "Blue-Eyes White Dragon";
const manju = "Manju of the Ten Thousand Hands", demise = "Demise, King of Armageddon";
const max = "Blue-Eyes Chaos MAX Dragon", swap = "Creature Swap";
const candle = "Impcantation Candoll", tree = "Impcantation Talismandra", slime = "Impcantation Chalislime";
const dragon = "Crusadia Draco";
const normals = ["Crusadia Arboria", "Crusadia Reclusia", "Crusadia Leonis"];
const kaijus = ["Jizukiru, the Star Destroying Kaiju", "Gameciel, the Sea Turtle Kaiju", "Dogoran, the Mad Flame Kaiju"];
const dog = "Fluffal Dog", patch = "Frightfur Patchwork", sabres = "Edge Imp Sabres";
const poly = "Polymerization", fusion = "Frightfur Fusion";

const lines: Line[] = [
  {
    title: "Demise Armageddon OTK",
    pieces: [art, white, manju, demise, "Sonic Bird", "Silver's Cry", "Monster Reborn"],
    extra: ["Number 97: Draglubion", "Number 100: Numeron Dragon", "Number 38: Hope Harbinger Dragon Titanic Galaxy"],
    play: "Open Demise and Art, using Manju for either missing half or Sonic Bird for Art. Send White Dragon, wipe the board, revive it with Silver’s Cry or Reborn, then make Draglubion. Summon Numeron Dragon with Hope Harbinger attached and detach it. Ranks 8 and 1 yield 9,000 ATK.",
    damage(h,deck) {
      if (h[white] === deck[white] || !(h["Silver's Cry"] || h["Monster Reborn"])) return 0;
      // A single Normal Summon cannot fetch both pieces.
      if ((h[demise] && (h[art] || h[manju] || h["Sonic Bird"])) || (h[art] && h[manju])) return (8+1)*1000;
      return 0;
    },
  },
  {
    title: "Blue-Eyes Chaos MAX",
    pieces: [swap, art, white, manju, max, candle, tree, slime],
    extra: [],
    play: "With Swap, pair Candoll or Chalislime with Art to summon Talismandra from Deck for MAX. Alternatively pair Talismandra or Chalislime with MAX to summon Candoll for Art. Manju may find the revealed card. Leave the summoned Impcantation in Defense, use Art, swap away the 0 DEF body and pierce for 8,000.",
    damage(h,deck) {
      if (!h[swap] || h[white] === deck[white]) return 0;
      // A sixth-card hand leaves a spare discard for Chalislime. Only one
      // of these two searches is needed. Require the named target in Deck.
      const getBoss = (h[art] || h[manju]) && (h[candle] || h[slime]) && h[tree] < deck[tree];
      const getSpell = (h[max] || h[manju]) && (h[tree] || h[slime]) && h[candle] < deck[candle];
      return getBoss || getSpell ? 2*(4000-0) : 0;
    },
  },
  {
    title: "Frightfur Fluffal Fusion",
    pieces: [dog, patch, sabres, poly, fusion, "Fluffal Sheep"],
    extra: ["Frightfur Tiger", "Frightfur Wolf"],
    play: "Dog fetches Sheep if needed. Special Summon Sheep. Get Sabres and Polymerization naturally or with Patchwork. Make Tiger with Dog and Sabres to clear Marksman, then Frightfur Fusion for Wolf using both spent materials and Sheep. Tiger attacks once and Wolf attacks three times.",
    damage(h,deck) {
      if (!h[dog] || !h[fusion]) return 0;
      if (!(h[sabres] && h[poly]) && !(h[patch] && h[sabres]<deck[sabres] && h[poly]<deck[poly])) return 0;
      const boost = 2*300;
      return 1900+boost + 3*(2000+boost);
    },
  },
  {
    title: "Crusadia Linked-Zone Beatdown",
    pieces: [...kaijus,...normals,dragon,"Crusadia Maximus","Crusadia Revival"],
    extra: ["Crusadia Magius","Crusadia Regulex","Crusadia Equimax"],
    play: "Replace Marksman with a Kaiju in Attack Position above Equimax’s future zone. Normal Arboria, Reclusia or Leonis for Magius. Draco recovers that monster, which extends through Regulex. Get Maximus and Revival by search or draw. Equimax points at the Kaiju and Maximus. The Kaiju’s ATK cancels out of the damage calculation.",
    damage(h) {
      return h[dragon] && kaijus.some(k=>h[k]) && normals.some(n=>h[n]) ? (2000+1600+500)*2 : 0;
    },
  },
];

function benchmark(line: Line) {
  const deck = builds.find(d=>d.name===line.title)!;
  if (line.pieces.some(n=>!deck.main[n]) || line.extra.some(n=>!deck.extra[n])) {
    throw new Error("Update the Shark test for " + line.title);
  }
  const rest = 40 - line.pieces.reduce((n,k)=>n+deck.main[k],0);
  const hand: Counts = {};
  let wins = 0, total = 0, damage = 0;
  function visit(i: number, left: number, ways: number) {
    if (i===line.pieces.length) {
      const weight = ways * choose(rest,left);
      total += weight;
      const dealt = line.damage(hand,deck.main);
      if (dealt >= 8000) {
        wins += weight;
        damage = dealt;
      }
      return;
    }
    const card = line.pieces[i];
    for (let j=0;j<=Math.min(left,deck.main[card]);j++) {
      hand[card] = j;
      visit(i+1,left-j,ways*choose(deck.main[card],j));
    }
  }
  visit(0,6,1);
  return {title:line.title, play:line.play, damage, wins, total, rate:wins/total};
}
export const finishes = lines.map(benchmark);
