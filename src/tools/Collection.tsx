import { useEffect, useMemo, useState } from "react";
import { currentTitle } from "../data/yugioh-deck-recipes";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpen, Check, ChevronRight, Layers3, Minus, Plus, Search, TriangleAlert } from "lucide-react";
import { useSavedState } from "../saved-state";
import { packUnlocks } from "../data/yugioh-card-acquisition";
import { getCardLimit, limitGroup, limitSources } from "./limits";
import {
  allNames,
  allPacks,
  areas,
  cardPack,
  sourceFor,
  catalog,
  cleanCollection,
  customName,
  deckNames,
  dpCost,
  initialCollection,
  keyOf,
  listText,
  parseList,
  recipes,
  shortPack,
  summarize,
  suggestSwaps,
  type CollectionState,
  type Limit,
  type ListCard,
} from "./collection-model";
import "./collection.css";

const views = ["Deck", "Cards", "Packs", "Import"] as const;
type View = (typeof views)[number];
const labels = ["Forbidden", "Limited", "Semi-limited", "Up to 3"];
const noCards: ListCard[] = [];
type Update = (fn: (old: CollectionState) => CollectionState) => void;
type Target = ReturnType<typeof summarize>;

function CardLine({
  name,
  state,
  update,
  plan,
  zone,
}: {
  name: string;
  state: CollectionState;
  update: Update;
  plan: Target;
  zone?: string;
}) {
  const count = state.counts[name] ?? 0;
  const desired = plan.counts.get(name);
  const source = sourceFor(name);
  const group = limitGroup(name);
  const max = getCardLimit(name, state.overrides);
  const original = getCardLimit(name);
  const limit = max === null ? "Limit unknown" : labels[max];
  const adjust = (delta: number) =>
    update((old) => {
      const counts = { ...old.counts };
      const next = Math.min(3, Math.max(0, (counts[name] ?? 0) + delta));
      if (next) counts[name] = next;
      else delete counts[name];
      return { ...old, counts };
    });
  return (
    <article className="cc-line">
      <div className="cc-line-info">
        <strong>{name}</strong>
        <small>
          {zone && <span>{zone} · </span>}
          {desired !== undefined && (
            <span className={plan.needed.has(name) ? "cc-warn" : "cc-good"}>
              {plan.needed.has(name) ? `Need ${plan.needed.get(name)} more` : "In collection"} ·{" "}
            </span>
          )}
          {source ? shortPack(source.pack) : "Unlisted"}
        </small>
      </div>
      <div className="cc-step" role="group" aria-label={name + " owned"}>
        <button aria-label={"Remove one " + name} disabled={!count} onClick={() => adjust(-1)}>
          <Minus size={16} />
        </button>
        <b aria-live="polite">{count}</b>
        <button aria-label={"Add one " + name} disabled={count >= 3} onClick={() => adjust(1)}>
          <Plus size={16} />
        </button>
      </div>
      <details>
        <summary className={plan.conflicts.has(name) ? "cc-bad" : ""}>
          {limit}
          {state.overrides[group] !== undefined && " · your limit"} · Sources &amp; limits
        </summary>
        <div className="cc-details">
          {source ? (
            <>
              <p>
                <b>{source.pack}</b> ·{" "}
                {state.packs.includes(source.pack) ? "Unlocked" : "Unlock via " + source.packUnlock}
              </p>
              {source.challenge && (
                <p>
                  <b>Challenge</b> · {source.challenge} (
                  {source.challengeVerified ? "two sources" : "reported"})
                </p>
              )}
              {source.campaign && (
                <p>
                  <b>Campaign</b> · {source.campaign} (reported)
                </p>
              )}
            </>
          ) : (
            <p>
              This name is outside the local card index. Check its spelling and availability in Link
              Evolution.
            </p>
          )}
          <label>
            Limit shown in your game
            <select
              aria-label={"Limit for " + name}
              value={state.overrides[group] ?? ""}
              onChange={(event) => {
                const value = event.target.value;
                update((old) => {
                  const overrides = { ...old.overrides };
                  if (!value) delete overrides[group];
                  else overrides[group] = Number(value) as Limit;
                  return { ...old, overrides };
                });
              }}
            >
              <option value="">Default · {original === null ? "unknown" : labels[original]}</option>
              {labels.map((l, i) => (
                <option key={l} value={i}>
                  {i} · {l}
                </option>
              ))}
            </select>
          </label>
          <small>
            This override applies across all recipes and cards that always share this name. You can still own
            three copies.
          </small>
        </div>
      </details>
    </article>
  );
}

function LimitCheck({
  plan,
  state,
  edit,
}: {
  plan: Target;
  state: CollectionState;
  edit: (cards?: ListCard[]) => void;
}) {
  const swaps = useMemo(() => suggestSwaps(state.target, state), [state]);
  const { sizes, sizeOK, limits } = plan;
  const issue = !sizeOK || !!limits.violations.length || !!plan.misplaced.length;
  const manual = [...new Set([...plan.counts.keys()].map(limitGroup))].filter(
    (id) => state.overrides[id] !== undefined,
  ).length;
  return (
    <div className="cc-box">
      <div className="cc-flex">
        <h3>Ranked limits</h3>
        <span className={issue ? "cc-bad" : limits.unknown.length ? "cc-warn" : "cc-good"}>
          {issue ? <TriangleAlert size={15} /> : !limits.unknown.length && <Check size={15} />}
          {issue ? " Changes needed" : limits.unknown.length ? " Review cards" : " Counts pass"}
        </span>
      </div>
      <p>
        Main {sizes.main} · Extra {sizes.extra} · Side {sizes.side}
      </p>
      {!sizeOK && (
        <p className="cc-bad">Use 40–60 Main Deck cards and at most 15 each in the Extra and Side Decks.</p>
      )}
      {plan.misplaced.map(({name, zone}) => (
        <p className="cc-bad" key={zone + name}>{name} belongs in the {zone === "extra" ? "Main" : "Extra"} Deck.</p>
      ))}
      {limits.violations.map((v) => (
        <p key={v.name} className="cc-violation">
          <strong>{v.members.join(" + ")}</strong>
          {" · "}
          {v.count} {v.count === 1 ? "copy" : "copies"}, {v.limit} allowed. Replace {v.count - v.limit}.
        </p>
      ))}
      {limits.unknown.length > 0 && (
        <p className="cc-warn">Unverified names or limits · {limits.unknown.join(", ")}</p>
      )}
      <small>
        Link Evolution · March 2020 list
        {manual > 0 ? ` · ${manual} manual override${manual > 1 ? "s" : ""}` : ""}. Checks deck size, card types and combined copies. Manual limits can differ from multiplayer rules.
      </small>
      {swaps && (
        <div className="cc-recommend">
          <b>Suggested count fix</b>
          <span>Apply the cuts above{swaps.added.length ? " and add " + swaps.added.join(", ") : ""}.</span>
          <small>
            Prioritizes spare cards you own, then unlocked packs. Check the deck’s combos after substitutions.
          </small>
          <button className="cc-link" onClick={() => edit(swaps.cards)}>
            Preview changes <ChevronRight size={16} />
          </button>
        </div>
      )}
      <button className="cc-link" onClick={() => edit()}>
        Edit a custom copy <ChevronRight size={16} />
      </button>
    </div>
  );
}

function SpendingPlan({ plan, openPacks }: { plan: Target; openPacks: () => void }) {
  const { priorities, needed, conflicts } = plan;
  const best = priorities[0];
  const uncovered = [...needed.keys()].filter((n) => !conflicts.has(n) && !cardPack(n));
  return (
    <div className="cc-box">
      <div className="cc-flex">
        <h3>Where to spend DP</h3>
        <button className="cc-link" onClick={openPacks}>
          Set packs <ChevronRight size={15} />
        </button>
      </div>
      {best && (
        <>
          <div className="cc-recommend">
            <b>
              {best.unlocked ? "Try " : "Unlock "}
              {shortPack(best.pack)}
            </b>
            <span>{best.unlocked ? `${dpCost(best.pack)} DP per pack` : packUnlocks[best.pack]}</span>
          </div>
          <p>{best.targets.map((t) => t.missing + "× " + t.name).join(" · ")}</p>
          {!best.unlocked && (
            <p>
              No pack marked as unlocked covers an eligible missing card. Update Packs if you already have
              access.
            </p>
          )}
        </>
      )}
      {!best && (
        <p>
          {!needed.size
            ? "You have all requested copies."
            : "No pack to recommend yet. Resolve limit conflicts or check unlisted cards."}
        </p>
      )}
      {conflicts.size > 0 && (
        <p className="cc-warn">Cards over their combined limit are excluded from spending suggestions.</p>
      )}
      {uncovered.length > 0 && <small>Missing pack data · {uncovered.join(", ")}</small>}
      {priorities.length > 1 && (
        <details>
          <summary>Other packs with missing cards ({priorities.length - 1})</summary>
          {priorities.slice(1).map((p) => (
            <div key={p.pack} className="cc-other">
              <b>
                {shortPack(p.pack)} · {p.copies} missing
              </b>
              <small>
                {p.unlocked ? "Unlocked" : "Unlock via " + packUnlocks[p.pack]} · {dpCost(p.pack)} DP
              </small>
              <small>{p.targets.map((t) => t.missing + "× " + t.name).join(", ")}</small>
            </div>
          ))}
        </details>
      )}
      <small>
        Unlocked packs come first. Each pack ranks by the number of different cards you need per DP, then by
        missing copies. Pull odds and rarity vary.
      </small>
    </div>
  );
}

function ImportList({
  state,
  update,
  names,
  done,
  mode,
  text,
  setText,
  setMode,
}: {
  state: CollectionState;
  update: Update;
  names: string[];
  done: (v: View) => void;
  mode: "counts" | "custom";
  text: string;
  setText: (v: string) => void;
  setMode: (v: "counts" | "custom") => void;
}) {
  const [acceptCustom, setAccept] = useState(false);
  const result = useMemo(() => parseList(text, mode, names), [text, mode, names]);
  const deck = mode === "custom";
  const [warnReplace, setWarn] = useState(false);
  const [preview, setPreview] = useState(false);
  const apply = () => {
    if (deck && state.custom.length && !warnReplace) {
      setWarn(true);
      return;
    }
    update((old) => {
      if (deck) return { ...old, custom: result.cards, target: customName };
      const counts = { ...old.counts };
      result.cards.forEach(({ name, count }) => {
        if (count) counts[name] = count;
        else delete counts[name];
      });
      return { ...old, counts };
    });
    setText("");
    done(deck ? "Deck" : "Cards");
  };
  return (
    <section className="cc-box">
      <h2>Paste a list</h2>
      <label>
        What does the list contain?
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value === "custom" ? "custom" : "counts");
            setWarn(false);
            setAccept(false);
          }}
        >
          <option value="counts">Owned cards</option>
          <option value="custom">My custom deck</option>
        </select>
      </label>
      <p>
        {deck
          ? "Use Main Deck, Extra Deck and Side Deck on separate lines to switch sections. This saves one custom deck without changing your inventory."
          : "Enter the total you own, from 0 to 3. Only listed cards change. Zero clears a card."}{" "}
        One card per line. A name alone counts as one.
      </p>
      <textarea
        rows={7}
        maxLength={450000}
        spellCheck={false}
        value={text}
        aria-label="Card list"
        placeholder={
          deck
            ? "Main Deck\n3x Dark Magician\n2x Magician Navigation\nExtra Deck\n1x Dark Paladin"
            : "3x Dark Magician\nEffect Veiler x1\nAllure of Darkness: 2"
        }
        onChange={(e) => {
          setText(e.target.value);
          setWarn(false);
          setAccept(false);
        }}
      />
      {!!text.trim() && (
        <div className="cc-preview" aria-live="polite">
          <b>
            {result.cards.length} entries · {result.cards.reduce((s, r) => s + r.count, 0)} copies
          </b>
          {result.errors.slice(0, 5).map((error) => (
            <p key={error} className="cc-bad">
              {error}
            </p>
          ))}
          {result.errors.length > 5 && <p>Plus {result.errors.length - 5} more errors.</p>}
          {result.unlisted.length > 0 && (
            <>
              <p className="cc-warn">
                Outside the local index · {result.unlisted.slice(0, 10).join(", ")}
                {result.unlisted.length > 10 && "…"}
              </p>
              <label className="cc-check">
                <input type="checkbox" checked={acceptCustom} onChange={(e) => setAccept(e.target.checked)} />
                Keep unlisted names as typed
              </label>
            </>
          )}
          <details onToggle={(event) => setPreview(event.currentTarget.open)}>
            <summary>Preview changes</summary>
            {preview &&
              result.cards.map((c) => (
                <small key={c.name + c.zone}>
                  {deck ? c.zone : (state.counts[c.name] ?? 0)} → {c.count}× {c.name}
                </small>
              ))}
          </details>
        </div>
      )}
      {warnReplace && (
        <p className="cc-warn">
          This will replace your saved custom deck. Check the preview before confirming.
        </p>
      )}
      <button
        className="cc-action"
        disabled={
          !result.cards.length || !!result.errors.length || (!!result.unlisted.length && !acceptCustom)
        }
        onClick={apply}
      >
        {deck ? (warnReplace ? "Confirm replacement" : "Save custom deck") : "Apply inventory counts"}
      </button>
    </section>
  );
}

export default function Collection() {
  const [raw, save] = useSavedState("collection", initialCollection);
  const [params, setParams] = useSearchParams();
  useEffect(() => {
    const linked = currentTitle(params.get("deck") ?? "");
    if (!linked || !recipes.has(linked)) return;
    save((previous) => ({ ...cleanCollection(previous), target: linked }));
    const next = new URLSearchParams(params);
    next.delete("deck");
    setParams(next, { replace: true });
  }, [params, setParams, save]);
  const state = useMemo(() => cleanCollection(raw), [raw]);
  const update: Update = (fn) => save((prev) => fn(cleanCollection(prev)));
  const [view, setView] = useState<View>("Deck");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(24);
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [mode, setMode] = useState<"counts" | "custom">("counts");
  const [text, setText] = useState("");
  const openImport = (next: "counts" | "custom") => {
    if (mode !== next && text.trim()) {
      if (!window.confirm("Discard the previous unsaved import and start a new list?")) return;
      setText("");
    }
    setMode(next);
    setView("Import");
  };
  const names = useMemo(() => allNames(state), [state]);
  const cards = state.target === customName ? state.custom : (recipes.get(state.target) ?? noCards);
  const plan = useMemo(() => summarize(cards, state), [cards, state]);
  const owned = Object.keys(state.counts).length;
  const closest = useMemo(
    () =>
      !owned || view !== "Deck"
        ? []
        : deckNames
            .map((name) => {
              const info = summarize(recipes.get(name)!, state);
              return { name, info };
            })
            .filter(
              ({ name, info }) =>
                name !== state.target &&
                info.owned > 0 &&
                !info.limits.violations.length &&
                !info.limits.unknown.length &&
                info.sizeOK,
            )
            .sort((a, b) => b.info.owned / b.info.total - a.info.owned / a.info.total)
            .slice(0, 3),
    [view, state, owned],
  );
  const query = keyOf(search);
  const results =
    view !== "Cards"
      ? []
      : names.filter(
          (name) =>
            (!query || keyOf(name).includes(query)) &&
            (filter === "all" ||
              (filter === "owned" && !!state.counts[name]) ||
              (filter === "missing" && plan.needed.has(name)) ||
              cardPack(name) === filter),
        );
  const selectDeck = (name: string) => {
    update((old) => ({ ...old, target: name }));
    setOnlyMissing(false);
  };
  const togglePack = (p: string) =>
    update((old) => ({
      ...old,
      packs: old.packs.includes(p) ? old.packs.filter((x) => x !== p) : [...old.packs, p],
    }));
  return (
    <div className="spcol accent-blue">
      <div className="cc-metrics">
        <span>
          <b>{owned.toLocaleString("en-US")}</b>Card names
        </span>
        <span>
          <b>
            {Object.values(state.counts)
              .reduce((a, b) => a + b, 0)
              .toLocaleString("en-US")}
          </b>
          Copies owned
        </span>
        <span>
          <b>
            {state.packs.length}/{allPacks.length}
          </b>
          Packs unlocked
        </span>
      </div>
      <nav className="cc-nav" aria-label="Collection views">
        {views.map((v) => (
          <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
            {v}
          </button>
        ))}
      </nav>
      {view === "Deck" && (
        <>
          <section className="cc-box">
            <h2>Target deck</h2>
            <label className="sr-only" htmlFor="cc-recipe">
              Choose a deck
            </label>
            <select id="cc-recipe" value={state.target} onChange={(e) => selectDeck(e.target.value)}>
              <option value="">Choose from {deckNames.length} recipes</option>
              {!!state.custom.length && <option>{customName}</option>}
              {deckNames.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            {recipes.has(state.target) && (
              <Link className="sp-link" to={`/tools/yugioh-legacy-link-evolution/lab?${new URLSearchParams({ deck: state.target })}`}>
                Test this build in Deck lab <ChevronRight size={15} />
              </Link>
            )}
            {!!plan.total && (
              <>
                <div className="cc-flex">
                  <b>
                    {plan.owned} of {plan.total} owned
                  </b>
                  <span>{plan.total - plan.owned} missing</span>
                </div>
                <progress value={plan.owned} max={plan.total} aria-label="Deck collection progress" />
              </>
            )}
            {!plan.total && (
              <p>
                Choose a recipe or paste your deck. Mark your packs and enter counts under Cards to see what
                to collect next. Unrecorded cards count as zero.
              </p>
            )}
            <div className="cc-flex">
              <button className="cc-link" onClick={() => openImport("custom")}>
                Paste a deck <ChevronRight size={15} />
              </button>
              <button className="cc-link" onClick={() => openImport("counts")}>
                Paste inventory <ChevronRight size={15} />
              </button>
            </div>
            {!!closest.length && (
              <details>
                <summary>Closest recipes with no known count issues</summary>
                {closest.map(({ name, info }) => (
                  <button className="cc-near" key={name} onClick={() => selectDeck(name)}>
                    <span>{name}</span>
                    <b>
                      {info.owned}/{info.total}
                    </b>
                  </button>
                ))}
              </details>
            )}
          </section>
          {!!plan.total && (
            <>
              <div className="cc-pair">
                <LimitCheck
                  plan={plan}
                  state={state}
                  edit={(revised) => {
                    if (text.trim() && !window.confirm("Replace the unsaved text in Import with this deck?"))
                      return;
                    setText(listText(revised ?? cards));
                    setMode("custom");
                    setView("Import");
                  }}
                />
                <SpendingPlan plan={plan} openPacks={() => setView("Packs")} />
              </div>
              <section className="cc-box">
                <div className="cc-flex">
                  <h2>Deck cards</h2>
                  <label className="cc-check">
                    <input
                      type="checkbox"
                      checked={onlyMissing}
                      onChange={(e) => setOnlyMissing(e.target.checked)}
                    />
                    Missing only
                  </label>
                </div>
                <small>Use − and + for the copies you own. Each name combines all three deck sections.</small>
                {onlyMissing && !plan.needed.size && <p>All requested copies are recorded.</p>}
                {[...plan.counts.keys()]
                  .filter((n) => !onlyMissing || plan.needed.has(n))
                  .map((name) => (
                    <CardLine
                      key={name}
                      name={name}
                      plan={plan}
                      state={state}
                      update={update}
                      zone={areas
                        .map(
                          (zone) =>
                            cards
                              .filter((c) => c.name === name && c.zone === zone)
                              .reduce((sum, c) => sum + c.count, 0) +
                            " " +
                            zone,
                        )
                        .filter((x) => !x.startsWith("0 "))
                        .join(" + ")}
                    />
                  ))}
              </section>
            </>
          )}
        </>
      )}
      {view === "Cards" && (
        <section className="cc-box">
          <h2>Owned cards</h2>
          <small>
            Track up to three copies per card. The index covers {catalog.length.toLocaleString("en-US")} names
            from the Link Evolution shop list. Add unlisted cards under Import.
          </small>
          <div className="cc-pair">
            <label className="cc-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search card names"
                aria-label="Search card names"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisible(24);
                }}
              />
            </label>
            <select
              aria-label="Card filter"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setVisible(24);
              }}
            >
              <option value="all">All cards</option>
              <option value="owned">Owned only</option>
              <option value="missing">Missing from target deck</option>
              {allPacks.map((p) => (
                <option key={p} value={p}>
                  {shortPack(p)}
                </option>
              ))}
            </select>
          </div>
          <small>
            {results.length} results
            {filter === "missing" && !state.target && " · Select a target deck first"}
          </small>
          {results.slice(0, visible).map((name) => (
            <CardLine key={name} name={name} plan={plan} state={state} update={update} />
          ))}
          {results.length > visible && (
            <button className="cc-action" onClick={() => setVisible(visible + 24)}>
              Show more cards
            </button>
          )}
        </section>
      )}
      {view === "Packs" && (
        <section className="cc-box">
          <h2>Unlocked packs</h2>
          <p>
            Check the packs you can buy in your Card Shop. Each pack shows its reported unlock duel and price.
            These selections guide your DP recommendations.
          </p>
          <div className="cc-flex">
            <button
              className="cc-link"
              onClick={() => update((old) => ({ ...old, packs: [...allPacks] }))}
              disabled={state.packs.length === allPacks.length}
            >
              <Layers3 size={15} /> Select all packs
            </button>
            <button
              className="cc-link"
              onClick={() => {
                if (window.confirm("Clear all unlocked pack selections?"))
                  update((old) => ({ ...old, packs: [] }));
              }}
              disabled={!state.packs.length}
            >
              Clear selections
            </button>
          </div>
          <div className="cc-pack-grid">
            {allPacks.map((p) => (
              <label key={p} className="cc-pack">
                <input type="checkbox" checked={state.packs.includes(p)} onChange={() => togglePack(p)} />
                <span>
                  <strong>{shortPack(p)}</strong>
                  <small>
                    {packUnlocks[p]} · {dpCost(p)} DP
                  </small>
                </span>
              </label>
            ))}
          </div>
        </section>
      )}
      {view === "Import" && (
        <ImportList
          state={state}
          update={update}
          names={names}
          done={(v) => {
            setSearch("");
            setFilter("all");
            setOnlyMissing(false);
            setView(v);
          }}
          mode={mode}
          setMode={setMode}
          text={text}
          setText={setText}
        />
      )}
      <details className="cc-box cc-sources">
        <summary>
          <BookOpen size={15} /> Sources &amp; coverage
        </summary>
        <p>
          Shop locations and unlock duels come from community lists. Check them in your version before
          spending DP.
        </p>
        <p>
          These recipes are starting points. The limit check combines Main, Extra and Side Decks, including
          selected cards with shared names. A passing count does not verify the entire deck or its combos.
        </p>
        {limitSources.map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
            {s.label} ↗
          </a>
        ))}
        <a
          href="https://www.yugioh-card.com/ygo_cms/ygo/all/uploads/Rulebook_v9_en.pdf#page=6"
          target="_blank"
          rel="noreferrer"
        >
          Konami · Deck size rules ↗
        </a>
        <a
          href="https://yugipedia.com/wiki/Yu-Gi-Oh%21_Legacy_of_the_Duelist%3A_Link_Evolution/Card_Shop"
          target="_blank"
          rel="noreferrer"
        >
          Yugipedia · Card Shop ↗
        </a>
        <a
          href="https://yugipedia.com/wiki/Grandpa_Muto_pack_%28Link_Evolution%29"
          target="_blank"
          rel="noreferrer"
        >
          Yugipedia · Grandpa Muto pricing ↗
        </a>
        <a href="https://ygoprodeck.com/lod.php" target="_blank" rel="noreferrer">
          YGOPRODeck · Check a card location ↗
        </a>
      </details>
    </div>
  );
}
