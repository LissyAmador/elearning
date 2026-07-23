"use client";

import {
  Cpu,
  HeartHandshake,
  Lightbulb,
  Settings2,
  Smile,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

const areas: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Personas y Cultura",
    description:
      "Acompaña el desarrollo, la incorporación y el bienestar del equipo.",
    icon: HeartHandshake,
  },
  {
    title: "Tecnología",
    description:
      "Diseña, construye y mantiene las soluciones digitales de NovaTech.",
    icon: Cpu,
  },
  {
    title: "Operaciones",
    description:
      "Cuida que los procesos diarios funcionen con claridad y confiabilidad.",
    icon: Settings2,
  },
  {
    title: "Innovación",
    description:
      "Explora mejoras y nuevas oportunidades antes de escalarlas.",
    icon: Lightbulb,
  },
  {
    title: "Experiencia del Cliente",
    description:
      "Escucha necesidades y sostiene relaciones cercanas y útiles.",
    icon: Smile,
  },
];

export function ChallengeScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:45 · Organización</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          ¿Cómo está organizada NovaTech?
        </h1>
        <p className="mt-4 text-text-secondary">
          Cinco áreas. Cada una aporta una pieza del trabajo diario.
        </p>
      </div>

      <SofiaGuide
        mood="explain"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="Conocer las áreas te ayuda a saber a quién consultar y cómo colaborar desde el primer día."
        compact
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area, index) => {
          const Icon = area.icon;

          return (
            <motion.article
              key={area.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.08,
                duration: reduceMotion ? 0 : 0.35,
              }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:p-6 ${
                index === 4 ? "sm:col-span-2 lg:col-span-1 lg:col-start-2" : ""
              }`}
            >
              <span className="grid size-11 place-items-center rounded-ui-md border border-accent-border bg-accent-soft text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-text-primary">
                {area.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-text-secondary">
                {area.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
