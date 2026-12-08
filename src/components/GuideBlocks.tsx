import {
  Check,
  ChevronDown,
  Clock3,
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
import { getSectionChecklists, percentage } from "../guide-utils";
import { useProgress } from "../progress";
import type { GuideSection } from "../types";
import { classifyQuest, questTypeLabel } from "../quest-classification";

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
        {block.items.map((item) => (
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            key={item.url}
          >
            <span>{item.label}</span>
            <ExternalLink size={16} />
          </a>
        ))}
      </div>
    </div>
  );
}

function QuestBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "quest" }>;
}) {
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
        </div>
        <h3>{block.title}</h3>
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

function ItineraryBlock({
  block,
}: {
  block: Extract<GuideBlock, { type: "itinerary" }>;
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
                    Main / story — do first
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
              </div>
            </header>

            <ol className="itinerary-stage__objectives">
              {stage.objectives.map((objective, objectiveIndex) => (
                <li key={`${block.id}-${index}-${objectiveIndex}`}>
                  {objective}
                </li>
              ))}
            </ol>

            {stage.sideQuests && stage.sideQuests.length > 0 && (
              <div className="itinerary-sidequests">
                <h5>Optional side quests & power — before the next story step</h5>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Side quest / unlock</th>
                        <th scope="col">Type</th>
                        <th scope="col">How and when to start</th>
                        <th scope="col">Finish / no longer available</th>
                        <th scope="col">Power / reward</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stage.sideQuests.map((sideQuest) => (
                        <tr key={`${stage.story}-${sideQuest.name}`}>
                          <td>{sideQuest.name}</td>
                          <td>
                            <div className="quest-type-stack">
                              <span className="quest-type quest-type--side">
                                Side / optional
                              </span>
                              {sideQuest.timed && (
                                <span className="timed-badge">
                                  <Hourglass size={11} />
                                  Timed
                                </span>
                              )}
                            </div>
                          </td>
                          <td>{sideQuest.start}</td>
                          <td>{sideQuest.finish}</td>
                          <td>{sideQuest.reward ?? "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {stage.power && (
              <div className="itinerary-stage__power">
                <Trophy size={15} />
                <span>
                  <strong>Power checkpoint</strong>
                  <p>{stage.power}</p>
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
            return <QuestBlock block={block} key={key} />;
          case "faq":
            return <FaqBlock block={block} key={key} />;
          case "detour":
            return <DetourBlock block={block} key={key} />;
          case "itinerary":
            return <ItineraryBlock block={block} key={key} />;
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