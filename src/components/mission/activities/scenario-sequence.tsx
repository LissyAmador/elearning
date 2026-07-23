"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export interface ScenarioOption {
  id: string;
  label: string;
  correct: boolean;
}

export interface ScenarioItem {
  id: string;
  prompt: string;
  options: ScenarioOption[];
  correctFeedback: string;
  incorrectFeedback: string;
}

interface ScenarioSequenceProps {
  scenarios: ScenarioItem[];
  onComplete: () => void;
}

export function ScenarioSequence({
  scenarios,
  onComplete,
}: ScenarioSequenceProps) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string>();
  const [resolved, setResolved] = useState<Record<string, boolean>>({});

  const current = scenarios[index];
  const selected = current?.options.find((option) => option.id === selectedId);
  const completedCount = Object.keys(resolved).length;
  const allDone = completedCount === scenarios.length;

  const handleSelect = (option: ScenarioOption) => {
    if (!current || resolved[current.id]) {
      return;
    }

    setSelectedId(option.id);

    if (!option.correct) {
      return;
    }

    const nextResolved = { ...resolved, [current.id]: true };
    setResolved(nextResolved);

    if (Object.keys(nextResolved).length === scenarios.length) {
      onComplete();
      return;
    }

    window.setTimeout(() => {
      setIndex((value) => Math.min(value + 1, scenarios.length - 1));
      setSelectedId(undefined);
    }, 650);
  };

  if (!current) {
    return null;
  }

  return (
    <section aria-label="Secuencia de escenarios" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-eyebrow">
          Escenario {Math.min(index + 1, scenarios.length)} de {scenarios.length}
        </p>
        <p className="text-sm text-text-muted">
          Resueltos: {completedCount}/{scenarios.length}
        </p>
      </div>

      <div className="card p-5 sm:p-8">
        <h2 className="text-xl font-semibold text-text-primary sm:text-2xl">
          {current.prompt}
        </h2>

        <div className="mt-6 grid gap-3">
          {current.options.map((option) => {
            const isSelected = selectedId === option.id;
            const showResult = isSelected || resolved[current.id];

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                disabled={Boolean(resolved[current.id])}
                onClick={() => handleSelect(option)}
                className={`focus-ring min-h-14 rounded-ui-md border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default ${
                  showResult && isSelected
                    ? option.correct
                      ? "state-correct"
                      : "state-incorrect"
                    : "border-border bg-surface text-text-secondary hover:border-accent-border"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-5 min-h-7">
          {selected ? (
            <p
              className={`inline-flex items-center gap-2 text-sm font-medium ${
                selected.correct ? "text-success" : "text-error"
              }`}
            >
              {selected.correct ? (
                <CheckCircle2 aria-hidden="true" className="size-4" />
              ) : (
                <XCircle aria-hidden="true" className="size-4" />
              )}
              {selected.correct
                ? current.correctFeedback
                : current.incorrectFeedback}
            </p>
          ) : null}
        </div>
      </div>

      {allDone ? (
        <p className="text-sm font-medium text-success">
          Completaste todos los escenarios. Ya puedes continuar.
        </p>
      ) : null}
    </section>
  );
}
