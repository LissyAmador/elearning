import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CourseExperience } from "@/components/course/course-experience";
import { getCourseBySlug, getCourses } from "@/content/registry";

interface CoursePageProps {
  params: Promise<{ courseSlug: string }>;
}

export function generateStaticParams() {
  return getCourses().map((course) => ({ courseSlug: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    return {};
  }

  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  return <CourseExperience course={course} />;
}
