import { courseSchema } from "@/lib/validation/course-schema";
import type { Course } from "@/types/learning";

export function defineCourse(value: unknown): Course {
  return courseSchema.parse(value);
}
