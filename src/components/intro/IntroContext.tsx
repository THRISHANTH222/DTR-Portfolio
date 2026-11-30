"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

type IntroPhase = "playing" | "exiting" | "complete";

type IntroContextValue = {
  phase: IntroPhase;
  isComplete: boolean;
  startExit: () => void;
  finishIntro: () => void;
};

const IntroContext = createContext<IntroContextValue | null>(null);

/**
 * Coordinates the introductory sequence lifecycle with the Hero entrance transition.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("playing");

  const startExit = useCallback(() => {
    setPhase((prev) => (prev === "complete" ? prev : "exiting"));
  }, []);

  const finishIntro = useCallback(() => {
    setPhase("complete");
  }, []);

  return (
    <IntroContext.Provider
      value={{
        phase,
        isComplete: phase === "complete",
        startExit,
        finishIntro,
      }}
    >
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro(): IntroContextValue {
  const ctx = useContext(IntroContext);
  if (!ctx) {
    throw new Error("useIntro must be used within an IntroProvider.");
  }
  return ctx;
}
