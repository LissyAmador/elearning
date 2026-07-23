"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Award, Check } from "lucide-react";

import { Certificate } from "@/components/mission/certificate/certificate";
import { LearnerNameForm } from "@/components/mission/certificate/learner-name-form";
import { DayMoment } from "@/components/mission/day-moment";
import { MissionAccessGuard } from "@/components/mission/mission-access-guard";
import { MissionLayout } from "@/components/mission/mission-layout";
import { SofiaGuide } from "@/components/mission/sofia-guide";
import { ProgressBar } from "@/components/progress/progress-bar";
import {
  useLearnerProfile,
} from "@/hooks/use-learner-profile";
import { useProgress } from "@/hooks/use-progress";
import type { CompetencyLevel } from "@/lib/storage/learner-profile-storage";
import type { Course, Mission } from "@/types/learning";

interface NovaTechFinaleMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 4;

const competencyCatalog = [
  "Cultura organizacional",
  "Ética profesional",
  "Seguridad ocupacional",
  "Ciberseguridad",
  "Comunicación",
  "Toma de decisiones",
] as const;

const levelLabels: Record<CompetencyLevel, string> = {
  "en-desarrollo": "En desarrollo",
  aplicado: "Aplicado",
  consolidado: "Consolidado",
};

function deriveLevels(
  existing: Record<string, CompetencyLevel>,
): Record<string, CompetencyLevel> {
  const defaults: CompetencyLevel[] = [
    "aplicado",
    "aplicado",
    "aplicado",
    "consolidado",
    "aplicado",
    "consolidado",
  ];

  return Object.fromEntries(
    competencyCatalog.map((name, index) => [
      name,
      existing[name] ?? defaults[index],
    ]),
  );
}

function FinaleMissionExperience({
  course,
  mission,
}: NovaTechFinaleMissionProps) {
  const {
    progress,
    completeMission,
    setMissionStep,
    statusFor,
    percentage,
    completedMissions,
  } = useProgress();
  const {
    profile,
    setLearnerName,
    setReflectionAnswers,
    setCompetencyLevels,
    markCourseCompleted,
  } = useLearnerProfile(course.id);

  const savedStep = progress.missions[mission.id]?.currentStep ?? 1;
  const initialStep =
    statusFor(mission.id) === "completed"
      ? TOTAL_STEPS
      : Math.min(Math.max(savedStep, 1), TOTAL_STEPS);
  const [step, setStep] = useState(initialStep);
  const [feeling, setFeeling] = useState(profile.reflectionAnswers.feeling);
  const [learned, setLearned] = useState(profile.reflectionAnswers.learned);
  const [different, setDifferent] = useState(
    profile.reflectionAnswers.different,
  );
  const [saveError, setSaveError] = useState<string>();
  const missionIndex = course.missions.findIndex(
    (item) => item.id === mission.id,
  );
  const missionCompleted = statusFor(mission.id) === "completed";

  const levels = useMemo(
    () => deriveLevels(profile.competencyLevels),
    [profile.competencyLevels],
  );

  const reflectionComplete =
    feeling.trim().length > 0 &&
    learned.trim().length > 0 &&
    different.trim().length > 0;

  const goToStep = (nextStep: number) => {
    const safeStep = Math.min(Math.max(nextStep, 1), TOTAL_STEPS);
    setMissionStep(mission.id, safeStep);
    setStep(safeStep);
  };

  const persistReflection = () => {
    setReflectionAnswers({
      feeling: feeling.trim(),
      learned: learned.trim(),
      different: different.trim(),
    });
  };

  const finishCourse = () => {
    setSaveError(undefined);
    setCompetencyLevels(levels);
    if (!missionCompleted && !completeMission(mission.id)) {
      setSaveError(
        "No pudimos guardar el progreso. Revisa el almacenamiento del navegador e inténtalo nuevamente.",
      );
      return false;
    }
    markCourseCompleted();
    return true;
  };

  const competencies = [
    ...course.competencies,
    ...competencyCatalog.filter((item) => !course.competencies.includes(item)),
  ];

  const handleReflectionSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!reflectionComplete) {
      return;
    }
    persistReflection();
    goToStep(3);
  };

  const screens: Record<number, ReactNode> = {
    1: (
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <DayMoment time="16:30" label="Cierre de tu primer día" />
        <p className="text-eyebrow text-success">Cierre narrativo</p>
        <h1 className="mt-4 text-4xl font-semibold text-text-primary sm:text-5xl">
          Tu primer día en NovaTech llega a su fin
        </h1>
        <p className="text-lg text-text-secondary">
          Llegaste, conociste al equipo, enfrentaste tu primera tarea, tomaste
          una decisión ética, recorriste las instalaciones y resolviste un reto
          integrado.
        </p>
        <SofiaGuide
          mood="celebrate"
          message="Tu primer día termina aquí, pero tu recorrido en NovaTech apenas comienza."
          audioSrc="/media/novatech/sofia/sofia-final.mp3"
        />
      </section>
    ),
    2: (
      <section className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <p className="text-eyebrow">Reflexión</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Antes del certificado, mira hacia atrás
          </h1>
        </div>
        <SofiaGuide
          mood="reflect"
          message="Tómate un momento. Tus respuestas quedarán guardadas en este dispositivo."
          audioSrc="/media/novatech/sofia/sofia-reflection.mp3"
        />
        <form onSubmit={handleReflectionSubmit} className="card space-y-5 p-6">
          <label className="block text-left">
            <span className="text-sm font-semibold text-text-primary">
              ¿Cómo te sentiste?
            </span>
            <textarea
              value={feeling}
              onChange={(event) => setFeeling(event.target.value)}
              rows={3}
              className="focus-ring mt-2 w-full rounded-ui-md border border-border bg-surface px-4 py-3 text-sm text-text-primary"
              required
            />
          </label>
          <label className="block text-left">
            <span className="text-sm font-semibold text-text-primary">
              ¿Qué aprendiste?
            </span>
            <textarea
              value={learned}
              onChange={(event) => setLearned(event.target.value)}
              rows={3}
              className="focus-ring mt-2 w-full rounded-ui-md border border-border bg-surface px-4 py-3 text-sm text-text-primary"
              required
            />
          </label>
          <label className="block text-left">
            <span className="text-sm font-semibold text-text-primary">
              ¿Qué harías diferente?
            </span>
            <textarea
              value={different}
              onChange={(event) => setDifferent(event.target.value)}
              rows={3}
              className="focus-ring mt-2 w-full rounded-ui-md border border-border bg-surface px-4 py-3 text-sm text-text-primary"
              required
            />
          </label>
          <button
            type="submit"
            disabled={!reflectionComplete}
            className="button-primary inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
          >
            Guardar reflexión y continuar
          </button>
        </form>
      </section>
    ),
    3: (
      <section className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Perfil de competencias</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Tu perfil descriptivo
          </h1>
          <p className="mt-3 text-sm text-text-muted">
            Sin calificación numérica. Solo niveles de práctica.
          </p>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {competencyCatalog.map((name) => (
            <li key={name} className="card p-5">
              <p className="font-semibold text-text-primary">{name}</p>
              <p className="mt-2 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
                {levelLabels[levels[name]]}
              </p>
            </li>
          ))}
        </ul>
        <SofiaGuide
          mood="encourage"
          message="Este perfil resume cómo aplicaste lo aprendido hoy. El certificado llega a continuación."
        />
      </section>
    ),
    4: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow text-success">¡Onboarding completado!</p>
          <h1 className="mt-4 text-4xl font-semibold text-text-primary sm:text-5xl">
            Certificado de tu primer día
          </h1>
        </div>

        <div className="card border-completed-border bg-completed-surface p-6 text-center sm:p-8">
          <span className="relative mx-auto grid size-24 place-items-center rounded-full border border-completed-border bg-surface text-success">
            <Award aria-hidden="true" className="size-10" />
            <span className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full border-4 border-page-background bg-success text-on-brand">
              <Check aria-hidden="true" className="size-4" />
            </span>
          </span>
          <h2 className="mt-6 text-2xl font-semibold text-text-primary">
            Insignia Onboarding NovaTech
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            7 de 7 misiones · {missionCompleted || percentage === 100 ? 100 : percentage}%
          </p>
          <div className="mx-auto mt-6 max-w-md text-left">
            <ProgressBar
              percentage={missionCompleted ? 100 : percentage}
              theme={course.theme}
            />
            <p className="mt-2 text-xs text-text-muted">
              {missionCompleted ? course.missions.length : completedMissions} de{" "}
              {course.missions.length} misiones completadas
            </p>
          </div>

          {!missionCompleted ? (
            <button
              type="button"
              onClick={() => {
                if (finishCourse()) {
                  goToStep(4);
                }
              }}
              className="button-primary mt-8 inline-flex min-h-12 items-center px-6 py-3 text-sm font-semibold"
            >
              Finalizar experiencia
            </button>
          ) : null}
          <div aria-live="assertive" className="mt-3 min-h-5">
            {saveError ? <p className="text-sm text-error">{saveError}</p> : null}
          </div>
        </div>

        {missionCompleted ? (
          <div className="space-y-8 print-hidden">
            <LearnerNameForm
              key={profile.learnerName || "empty-name"}
              initialName={profile.learnerName}
              onSave={setLearnerName}
            />
            {profile.learnerName.trim() ? (
              <Certificate
                learnerName={profile.learnerName}
                courseTitle={course.title}
                completedAt={profile.completedAt ?? new Date().toISOString()}
                competencies={competencies}
              />
            ) : null}
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={`/cursos/${course.slug}`}
                className="button-secondary inline-flex min-h-12 items-center px-5 py-3 text-sm font-semibold"
              >
                Volver al mapa
              </Link>
              {profile.learnerName.trim() ? (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="button-primary inline-flex min-h-12 items-center px-5 py-3 text-sm font-semibold"
                >
                  Imprimir o guardar como PDF
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>
    ),
  };

  const nextDisabled = step === 2 && !reflectionComplete;

  return (
    <MissionLayout
      missionNumber={missionIndex + 1}
      step={step}
      totalSteps={TOTAL_STEPS}
      theme={course.theme}
      onPrevious={() => goToStep(step - 1)}
      onNext={() => {
        if (step === 2) {
          persistReflection();
        }
        if (step === 3) {
          finishCourse();
        }
        goToStep(step + 1);
      }}
      previousDisabled={step === 1}
      nextDisabled={nextDisabled}
      nextLabel={
        step === 1
          ? "Ir a reflexión"
          : step === 2
            ? "Ver perfil"
            : step === 3
              ? "Ver certificado"
              : "Siguiente"
      }
      showNavigation={step < TOTAL_STEPS}
    >
      {screens[step]}
    </MissionLayout>
  );
}

export function NovaTechFinaleMission(props: NovaTechFinaleMissionProps) {
  return (
    <MissionAccessGuard
      missionId={props.mission.id}
      mapHref={`/cursos/${props.course.slug}`}
    >
      <FinaleMissionExperience {...props} />
    </MissionAccessGuard>
  );
}
