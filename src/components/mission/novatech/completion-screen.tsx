"use client";

import { ArrowRight, BadgeCheck, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

interface CompletionScreenProps {
  learnerName: string;
  onComplete: () => void;
  busy?: boolean;
  error?: string;
}

export function CompletionScreen({
  learnerName,
  onComplete,
  busy,
  error,
}: CompletionScreenProps) {
  const reduceMotion = useReducedMotion();
  const displayName = learnerName.trim() || "Nuevo colaborador";

  return (
    <section className="mx-auto max-w-4xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:30 · Credencial</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Tu credencial de llegada
        </h1>
        <p className="mt-4 text-text-secondary">
          Completaste tu ingreso. Lleva contigo esta credencial al siguiente
          momento del día.
        </p>
      </div>

      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 18, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
        className="relative overflow-hidden rounded-ui-xl border border-hero-border bg-hero-background p-6 shadow-elevated sm:p-8"
      >
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 size-56 rounded-full bg-hero-glow blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 [background-image:var(--ds-hero-grid)] [background-size:28px_28px]"
        />

        <div className="relative grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="relative mx-auto flex size-28 items-center justify-center overflow-hidden rounded-full border-2 border-hero-border bg-hero-surface shadow-surface sm:mx-0 sm:size-32">
            <span className="text-3xl font-semibold tracking-[-0.04em] text-hero-text">
              {displayName
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() ?? "")
                .join("") || "NC"}
            </span>
          </div>

          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cta">
              NovaTech
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-hero-text sm:text-4xl">
              {displayName}
            </h2>
            <p className="mt-2 text-hero-text-secondary">
              Credencial de onboarding · Primer día
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-hero-border bg-hero-surface px-4 py-2 text-sm font-semibold text-hero-text">
              <BadgeCheck aria-hidden="true" className="size-4 text-cta" />
              Insignia: Nuevo colaborador
            </div>
          </div>
        </div>

        <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-hero-border pt-5 text-xs text-hero-text-secondary">
          <span className="inline-flex items-center gap-2">
            <Sparkles aria-hidden="true" className="size-3.5 text-cta" />
            Acceso provisional activado
          </span>
          <span>ID · NT-DAY-01</span>
        </div>
      </motion.article>

      <SofiaGuide
        mood="celebrate"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message={`${displayName}, excelente inicio. Ahora te presentaré el siguiente capítulo de tu primer día.`}
      />

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onComplete}
          disabled={busy}
          className="button-primary inline-flex min-h-14 items-center justify-center gap-2 px-7 py-3 text-base font-semibold disabled:cursor-wait"
        >
          {busy ? "Guardando progreso..." : "Continuar al Capítulo 2"}
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
        <div aria-live="assertive" className="min-h-6 text-center">
          {error ? <p className="text-sm text-error">{error}</p> : null}
        </div>
      </div>
    </section>
  );
}
