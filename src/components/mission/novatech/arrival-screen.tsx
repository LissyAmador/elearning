"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { DayMoment } from "@/components/mission/day-moment";

interface ArrivalScreenProps {
  onStart: () => void;
}

export function ArrivalScreen({ onStart }: ArrivalScreenProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden rounded-ui-xl border border-hero-border bg-hero-background px-6 py-12 shadow-elevated sm:px-12 sm:py-16 lg:px-16 lg:py-20">
      <div
        aria-hidden="true"
        className="absolute -right-28 -top-28 size-80 rounded-full bg-hero-glow blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-20 size-96 rounded-full bg-cta/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-80 [background-image:var(--ds-hero-grid)] [background-size:40px_40px]"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
        >
          <DayMoment time="08:00" label="Tu primer día en NovaTech" />
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 0.08,
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-cta"
        >
          NovaTech
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 0.15,
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mt-6 text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-hero-text sm:text-5xl lg:text-[3.25rem]"
        >
          Hoy no comenzarás un curso.
          <span className="mt-3 block text-cta">
            Comenzarás tu primer día en NovaTech.
          </span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 0.28,
            duration: reduceMotion ? 0 : 0.45,
          }}
          className="mx-auto mt-8 max-w-2xl text-base leading-8 text-hero-text-secondary sm:text-lg"
        >
          Durante esta experiencia conocerás la empresa, tomarás decisiones y
          vivirás situaciones similares a las que enfrentaría un colaborador
          durante su proceso de incorporación.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 0.4,
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onStart}
            className="button-primary inline-flex min-h-14 items-center justify-center gap-2 px-8 py-3 text-base font-semibold"
          >
            Comenzar experiencia
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
