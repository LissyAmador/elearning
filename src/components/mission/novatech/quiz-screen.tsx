"use client";

import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";
import type { QuizOption } from "@/components/mission/quiz-card";

interface QuizScreenProps {
  selectedId?: string;
  onSelect: (option: QuizOption) => void;
}

export const missionQuizOptions: QuizOption[] = [
  {
    id: "let-in",
    label: "Permitirle el ingreso. Parece de confianza y tiene prisa.",
    correct: false,
  },
  {
    id: "request-id",
    label:
      "Detener el ingreso con cortesía y solicitar una identificación válida.",
    correct: true,
  },
  {
    id: "ignore",
    label: "Continuar tu recorrido y asumir que recepción se encargará después.",
    correct: false,
  },
];

const feedbackByOption: Record<
  string,
  { mood: "celebrate" | "alert" | "explain"; message: string }
> = {
  "let-in": {
    mood: "alert",
    message:
      "Entiendo la intención de ayudar, pero en NovaTech el acceso no se basa en apariencias ni en la urgencia. Sin identificación, no podemos confirmar quién entra al edificio. La seguridad protege a todo el equipo.",
  },
  "request-id": {
    mood: "celebrate",
    message:
      "Exacto. Pedir identificación con respeto cuida a las personas y a la organización. En tu primer día ya estás aplicando un criterio profesional: acceso solo con verificación.",
  },
  ignore: {
    mood: "explain",
    message:
      "Delegar no siempre es suficiente cuando estás frente a la situación. Si observas un intento de ingreso sin identificación, tu responsabilidad es detenerlo con claridad y cortesía, y escalarlo si hace falta.",
  },
};

export function QuizScreen({ selectedId, onSelect }: QuizScreenProps) {
  const reduceMotion = useReducedMotion();
  const selected = missionQuizOptions.find((option) => option.id === selectedId);
  const feedback = selectedId ? feedbackByOption[selectedId] : undefined;

  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <p className="text-eyebrow">08:25 · Primer escenario</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Alguien intenta entrar sin identificación
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
          Estás en recepción. Una persona se acerca con seguridad, pero no porta
          credencial ni documento. ¿Qué haces?
        </p>
      </div>

      <div className="rounded-ui-xl border border-warning/30 bg-accent-soft/60 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-warning"
          />
          <p className="text-sm leading-6 text-text-secondary">
            Situación real de onboarding: el criterio de acceso se demuestra en
            momentos cotidianos, no solo en políticas escritas.
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        {missionQuizOptions.map((option, index) => {
          const isSelected = selectedId === option.id;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option)}
              className={`focus-ring flex min-h-14 items-start gap-4 rounded-ui-xl border px-4 py-4 text-left text-sm font-medium transition-colors sm:items-center ${
                isSelected
                  ? option.correct
                    ? "state-correct"
                    : "state-incorrect"
                  : "border-border bg-surface text-text-secondary hover:border-accent-border hover:bg-surface-hover"
              }`}
            >
              <span
                className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-ui-sm text-xs sm:mt-0 ${
                  isSelected
                    ? option.correct
                      ? "bg-completed-surface text-success"
                      : "bg-incorrect-surface text-error"
                    : "bg-page-background-alt text-text-muted"
                }`}
              >
                {String.fromCharCode(65 + index)}
              </span>
              <span className="flex-1 leading-6">{option.label}</span>
              {isSelected ? (
                option.correct ? (
                  <CheckCircle2
                    aria-hidden="true"
                    className="size-5 shrink-0 text-success"
                  />
                ) : (
                  <XCircle
                    aria-hidden="true"
                    className="size-5 shrink-0 text-error"
                  />
                )
              ) : null}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selected && feedback ? (
          <motion.div
            key={selected.id}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          >
            <SofiaGuide
              mood={feedback.mood}
              avatarSrc="/media/novatech/sofia/sofia-avatar.png"
              message={feedback.message}
            />
          </motion.div>
        ) : (
          <SofiaGuide
            mood="alert"
            avatarSrc="/media/novatech/sofia/sofia-avatar.png"
            message="Toma tu decisión. Después te explicaré el porqué, no solo si acertaste."
          />
        )}
      </AnimatePresence>
    </section>
  );
}
