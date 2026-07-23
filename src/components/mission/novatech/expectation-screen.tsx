"use client";

import { Compass, ShieldCheck, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

const objectives = [
  {
    icon: Compass,
    title: "Orientarte en NovaTech",
    description:
      "Reconocerás la identidad de la empresa y el sentido de tu primer día laboral.",
  },
  {
    icon: ShieldCheck,
    title: "Cuidar el acceso",
    description:
      "Practicarás criterios claros de identificación y seguridad en recepción.",
  },
  {
    icon: Sparkles,
    title: "Decidir con criterio",
    description:
      "Responderás a una situación real y recibirás retroalimentación de Sofía.",
  },
];

export function ExpectationScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-5xl space-y-10">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:20 · Objetivos</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Lo que desarrollarás hoy
        </h1>
        <p className="mt-4 text-text-secondary">
          Tres competencias para tu incorporación. Sin listas. Con intención.
        </p>
      </div>

      <SofiaGuide
        mood="encourage"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="Estos no son temas para memorizar. Son capacidades que practicarás en los próximos minutos."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {objectives.map((objective, index) => {
          const Icon = objective.icon;

          return (
            <motion.article
              key={objective.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.1,
                duration: reduceMotion ? 0 : 0.4,
              }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="rounded-ui-xl border border-border bg-surface p-6 shadow-surface sm:p-7"
            >
              <span className="grid size-12 place-items-center rounded-ui-md border border-accent-border bg-accent-soft text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                Competencia 0{index + 1}
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-text-primary">
                {objective.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {objective.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
