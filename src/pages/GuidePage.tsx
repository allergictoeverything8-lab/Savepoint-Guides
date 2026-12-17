import type { CSSProperties } from "react";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Flag,
  Gem,
  Layers3,
  Library,
  ListChecks,
  Map,
  RotateCcw,
  Sword,
} from "lucide-react";
import {
  Link,
  Navigate,
  useNavigate,
  useParams,
} from "react-router-dom";
import { getGame } from "../data/games";
import {
  getGuideItemIds,
  getGuideQuestCount,
  getSectionItemIds,
  percentage,
} from "../guide-utils";
import { toolList } from "../tools/ToolsPage";
import { useProgress } from "../progress";
import { GameCover } from "../components/GameCover";
import { GuideBlocks } from "../components/GuideBlocks";
import type { GuideBlock } from "../types";

const sectionIcons = {
  compass: Compass,
  sword: Sword,
  map: Map,
  gem: Gem,
  flag: Flag,
  list: ListChecks,
};

function NotFoundPage() {
  return (
    <div className="empty-page page-enter">
      <span className="empty-page__code">404</span>
      <h1>That path does not exist.</h1>
      <p>The guide may have moved, or the address may be incomplete.</p>
      <Link to="/" className="button button--primary">
        <Library size={17} /> Back to library
      </Link>
    </div>
  );
}

function PlannedGuide({ gameId }: { gameId: string }) {
  const game = getGame(gameId);
  if (!game) return <NotFoundPage />;

  return (
    <div className="planned-page page-enter">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to library
      </Link>
      <div className="planned-page__grid">
        <div className="planned-page__cover">
          <GameCover game={game} variant="hero" />
        </div>
        <div className="planned-page__content">
          <p className="eyebrow">Guide slot · Content not started</p>
          <h1>{game.title}</h1>
          <p className="planned-page__tagline">{game.tagline}</p>
          <p className="planned-page__description">{game.description}</p>
          <div className="planned-features">
            <div>
              <BookOpen size={19} />
              <span>
                <strong>Chapter-based guidance</strong>
                <small>Break the game into a route that is easy to follow.</small>
              </span>
            </div>
            <div>
              <Check size={19} />
              <span>
                <strong>Persistent checklists</strong>
                <small>Track quests, collectibles, builds, and unlock conditions.</small>
              </span>
            </div>
            <div>
              <ListChecks size={19} />
              <span>
                <strong>Searchable objectives</strong>
                <small>Every checkpoint joins the same global search index.</small>
              </span>
            </div>
          </div>
          <p className="planned-page__note">
            This is intentionally a placeholder. Add verified guide content
            before publishing walkthrough steps for this game.
          </p>
        </div>
      </div>
    </div>
  );
}

export function GuidePage() {
  const { gameId, sectionId } = useParams();
  const navigate = useNavigate();
  const game = getGame(gameId);
  const { countCompleted, resetGame } = useProgress();

  useEffect(() => {
    if (!sectionId) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("guide-chapter")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [sectionId]);

  if (!game) return <NotFoundPage />;
  if (!game.guide) return <PlannedGuide gameId={game.id} />;

  const guide = game.guide;
  const activeSection =
    guide.sections.find((section) => section.id === sectionId) ??
    guide.sections[0];
  const activeIndex = guide.sections.indexOf(activeSection);

  if (sectionId && sectionId !== activeSection.id) {
    return (
      <Navigate
        to={`/game/${game.id}/${activeSection.id}`}
        replace
      />
    );
  }

  const itemIds = getGuideItemIds(guide);
  const completed = countCompleted(game.id, itemIds);
  const percent = percentage(completed, itemIds.length);
  const questCount = getGuideQuestCount(guide);
  const nextSection = guide.sections[0];

  const goToSection = (id: string) => {
    navigate(`/game/${game.id}/${id}`);
    window.requestAnimationFrame(() => {
      document.getElementById("guide-chapter")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <div className="guide-page page-enter">
      <div className="breadcrumbs">
        <Link to="/">Library</Link>
        <span>/</span>
        <span>{game.shortTitle}</span>
      </div>

      <section className={`guide-hero accent-${game.accent}`}>
        <div className="guide-hero__copy">
          <p className="eyebrow">
            <BookOpen size={14} />
            Walkthrough · {guide.edition}
          </p>
          <h1>{game.title}</h1>
          <p className="guide-hero__intro">{guide.introduction}</p>
          <div className="guide-hero__tags">
            <span>{guide.spoilerLevel}</span>
            <span>{guide.sections.length} chapters</span>
            <span>{questCount} guide cards</span>
            <span>{itemIds.length} checkpoints</span>
          </div>
          <div className="guide-hero__actions">
            <button
              type="button"
              className="button button--primary"
              onClick={() => goToSection(nextSection.id)}
            >
              {percent === 100
                ? "Review guide"
                : completed > 0
                  ? "Open walkthrough"
                  : "Begin the walkthrough"}
              <ArrowRight size={17} />
            </button>
            {completed > 0 && (
              <button
                type="button"
                className="button button--quiet"
                onClick={() => {
                  if (
                    window.confirm(
                      `Reset guide checkpoints for ${game.title}? Planner and inventory data will stay saved.`,
                    )
                  ) {
                    resetGame(game.id);
                  }
                }}
              >
                <RotateCcw size={15} /> Reset guide checkpoints
              </button>
            )}
          </div>
        </div>

        <div className="guide-hero__progress">
          <div
            className="progress-ring"
            style={
              { "--progress-angle": `${percent * 3.6}deg` } as CSSProperties
            }
            role="progressbar"
            aria-label={`${game.title} completion`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <div>
              <strong>{percent}%</strong>
              <span>checked</span>
            </div>
          </div>
          <p>
            {completed} of {itemIds.length} checkpoints
          </p>
        </div>
      </section>

      <div className="guide-layout">
        <aside className="guide-nav" aria-label="Guide chapters">
          <div className="guide-nav__heading">
            <span>Chapters</span>
            <span>{String(guide.sections.length).padStart(2, "0")}</span>
          </div>
          <div className="guide-nav__list">
            {guide.sections.map((section, index) => {
              const sectionItemIds = getSectionItemIds(section);
              const sectionCompleted = countCompleted(
                game.id,
                sectionItemIds,
              );
              const sectionComplete =
                sectionItemIds.length > 0 &&
                sectionCompleted === sectionItemIds.length;
              const Icon = sectionIcons[section.icon];
              return (
                <button
                  type="button"
                  key={section.id}
                  className={`guide-nav__item ${
                    section.id === activeSection.id ? "is-active" : ""
                  }`}
                  onClick={() => goToSection(section.id)}
                >
                  <span className="guide-nav__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon className="guide-nav__icon" size={17} />
                  <span className="guide-nav__label">{section.navLabel}</span>
                  {sectionComplete ? (
                    <span className="guide-nav__check">
                      <Check size={13} strokeWidth={3} />
                    </span>
                  ) : sectionItemIds.length > 0 ? (
                    <span className="guide-nav__count">
                      {sectionCompleted}/{sectionItemIds.length}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <div className="guide-nav__footer">
            <span className="status-pulse" />
            <Link to="/sync">Sync &amp; backup →</Link>
          </div>
        </aside>

        <article className="guide-article" id="guide-chapter">
          <header className="guide-article__header">
            <p className="eyebrow">
              Chapter {String(activeIndex + 1).padStart(2, "0")} · {activeSection.kicker}
            </p>
            <h2>{activeSection.title}</h2>
            <p>{activeSection.summary}</p>
            <nav className="sp-tabs sp-shortcuts" aria-label="Game tools">
              {toolList(game.id).map(({key,label,Icon})=>
                <Link key={key} to={"/tools/"+game.id+"/"+key}><Icon size={14}/>{label}</Link>)}
            </nav>
          </header>

          {(() => {
            const topics = activeSection.blocks.filter(
              (
                block,
              ): block is Extract<
                GuideBlock,
                {
                  type: "quest" | "detour" | "itinerary" | "treasure" | "deck";
                }
              > =>
                block.type === "quest" ||
                block.type === "detour" ||
                block.type === "itinerary" ||
                block.type === "treasure" ||
                block.type === "deck",
            );
            if (topics.length < 2) return null;
            return (
              <nav className="chapter-toc" aria-label="Quests in this chapter">
                <span className="chapter-toc__label">On this page</span>
                <div className="chapter-toc__items">
                  {topics.map((topic) => {
                    const targetId =
                      topic.type === "quest"
                        ? `quest-${topic.id}`
                        : topic.type === "detour"
                          ? `detour-${topic.id}`
                          : topic.type === "treasure"
                            ? `treasure-${topic.id}`
                            : topic.type === "deck"
                              ? `deck-${topic.id}`
                              : `itinerary-${topic.id}`;
                    return (
                      <button
                        type="button"
                        key={targetId}
                        onClick={() => {
                          document
                            .getElementById(targetId)
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                      >
                        {topic.title}
                      </button>
                    );
                  })}
                </div>
              </nav>
            );
          })()}

          <GuideBlocks section={activeSection} gameId={game.id} />

          <footer className="chapter-pagination">
            <button
              type="button"
              className="chapter-pagination__button"
              disabled={activeIndex === 0}
              onClick={() => goToSection(guide.sections[activeIndex - 1].id)}
            >
              <ArrowLeft size={17} />
              <span>
                <small>Previous chapter</small>
                {activeIndex > 0
                  ? guide.sections[activeIndex - 1].navLabel
                  : "Start of guide"}
              </span>
            </button>
            {activeIndex < guide.sections.length - 1 ? (
              <button
                type="button"
                className="chapter-pagination__button chapter-pagination__button--next"
                onClick={() => goToSection(guide.sections[activeIndex + 1].id)}
              >
                <span>
                  <small>Next chapter</small>
                  {guide.sections[activeIndex + 1].navLabel}
                </span>
                <ArrowRight size={17} />
              </button>
            ) : (
              <Link
                to="/"
                className="chapter-pagination__button chapter-pagination__button--next"
              >
                <span>
                  <small>Guide complete</small>
                  Back to library
                </span>
                <ArrowRight size={17} />
              </Link>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
}
