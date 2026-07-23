import {
  createVersionedLocalStorageAdapter,
  type VersionedLocalStorageAdapter,
} from "@/lib/storage/versioned-local-storage";
import { courseProgressSchema } from "@/lib/validation/progress-schema";
import type { CourseProgress } from "@/types/learning";

const PROGRESS_STORAGE_VERSION = 1;

export class ProgressStorage {
  private readonly adapter: VersionedLocalStorageAdapter<CourseProgress>;

  constructor(courseId: string) {
    this.adapter = createVersionedLocalStorageAdapter<CourseProgress>({
      key: `progress:${courseId}`,
      version: PROGRESS_STORAGE_VERSION,
      deserialize(value) {
        const result = courseProgressSchema.safeParse(value);
        return result.success ? result.data : null;
      },
    });
  }

  load(): CourseProgress | null {
    return this.adapter.load();
  }

  save(progress: CourseProgress): boolean {
    return this.adapter.save(progress);
  }

  reset(): boolean {
    return this.adapter.clear();
  }
}

export function getCourseProgressStorage(courseId: string): ProgressStorage {
  return new ProgressStorage(courseId);
}
