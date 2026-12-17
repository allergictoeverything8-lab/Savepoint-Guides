import { useEffect, useState } from "react";
import { BookOpen, ChevronRight, Compass, Cloud, Route as RouteIcon, Library, Search } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { games } from "../data/games";
import { getGuideItemIds, percentage } from "../guide-utils";
import { useSync } from "../SyncPage";
import { useSavedState } from "../saved-state";
import { useProgress } from "../progress";
import { SearchDialog } from "./SearchDialog";

import { readingPosition, rememberChapter } from "../reading-position";

export function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { label, uid, error, failed } = useSync();
  useSavedState("reading", "");
  const inTools = location.pathname.startsWith("/tools/");
  const { countCompleted } = useProgress();
  const position = readingPosition(location.pathname);
  const currentGame = position?.game;
  const planner = "/tools/" + currentGame?.id + "/planner";
  const currentItemIds = currentGame?.guide ? getGuideItemIds(currentGame.guide) : [];
  const currentCompleted = countCompleted(currentGame?.id ?? "", currentItemIds);
  const currentPercent = percentage(currentCompleted, currentItemIds.length);

  useEffect(() => {
    setSearchOpen(false);
    if (
      position &&
      (location.pathname === position.path || (inTools && readingPosition()?.game.id !== currentGame?.id))
    )
      rememberChapter(position.path);
  }, [location.pathname]);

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
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}>
            <Library size={18} />
            <span>Library</span>
          </NavLink>
          {position && (
            <NavLink
              to={position.path}
              className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
            >
              <BookOpen size={18} />
              <span>Current guide</span>
              <span className="nav-link__meta">{currentPercent}%</span>
            </NavLink>
          )}

          {currentGame && (
            <Link className={"nav-link" + (inTools ? " is-active" : "")} to={planner}>
              <RouteIcon size={18} /> Planner &amp; tools
            </Link>
          )}
          <NavLink className={({ isActive }) => "nav-link" + (isActive ? " is-active" : "")} to="/sync">
            <Cloud size={18} /> Sync &amp; backup
          </NavLink>
          <p className="nav-label nav-label--spaced">Your games</p>
          <div className="sidebar-games">
            {games.map((game) => (
              <Link
                to={game.guide ? `/game/${game.id}/${game.guide.sections[0].id}` : `/game/${game.id}`}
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
          <Link className="local-save-card" to="/sync">
            <Cloud size={18} />
            <div>
              <strong>{label}</strong>
              <span>
                {failed || error
                  ? "Check sync and export a backup."
                  : uid
                    ? "Manage your connected account."
                    : "Connect a second device or download a backup."}
              </span>
            </div>
          </Link>
        </div>
      </aside>

      <div className="app-frame">
        <header className="topbar">
          <Link to="/" className="mobile-brand" aria-label="Savepoint home">
            <Compass size={21} />
            <span>savepoint</span>
          </Link>

          <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)}>
            <Search size={17} />
            <span>Search guides, quests, checkpoints…</span>
            <kbd>⌘ K</kbd>
          </button>

          <Link to="/sync" className="topbar__status">
            <span className="status-pulse" /> {label}
          </Link>
        </header>

        <main className="main-content">
          {(failed || error) && location.pathname !== "/sync" && (
            <Link className="sp-warn sp-alert" role="alert" to="/sync">
              {label} · Open sync &amp; backup →
            </Link>
          )}
          <Outlet />
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "is-active" : "")}>
          <Library size={20} />
          <span>Library</span>
        </NavLink>
        <button type="button" onClick={() => setSearchOpen(true)}>
          <Search size={20} />
          <span>Search</span>
        </button>
        {position && (
          <NavLink to={position.path} className={({ isActive }) => (isActive ? "is-active" : "")}>
            <BookOpen size={20} />
            <span>Guide</span>
          </NavLink>
        )}
        {currentGame && (
          <Link to={planner} className={inTools ? "is-active" : ""}>
            <RouteIcon size={20} />
            <span>Tools</span>
          </Link>
        )}
        <NavLink to="/sync" className={({ isActive }) => (isActive ? "is-active" : "")}>
          <Cloud size={20} />
          <span>Sync</span>
        </NavLink>
      </nav>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
