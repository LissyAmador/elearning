"use client";

import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface MissionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  label?: string;
  muted?: boolean;
}

export function MissionCard({
  icon: Icon,
  title,
  description,
  label,
  muted = false,
}: MissionCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={reduceMotion || muted ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className={`rounded-ui-xl border p-5 shadow-surface ${
        muted
          ? "state-locked border-border bg-surface-alt"
          : "border-accent-border bg-surface"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`grid size-10 place-items-center rounded-ui-md border ${
            muted
              ? "border-border bg-page-background-alt text-text-muted"
              : "border-accent-border bg-accent-soft text-primary"
          }`}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
        {label ? (
          <span className="text-xs font-semibold text-text-muted">{label}</span>
        ) : null}
      </div>
      <h3
        className={`mt-5 font-semibold ${
          muted ? "text-text-muted" : "text-text-primary"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2 text-sm leading-6 ${
          muted ? "text-text-muted" : "text-text-secondary"
        }`}
      >
        {description}
      </p>
    </motion.article>
  );
}
