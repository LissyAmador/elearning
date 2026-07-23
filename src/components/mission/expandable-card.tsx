"use client";

import type { LucideIcon } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface ExpandableCardProps {
  icon: LucideIcon;
  title: string;
  summary: string;
  details: string;
  expanded: boolean;
  onToggle: () => void;
}

export function ExpandableCard({
  icon: Icon,
  title,
  summary,
  details,
  expanded,
  onToggle,
}: ExpandableCardProps) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.25;

  return (
    <motion.article
      layout={!reduceMotion}
      transition={{ duration, ease: "easeOut" }}
      className={`overflow-hidden rounded-ui-xl border transition-[background-color,border-color,box-shadow] duration-[250ms] ease-out ${
        expanded
          ? "border-selected-border bg-selected-surface shadow-elevated"
          : "border-border bg-surface shadow-surface hover:border-accent-border/70"
      }`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        className={`focus-ring flex w-full items-start gap-4 p-5 text-left transition-colors duration-[250ms] ease-out ${
          expanded ? "bg-accent-soft/80" : "bg-surface"
        }`}
      >
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-ui-md border transition-[background-color,border-color,color,transform] duration-[250ms] ease-out ${
            expanded
              ? "scale-105 border-primary bg-primary text-on-brand shadow-surface"
              : "border-accent-border bg-accent-soft text-primary"
          }`}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span
              className={`block transition-[font-weight,color,letter-spacing] duration-[250ms] ease-out ${
                expanded
                  ? "text-base font-bold tracking-[-0.02em] text-primary"
                  : "font-semibold text-text-primary"
              }`}
            >
              {title}
            </span>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
                  transition={{ duration }}
                  className="rounded-full border border-selected-border bg-surface px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary"
                >
                  Activo
                </motion.span>
              ) : null}
            </AnimatePresence>
          </span>
          <span
            className={`mt-2 block text-sm leading-6 transition-colors duration-[250ms] ${
              expanded ? "text-text-primary/80" : "text-text-secondary"
            }`}
          >
            {summary}
          </span>
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`mt-1 size-5 shrink-0 transition-[transform,color] duration-[250ms] ease-out ${
            expanded ? "rotate-180 text-primary" : "text-text-muted"
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              transition={{
                duration,
                ease: "easeOut",
                delay: reduceMotion ? 0 : 0.05,
              }}
              className="border-t border-selected-border/50 px-5 pb-5 pt-4"
            >
              <p className="text-sm leading-7 text-text-secondary">{details}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
