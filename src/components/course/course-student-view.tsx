"use client";

import { Brain, Clock3, Route } from "lucide-react";

import { CourseHero } from "@/components/course/course-hero";
import { CourseMap } from "@/components/course/course-map";
import { ProgressSummary } from "@/components/progress/progress-summary";
import { useViewMode } from "@/components/view-mode/view-mode-provider";
import { formatDuration } from "@/lib/course-theme";
import type { Course } from "@/types/learning";

interface CourseStudentViewProps {
  course: Course;
}

export function CourseStudentView({ course }: CourseStudentViewProps) {
  const { clearMode } = useViewMode();
  const firstMission =
    course.missions.find((mission) => mission.status !== "locked") ??
    course.missions[0];

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-text-secondary">
          Modo alumno · Experiencia real con progreso guardado
        </p>
        <button
          type="button"
          onClick={clearMode}
          className="button-secondary inline-flex min-h-10 items-center px-4 py-2 text-xs font-semibold"
        >
          Cambiar de modo
        </button>
      </div>

      <CourseHero
        title={course.title}
        description={course.description}
        durationMinutes={course.durationMinutes}
        missionCount={course.missions.length}
        startHref={`/cursos/${course.slug}/mision/${firstMission.slug}`}
        theme={course.theme}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,.6fr)]">
        <section className="card p-6 sm:p-8">
          <p className="text-eyebrow text-text-muted">Información del curso</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">
            Lo que encontrarás
          </h2>
          <p className="mt-4 max-w-3xl text-body">{course.description}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-ui-lg border border-border bg-surface-alt p-5">
              <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-text-muted">
                <Clock3 aria-hidden="true" className="size-4 text-primary" />
                Duración
              </dt>
              <dd className="mt-2 text-lg font-semibold text-text-primary">
                {formatDuration(course.durationMinutes)}
              </dd>
            </div>
            <div className="rounded-ui-lg border border-border bg-surface-alt p-5">
              <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-text-muted">
                <Route aria-hidden="true" className="size-4 text-primary" />
                Recorrido
              </dt>
              <dd className="mt-2 text-lg font-semibold text-text-primary">
                {course.missions.length} misiones
              </dd>
            </div>
          </dl>
        </section>

        <aside className="card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-ui-md bg-accent-soft">
              <Brain aria-hidden="true" className="size-5 text-info" />
            </span>
            <h2 className="text-lg font-semibold text-text-primary">
              Competencias
            </h2>
          </div>
          <ul className="mt-6 space-y-4 text-sm text-text-secondary">
            {course.competencies.map((competency) => (
              <li key={competency} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                {competency}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="card mt-8 p-6 sm:p-8">
        <ProgressSummary allowReset />
      </section>

      <section aria-labelledby="course-map-title" className="py-16 sm:py-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-eyebrow">Tu recorrido</p>
          <h2
            id="course-map-title"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-4xl"
          >
            Mapa de misiones
          </h2>
          <p className="mt-4 text-body">
            Avanza paso a paso. Las siguientes misiones se habilitarán a medida
            que completes el recorrido.
          </p>
        </div>
        <CourseMap
          missions={course.missions}
          missionBasePath={`/cursos/${course.slug}/mision`}
          theme={course.theme}
        />
      </section>
    </main>
  );
}
