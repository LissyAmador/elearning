"use client";

import { motion, useReducedMotion } from "motion/react";

import { courseThemeStyles } from "@/lib/course-theme";
import type { CourseTheme } from "@/types/learning";

interface ProgressBarProps {
  percentage: number;
  theme: CourseTheme;
  label?: string;
}

export function ProgressBar({
  percentage,
  theme,
  label = "Progreso del curso",
}: ProgressBarProps) {
  const reduceMotion = useReducedMotion();
  const styles = courseThemeStyles[theme];
  const safePercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <div
      role="progressbar"
      aria-label={`${label}: ${safePercentage}%`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safePercentage}
      className="progress-track h-2.5"
    >
      <motion.div
        initial={reduceMotion ? false : { width: 0 }}
        animate={{ width: `${safePercentage}%` }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
        className={`h-full rounded-full ${styles.progressBar}`}
      />
    </div>
  );
}
