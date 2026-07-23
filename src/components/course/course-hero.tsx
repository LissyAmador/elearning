"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Route } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { formatDuration } from "@/lib/course-theme";
import type { CourseTheme } from "@/types/learning";

interface CourseHeroProps {
  title: string;
  description: string;
  durationMinutes: number;
  missionCount: number;
  startHref: string;
  theme: CourseTheme;
  eyebrow?: string;
  actionLabel?: string;
}

export function CourseHero({
  title,
  description,
  durationMinutes,
  missionCount,
  startHref,
  theme: _theme,
  eyebrow = "Experiencia de aprendizaje",
  actionLabel = "Comenzar",
}: CourseHeroProps) {
  void _theme;
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden rounded-ui-xl border border-hero-border bg-hero-background px-5 py-8 shadow-elevated sm:px-10 sm:py-10 lg:px-14 lg:py-14">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 size-72 rounded-full bg-hero-glow blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-90 [background-image:var(--ds-hero-grid)] [background-size:36px_36px]"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,.85fr)] lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cta">
            {eyebrow}
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-snug tracking-[-0.03em] text-hero-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-hero-text-secondary sm:text-lg sm:leading-8">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-hero-text-secondary">
            <span className="inline-flex items-center gap-2">
              <Clock3 aria-hidden="true" className="size-4" />
              {formatDuration(durationMinutes)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Route aria-hidden="true" className="size-4" />
              {missionCount} misiones
            </span>
          </div>

          <Link
            href={startHref}
            className="button-primary mt-8 inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold shadow-surface"
          >
            {actionLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.1,
          }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm place-items-center lg:grid"
        >
          <div className="absolute inset-[8%] rounded-full border border-hero-border" />
          <div className="absolute inset-[22%] rounded-full border border-hero-border" />
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="grid size-28 place-items-center rounded-ui-xl border border-hero-border bg-hero-surface"
          >
            <Route className="size-11 text-cta" />
          </motion.div>
          <div className="absolute left-[8%] top-1/2 size-3 rounded-full bg-hero-dot" />
          <div className="absolute right-[16%] top-[18%] size-4 rounded-full bg-cta" />
          <div className="absolute bottom-[12%] right-[28%] size-2 rounded-full bg-hero-dot" />
        </motion.div>
      </div>
    </section>
  );
}
