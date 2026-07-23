import { novatechCourse } from "@/content/courses/novatech";
import type { Course, Mission } from "@/types/learning";

const courses: readonly Course[] = [novatechCourse];

export function getCourses(): readonly Course[] {
  return courses;
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getMissionBySlug(
  course: Course,
  slug: string,
): Mission | undefined {
  return course.missions.find((mission) => mission.slug === slug);
}
