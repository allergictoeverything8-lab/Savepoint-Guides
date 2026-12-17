import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Search } from "lucide-react";
import {
  defaultStat, equipment, gearById, isWeapon, rankGear, replaceGear,
  slots, stops, unlocks, vocations, type Gear, type Slot, type Stat,
} from "./equipment-data";
import "./equipment.css";

type Props = {
  stage: number;
  vocation: string;
  setVocation: (value: string) => void;
  equipped: string[];
  setEquipped: (next: string[]) => void;
  owned: string[];
  setOwned: (next: string[]) => void;
};

const stats: Stat[] = ["physical", "magick", "knockdown", "weight"];
const titles = (slot: Slot): Record<Stat, string> => isWeapon(slot)
  ? { physical: "Strength", magick: "Magick", knockdown: "Knockdown power", weight: "Weight" }
  : { physical: "Defense", magick: "Magick defense", knockdown: "Knockdown resistance", weight: "Weight" };
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const normalize = (text: string) => text.toLowerCase().replace(/['’]/g, "").replace(/[- ]+/g, " ").trim();
const pageSize = 8;

function Stats({ item, current, goal }: { item: Gear; current?: Gear; goal: Stat }) {
  const names = titles(item.slot);
  return <dl className="eq-stats">
    {stats.map(stat => {
      const diff = current ? +(item[stat] - current[stat]).toFixed(2) : 0;
      const better = stat === "weight" ? diff < 0 : diff > 0;
      return <div key={stat} data-priority={goal === stat}>
        <dt>{names[stat]}</dt>
        <dd>{number.format(item[stat])}{stat === "weight" && " kg"}
          {current && current !== item && (
            <span data-trend={!diff ? "flat" : better ? "up" : "down"}>
              {diff === 0 ? "±0" : (diff > 0 ? "+" : "−") + number.format(Math.abs(diff))}
            </span>
          )}
        </dd>
      </div>;
    })}
  </dl>;
}

function Source({ href, label }: { href: string; label: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={13} aria-hidden /></a>;
}

export default function Equipment({ stage, vocation, setVocation, equipped, setEquipped, owned, setOwned }: Props) {
  const [picked, setPicked] = useState<Slot>("Weapon");
  const [priority, setPriority] = useState<Stat>();
  const [later, setLater] = useState(false);
  const [mine, setMine] = useState(false);
  const [query, setQuery] = useState("");
  const [gold, setGold] = useState("");
  const [crystals, setCrystals] = useState("");
  const [family, setFamily] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const showShield = vocation === "Fighter" || vocation === "Warfarer";
  const slot = !showShield && picked === "Shield" ? "Weapon" : picked;
  const goal = priority ?? defaultStat(vocation, slot);
  const names = titles(slot);
  const [unlock, condition] = unlocks[vocation] ?? [0, ""];
  const loadout = equipped.flatMap(id => gearById.get(id) ?? []);
  const current = loadout.find(item => item.slot === slot && item.forVocations.includes(vocation));
  const hidden = loadout.filter(item => !item.forVocations.includes(vocation));
  const mainHand = loadout.find(item => item.slot === "Weapon" && item.forVocations.includes(vocation));
  const checkShield = vocation === "Warfarer" && loadout.some(item => item.slot === "Shield")
    && mainHand && mainHand.family !== "Swords" && mainHand.family !== "Maces";
  const has = (item: Gear) => owned.includes(item.id) || equipped.includes(item.id);
  const items = equipment.filter(item => item.slot === slot && item.forVocations.includes(vocation));
  const families = [...new Set(items.map(item => item.family).filter(Boolean))];
  const future = (item: Gear) => Math.max(unlock, item.stage) > stage && !has(item);
  const filtered = items.filter(item => {
    if (mine && !has(item)) return false;
    if (!later && future(item)) return false;
    if (family && families.includes(family as Gear["family"]) && family !== item.family) return false;
    if (!normalize(item.name + " " + item.location).includes(normalize(query))) return false;
    if (has(item) || item.unit === "Reward") return true;
    const budget = item.unit === "WLC" ? crystals : gold;
    return budget === "" || item.cost <= Number(budget);
  });
  const ranked = rankGear(filtered, goal, [...owned, ...equipped]);
  const routeLater = items.filter(future).length;
  const first = ranked[0];
  const projected = first && current ? +(first[goal] - current[goal]).toFixed(2) : 0;
  const improvement = goal === "weight" ? projected < 0 : projected > 0;

  function chooseSlot(value: Slot) {
    setPicked(value);
    setPriority(undefined);
    setFamily("");
    setLimit(pageSize);
    setQuery("");
  }
  function resetFilters() {
    setQuery(""); setGold(""); setCrystals(""); setFamily(""); setMine(false); setLimit(pageSize);
  }
  function equip(item: Gear) {
    if (!owned.includes(item.id)) setOwned([...owned, item.id]);
    setEquipped(replaceGear(equipped, item));
  }

  return <section className="eq-tool" aria-label="Equipment comparison">
    <div className="eq-intro">
      <strong>Stage {stage + 1} · {stops[stage]}</strong>
      <span>{equipment.length} selected base-game items · Reported base stats</span>
    </div>
    <div className="eq-panel">
      <div className="eq-row">
        <label>Vocation
          <select value={vocation} onChange={e => {
            setVocation(e.target.value);
            chooseSlot(slot === "Shield" && !["Warfarer", "Fighter"].includes(e.target.value) ? "Weapon" : slot);
          }}>{vocations.map(v => <option key={v}>{v}</option>)}</select>
        </label>
        <label>Equipment slot
          <select value={slot} onChange={e => chooseSlot(e.target.value as Slot)}>
            {slots.filter(s => s !== "Shield" || showShield).map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Prioritize
          <select value={goal} onChange={e => setPriority(e.target.value as Stat)}>
            {stats.map(stat => <option value={stat} key={stat}>{stat === "weight" ? "Lightest" : names[stat]}</option>)}
          </select>
        </label>
      </div>
      {condition && <p className="eq-note">Stage {unlock + 1} on this route · {condition}</p>}
      <div className="eq-row eq-search">
        <label><span><Search size={14} aria-hidden /> Item or location</span>
          <input type="search" value={query} placeholder="Search this slot" onChange={e => { setQuery(e.target.value); setLimit(pageSize); }} />
        </label>
        {families.length > 1 && <label>Weapon type
          <select value={family} onChange={e => setFamily(e.target.value)}>
            <option value="">All types</option>
            {families.map(name => <option key={name}>{name}</option>)}
          </select>
        </label>}
        <label>Max gold
          <input type="text" inputMode="numeric" maxLength={9} value={gold} placeholder="No limit" onChange={e => setGold(e.target.value.replace(/\D/g, ""))} />
        </label>
        {(stage >= 7 || later || crystals !== "") && <label>Max WLC
          <input type="text" inputMode="numeric" maxLength={6} value={crystals} placeholder="No limit" onChange={e => setCrystals(e.target.value.replace(/\D/g, ""))} />
        </label>}
      </div>
      <div className="eq-controls">
        <label><input type="checkbox" checked={mine} onChange={e => setMine(e.target.checked)} /> Owned only</label>
        {stage < 7 && <label><input type="checkbox" checked={later} onChange={e => setLater(e.target.checked)} /> Show later stages</label>}
        {(mine || gold || crystals || query || family) && <button type="button" onClick={resetFilters}>Clear filters</button>}
      </div>
    </div>
    <div className="eq-loadout">
      <strong>Equipped</strong>
      {loadout.length === 0 && <span>Equip an item to see differences for that slot.</span>}
      {loadout.filter(item => !hidden.includes(item)).map(item => (
        <button type="button" key={item.id} aria-pressed={item === current} onClick={() => chooseSlot(item.slot)}>
          {item.slot} · {item.name}
        </button>
      ))}
      {hidden.length > 0 && <span>Inactive for {vocation} · {hidden.map(i => i.name).join(", ")}</span>}
      {checkShield && <span>Switch to a sword or mace to use your shield with this setup.</span>}
    </div>

    <div className="eq-summary" aria-live="polite">
      {first ? <>
        <strong>{first.name}</strong>
        {current && improvement && <> {goal === "weight" ? "saves" : "adds"} {number.format(Math.abs(projected))} {goal === "weight" ? "kg" : names[goal].toLowerCase()} over {current.name}.</>}
        {current && !improvement && <> · No {names[goal].toLowerCase()} improvement over {current.name} in these results.</>}
        {!current && <> · {goal === "weight" ? "Lowest weight" : "Highest " + names[goal].toLowerCase()} among these matches.</>}
        {future(first) && <> Planned for stage {Math.max(unlock, first.stage) + 1}.</>}
        <small>{ranked.length} {ranked.length === 1 ? "match" : "matches"}{current && " · Differences vs. " + current.name}</small>
      </> : <>
        <strong>No matching {slot.toLowerCase()} items.</strong>
        {!later && routeLater > 0 && !mine ? <button type="button" onClick={() => setLater(true)}>Include later stages</button> :
          <button type="button" onClick={resetFilters}>Clear filters</button>}
      </>}
    </div>

    <div className="eq-list">
      {ranked.slice(0, limit).map(item => {
        const active = item === current;
        return <article className="eq-item" key={item.id} data-active={active}>
          <header>
            <div><small>{item.family ?? item.slot} · Stage {Math.max(unlock, item.stage) + 1}{future(item) && " · Later"}</small>
              <h3>{item.name}</h3></div>
            <strong>{item.unit === "Reward" ? "Loot / reward" : number.format(item.cost) + " " + item.unit}</strong>
          </header>
          <Stats item={item} current={current} goal={goal} />
          <p><Source href={item.url} label={item.location} /></p>
          {item.condition && <p>{item.condition}</p>}
          <footer>
            <div className="eq-links">
              <Source href={item.statsUrl} label="Stats" />
              {item.classUrl && <Source href={item.classUrl} label="Vocations" />}
            </div>
            <div className="eq-actions">
              {!active && <button type="button" aria-pressed={has(item)}
                aria-label={"Owned " + item.name}
                onClick={() => setOwned(has(item) ? owned.filter(id => id !== item.id) : [...owned, item.id])}>
                {has(item) && <Check size={14} aria-hidden />} Owned
              </button>}
              <button type="button" aria-label={(active ? "Unequip " : "Equip ") + item.name}
                className="eq-equip" onClick={() => equip(item)}>{active ? "Unequip" : "Equip"}</button>
            </div>
          </footer>
        </article>;
      })}
    </div>
    {ranked.length > limit && <button type="button" className="eq-more" onClick={() => setLimit(limit + pageSize)}>
      Show {Math.min(pageSize, ranked.length - limit)} more <ChevronDown size={16} aria-hidden />
    </button>}
    <details className="eq-method">
      <summary>How to read the comparisons</summary>
      <p>Base stats and shop listings come from the linked community references, reviewed December 17, 2026. They may differ by patch. Compare the item in game before spending rare resources.</p>
      <p>Stages follow the guide’s route. Visiting a shop earlier can put you ahead of it. Each entry shows one way to get the item. Quests, stock changes and missed rewards still matter.</p>
      <p>Only the selected base stat sets the order. Ties favor owned items, then lighter gear. Lower weight is better. Check enchantments, enhancements, resistances and special effects in game before buying. Strength and Magick are separate stats and do not predict final damage.</p>
      <p>Gold and Wyrmslife Crystals (WLC) have separate per-item limits. Set either to zero to skip those purchases. Discounts vary. Owned gear and rewards bypass spending limits.</p>
      <p>Equip marks the item owned and replaces that slot in your saved comparison. Unequip keeps ownership. This planner tracks one weapon at a time even for Warfarer. Shields pair with a sword or mace.</p>
    </details>
  </section>;
}
