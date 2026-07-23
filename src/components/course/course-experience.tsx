"use client";

import { CourseDashboard } from "@/components/course/course-dashboard";
import { CourseDemoView } from "@/components/course/course-demo-view";
import { CourseStudentView } from "@/components/course/course-student-view";
import { useViewMode } from "@/components/view-mode/view-mode-provider";
import type { Course } from "@/types/learning";

interface CourseExperienceProps {
  course: Course;
}

export function CourseExperience({ course }: CourseExperienceProps) {
  const { mode, ready, setMode } = useViewMode();

  if (!ready) {
    return (
      <main
        id="main-content"
        aria-busy="true"
        className="grid min-h-[50vh] place-items-center px-5"
      >
        <p className="text-sm text-text-secondary">Preparando el dashboard...</p>
      </main>
    );
  }

  if (!mode) {
    return <CourseDashboard course={course} onSelectMode={setMode} />;
  }

  if (mode === "demo") {
    return <CourseDemoView course={course} />;
  }

  return <CourseStudentView course={course} />;
}
