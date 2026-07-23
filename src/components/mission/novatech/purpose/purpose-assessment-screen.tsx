"use client";

import { ArrowRight, Compass } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

interface PurposeAssessmentScreenProps {
  onComplete: () => void;
  busy?: boolean;
  error?: string;
}

export function PurposeAssessmentScreen({
  onComplete,
  busy,
  error,
}: PurposeAssessmentScreenProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">09:00 · Resumen</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Cierre de esta etapa
        </h1>
      </div>

      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.5 }}
        className="relative overflow-hidden rounded-ui-xl border border-hero-border bg-hero-background px-6 py-12 text-center shadow-elevated sm:px-10 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 size-56 rounded-full bg-hero-glow blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 [background-image:var(--ds-hero-grid)] [background-size:28px_28px]"
        />

        <div className="relative">
          <span className="mx-auto grid size-16 place-items-center rounded-full border border-hero-border bg-hero-surface text-cta">
            <Compass aria-hidden="true" className="size-7" />
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-hero-text sm:text-4xl">
            Ya conoces NovaTech.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-hero-text-secondary">
            Identidad, historia, organización y recursos. El siguiente paso es
            vivir la cultura en acción.
          </p>
        </div>
      </motion.article>

      <SofiaGuide
        mood="celebrate"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="Buen trabajo. Ahora sí: vamos a tu primera situación real del día."
      />

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onComplete}
          disabled={busy}
          className="button-primary inline-flex min-h-14 items-center justify-center gap-2 px-7 py-3 text-base font-semibold disabled:cursor-wait"
        >
          {busy ? "Guardando progreso..." : "Continuar a la Misión 3"}
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
        <div aria-live="assertive" className="min-h-6 text-center">
          {error ? <p className="text-sm text-error">{error}</p> : null}
        </div>
      </div>
    </section>
  );
}
