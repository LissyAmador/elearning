"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  MatchingActivity,
  type MatchingPair,
} from "@/components/mission/matching-activity";
import { SofiaGuide } from "@/components/mission/sofia-guide";

interface MatchingScreenProps {
  onComplete: () => void;
}

const pairs: MatchingPair[] = [
  {
    id: "people",
    problem: "Personas y Cultura",
    solution: "Acompaña el desarrollo y bienestar de los colaboradores.",
    successFeedback:
      "Correcto: Personas y Cultura cuida a quienes hacen posible NovaTech.",
  },
  {
    id: "tech",
    problem: "Tecnología",
    solution: "Mantiene las plataformas y herramientas digitales.",
    successFeedback:
      "Exacto: Tecnología construye y sostiene nuestras herramientas.",
  },
  {
    id: "ops",
    problem: "Operaciones",
    solution: "Coordina los procesos que permiten el funcionamiento diario.",
    successFeedback: "Así es: Operaciones mantiene el día a día en marcha.",
  },
  {
    id: "innovation",
    problem: "Innovación",
    solution: "Convierte necesidades en nuevas soluciones.",
    successFeedback:
      "Bien: Innovación prueba con cuidado antes de ampliar.",
  },
  {
    id: "cx",
    problem: "Experiencia del Cliente",
    solution: "Escucha y responde a las necesidades de los usuarios.",
    successFeedback:
      "Correcto: la voz del cliente orienta nuestras prioridades.",
  },
];

const sofiaByPair: Record<string, string> = {
  people:
    "Personas y Cultura no es solo RH administrativo: acompaña tu llegada, tu aprendizaje y tu bienestar en el equipo.",
  tech:
    "Tecnología traduce necesidades en soluciones. Si algo falla en una herramienta, ese es el equipo de referencia.",
  ops:
    "Operaciones sostiene la confiabilidad. Sin procesos claros, la mejor idea se vuelve caos.",
  innovation:
    "Innovar en NovaTech no es improvisar: es probar, medir y luego escalar con responsabilidad.",
  cx:
    "Experiencia del Cliente conecta lo que construimos con quien lo usa. Escuchar es parte del trabajo de todos.",
};

export function MatchingScreen({ onComplete }: MatchingScreenProps) {
  const reduceMotion = useReducedMotion();
  const [lastMatchId, setLastMatchId] = useState<string>();

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:55 · Actividad</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Relaciona cada área con su función
        </h1>
        <p className="mt-4 text-text-secondary">
          Elige un área y después la función que le corresponde.
        </p>
      </div>

      <div className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:p-8">
        <MatchingActivity
          pairs={pairs}
          onComplete={onComplete}
          onMatch={setLastMatchId}
          problemsLabel="Áreas"
          solutionsLabel="Funciones"
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={lastMatchId ?? "intro"}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
        >
          <SofiaGuide
            mood={lastMatchId ? "celebrate" : "encourage"}
            avatarSrc="/media/novatech/sofia/sofia-avatar.png"
            message={
              lastMatchId
                ? sofiaByPair[lastMatchId]
                : "Cada acierto importa. Si te equivocas, inténtalo de nuevo: aprender también es corregir."
            }
          />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
