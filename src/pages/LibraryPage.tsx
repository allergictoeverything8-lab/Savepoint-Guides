import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCheck,
  Layers3,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { games } from "../data/games";
import { readingPosition } from "../reading-position";
import {
  getGuideItemIds,
  percentage,
} from "../guide-utils";
import { useProgress } from "../progress";
import { GameCover } from "../components/GameCover";

type LibraryFilter = "all" | "ready" | "planned";

export function LibraryPage() {
  const [filter, setFilter] = useState<LibraryFilter>("all");
  const { countCompleted, resetGame } = useProgress();
  const position = readingPosition();
  const currentGame = position?.game;
  const currentGuide = currentGame?.guide;
  const currentItemIds = currentGuide ? getGuideItemIds(currentGuide) : [];
  const currentCompleted = countCompleted(
    currentGame?.id ?? "",
    currentItemIds,
  );
  const currentPercent = percentage(
    currentCompleted,
    currentItemIds.length,
  );

  const totalItems = games.reduce(
    (total, game) =>
      total + (game.guide ? getGuideItemIds(game.guide).length : 0),
    0,
  );
  const totalCompleted = games.reduce(
    (total, game) =>
      total +
      (game.guide
        ? countCompleted(game.id, getGuideItemIds(game.guide))
        : 0),
    0,
  );

  const visibleGames = useMemo(() => {
    if (filter === "ready") return games.filter((game) => game.guide);
    if (filter === "planned") return games.filter((game) => !game.guide);
    return games;
  }, [filter]);

  const nextSection = position?.section;

  return (
    <div className="library-page page-enter">
      <section className="library-hero">
        <div className="library-hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            Your personal game library
          </p>
          <h1>
            Every adventure.
            <br />
            <em>One clear path.</em>
          </h1>
          <p className="library-hero__intro">
            Deep, practical walkthroughs that keep your build sharp, your
            checklists handy, and your last chapter a click away.
          </p>
        </div>
        <div className="library-hero__stats" aria-label="Library statistics">
          <div>
            <strong>{String(games.length).padStart(2, "0")}</strong>
            <span>Games in your library</span>
          </div>
          <div>
            <strong>{String(totalItems).padStart(2, "0")}</strong>
            <span>Trackable checkpoints</span>
          </div>
          <div>
            <strong>{percentage(totalCompleted, totalItems)}%</strong>
            <span>Overall progress</span>
          </div>
        </div>
      </section>

      {currentGame && currentGuide && nextSection && (
        <section className="continue-section" aria-labelledby="continue-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Pick up where you left off</p>
              <h2 id="continue-title">Continue your journey</h2>
            </div>
            <span className="section-heading__note">
              {currentCompleted} of {currentItemIds.length} checkpoints
            </span>
          </div>

          <article className="continue-card">
            <div className="continue-card__content">
              <div className="continue-card__status">
                <span className="status-badge status-badge--ready">
                  <span className="status-pulse" />
                  {currentCompleted > 0 ? "Guide in progress" : "Current guide"}
                </span>
                <span>{currentGuide.edition}</span>
              </div>
              <h3>{currentGame.title}</h3>
              <p>{currentGame.tagline}</p>

              <div className="continue-card__next">
                <span>Open chapter</span>
                <strong>{nextSection.navLabel}</strong>
                <ArrowRight size={16} />
              </div>

              <div className="progress-row">
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label={`${currentGame.title} guide progress`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={currentPercent}
                >
                  <span style={{ width: `${currentPercent}%` }} />
                </div>
                <strong>{currentPercent}%</strong>
              </div>

              <div className="continue-card__actions">
                <Link
                  className="button button--primary"
                  to={`/game/${currentGame.id}/${nextSection.id}`}
                >
                  {currentCompleted > 0 ? "Open guide" : "Start guide"}
                  <ArrowRight size={17} />
                </Link>
                <Link className="button button--ghost" to={"/tools/"+currentGame.id+"/planner"}>Planner &amp; tools <ArrowUpRight size={15}/></Link>
                {currentCompleted > 0 && (
                  <button
                    type="button"
                    className="button button--ghost"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Reset guide checkpoints for ${currentGame.title}? Planner and inventory data will stay saved.`,
                        )
                      ) {
                        resetGame(currentGame.id);
                      }
                    }}
                  >
                    <RotateCcw size={15} />
                    Reset
                  </button>
                )}
              </div>
            </div>
            <Link
              to={`/game/${currentGame.id}/${nextSection.id}`}
              className="continue-card__cover"
              aria-label={`Open ${currentGame.title} guide`}
            >
              <GameCover game={currentGame} variant="hero" />
            </Link>
          </article>
        </section>
      )}

      <section className="library-section" aria-labelledby="library-title">
        <div className="section-heading section-heading--library">
          <div>
            <p className="eyebrow">Your collection</p>
            <h2 id="library-title">Game library</h2>
          </div>
          <div className="filter-tabs" aria-label="Filter games">
            {(
              [
                ["all", "All games"],
                ["ready", "Guides ready"],
                ["planned", "Planned"],
              ] as const
            ).map(([value, label]) => (
              <button
                type="button"
                key={value}
                className={filter === value ? "is-active" : ""}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="game-grid">
          {visibleGames.map((game) => {
            const itemIds = game.guide ? getGuideItemIds(game.guide) : [];
            const completed = countCompleted(game.id, itemIds);
            const percent = percentage(completed, itemIds.length);
            const destination = game.guide
              ? `/game/${game.id}/${game.guide.sections[0].id}`
              : `/game/${game.id}`;

            return (
              <Link to={destination} className="game-card" key={game.id}>
                <div className="game-card__cover">
                  <GameCover game={game} />
                  <span
                    className={`game-card__badge ${
                      game.guide ? "is-ready" : ""
                    }`}
                  >
                    {game.guide ? (
                      <>
                        <BookOpen size={13} /> Guide ready
                      </>
                    ) : (
                      <>
                        <Layers3 size={13} /> Guide slot
                      </>
                    )}
                  </span>
                  <span className="game-card__arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
                <div className="game-card__body">
                  <p className="game-card__meta">{game.meta}</p>
                  <h3>{game.title}</h3>
                  <p className="game-card__tagline">{game.tagline}</p>
                  <div className="game-card__tags">
                    {game.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="game-card__footer">
                    {game.guide ? (
                      <>
                        <div className="mini-progress">
                          <span style={{ width: `${percent}%` }} />
                        </div>
                        <span>
                          {completed > 0 ? `${percent}% complete` : "Start guide"}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>Ready for verified content</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="library-note">
        <CheckCheck size={23} />
        <div>
          <h3>Pick the rewards that matter to you.</h3>
          <p>
            Each guide is divided into practical chapters with persistent
            checklists, clear stopping points, and source notes. Your next game
            can use the same structure without changing the app.
          </p>
        </div>
      </section>
    </div>
  );
}
