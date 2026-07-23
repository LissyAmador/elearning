"use client";

import { useState } from "react";
import { Check, Link2, RotateCcw } from "lucide-react";

export interface MatchingPair {
  id: string;
  problem: string;
  solution: string;
  successFeedback?: string;
}

interface MatchingActivityProps {
  pairs: MatchingPair[];
  onComplete: () => void;
  onMatch?: (pairId: string) => void;
  problemsLabel?: string;
  solutionsLabel?: string;
}

function shufflePairs<T extends { id: string }>(items: T[]): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }

  const sameOrder =
    next.length > 1 && next.every((item, index) => item.id === items[index]?.id);
  if (sameOrder) {
    [next[0], next[1]] = [next[1], next[0]];
  }

  return next;
}

export function MatchingActivity({
  pairs,
  onComplete,
  onMatch,
  problemsLabel = "Problemas",
  solutionsLabel = "Soluciones",
}: MatchingActivityProps) {
  const [shuffleKey, setShuffleKey] = useState(0);
  const [shuffledSolutions, setShuffledSolutions] = useState(() =>
    shufflePairs(pairs),
  );
  const [selectedProblem, setSelectedProblem] = useState<string>();
  const [selectedSolution, setSelectedSolution] = useState<string>();
  const [matches, setMatches] = useState<Record<string, boolean>>({});
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  }>();

  const resetAttempt = () => {
    setSelectedProblem(undefined);
    setSelectedSolution(undefined);
    setIsChecking(false);
    setFeedback(undefined);
  };

  const resetActivity = () => {
    setMatches({});
    setSelectedProblem(undefined);
    setSelectedSolution(undefined);
    setIsChecking(false);
    setFeedback(undefined);
    setShuffledSolutions(shufflePairs(pairs));
    setShuffleKey((value) => value + 1);
  };

  const selectProblem = (pairId: string) => {
    if (matches[pairId] || isChecking) {
      return;
    }
    setSelectedProblem(pairId);
    setSelectedSolution(undefined);
    setFeedback(undefined);
  };

  const evaluatePair = (problemId: string, solutionId: string) => {
    setIsChecking(true);
    setSelectedSolution(solutionId);

    window.setTimeout(() => {
      if (problemId !== solutionId) {
        setFeedback({
          type: "error",
          message: "Esa conexión no es correcta. Puedes intentarlo nuevamente.",
        });
        setSelectedProblem(undefined);
        setSelectedSolution(undefined);
        setIsChecking(false);
        return;
      }

      const pair = pairs.find((item) => item.id === problemId);
      setMatches((current) => {
        const nextMatches = { ...current, [problemId]: true };
        return nextMatches;
      });

      const nextCount = Object.keys(matches).length + 1;
      const complete = nextCount === pairs.length;
      setFeedback({
        type: "success",
        message:
          pair?.successFeedback ??
          (complete
            ? "¡Todas las conexiones son correctas!"
            : "Conexión correcta. Continúa con la siguiente."),
      });
      onMatch?.(problemId);
      if (complete) {
        onComplete();
      }
      setSelectedProblem(undefined);
      setSelectedSolution(undefined);
      setIsChecking(false);
    }, 280);
  };

  const selectSolution = (pairId: string) => {
    if (matches[pairId] || isChecking) {
      return;
    }

    if (!selectedProblem) {
      setFeedback({
        type: "error",
        message: "Selecciona primero un elemento de la izquierda.",
      });
      return;
    }

    evaluatePair(selectedProblem, pairId);
  };

  const matchedCount = Object.keys(matches).length;

  return (
    <section aria-label="Actividad de emparejamiento" className="space-y-5">
      <p className="text-sm text-text-secondary">
        Selecciona un área y luego una función. Las opciones de la derecha
        aparecen en orden distinto cada vez.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-3 text-eyebrow text-text-muted">{problemsLabel}</p>
          <div className="grid gap-3">
            {pairs.map((pair) => {
              const matched = matches[pair.id];
              const selected = selectedProblem === pair.id;
              const linking =
                selected && (Boolean(selectedSolution) || isChecking);

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={matched || isChecking}
                  aria-pressed={selected}
                  onClick={() => selectProblem(pair.id)}
                  className={`focus-ring flex min-h-14 items-center gap-3 rounded-ui-md border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default ${
                    matched
                      ? "state-correct"
                      : linking || selected
                        ? "state-selected border-selected-border text-primary"
                        : "border-border bg-surface text-text-secondary hover:border-accent-border"
                  }`}
                >
                  {matched ? (
                    <Check aria-hidden="true" className="size-4 shrink-0" />
                  ) : (
                    <span
                      className={`size-2 shrink-0 rounded-full ${
                        selected || linking ? "bg-info" : "bg-locked"
                      }`}
                    />
                  )}
                  <span className="flex-1">{pair.problem}</span>
                  {linking && !matched ? (
                    <Link2
                      aria-hidden="true"
                      className="size-4 shrink-0 text-info"
                    />
                  ) : null}
                  {matched ? (
                    <span className="sr-only">Emparejado</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-3 text-eyebrow text-text-muted">{solutionsLabel}</p>
          <div className="grid gap-3">
            {shuffledSolutions.map((pair) => {
              const matched = matches[pair.id];
              const selected = selectedSolution === pair.id;
              const linking = selected && isChecking;

              return (
                <button
                  key={`solution-${pair.id}-${shuffleKey}`}
                  type="button"
                  disabled={matched || isChecking}
                  aria-pressed={selected}
                  onClick={() => selectSolution(pair.id)}
                  className={`focus-ring flex min-h-14 items-center gap-3 rounded-ui-md border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default ${
                    matched
                      ? "state-correct"
                      : linking
                        ? "state-selected border-selected-border text-primary"
                        : "border-border bg-surface-alt text-text-secondary hover:border-accent-border"
                  }`}
                >
                  {matched ? (
                    <Check aria-hidden="true" className="size-4 shrink-0" />
                  ) : (
                    <Link2
                      aria-hidden="true"
                      className={`size-4 shrink-0 ${
                        linking ? "text-primary" : "text-info"
                      }`}
                    />
                  )}
                  <span className="flex-1">{pair.solution}</span>
                  {matched ? (
                    <span className="sr-only">Emparejado</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isChecking ? (
        <p className="rounded-ui-md border border-selected-border bg-selected-surface px-4 py-3 text-sm font-medium text-primary">
          Conectando selección… verificando emparejamiento.
        </p>
      ) : null}

      <div
        aria-live="polite"
        className="flex min-h-10 flex-wrap items-center justify-between gap-3"
      >
        {feedback ? (
          <p
            className={`text-sm font-medium ${
              feedback.type === "success" ? "text-success" : "text-error"
            }`}
          >
            {feedback.message}
          </p>
        ) : (
          <span />
        )}
        <div className="flex flex-wrap gap-2">
          {feedback?.type === "error" ? (
            <button
              type="button"
              onClick={resetAttempt}
              className="button-secondary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Intentar de nuevo
            </button>
          ) : null}
          {matchedCount > 0 && matchedCount < pairs.length ? (
            <button
              type="button"
              onClick={resetActivity}
              className="button-secondary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reiniciar actividad
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
