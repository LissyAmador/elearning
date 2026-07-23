"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { DayMoment } from "@/components/mission/day-moment";
import { SofiaGuide } from "@/components/mission/sofia-guide";

export function PurposeOpeningScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        className="relative mx-auto w-full max-w-sm"
      >
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-full bg-accent-glow blur-2xl"
        />
        <div className="relative overflow-hidden rounded-[2rem] border border-accent-border bg-surface shadow-elevated">
          <Image
            src="/media/novatech/sofia/sofia-avatar.png"
            alt="Sofía, guía de onboarding de NovaTech"
            width={640}
            height={800}
            className="aspect-[4/5] w-full object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hero-background/90 via-hero-background/40 to-transparent px-5 pb-5 pt-16">
            <p className="text-sm font-semibold text-hero-text">Sofía</p>
            <p className="text-xs text-hero-text-secondary">
              Guía de tu primer día
            </p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-6">
        <DayMoment time="08:30" label="Conoce NovaTech" />
        <div>
          <p className="text-eyebrow">Misión 2</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
            Antes de trabajar, conozcamos quiénes somos
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
            En los próximos minutos recorrerás la identidad de NovaTech: de
            dónde venimos, cómo nos organizamos y qué nos guía.
          </p>
        </div>

        <SofiaGuide
          mood="welcome"
          avatarSrc="/media/novatech/sofia/sofia-avatar.png"
          message="Bienvenido. Antes de entrar en tareas concretas, necesitas comprender quiénes somos como organización. Eso te dará contexto para decidir mejor."
        />
      </div>
    </section>
  );
}
