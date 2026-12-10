import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckSquare,
  CornerDownLeft,
  Gamepad2,
  Search,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { games, getGame } from "../data/games";
import type { SearchEntry } from "../types";
import { classifyQuest, questTypeLabel } from "../quest-classification";

function buildSearchEntries(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const game of games) {
    entries.push({
      id: `game-${game.id}`,
      gameId: game.id,
      title: game.title,
      subtitle: game.guide ? "Open walkthrough" : "Guide slot",
      kind: "game",
      keywords: `${game.tagline} ${game.description} ${game.tags.join(" ")}`,
    });

    if (!game.guide) continue;

    for (const section of game.guide.sections) {
      entries.push({
        id: `section-${game.id}-${section.id}`,
        gameId: game.id,
        sectionId: section.id,
        title: section.title,
        subtitle: `${game.shortTitle} · ${section.navLabel}`,
        kind: "section",
        keywords: section.summary,
      });

      for (const block of section.blocks) {
        if (block.type === "checklist") {
          for (const item of block.items) {
            entries.push({
              id: `checkpoint-${game.id}-${item.id}`,
              gameId: game.id,
              sectionId: section.id,
              title: item.label,
              subtitle: `${game.shortTitle} · ${block.title}`,
              kind: "checkpoint",
              keywords: item.detail,
            });
          }
        } else if (block.type === "quest") {
          entries.push({
            id: `quest-${game.id}-${block.id}`,
            gameId: game.id,
            sectionId: section.id,
            title: block.title,
            subtitle: `${game.shortTitle} · ${
              questTypeLabel(block.questType ?? classifyQuest(block.id))
            } · ${section.navLabel} · Quest walkthrough`,
            kind: "section",
            keywords: [
              block.start,
              block.timing,
              block.reward,
              ...block.steps,
              ...(block.choices?.map(
                (choice) => `${choice.label} ${choice.result}`,
              ) ?? []),
              ...(block.tips ?? []),
            ]
              .filter(Boolean)
              .join(" "),
          });
        } else if (block.type === "faq") {
          for (const [index, item] of block.items.entries()) {
            entries.push({
              id: `faq-${game.id}-${section.id}-${index}`,
              gameId: game.id,
              sectionId: section.id,
              title: item.question,
              subtitle: `${game.shortTitle} · FAQ`,
              kind: "section",
              keywords: item.answer,
            });
          }
        } else if (block.type === "detour") {
          entries.push({
            id: `detour-${game.id}-${block.id}`,
            gameId: game.id,
            sectionId: section.id,
            title: block.title,
            subtitle: `${game.shortTitle} · ${section.navLabel} · Power detour · Side / optional`,
            kind: "section",
            keywords: [
              block.when,
              block.goal,
              ...block.steps,
              ...block.payoff,
              block.returnWhen,
            ].join(" "),
          });
        } else if (block.type === "deck") {
          for (const [index, deck] of block.builds.entries()) {
            entries.push({
              id: `deck-${game.id}-${block.id}-${index}`,
              gameId: game.id,
              sectionId: section.id,
              title: `${deck.name} deck`,
              subtitle: `${game.shortTitle} · ${section.navLabel} · ${deck.style} · ${
                deck.power === "meta"
                  ? "Meta pick"
                  : deck.power === "strong"
                    ? "Strong rogue"
                    : "Fun rogue"
              }`,
              kind: "section",
              keywords: [
                deck.archetype,
                deck.era,
                deck.summary,
                ...deck.core,
                ...deck.flex,
                ...deck.plan,
                deck.source,
              ].join(" "),
            });
          }
        } else if (block.type === "treasure") {
          for (const [index, pickup] of block.pickups.entries()) {
            entries.push({
              id: `treasure-${game.id}-${block.id}-${index}`,
              gameId: game.id,
              sectionId: section.id,
              title: pickup.name,
              subtitle: `${game.shortTitle} · ${section.navLabel} · Treasure / power-up`,
              kind: "section",
              keywords: [
                pickup.location,
                pickup.timing,
                pickup.payoff,
                ...pickup.steps,
                ...(pickup.tips ?? []),
              ].join(" "),
            });
          }
        } else if (block.type === "itinerary") {
          for (const [index, stage] of block.stages.entries()) {
            entries.push({
              id: `itinerary-${game.id}-${block.id}-${index}`,
              gameId: game.id,
              sectionId: section.id,
              title: stage.story,
              subtitle: `${game.shortTitle} · ${block.title} · Integrated checkpoint · Main / story`,
              kind: "section",
              keywords: [
                stage.summary,
                ...stage.objectives,
                ...(stage.sideQuests?.flatMap((sideQuest) => [
                  sideQuest.name,
                  sideQuest.start,
                  sideQuest.finish,
                  sideQuest.reward,
                ]) ?? []),
                stage.power,
              ]
                .filter(Boolean)
                .join(" "),
            });
          }
        }
      }
    }
  }

  return entries;
}

const searchEntries = buildSearchEntries();

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (normalized.length < 2) return [];

    const scoreEntry = (entry: SearchEntry) => {
      const title = entry.title.toLocaleLowerCase();
      const subtitle = entry.subtitle.toLocaleLowerCase();
      let score = 0;
      if (title === normalized) score += 100;
      if (title.startsWith(normalized)) score += 50;
      if (title.includes(normalized)) score += 25;
      if (subtitle.includes(normalized)) score += 8;
      if (entry.kind === "checkpoint") score += 3;
      return score;
    };

    return searchEntries
      .filter((entry) => {
        const haystack = `${entry.title} ${entry.subtitle} ${
          entry.keywords ?? ""
        }`.toLocaleLowerCase();
        return haystack.includes(normalized);
      })
      .sort((a, b) => scoreEntry(b) - scoreEntry(a))
      .slice(0, 14);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const openResult = (entry: SearchEntry) => {
    const game = getGame(entry.gameId);
    if (!game) return;
    if (!game.guide) {
      navigate(`/game/${game.id}`);
    } else {
      const sectionId = entry.sectionId ?? game.guide.sections[0].id;
      navigate(`/game/${game.id}/${sectionId}`);
    }
    onClose();
  };

  return (
    <div
      className="search-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search Savepoint"
      >
        <div className="search-dialog__input-row">
          <Search size={21} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search games, chapters, quests, or checkpoints…"
            aria-label="Search guides"
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((current) =>
                  Math.min(current + 1, Math.max(results.length - 1, 0)),
                );
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((current) => Math.max(current - 1, 0));
              } else if (event.key === "Enter" && results[activeIndex]) {
                event.preventDefault();
                openResult(results[activeIndex]);
              }
            }}
          />
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={19} />
          </button>
        </div>

        <div className="search-dialog__body">
          {query.trim().length < 2 ? (
            <div className="search-empty">
              <Search size={28} strokeWidth={1.4} />
              <p>Find your way back to any objective.</p>
              <span>Try “Melve”, “Sphinx”, “Warrior”, or a game title.</span>
            </div>
          ) : results.length === 0 ? (
            <div className="search-empty">
              <p>No matches for “{query.trim()}”</p>
              <span>Try a shorter quest name or a broader term.</span>
            </div>
          ) : (
            <div className="search-results" role="listbox">
              {results.map((result, index) => {
                const Icon =
                  result.kind === "game"
                    ? Gamepad2
                    : result.kind === "section"
                      ? BookOpen
                      : CheckSquare;
                return (
                  <button
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    className={`search-result ${
                      index === activeIndex ? "is-active" : ""
                    }`}
                    key={result.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => openResult(result)}
                  >
                    <span className="search-result__icon">
                      <Icon size={18} />
                    </span>
                    <span className="search-result__copy">
                      <strong>{result.title}</strong>
                      <small>{result.subtitle}</small>
                    </span>
                    {index === activeIndex && (
                      <CornerDownLeft
                        className="search-result__enter"
                        size={16}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="search-dialog__footer">
          <span>
            <kbd>↑</kbd><kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Open
          </span>
          <span>
            <kbd>esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
