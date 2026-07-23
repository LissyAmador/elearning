import { notFound } from "next/navigation";

import { ProgressProvider } from "@/components/progress/progress-provider";
import { DemoModeBanner } from "@/components/view-mode/demo-mode-banner";
import { ViewModeProvider } from "@/components/view-mode/view-mode-provider";
import { getCourseBySlug } from "@/content/registry";

interface CourseLayoutProps {
  children: React.ReactNode;
  params: Promise<{ courseSlug: string }>;
}

export default async function CourseLayout({
  children,
  params,
}: CourseLayoutProps) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  return (
    <div
      data-course-theme={course.theme}
      className="min-h-[calc(100svh-4rem)] bg-page-background text-text-primary selection:bg-info/20 selection:text-text-primary"
    >
      <ViewModeProvider>
        <ProgressProvider course={course}>
          <DemoModeBanner courseSlug={course.slug} />
          {children}
        </ProgressProvider>
      </ViewModeProvider>
    </div>
  );
}
