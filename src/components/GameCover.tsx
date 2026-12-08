import { Compass } from "lucide-react";
import type { Game } from "../types";

interface GameCoverProps {
  game: Game;
  variant?: "card" | "hero" | "mini";
}

export function GameCover({
  game,
  variant = "card",
}: GameCoverProps) {
  return (
    <div
      className={`game-cover game-cover--${variant} accent-${game.accent}`}
      aria-hidden="true"
    >
      <div className="game-cover__grid" />
      <div className="game-cover__orbit game-cover__orbit--one" />
      <div className="game-cover__orbit game-cover__orbit--two" />
      <Compass className="game-cover__icon" strokeWidth={1.15} />
      <span className="game-cover__monogram">{game.monogram}</span>
      <span className="game-cover__edition">SAVEPOINT EDITION</span>
    </div>
  );
}