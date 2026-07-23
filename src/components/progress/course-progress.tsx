"use client";

import { ProgressBar } from "@/components/progress/progress-bar";
import { useProgress } from "@/hooks/use-progress";

interface CourseProgressProps {
  label?: string;
}

export function CourseProgress({
  label = "Progreso del curso",
}: CourseProgressProps) {
  const { course, completedMissions, percentage, ready } = useProgress();

  return (
    <section aria-labelledby="course-progress-label" className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p
            id="course-progress-label"
            className="text-sm font-semibold text-text-primary"
          >
            {label}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            {ready ? completedMissions : 0} de {course.missions.length} misiones
            completadas
          </p>
        </div>
        <span className="text-2xl font-semibold text-primary">
          {ready ? percentage : 0}%
        </span>
      </div>

      <ProgressBar
        percentage={ready ? percentage : 0}
        theme={course.theme}
        label={label}
      />
    </section>
  );
}
