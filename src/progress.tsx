import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import { useSavedState } from "./saved-state";

type CompletionMap = Record<string, boolean>;

interface ProgressContextValue {
  isItemComplete: (gameId: string, itemId: string) => boolean;
  toggleItem: (gameId: string, itemId: string) => void;
  countCompleted: (gameId: string, itemIds: string[]) => number;
  resetGame: (gameId: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function itemKey(gameId: string, itemId: string): string {
  return `${gameId}:${itemId}`;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useSavedState<CompletionMap>("progress", {});

  const isItemComplete = useCallback(
    (gameId: string, itemId: string) => {
      return completed[itemKey(gameId, itemId)] === true;
    },
    [completed],
  );

  const toggleItem = useCallback((gameId: string, itemId: string) => {
    const key = itemKey(gameId, itemId);
    setCompleted((current) => ({
      ...current,
      [key]: !current[key],
    }));
  }, []);

  const countCompleted = useCallback(
    (gameId: string, itemIds: string[]) => {
      return itemIds.reduce((count, itemId) => {
        return count + (completed[itemKey(gameId, itemId)] ? 1 : 0);
      }, 0);
    },
    [completed],
  );

  const resetGame = useCallback((gameId: string) => {
    const prefix = `${gameId}:`;
    setCompleted((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([key]) => !key.startsWith(prefix)),
      ),
    );
  }, []);

  const value = useMemo(
    () => ({ isItemComplete, toggleItem, countCompleted, resetGame }),
    [isItemComplete, toggleItem, countCompleted, resetGame],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return context;
}
