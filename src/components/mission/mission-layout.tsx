"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { MissionNavigation } from "@/components/mission/mission-navigation";
import { MissionProgress } from "@/components/mission/mission-progress";
import type { CourseTheme } from "@/types/learning";

interface MissionLayoutProps {
  children: ReactNode;
  missionNumber: number;
  step: number;
  totalSteps: number;
  theme: CourseTheme;
  onPrevious: () => void;
  onNext: () => void;
  previousDisabled?: boolean;
  nextDisabled?: boolean;
  nextLabel?: string;
  showNavigation?: boolean;
}

export function MissionLayout({
  children,
  missionNumber,
  step,
  totalSteps,
  theme,
  onPrevious,
  onNext,
  previousDisabled,
  nextDisabled,
  nextLabel,
  showNavigation = true,
}: MissionLayoutProps) {
  const reduceMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    contentRef.current?.focus();
  }, [step]);

  return (
    <main
      id="main-content"
      className="grid min-h-[calc(100svh-4rem)] grid-rows-[auto_1fr_auto] overflow-hidden bg-page-background"
    >
      <MissionProgress
        missionNumber={missionNumber}
        step={step}
        totalSteps={totalSteps}
        theme={theme}
      />

      <div className="relative flex min-h-0 items-center overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            ref={contentRef}
            key={step}
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
            className="mx-auto w-full max-w-6xl px-5 py-10 outline-none sm:px-8 sm:py-14"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>

      {showNavigation ? (
        <MissionNavigation
          theme={theme}
          onPrevious={onPrevious}
          onNext={onNext}
          previousDisabled={previousDisabled}
          nextDisabled={nextDisabled}
          nextLabel={nextLabel}
        />
      ) : (
        <div />
      )}
    </main>
  );
}
