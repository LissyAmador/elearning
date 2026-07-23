"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  readViewMode,
  writeViewMode,
  type CourseViewMode,
} from "@/lib/storage/view-mode-storage";

interface ViewModeContextValue {
  mode: CourseViewMode | null;
  ready: boolean;
  setMode: (mode: CourseViewMode) => void;
  clearMode: () => void;
  isDemo: boolean;
  isStudent: boolean;
}

const ViewModeContext = createContext<ViewModeContextValue | undefined>(
  undefined,
);

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("edukids-view-mode", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("edukids-view-mode", handler);
  };
}

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, readViewMode, () => null);
  const [ready] = useState(() => typeof window !== "undefined");

  const setMode = useCallback((next: CourseViewMode) => {
    writeViewMode(next);
  }, []);

  const clearMode = useCallback(() => {
    writeViewMode(null);
  }, []);

  const value = useMemo<ViewModeContextValue>(
    () => ({
      mode,
      ready,
      setMode,
      clearMode,
      isDemo: mode === "demo",
      isStudent: mode === "student",
    }),
    [mode, ready, setMode, clearMode],
  );

  return (
    <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>
  );
}

export function useViewMode() {
  const context = useContext(ViewModeContext);

  if (!context) {
    throw new Error("useViewMode debe utilizarse dentro de un ViewModeProvider.");
  }

  return context;
}
