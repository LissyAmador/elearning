"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Check } from "lucide-react";

import { ProgressBar } from "@/components/progress/progress-bar";
import {
  QuizCard,
  type QuizOption,
} from "@/components/mission/quiz-card";
import { useProgress } from "@/hooks/use-progress";

interface MissionFinalAssessmentProps {
  missionId: string;
  courseSlug: string;
  nextMissionSlug?: string;
  nextMissionLabel?: string;
  eyebrow: string;
  title: string;
  badgeTitle: string;
  badgeDescription: string;
  question: string;
  options: QuizOption[];
  selectedId?: string;
  onSelect: (option: QuizOption) => void;
  error?: string;
  correctFeedback?: string;
  incorrectFeedback?: string;
}

export function MissionFinalAssessment({
  missionId,
  courseSlug,
  nextMissionSlug,
  nextMissionLabel = "Continuar",
  eyebrow,
  title,
  badgeTitle,
  badgeDescription,
  question,
  options,
  selectedId,
  onSelect,
  error,
  correctFeedback,
  incorrectFeedback,
}: MissionFinalAssessmentProps) {
  const { course, completedMissions, percentage, statusFor } = useProgress();
  const completed = statusFor(missionId) === "completed";

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-8 text-center">
        <p className="text-eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          {title}
        </h1>
      </div>

      <QuizCard
        question={question}
        options={options}
        selectedId={selectedId}
        onSelect={onSelect}
        correctFeedback={correctFeedback}
        incorrectFeedback={incorrectFeedback}
      />

      <div aria-live="assertive" className="mt-4 min-h-6 text-center">
        {error ? <p className="text-sm text-error">{error}</p> : null}
      </div>

      {completed ? (
        <div className="card mt-8 border-completed-border bg-completed-surface p-6 text-center sm:p-8">
          <span className="relative mx-auto grid size-24 place-items-center rounded-full border border-completed-border bg-surface text-success">
            <Award aria-hidden="true" className="size-10" />
            <span className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full border-4 border-page-background bg-success text-on-brand">
              <Check aria-hidden="true" className="size-4" />
            </span>
          </span>
          <h2 className="mt-6 text-2xl font-semibold text-text-primary">
            {badgeTitle}
          </h2>
          <p className="mt-2 text-sm text-text-secondary">{badgeDescription}</p>

          <div className="mx-auto mt-6 max-w-md text-left">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-text-secondary">Progreso general</span>
              <span className="font-semibold text-primary">{percentage}%</span>
            </div>
            <ProgressBar percentage={percentage} theme={course.theme} />
            <p className="mt-2 text-xs text-text-muted">
              {completedMissions} de {course.missions.length} misiones
              completadas
            </p>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={`/cursos/${courseSlug}`}
              className="button-secondary inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Volver al mapa
            </Link>
            {nextMissionSlug ? (
              <Link
                href={`/cursos/${courseSlug}/mision/${nextMissionSlug}`}
                className="button-primary inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                {nextMissionLabel}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
