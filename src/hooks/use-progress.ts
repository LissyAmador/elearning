"use client";

import { useContext } from "react";

import { ProgressContext } from "@/components/progress/progress-provider";

export function useProgress() {
  const context = useContext(ProgressContext);

  if (!context) {
    throw new Error(
      "useProgress debe utilizarse dentro de un ProgressProvider.",
    );
  }

  return context;
}
