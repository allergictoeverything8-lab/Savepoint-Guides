import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  ExternalLink,
  Gift,
  Hourglass,
  Info,
  Lightbulb,
  ListChecks,
  MapPin,
  ScrollText,
  TriangleAlert,
  Trophy,
  Undo2,
  Zap,
} from "lucide-react";
import type { GuideBlock } from "../types";
import { Link } from "react-router-dom";
import { getSectionChecklists, percentage } from "../guide-utils";
import { useSavedState } from "../saved-state";
import { getGame } from "../data/games";
import { questKey, route, type Profile, type Tasks } from "../tools/planning";
import { useProgress } from "../progress";
import type { GuideSection, SideQuestWalkthrough } from "../types";
import { classifyQuest, questTypeLabel } from "../quest-classification";
import { getCardDuelAcquisition } from "../data/yugioh-duel-sources";
import { getDeckRecipe } from "../data/yugioh-deck-recipes";
import { checkDeckLimits } from "../tools/limits";

function ProseBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "prose" }>;
}) {
  return (
    <div className="prose-block">
      {block.title && <h3>{block.title}</h3>}
      {block.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function CalloutBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "callout" }>;
}) {
  const Icon =
    block.tone === "warning"
      ? TriangleAlert
      : block.tone === "tip"
        ? Lightbulb
        : Info;

  return (
    <aside className={`callout callout--${block.tone}`}>
      <div className="callout__icon">
        <Icon size={19} />
      </div>
      <div>
        <h3>{block.title}</h3>
        <p>{block.body}</p>
      </div>
    </aside>
  );
}

function StepsBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "steps" }>;
}) {
  return (
    <div className="steps-block">
      {block.title && <h3>{block.title}</h3>}
      <ol className="step-list">
        {block.items.map((item, index) => (
          <li key={item.title} className="step-item">
            <span className="step-item__number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ChecklistBlockView({
  block,
  gameId,
}: {
  block: Extract<GuideBlock, { type: "checklist" }>;
  gameId: string;
}) {
  const { isItemComplete, toggleItem, countCompleted } = useProgress();
  const itemIds = block.items.map((item) => item.id);
  const completed = countCompleted(gameId, itemIds);
  const percent = percentage(completed, itemIds.length);

  return (
    <fieldset className="checklist-block">
      <legend className="sr-only">{block.title}</legend>
      <div className="checklist-block__header">
        <div>
          <h3>{block.title}</h3>
          {block.description && <p>{block.description}</p>}
        </div>
        <span className="checklist-block__count">
          {completed}/{itemIds.length}
        </span>
      </div>
      <div className="checklist-block__progress" aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className="checklist-items">
        {block.items.map((item) => {
          const checked = isItemComplete(gameId, item.id);
          const inputId = `check-${gameId}-${item.id}`;
          return (
            <div
              className={`checklist-item ${checked ? "is-complete" : ""}`}
              key={item.id}
            >
              <input
                id={inputId}
                type="checkbox"
                checked={checked}
                onChange={() => toggleItem(gameId, item.id)}
              />
              <label htmlFor={inputId}>
                <span className="checklist-item__box" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                <span className="checklist-item__copy">
                  <span className="checklist-item__label">{item.label}</span>
                  {item.detail && (
                    <span className="checklist-item__detail">{item.detail}</span>
                  )}
                </span>
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

function TableBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "table" }>;
}) {
  return (
    <div className="table-block">
      {block.title && <h3>{block.title}</h3>}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {block.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${cell}-${cellIndex}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LinksBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "links" }>;
}) {
  return (
    <div className="links-block">
      <h3>{block.title}</h3>
      <div className="source-links">
        {block.items.map((item) => {
          const content = (
            <>
              <span>{item.label}</span>
              {item.url.startsWith("/") ? (
                <ArrowRight size={16} />
              ) : (
                <ExternalLink size={16} />
              )}
            </>
          );

          return item.url.startsWith("/") ? (
            <Link to={item.url} key={item.url}>
              {content}
            </Link>
          ) : (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              key={item.url}
            >
              {content}
            </a>
          );
        })}
      </div>
    </div>
  );
}

function QuestBlock({
  gameId, block,
}: {
  gameId: string;
  block: Extract<GuideBlock, { type: "quest" }>;
}) {
  const [tasks, update] = useSavedState<Tasks>("tasks",{});
  const key = questKey(gameId,block.id);
  const questType = block.questType ?? classifyQuest(block.id);

  return (
    <section className="quest-block" id={`quest-${block.id}`}>
      <header className="quest-block__header">
        <div className="quest-block__labels">
          <span className="quest-block__eyebrow">
            <ScrollText size={13} />
            Detailed quest walkthrough
          </span>
          <span className={`quest-type quest-type--${questType}`}>
            {questTypeLabel(questType)}
          </span>
          {block.timed && (
            <span className="timed-badge">
              <Hourglass size={11} />
              Time-sensitive
            </span>
          )}
        </div>
        <h3>{block.title}</h3>
        {block.id.includes("-optional-") && !block.id.includes("-dark-arisen-") && <div className="sp-row sp-track">
          <label className="sp-picker">Planner status
            <select aria-label={"Planner status for "+block.title} value={tasks[key]??""} onChange={e=>{
              const status = e.target.value;
              update(prev=>{
                const out = {...prev};
                if (status==="done" || status==="active" || status==="skip") out[key]=status;
                else delete out[key];
                return out;
              });
            }}>
              <option value="">Open</option><option value="active">Started</option>
              <option value="done">Done</option><option value="skip">Skipped</option>
            </select>
          </label>
          <Link className="sp-link" to={"/tools/"+gameId+"/planner"}>Open planner →</Link>
        </div>}
      </header>

      <dl className="quest-meta">
        <div>
          <dt>
            <MapPin size={14} /> Start / trigger
          </dt>
          <dd>{block.start}</dd>
        </div>
        <div>
          <dt>
            <Clock3 size={14} /> Timing / failure
          </dt>
          <dd>{block.timing}</dd>
        </div>
        {block.reward && (
          <div>
            <dt>
              <Gift size={14} /> Reward / unlock
            </dt>
            <dd>{block.reward}</dd>
          </div>
        )}
      </dl>

      <ol className="quest-steps">
        {block.steps.map((step, index) => (
          <li key={`${block.id}-step-${index}`}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>

      {block.choices && block.choices.length > 0 && (
        <div className="quest-choices">
          <h4>Choices and consequences</h4>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Choice</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {block.choices.map((choice) => (
                  <tr key={choice.label}>
                    <td>{choice.label}</td>
                    <td>{choice.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {block.tips && block.tips.length > 0 && (
        <div className="quest-tips">
          <h4>Practical advice</h4>
          <ul>
            {block.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function SideQuestCard({ sideQuest }: { sideQuest: SideQuestWalkthrough }) {
  return (
    <article className="sidequest-walkthrough">
      <header className="sidequest-walkthrough__header">
        <div className="quest-type-stack">
          <span className="quest-type quest-type--side">Side / optional</span>
          {sideQuest.timed && (
            <span className="timed-badge">
              <Hourglass size={11} />
              Time-sensitive
            </span>
          )}
          <span className="sidequest-walkthrough__eyebrow">
            Step-by-step walkthrough
          </span>
        </div>
        <h6>{sideQuest.name}</h6>
      </header>

      <dl className="quest-meta">
        <div>
          <dt>
            <MapPin size={14} /> Start / trigger
          </dt>
          <dd>{sideQuest.start}</dd>
        </div>
        <div>
          <dt>
            <Clock3 size={14} /> Finish / deadline
          </dt>
          <dd>{sideQuest.finish}</dd>
        </div>
        {sideQuest.reward && (
          <div>
            <dt>
              <Gift size={14} /> Reward / unlock
            </dt>
            <dd>{sideQuest.reward}</dd>
          </div>
        )}
      </dl>

      <ol className="quest-steps">
        {sideQuest.steps.map((step, index) => (
          <li key={`${sideQuest.name}-step-${index}`}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>

      {sideQuest.choices && sideQuest.choices.length > 0 && (
        <div className="quest-choices">
          <h4>Choices and consequences</h4>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Choice</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {sideQuest.choices.map((choice) => (
                  <tr key={choice.label}>
                    <td>{choice.label}</td>
                    <td>{choice.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {sideQuest.tips && sideQuest.tips.length > 0 && (
        <div className="quest-tips">
          <h4>Failure points and practical advice</h4>
          <ul>
            {sideQuest.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function deckCardLabel(card: string, copies?: number): string {
  return copies === undefined ? card : `${copies}× ${card}`;
}

function DeckCardListItem({
  card,
  copies,
}: {
  card: string;
  copies?: number;
}) {
  const acquisition = getCardDuelAcquisition(card);

  return (
    <li className="deck-card-source">
      <span className="deck-card-source__name">
        {deckCardLabel(card, copies)}
      </span>
      {acquisition ? (
        <span className="deck-card-source__locations">
          <span>
            <strong>Pack</strong>
            {acquisition.pack}
            {acquisition.packUnlock
              ? ` — unlock: ${acquisition.packUnlock}`
              : ""}
          </span>
          {acquisition.challenge && (
            <span>
              <strong>
                {acquisition.challengeVerified
                  ? "Duelist Challenge · 2 sources"
                  : "Duelist Challenge · reported"}
              </strong>
              {acquisition.challenge}
            </span>
          )}
          {acquisition.campaign && (
            <span>
              <strong>Campaign duel · reported</strong>
              {acquisition.campaign}
            </span>
          )}
          {!acquisition.challenge && !acquisition.campaign && (
            <span>
              <strong>Alternate source</strong>
              No corroborated Challenge/Campaign source; use the pack or in-game search.
            </span>
          )}
        </span>
      ) : (
        <span className="deck-card-source__locations">
          <span>
            <strong>Source</strong>
            Verify this card in the in-game Card Shop search.
          </span>
        </span>
      )}
    </li>
  );
}

function DeckBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "deck" }>;
}) {
  const powerLabel = {
    meta: "Meta pick",
    strong: "Strong rogue",
    fun: "Fun rogue",
  };
  const difficultyLabel = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
  };

  return (
    <section className="deck-block" id={`deck-${block.id}`}>
      <header className="deck-block__header">
        <span className="deck-block__eyebrow">
          <ScrollText size={13} />
          Deck build appendix
        </span>
        <h3>{block.title}</h3>
        {block.summary && <p>{block.summary}</p>}
      </header>
      <div className="deck-builds">
        {block.builds.map((deck) => {
          const recipe = getDeckRecipe(deck.name);
          const limits = recipe && checkDeckLimits([...recipe.main, ...recipe.extra]);
          const extraCount = recipe?.extra.reduce((sum, card) => sum + card.count, 0) ?? 0;
          return (
          <article className="deck-build" key={deck.name}>
            <header className="deck-build__header">
              <div className="deck-build__badges">
                <span className={`deck-power deck-power--${deck.power}`}>
                  {powerLabel[deck.power]}
                </span>
                <span className="deck-build__badge">
                  {difficultyLabel[deck.difficulty]}
                </span>
                <span className="deck-build__badge">{deck.era}</span>
                <span className="deck-build__badge">{deck.style}</span>
              </div>
              <h4>{deck.name}</h4>
              <p>{deck.summary}</p>
            </header>
            <p className="deck-build__source">
              <ScrollText size={14} />
              <span>
                <strong>Theme/source notes</strong>
                {deck.source}
              </span>
            </p>
            {deck.legalityNote && (
              <p className="deck-build__legality">
                <Info size={14} />
                <span>
                  <strong>Format note</strong>
                  {deck.legalityNote}
                </span>
              </p>
            )}
            {recipe ? (
              <div className="deck-recipe">
                {limits && (limits.violations.length > 0 || limits.unknown.length > 0) && (
                  <aside className="callout callout--warning">
                    <div className="callout__icon"><TriangleAlert size={18} /></div>
                    <div>
                      <h5>Review before Ranked · March 2020 list</h5>
                      {limits.violations.map(({ name, count, limit }) => (
                        <p key={name}>
                          <strong>{name}</strong> · {limit === 0
                            ? `Forbidden. Replace ${count === 1 ? "this card" : `all ${count} copies`}.`
                            : `Reduce from ${count} to ${limit} ${limit === 1 ? "copy" : "copies"}.`}
                        </p>
                      ))}
                      {limits.unknown.length > 0 && (
                        <p>Check these names in the game · {limits.unknown.join(", ")}</p>
                      )}
                    </div>
                  </aside>
                )}
                <div className="deck-recipe__header">
                  <h5>Main Deck · {recipe.main.reduce((sum, card) => sum + card.count, 0)} cards</h5>
                  <Link
                    className="button button--quiet"
                    aria-label={`Test ${deck.name} in Deck lab`}
                    to={`/tools/yugioh-legacy-link-evolution/lab?${new URLSearchParams({ deck: deck.name })}`}
                  >
                    Deck lab <ArrowRight size={14} />
                  </Link>
                  <Link
                    className="button button--quiet"
                    aria-label={`Open ${deck.name} in Collection`}
                    to={`/tools/yugioh-legacy-link-evolution/collection?${new URLSearchParams({ deck: deck.name })}`}
                  >
                    Open in Collection <ArrowRight size={14} />
                  </Link>
                </div>
                {(
                  [
                    ["monster", "Monsters"],
                    ["spell", "Spells"],
                    ["trap", "Traps"],
                  ] as const
                ).map(([kind, label]) => {
                  const cards = recipe.main.filter(
                    (card) => card.kind === kind,
                  );
                  if (cards.length === 0) return null;
                  const count = cards.reduce(
                    (sum, card) => sum + card.count,
                    0,
                  );
                  return (
                    <div className="deck-recipe__group" key={kind}>
                      <h6>
                        {label} · {count}
                      </h6>
                      <ul>
                        {cards.map((card) => (
                          <DeckCardListItem
                            card={card.name}
                            copies={card.count}
                            key={card.name}
                          />
                        ))}
                      </ul>
                    </div>
                  );
                })}
                {recipe.extra.length > 0 && (
                  <div className="deck-recipe__group deck-recipe__group--extra">
                    <h6>
                      Extra Deck · {extraCount} card{extraCount === 1 ? "" : "s"}
                    </h6>
                    <ul>
                      {recipe.extra.map((card) => (
                        <DeckCardListItem
                          card={card.name}
                          copies={card.count}
                          key={card.name}
                        />
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="deck-build__lists">
                <div>
                  <h5>Core engine</h5>
                  <ul>
                    {deck.core.map((card) => (
                      <DeckCardListItem card={card} key={card} />
                    ))}
                  </ul>
                </div>
                <div>
                  <h5>Flex / tech</h5>
                  <ul>
                    {deck.flex.map((card) => (
                      <DeckCardListItem card={card} key={card} />
                    ))}
                  </ul>
                </div>
              </div>
            )}
            <div className="deck-build__plan">
              <h5>How it plays</h5>
              <ol>
                {deck.plan.map((step, index) => (
                  <li key={`${deck.name}-${index}`}>
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}

function TreasureBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "treasure" }>;
}) {
  const priorityLabel = {
    now: "Detour now",
    "on-the-way": "On the way",
    later: "Come back later",
  };

  return (
    <section className="treasure-block" id={`treasure-${block.id}`}>
      <header className="treasure-block__header">
        <span className="treasure-block__eyebrow">
          <Trophy size={13} />
          Treasure & power-up route
        </span>
        <h3>{block.title}</h3>
        {block.summary && <p>{block.summary}</p>}
      </header>
      <div className="treasure-pickups">
        {block.pickups.map((pickup) => (
          <article className="treasure-pickup" key={pickup.name}>
            <header className="treasure-pickup__header">
              <span
                className={`treasure-priority treasure-priority--${pickup.priority}`}
              >
                {priorityLabel[pickup.priority]}
              </span>
              <h4>{pickup.name}</h4>
            </header>
            <dl className="quest-meta">
              <div>
                <dt>
                  <MapPin size={14} /> Location
                </dt>
                <dd>{pickup.location}</dd>
              </div>
              <div>
                <dt>
                  <Clock3 size={14} /> When to go out of your way
                </dt>
                <dd>{pickup.timing}</dd>
              </div>
              <div>
                <dt>
                  <Trophy size={14} /> Why it is a power-up
                </dt>
                <dd>{pickup.payoff}</dd>
              </div>
            </dl>
            <ol className="quest-steps">
              {pickup.steps.map((step, index) => (
                <li key={`${pickup.name}-${index}`}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            {pickup.tips && pickup.tips.length > 0 && (
              <div className="quest-tips">
                <h4>Practical advice</h4>
                <ul>
                  {pickup.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function PlanStage({gameId, story}: {gameId:string;story:string}) {
  const [,setProfiles] = useSavedState<Record<string,Partial<Profile>>>("profiles",{});
  const game = getGame(gameId);
  if (!game) return null;
  const index = route(game).stages.findIndex(s => s.story === story);
  if (index < 0) return null;
  return <Link className="sp-link" to={"/tools/"+gameId+"/planner"} onClick={()=>{
    setProfiles(previous=>({...previous,[gameId]:{...previous[gameId],stage:index}}));
  }}>Set as my current stage →</Link>;
}

function ItineraryBlock({
  block,
  gameId,
}: {
  block: Extract<GuideBlock, { type: "itinerary" }>;
  gameId: string;
}) {
  return (
    <section className="itinerary-block" id={`itinerary-${block.id}`}>
      <header className="itinerary-block__header">
        <span>
          <ListChecks size={13} /> Integrated story + power route
        </span>
        <h3>{block.title}</h3>
      </header>

      <div className="itinerary-stages">
        {block.stages.map((stage, index) => (
          <article className="itinerary-stage" key={`${block.id}-${index}`}>
            <header className="itinerary-stage__header">
              <span className="itinerary-stage__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="quest-type-stack">
                  <span className="quest-type quest-type--main">
                    Suggested route
                  </span>
                  {stage.timed?.map((timedQuest) => (
                    <span className="timed-badge" key={timedQuest}>
                      <Hourglass size={11} />
                      {timedQuest}
                    </span>
                  ))}
                </div>
                <h4>{stage.story}</h4>
                {stage.summary && <p>{stage.summary}</p>}
                <PlanStage gameId={gameId} story={stage.story}/>
              </div>
            </header>

            <ol className="itinerary-stage__objectives">
              {stage.objectives.map((objective, objectiveIndex) => (
                <li key={`${block.id}-${index}-${objectiveIndex}`}>
                  {objective}
                </li>
              ))}
            </ol>

            <aside className="itinerary-detour">
              <span className="itinerary-detour__eyebrow">
                <Compass size={14} />
                Take a break from the story
              </span>
              <h5>{stage.detour.title}</h5>
              <div className="itinerary-detour__brief">
                <p>
                  <strong>Leave the story here</strong>
                  {stage.detour.when}
                </p>
                <p>
                  <strong>Why this detour is worth it</strong>
                  {stage.detour.why}
                </p>
              </div>
              {stage.detour.optionalSection && (
                <Link
                  className="itinerary-detour__link"
                  to={`/game/${gameId}/${stage.detour.optionalSection.id}`}
                >
                  <span>
                    <strong>
                      Go to Optional Content {stage.detour.optionalSection.number}
                    </strong>
                    <small>
                      {stage.detour.optionalSection.label}
                      {stage.sideQuests?.length
                        ? ` · ${stage.sideQuests.length} full ${
                            stage.sideQuests.length === 1
                              ? "walkthrough"
                              : "walkthroughs"
                          }`
                        : ""}
                    </small>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              )}
            </aside>

            {stage.sideQuests && stage.sideQuests.length > 0 && (
              <div className="itinerary-sidequests">
                <h5>
                  At this stop — full steps in Optional Content{" "}
                  {stage.detour.optionalSection?.number ?? "the directory"}
                </h5>
                <ul className="itinerary-sidequest-list">
                  {stage.sideQuests.map((sideQuest) => (
                    <li key={`${stage.story}-${sideQuest.name}`}>
                      <strong>{sideQuest.name}</strong>
                      {sideQuest.timed && (
                        <span className="timed-badge"><Hourglass size={11} /> Time-sensitive</span>
                      )}
                      <span>{sideQuest.reward ?? sideQuest.finish}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {stage.treasures && stage.treasures.length > 0 && (
              <div className="itinerary-sidequests itinerary-treasures">
                <h5>
                  Treasure & power-ups — when to leave the story for loot
                </h5>
                <ul className="itinerary-sidequest-list">
                  {stage.treasures.map((pickup) => (
                    <li key={`${stage.story}-${pickup.name}`}>
                      <strong>
                        <span
                          className={`treasure-priority treasure-priority--${pickup.priority}`}
                        >
                          {pickup.priority === "now"
                            ? "Detour now"
                            : pickup.priority === "on-the-way"
                              ? "On the way"
                              : "Later"}
                        </span>
                        {pickup.name}
                      </strong>
                      <span>{pickup.payoff}</span>
                    </li>
                  ))}
                </ul>
                {gameId === "dragons-dogma-2" && (
                  <Link
                    className="itinerary-treasure-link"
                    to={`/game/${gameId}/dd2-treasure-route`}
                  >
                    Open the full treasure & power-up route
                    <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            )}

            {stage.power && (
              <div className="itinerary-stage__power">
                <Undo2 size={15} />
                <span>
                  <strong>Return to the story</strong>
                  <p>{stage.detour.returnWhen}</p>
                  <p className="itinerary-stage__payoff">
                    <b>Power gained:</b> {stage.power}
                  </p>
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function DetourBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "detour" }>;
}) {
  return (
    <section className="power-detour" id={`detour-${block.id}`}>
      <header className="power-detour__header">
        <div className="quest-block__labels">
          <span className="power-detour__eyebrow">
            <Zap size={13} />
            Power detour
          </span>
          <span className="quest-type quest-type--side">
            Side / optional
          </span>
        </div>
        <h3>{block.title}</h3>
      </header>

      <div className="power-detour__brief">
        <div>
          <Clock3 size={16} />
          <span>
            <strong>Leave the story</strong>
            <p>{block.when}</p>
          </span>
        </div>
        <div>
          <Zap size={16} />
          <span>
            <strong>Power goal</strong>
            <p>{block.goal}</p>
          </span>
        </div>
      </div>

      <ol className="power-detour__steps">
        {block.steps.map((step, index) => (
          <li key={`${block.id}-step-${index}`}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>

      <div className="power-detour__payoff">
        <h4>
          <Trophy size={14} /> Power gained
        </h4>
        <ul>
          {block.payoff.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <footer className="power-detour__return">
        <Undo2 size={17} />
        <span>
          <strong>Return to the story when</strong>
          <p>{block.returnWhen}</p>
        </span>
      </footer>
    </section>
  );
}

function FaqBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "faq" }>;
}) {
  return (
    <div className="faq-block">
      {block.title && <h3>{block.title}</h3>}
      <div className="faq-list">
        {block.items.map((item) => (
          <details key={item.question}>
            <summary>
              <span>{item.question}</span>
              <ChevronDown size={17} />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function GuideBlocks({
  section,
  gameId,
}: {
  section: GuideSection;
  gameId: string;
}) {
  return (
    <div className="guide-blocks">
      {section.blocks.map((block, index) => {
        const key = `${section.id}-${block.type}-${index}`;
        switch (block.type) {
          case "prose":
            return <ProseBlock block={block} key={key} />;
          case "callout":
            return <CalloutBlock block={block} key={key} />;
          case "steps":
            return <StepsBlock block={block} key={key} />;
          case "checklist":
            return (
              <ChecklistBlockView block={block} gameId={gameId} key={key} />
            );
          case "table":
            return <TableBlock block={block} key={key} />;
          case "links":
            return <LinksBlock block={block} key={key} />;
          case "quest":
            return <QuestBlock gameId={gameId} block={block} key={key} />;
          case "faq":
            return <FaqBlock block={block} key={key} />;
          case "detour":
            return <DetourBlock block={block} key={key} />;
          case "deck":
            return <DeckBlock block={block} key={key} />;
          case "treasure":
            return <TreasureBlock block={block} key={key} />;
          case "itinerary":
            return <ItineraryBlock block={block} gameId={gameId} key={key} />;
        }
      })}
    </div>
  );
}

export function SectionProgress({
  section,
  gameId,
}: {
  section: GuideSection;
  gameId: string;
}) {
  const { countCompleted } = useProgress();
  const checklists = getSectionChecklists(section);
  const itemIds = checklists.flatMap((checklist) =>
    checklist.items.map((item) => item.id),
  );
  if (itemIds.length === 0) return null;
  const completed = countCompleted(gameId, itemIds);
  return (
    <span>
      {completed}/{itemIds.length}
    </span>
  );
}
