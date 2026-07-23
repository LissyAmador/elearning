"use client";

import { CheckCircle2, XCircle } from "lucide-react";

export interface QuizOption {
  id: string;
  label: string;
  correct: boolean;
}

interface QuizCardProps {
  question: string;
  options: QuizOption[];
  selectedId?: string;
  onSelect: (option: QuizOption) => void;
  correctFeedback?: string;
  incorrectFeedback?: string;
}

export function QuizCard({
  question,
  options,
  selectedId,
  onSelect,
  correctFeedback = "Correcto. Cada misión abre el siguiente paso.",
  incorrectFeedback = "Inténtalo de nuevo. El recorrido se completa misión por misión.",
}: QuizCardProps) {
  const selectedOption = options.find((option) => option.id === selectedId);

  return (
    <section
      aria-labelledby="quiz-question"
      className="card rounded-ui-xl p-5 sm:p-8"
    >
      <h2
        id="quiz-question"
        className="text-2xl font-semibold text-text-primary"
      >
        {question}
      </h2>
      <div className="mt-7 grid gap-3">
        {options.map((option, index) => {
          const selected = selectedId === option.id;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(option)}
              className={`focus-ring flex min-h-14 items-center gap-4 rounded-ui-md border px-4 py-3 text-left text-sm font-medium transition-colors ${
                selected
                  ? option.correct
                    ? "state-correct"
                    : "state-incorrect"
                  : "border-border bg-surface text-text-secondary hover:border-accent-border hover:bg-surface-hover"
              }`}
            >
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-ui-sm text-xs ${
                  selected
                    ? option.correct
                      ? "bg-completed-surface text-success"
                      : "bg-incorrect-surface text-error"
                    : "bg-page-background-alt text-text-muted"
                }`}
              >
                {String.fromCharCode(65 + index)}
              </span>
              {option.label}
              {selected ? (
                <span className="sr-only">
                  {option.correct ? "Respuesta correcta" : "Respuesta incorrecta"}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-5 min-h-7">
        {selectedOption ? (
          <p
            className={`flex items-center gap-2 text-sm font-medium ${
              selectedOption.correct ? "text-success" : "text-error"
            }`}
          >
            {selectedOption.correct ? (
              <CheckCircle2 aria-hidden="true" className="size-4" />
            ) : (
              <XCircle aria-hidden="true" className="size-4" />
            )}
            {selectedOption.correct ? correctFeedback : incorrectFeedback}
          </p>
        ) : null}
      </div>
    </section>
  );
}
