export type CourseViewMode = "student" | "demo";

const STORAGE_KEY = "edukids:course-view-mode";

export function readViewMode(): CourseViewMode | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const value = window.sessionStorage.getItem(STORAGE_KEY);
    if (value === "student" || value === "demo") {
      return value;
    }
    return null;
  } catch {
    return null;
  }
}

export function writeViewMode(mode: CourseViewMode | null): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    if (!mode) {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(STORAGE_KEY, mode);
    }
    window.dispatchEvent(new Event("edukids-view-mode"));
    return true;
  } catch {
    return false;
  }
}
