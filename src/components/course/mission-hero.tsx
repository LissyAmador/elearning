"use client";

import Link from "next/link";
import { ArrowLeft, Clock3, Target } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { courseThemeStyles, formatDuration } from "@/lib/course-theme";
import type { CourseTheme, Mission } from "@/types/learning";

interface MissionHeroProps {
  courseTitle: string;
  courseHref: string;
  mission: Mission;
  missionNumber: number;
  missionCount: number;
  theme: CourseTheme;
}

export function MissionHero({
  courseTitle,
  courseHref,
  mission,
  missionNumber,
  missionCount,
  theme,
}: MissionHeroProps) {
  const reduceMotion = useReducedMotion();
  const styles = courseThemeStyles[theme];

  return (
    <header className="relative overflow-hidden border-b border-border bg-surface">
      <div
        aria-hidden="true"
        className={`absolute -right-24 -top-28 size-72 rounded-full blur-3xl ${styles.glow}`}
      />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        className="relative mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10"
      >
        <Link
          href={courseHref}
          className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full text-sm text-text-secondary transition-colors hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {courseTitle}
        </Link>

        <p
          className={`mt-10 text-sm font-semibold uppercase tracking-[0.18em] ${styles.accentText}`}
        >
          Misión {missionNumber} de {missionCount}
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          {mission.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-text-secondary sm:text-lg">
          {mission.description}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
          <div
            className={`inline-flex items-center gap-2 rounded-ui-md border px-4 py-3 text-sm text-text-primary ${styles.accentBorder} ${styles.accentSurface}`}
          >
            <Clock3 aria-hidden="true" className="size-4 text-primary" />
            {formatDuration(mission.durationMinutes)}
          </div>
          <div className="flex items-start gap-3 rounded-ui-md border border-border bg-surface-alt px-4 py-3">
            <Target
              aria-hidden="true"
              className={`mt-0.5 size-4 shrink-0 ${styles.accentText}`}
            />
            <p className="text-sm leading-6 text-text-secondary">
              <span className="font-semibold text-text-primary">Objetivo: </span>
              {mission.objective}
            </p>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
