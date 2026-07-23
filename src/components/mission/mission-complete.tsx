"use client";

import { Award, Check, Unlock } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface MissionCompleteProps {
  title: string;
  description: string;
  completed: number;
  total: number;
  onComplete: () => void;
  busy?: boolean;
  error?: string;
}

export function MissionComplete({
  title,
  description,
  completed,
  total,
  onComplete,
  busy = false,
  error,
}: MissionCompleteProps) {
  const reduceMotion = useReducedMotion();
  const percentage = Math.round((completed / total) * 100);

  return (
    <section className="mx-auto max-w-2xl text-center">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          type: reduceMotion ? "tween" : "spring",
        }}
        className="relative mx-auto grid size-32 place-items-center rounded-full border border-completed-border bg-completed-surface"
      >
        <div
          aria-hidden="true"
          className="absolute inset-3 rounded-full border border-dashed border-completed-border"
        />
        <Award aria-hidden="true" className="size-14 text-success" />
        <span className="absolute -bottom-1 -right-1 grid size-10 place-items-center rounded-full border-4 border-page-background bg-success text-on-brand">
          <Check aria-hidden="true" className="size-5" />
        </span>
      </motion.div>

      <p className="mt-8 text-eyebrow text-success">Misión completada</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
        {title}
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-lg leading-8 text-text-secondary">
        {description}
      </p>

      <div className="card mx-auto mt-9 max-w-md p-5 text-left">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="font-medium text-text-secondary">
            Progreso general
          </span>
          <span className="font-semibold text-primary">{percentage}%</span>
        </div>
        <div className="progress-track mt-3 h-2">
          <motion.div
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: reduceMotion ? 0 : 0.65 }}
            className="progress-fill h-full"
          />
        </div>
        <p className="mt-3 text-xs text-text-muted">
          {completed} de {total} misiones completadas
        </p>
      </div>

      <button
        type="button"
        onClick={onComplete}
        disabled={busy}
        className="button-primary mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 px-7 py-3 text-base font-semibold disabled:cursor-wait sm:w-auto"
      >
        <Unlock aria-hidden="true" className="size-5" />
        {busy ? "Guardando progreso..." : "Desbloquear siguiente misión"}
      </button>
      <div aria-live="assertive" className="mt-4 min-h-6">
        {error ? <p className="text-sm text-error">{error}</p> : null}
      </div>
    </section>
  );
}
