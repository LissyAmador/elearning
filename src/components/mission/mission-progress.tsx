"use client";

import { motion, useReducedMotion } from "motion/react";

import { courseThemeStyles } from "@/lib/course-theme";
import type { CourseTheme } from "@/types/learning";

interface MissionProgressProps {
  missionNumber: number;
  step: number;
  totalSteps: number;
  theme: CourseTheme;
}

export function MissionProgress({
  missionNumber,
  step,
  totalSteps,
  theme,
}: MissionProgressProps) {
  const reduceMotion = useReducedMotion();
  const styles = courseThemeStyles[theme];
  const percentage = Math.floor((step / totalSteps) * 100);

  return (
    <div className="border-b border-border bg-surface px-5 py-4 shadow-surface sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.18em] ${styles.accentText}`}
            >
              Misión {missionNumber}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Paso {step} de {totalSteps}
            </p>
          </div>
          <p className="text-right">
            <span className="block text-xs text-text-muted">Progreso</span>
            <span className="text-lg font-semibold text-primary">
              {percentage}%
            </span>
          </p>
        </div>
        <div
          role="progressbar"
          aria-label={`Progreso de la misión: ${percentage}%`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
          className="progress-track mt-3 h-1.5"
        >
          <motion.div
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
            className={`h-full rounded-full ${styles.progressBar}`}
          />
        </div>
      </div>
    </div>
  );
}
