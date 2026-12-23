import { builds, type DeckSpec } from "../data/yugioh-deck-recipes";
import challenges from "./challenge-decks.json";

export type Counts = Record<string, number>;
type Opening = Pick<DeckSpec, "main" | "routes">;
export const pct = (value: number) => (100 * value).toFixed(1) + "%";
export function choose(n: number, k: number) {
  if (k < 0 || k > n) return 0;
  let result = 1;
  for (let i = 1; i <= k; i++) result = result * (n - i + 1) / i;
  return result;
}

export function draw(main: Counts, size: number) {
  const pile = Object.entries(main).flatMap(([name, n]) => Array<string>(n).fill(name));
  return Array.from({length: size}, () => pile.splice(Math.floor(Math.random() * pile.length), 1)[0]);
}

// Enumerate physical hands, collapsing irrelevant names into one bucket. Bucket
// weights are binomial coefficients. Count a hand with multiple starts only once.
// For an interruption needed before the second player's first draw, a sole usable
// answer in a six-card sample has a 5/6 chance of being in the original five.
export function opening({main, routes}: Opening, size: 5 | 6, outs: string[] = [], early = false) {
  const names = [...new Set(routes.flat())];
  const groups = names.map(n => main[n]);
  const conditions = routes.map(r => r.map(n => names.indexOf(n)));
  const covered = names.map(n => outs.includes(n));
  const separate = Object.keys(main).filter(n => !names.includes(n) && outs.includes(n));
  const reserve = separate.reduce((n, name) => n + main[name], 0);
  const all = Object.values(main).reduce((sum, n) => sum + n, 0);
  const other = all - groups.reduce((sum, n) => sum + n, 0) - reserve;
  const total = choose(all, size);
  const hand = new Uint8Array(groups.length);
  let good = 0, answered = 0;
  function visit(i: number, left: number, ways: number, answers: number) {
    if (i === groups.length || !left) {
      let fits = false;
      // Identify answers that can be spared by at least one successful pattern.
      // A one-of used by every matched route cannot serve both roles.
      let locked: number[] | undefined;
      for (const test of conditions) {
        if (!test.every(j => hand[j])) continue;
        fits = true;
        if (!answers) break;
        locked = locked === undefined ? test.filter(j => covered[j] && hand[j] === 1)
          : locked.filter(j => test.includes(j));
        if (!locked.length) break;
      }
      if (!fits) return;
      good += ways * choose(other + reserve, left);
      if (!outs.length) return;
      for (let j = 0; j <= Math.min(left, reserve); j++) {
        const usable = answers - (locked?.length ?? 0) + j;
        if (!usable) continue;
        const weight = ways * choose(reserve, j) * choose(other, left - j);
        answered += weight * (early && size === 6 && usable === 1 ? 5 / 6 : 1);
      }
      return;
    }
    for (let j = 0; j <= Math.min(groups[i], left); j++) {
      hand[i] = j;
      visit(i + 1, left - j, ways * choose(groups[i], j), answers + (covered[i] ? j : 0));
    }
    hand[i] = 0;
  }
  visit(0, size, 1, 0);
  return { total, good, access: good / total, answered: answered / total };
}

export type Rival = {
  name: string;
  title: string;
  main: Counts;
  extra: Counts;
  sources?: string[];
  threat: string;
  // Only count listed interactions at their actual window.
  first: string[];
  second: string[];
  early?: boolean;
  pressure: (size: 5 | 6) => number;
  tip: string;
};

const ash = "Ash Blossom & Joyous Spring";
const imperm = "Infinite Impermanence";
const grave = "Called by the Grave";
const spellTrap = ["Cosmic Cyclone", "Twin Twisters", "Mystical Space Typhoon"];
const negates = [ash, imperm, "Effect Veiler"];
const atLeastOne = (copies: number, n: number) => 1 - choose(40 - copies, n) / choose(40, n);
const { shark, varis, playmaker } = challenges;
const attackTraps = ["Mirror Force", "Storming Mirror Force", "Drowning Mirror Force", "Quaking Mirror Force", "Blazing Mirror Force", "Magic Cylinder"];

// A second WATER for Teus, two others for Megalo. Each monster in this
// particular challenge list is WATER. This is the union, including duplicates.
export function sharkExtender(n: 5 | 6) {
  const teus = shark.main["Mermail Abyssteus"], megalo = shark.main["Mermail Abyssmegalo"];
  const otherWater = Object.entries(shark.main).filter(([name]) =>
    /^(Atlantean |Mermail |Moulinglacia |Tidal, )/.test(name)
  ).reduce((sum, [, count]) => sum + count, 0) - teus - megalo;
  let hands = 0;
  for (let a = 0; a <= teus; a++) for (let b = 0; b <= megalo; b++) {
    for (let c = 0; c <= n - a - b; c++) {
      if ((a && a+b+c >= 2) || (b && a+b+c >= 3)) {
        hands += choose(teus, a) * choose(megalo, b) * choose(otherWater, c) *
          choose(40 - otherWater - teus - megalo, n-a-b-c);
      }
    }
  }
  return hands / choose(40,n);
}

function modern(name: string, title: string, keys: string[], tip: string): Rival {
  const { main, extra } = builds.find(d => d.name === title)!;
  return {
    name, title, main, extra, tip, threat: keys.join(" or "),
    first: [...negates, "Solemn Strike"], second: negates, early: true,
    pressure: size => atLeastOne(keys.reduce((sum, key) => sum + main[key], 0), size),
  };
}

export const rivals: Rival[] = [
  {
    ...shark, name: "Shark", title: shark.challenge, threat: "Abyss-sphere",
    first: [ash, ...spellTrap, "Solemn Judgment", "Red Reboot"],
    second: [ash, ...spellTrap, "Red Reboot"],
    pressure: size => atLeastOne(shark.main["Abyss-sphere"], size),
    tip: "Chain Ash to the summon from Deck, or remove the Continuous Trap in response. If Abysslinde already arrived, destroying Sphere can give Shark another Mermail. Save a negate for Linde in the grave.",
  },
  {
    ...varis, name: "Varis", title: varis.challenge, threat: "One of 18 attack-response traps",
    first: [...spellTrap, "Red Reboot", "Solemn Judgment"],
    second: [...spellTrap, "Red Reboot", "Lightning Storm", "Hey, Trunade!"],
    pressure: size => atLeastOne(attackTraps.reduce((sum, name) => sum + (varis.main as Counts)[name], 0), size),
    tip: "Use removal before attacking, especially before a direct attack into Drowning Mirror Force. Hold a follow-up for Torrential Tribute. Removing one set card can miss, and Varis can set multiple traps.",
  },
  {
    ...playmaker, name: "Playmaker", title: playmaker.challenge, threat: "Herald of Orange Light with another Fairy",
    first: [grave], second: [grave],
    pressure: size => {
      const orange = playmaker.main["Herald of Orange Light"];
      const fairies = Object.entries(playmaker.main).filter(([n]) =>
        /^(Happy Lover|Mystical Capture Chain|Mystical Shine Ball|Herald of |The Agent of Creation)/.test(n)
      ).reduce((s,[,qty]) => s+qty,0);
      return atLeastOne(orange, size) - orange * choose(40 - fairies, size - 1) / choose(40,size);
    },
    tip: "Orange Light sends itself and another Fairy as cost. Chain Called by the Grave targeting Orange Light before its negate resolves. Keep a second starter available if you have no answer.",
  },
  modern("Salamangreat", "Salamangreat Balelynx Link Engine", ["Lady Debug", "Salamangreat Gazelle"],
    "Stop Debug’s search or negate Gazelle’s on-field send. If you let both through, expect Sunlight Wolf to recover Roar or Rage."),
  modern("Orcust", "Orcust Longirsu Machine Link", ["Scrap Recycler", "Armageddon Knight"],
    "Negate the on-summon send before Orcust Knightmare reaches the grave. Keep removal for Galatea if they have an extender."),
  modern("Invoked Shaddoll", "Shaddoll Invoked Fusion Control", ["Aleister the Invoker"],
    "Negate Aleister’s search. When going first, leaving an Extra Deck monster on board lets Shaddoll Fusion use Deck materials, so keep another interruption if possible."),
  modern("Dragon Link", "Borrel Dragon Link Board", ["Starliege Seyfert"],
    "Ash can stop Seyfert’s search even if it sends itself as cost. Use Impermanence or Veiler on summon before that cost, or save them for Striker Dragon."),
];

export function matchup(deck: Opening, rival: Rival, first: boolean) {
  const answers = (first ? rival.first : rival.second).filter(n => deck.main[n]);
  const player = opening(deck, first ? 5 : 6, answers, rival.early);
  const threat = rival.pressure(first ? 6 : 5);
  // Two independently shuffled decks. No estimate of subsequent board states.
  return { ...player, answers, threat, exposed: (player.access - player.answered) * threat };
}
