"use client";

import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface ChoiceCardProps {
  icon: LucideIcon;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export function ChoiceCard({
  icon: Icon,
  label,
  selected,
  onSelect,
}: ChoiceCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={`focus-ring relative min-h-40 rounded-ui-xl border p-5 text-left transition-colors ${
        selected
          ? "state-selected border-selected-border bg-selected-surface"
          : "border-border bg-surface shadow-surface hover:border-accent-border hover:bg-surface-hover"
      }`}
    >
      <span
        className={`grid size-11 place-items-center rounded-ui-md ${
          selected
            ? "bg-primary text-on-brand"
            : "bg-accent-soft text-primary"
        }`}
      >
        {selected ? (
          <Check aria-hidden="true" className="size-5" />
        ) : (
          <Icon aria-hidden="true" className="size-5" />
        )}
      </span>
      <span className="mt-7 block text-lg font-semibold text-text-primary">
        {label}
      </span>
      {selected ? (
        <span className="sr-only">Seleccionado</span>
      ) : null}
    </motion.button>
  );
}
