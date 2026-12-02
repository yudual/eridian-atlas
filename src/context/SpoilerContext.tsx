"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type SpoilerLevel = "safe" | "mid" | "full";

const LEVEL_RANK: Record<SpoilerLevel, number> = {
  safe: 0,
  mid: 1,
  full: 2,
};

interface SpoilerContextValue {
  level: SpoilerLevel;
  setLevel: (level: SpoilerLevel) => void;
  cycleLevel: () => void;
  showAllSpoilers: boolean;
  toggleAllSpoilers: () => void;
  isRevealed: (requiredLevel: SpoilerLevel) => boolean;
}

const SpoilerContext = createContext<SpoilerContextValue | undefined>(undefined);

const STORAGE_KEY = "codex-spoiler-shield";

export function SpoilerProvider({ children }: { children: React.ReactNode }) {
  const [level, setLevelState] = useState<SpoilerLevel>("safe");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as SpoilerLevel | null;
      if (saved === "safe" || saved === "mid" || saved === "full") {
        setLevelState(saved);
      }
    } catch {
      // Ignore storage errors in sandboxed contexts
    }
  }, []);

  const setLevel = (next: SpoilerLevel) => {
    setLevelState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore
    }
  };

  const cycleLevel = () => {
    const order: SpoilerLevel[] = ["safe", "mid", "full"];
    const next = order[(order.indexOf(level) + 1) % order.length];
    setLevel(next);
  };

  const showAllSpoilers = level === "full";

  const toggleAllSpoilers = () => {
    setLevel(showAllSpoilers ? "safe" : "full");
  };

  const isRevealed = (requiredLevel: SpoilerLevel) => {
    return LEVEL_RANK[level] >= LEVEL_RANK[requiredLevel];
  };

  return (
    <SpoilerContext.Provider
      value={{
        level,
        setLevel,
        cycleLevel,
        showAllSpoilers,
        toggleAllSpoilers,
        isRevealed,
      }}
    >
      {children}
    </SpoilerContext.Provider>
  );
}

export function useSpoiler() {
  const ctx = useContext(SpoilerContext);
  if (!ctx) {
    throw new Error("useSpoiler must be used inside SpoilerProvider");
  }
  return ctx;
}
