import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3, Route } from "lucide-react";

import { getCourses } from "@/content/registry";
import { courseThemeStyles, formatDuration } from "@/lib/course-theme";

export const metadata: Metadata = {
  title: "Cursos",
  description: "Explora las experiencias de aprendizaje disponibles.",
};

export default function CoursesPage() {
  const courses = getCourses();

  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-info">
          Catálogo de experiencias
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Elige tu próxima aventura
        </h1>
        <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">
          Cursos breves, visuales e interactivos diseñados para aprender
          haciendo.
        </p>
      </div>

      <section aria-label="Cursos disponibles" className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => {
          const styles = courseThemeStyles[course.theme];

          return (
            <article
              key={course.id}
              className="surface-interactive group relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className={`absolute -right-16 -top-16 size-48 rounded-full blur-3xl ${styles.glow}`}
              />
              <div className="relative flex min-h-72 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles.accentBorder} ${styles.accentSurface} ${styles.accentText}`}
                  >
                    Disponible
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-text-muted transition-colors group-hover:text-primary"
                  />
                </div>

                <h2 className="mt-10 text-2xl font-semibold leading-tight tracking-[-0.025em] text-text-primary">
                  <Link
                    href={`/cursos/${course.slug}`}
                    className="rounded-ui-sm after:absolute after:inset-0 focus-ring"
                  >
                    {course.title}
                  </Link>
                </h2>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-text-secondary">
                  {course.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-4 pt-8 text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 aria-hidden="true" className="size-3.5" />
                    {formatDuration(course.durationMinutes)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Route aria-hidden="true" className="size-3.5" />
                    {course.missions.length} misiones
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
