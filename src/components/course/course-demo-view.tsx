"use client";

import Link from "next/link";
import {
  Award,
  Brain,
  Clock3,
  Compass,
  HeartHandshake,
  BookOpenCheck,
  Play,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { Certificate } from "@/components/mission/certificate/certificate";
import { InstructionalDesignView } from "@/components/course/instructional-design-view";
import { useViewMode } from "@/components/view-mode/view-mode-provider";
import { useLearnerProfile } from "@/hooks/use-learner-profile";
import { useProgress } from "@/hooks/use-progress";
import { formatDuration } from "@/lib/course-theme";
import type { CompetencyLevel } from "@/lib/storage/learner-profile-storage";
import type { Course, MissionIcon } from "@/types/learning";

interface CourseDemoViewProps {
  course: Course;
}

const missionIcons: Record<MissionIcon, LucideIcon> = {
  sparkles: Sparkles,
  compass: Compass,
  "heart-handshake": HeartHandshake,
  users: Users,
  wrench: Wrench,
  "shield-check": ShieldCheck,
  rocket: Rocket,
};

const levelLabels: Record<CompetencyLevel, string> = {
  "en-desarrollo": "En desarrollo",
  aplicado: "Aplicado",
  consolidado: "Consolidado",
};

const demoLevels: CompetencyLevel[] = [
  "aplicado",
  "aplicado",
  "aplicado",
  "consolidado",
  "aplicado",
  "consolidado",
];

type DemoPanel =
  | "missions"
  | "design"
  | "certificate"
  | "profile";

export function CourseDemoView({ course }: CourseDemoViewProps) {
  const { clearMode } = useViewMode();
  const { resetProgress } = useProgress();
  const { profile } = useLearnerProfile(course.id);
  const [panel, setPanel] = useState<DemoPanel>("missions");
  const [demoKey, setDemoKey] = useState(0);

  const learnerName =
    profile.learnerName.trim() || "Participante de demostración";
  const completedAt = profile.completedAt ?? new Date().toISOString();

  const resetDemonstration = () => {
    resetProgress();
    setPanel("missions");
    setDemoKey((value) => value + 1);
  };

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="rounded-ui-xl border border-selected-border bg-selected-surface px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Modo demostración
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-text-primary sm:text-3xl">
              Explora el curso y su diseño instruccional
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
              Capa exclusiva para entrevista. Puedes abrir cualquier misión,
              revisar el certificado y explicar el diseño sin alterar el
              progreso del alumno.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={resetDemonstration}
              className="button-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Reiniciar demostración
            </button>
            <button
              type="button"
              onClick={clearMode}
              className="button-secondary inline-flex min-h-11 items-center px-4 py-2 text-sm font-semibold"
            >
              Volver al dashboard
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(
          [
            { id: "missions", label: "Misiones", icon: Play },
            {
              id: "design",
              label: "Diseño Instruccional",
              icon: BookOpenCheck,
            },
            { id: "profile", label: "Perfil de competencias", icon: Brain },
            { id: "certificate", label: "Certificado", icon: Award },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={panel === id}
            onClick={() => setPanel(id)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              panel === id
                ? "border-selected-border bg-selected-surface text-primary"
                : "border-border bg-surface text-text-secondary hover:border-accent-border"
            }`}
          >
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {panel === "missions" ? (
        <section key={`missions-${demoKey}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {course.missions.map((mission, index) => {
            const Icon = missionIcons[mission.icon];

            return (
              <article
                key={mission.id}
                className="flex flex-col rounded-ui-xl border border-border bg-surface p-5 shadow-surface"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-ui-md border border-accent-border bg-accent-soft text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-primary">
                    Misión {index + 1}
                  </span>
                </div>
                <h2 className="mt-5 text-lg font-semibold text-text-primary">
                  {mission.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-text-secondary">
                  {mission.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <Clock3 aria-hidden="true" className="size-3.5" />
                    {formatDuration(mission.durationMinutes)}
                  </span>
                  <Link
                    href={`/cursos/${course.slug}/mision/${mission.slug}`}
                    className="button-primary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
                  >
                    Abrir actividad
                    <Play aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      ) : null}

      {panel === "design" ? <InstructionalDesignView /> : null}

      {panel === "profile" ? (
        <section className="card mt-8 p-6 sm:p-8">
          <p className="text-eyebrow">Vista de demostración</p>
          <h2 className="mt-3 text-2xl font-semibold text-text-primary">
            Perfil de competencias
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-text-secondary">
            Vista previa para entrevista. Usa datos de demostración si el alumno
            aún no ha completado el cierre.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {course.competencies.map((competency, index) => {
              const level =
                profile.competencyLevels[competency] ??
                demoLevels[index % demoLevels.length];

              return (
                <li
                  key={competency}
                  className="rounded-ui-xl border border-border bg-surface-alt p-5"
                >
                  <p className="font-semibold text-text-primary">{competency}</p>
                  <p className="mt-2 text-sm text-primary">
                    {levelLabels[level]}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {panel === "certificate" ? (
        <section className="mt-8 space-y-4">
          <div className="rounded-ui-md border border-selected-border bg-selected-surface px-4 py-3 text-sm text-primary">
            Certificado en modo demostración. No implica finalización real del
            recorrido del alumno.
          </div>
          <Certificate
            learnerName={learnerName}
            courseTitle={course.title}
            completedAt={completedAt}
            competencies={course.competencies}
          />
        </section>
      ) : null}
    </main>
  );
}
