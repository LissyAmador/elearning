"use client";

import {
  Building2,
  Lightbulb,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

const milestones: {
  id: string;
  title: string;
  year: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    id: "birth",
    title: "Nacimiento",
    year: "Inicio",
    description:
      "NovaTech nace con una idea clara: simplificar lo complejo y acercar la tecnología a las personas.",
    icon: Sparkles,
  },
  {
    id: "first-project",
    title: "Primer gran proyecto",
    year: "Primer salto",
    description:
      "Entregamos una solución que conectó equipos, información y procesos en un solo flujo de trabajo.",
    icon: Lightbulb,
  },
  {
    id: "expansion",
    title: "Expansión",
    year: "Crecimiento",
    description:
      "Sumamos nuevos clientes y áreas. La organización se estructuró para sostener calidad y colaboración.",
    icon: Building2,
  },
  {
    id: "today",
    title: "Actualidad",
    year: "Hoy",
    description:
      "Seguimos enfocados en cultura, seguridad y experiencia. Cada colaborador forma parte de esa evolución.",
    icon: Rocket,
  },
];

export function ResponseScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-4xl space-y-10">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:35 · Historia</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Cómo llegamos hasta aquí
        </h1>
        <p className="mt-4 text-text-secondary">
          Cuatro hitos. Lo esencial para entender el camino de NovaTech.
        </p>
      </div>

      <SofiaGuide
        mood="explain"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="No memorizarás fechas. Solo el sentido de nuestra historia: crecer con propósito."
        compact
      />

      <ol className="relative space-y-5">
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-6 top-6 w-px bg-primary/20 sm:left-8"
        />
        {milestones.map((milestone, index) => {
          const Icon = milestone.icon;

          return (
            <motion.li
              key={milestone.id}
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.12,
                duration: reduceMotion ? 0 : 0.4,
              }}
              className="relative grid grid-cols-[auto_1fr] gap-4 sm:gap-6"
            >
              <span className="relative z-10 grid size-12 place-items-center rounded-full border-4 border-page-background bg-primary text-on-brand shadow-surface sm:size-16">
                <Icon aria-hidden="true" className="size-5 sm:size-6" />
              </span>
              <article className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                    {milestone.year}
                  </p>
                  <span className="text-text-muted">·</span>
                  <p className="text-xs font-semibold text-primary">
                    Hito 0{index + 1}
                  </p>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-text-primary">
                  {milestone.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-text-secondary">
                  {milestone.description}
                </p>
              </article>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
