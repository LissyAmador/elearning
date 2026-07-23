"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";

import { ProgressBar } from "@/components/progress/progress-bar";
import { useProgress } from "@/hooks/use-progress";

interface ProgressSummaryProps {
  allowReset?: boolean;
}

export function ProgressSummary({
  allowReset = false,
}: ProgressSummaryProps) {
  const {
    course,
    completedMissions,
    percentage,
    resetProgress,
    ready,
  } = useProgress();
  const [message, setMessage] = useState<string>();

  const handleReset = () => {
    const reset = resetProgress();
    setMessage(
      reset
        ? "El progreso se reinició correctamente."
        : "No fue posible reiniciar el progreso.",
    );
  };

  return (
    <section aria-labelledby="progress-summary-title">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="text-eyebrow text-text-muted">Tu avance</p>
          <h2
            id="progress-summary-title"
            className="mt-2 text-2xl font-semibold text-text-primary"
          >
            Progreso general
          </h2>
        </div>
        <span className="text-3xl font-semibold text-primary">
          {ready ? percentage : 0}%
        </span>
      </div>

      <div className="mt-5">
        <ProgressBar
          percentage={ready ? percentage : 0}
          theme={course.theme}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 text-sm text-text-secondary">
          <CheckCircle2
            aria-hidden="true"
            className="size-4 text-success"
          />
          {ready ? completedMissions : 0} de {course.missions.length} misiones
          completadas
        </p>

        {allowReset ? (
          <button
            type="button"
            onClick={handleReset}
            className="button-secondary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reiniciar progreso
          </button>
        ) : null}
      </div>

      <div aria-live="polite" className="mt-3 min-h-5">
        {message ? (
          <p className="text-xs text-text-secondary">{message}</p>
        ) : null}
      </div>
    </section>
  );
}
