import { useEffect, useState } from "react";
import {
  BookOpen,
  ChevronRight,
  Compass,
  HardDrive,
  Library,
  Search,
} from "lucide-react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";
import { games } from "../data/games";
import { getGuideItemIds, percentage } from "../guide-utils";
import { useProgress } from "../progress";
import { SearchDialog } from "./SearchDialog";

import { readingPosition, rememberChapter } from "../reading-position";

export function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { countCompleted } = useProgress();
  const position = readingPosition(location.pathname);
  const currentGame = position?.game;
  const currentItemIds = currentGame?.guide
    ? getGuideItemIds(currentGame.guide)
    : [];
  const currentCompleted = countCompleted(currentGame?.id ?? "", currentItemIds);
  const currentPercent = percentage(currentCompleted, currentItemIds.length);

  useEffect(() => {
    setSearchOpen(false);
    if (position && location.pathname === position.path) rememberChapter(position.path);
  }, [location.pathname, position?.path]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand" aria-label="Savepoint home">
          <span className="brand__mark">
            <Compass size={23} strokeWidth={1.8} />
          </span>
          <span className="brand__word">savepoint</span>
          <span className="brand__beta">BETA</span>
        </Link>

        <nav className="sidebar__nav" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "is-active" : ""}`
            }
          >
            <Library size={18} />
            <span>Library</span>
          </NavLink>
          {position && (
            <NavLink
              to={position.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "is-active" : ""}`
              }
            >
              <BookOpen size={18} />
              <span>Current guide</span>
              <span className="nav-link__meta">{currentPercent}%</span>
            </NavLink>
          )}

          <p className="nav-label nav-label--spaced">Your games</p>
          <div className="sidebar-games">
            {games.map((game) => (
              <Link
                to={
                  game.guide
                    ? `/game/${game.id}/${game.guide.sections[0].id}`
                    : `/game/${game.id}`
                }
                className="sidebar-game"
                key={game.id}
              >
                <span className={`status-dot accent-${game.accent}`} />
                <span>{game.shortTitle}</span>
                {!game.guide && <span className="sidebar-game__soon">Soon</span>}
              </Link>
            ))}
          </div>
        </nav>

        <div className="sidebar__footer">
          <div className="local-save-card">
            <HardDrive size={18} />
            <div>
              <strong>Saved on this device</strong>
              <span>No account needed. Your checklist progress stays in this browser.</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="app-frame">
        <header className="topbar">
          <Link to="/" className="mobile-brand" aria-label="Savepoint home">
            <Compass size={21} />
            <span>savepoint</span>
          </Link>

          <button
            type="button"
            className="search-trigger"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={17} />
            <span>Search guides, quests, checkpoints…</span>
            <kbd>⌘ K</kbd>
          </button>

          <div className="topbar__status">
            <span className="status-pulse" />
            Progress saved locally
          </div>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "is-active" : "")}
        >
          <Library size={20} />
          <span>Library</span>
        </NavLink>
        <button type="button" onClick={() => setSearchOpen(true)}>
          <Search size={20} />
          <span>Search</span>
        </button>
        {position && (
          <NavLink
            to={position.path}
            className={({ isActive }) => (isActive ? "is-active" : "")}
          >
            <BookOpen size={20} />
            <span>Guide</span>
          </NavLink>
        )}
      </nav>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
