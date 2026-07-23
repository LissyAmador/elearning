import { ArrowLeft, ArrowRight } from "lucide-react";

import { courseThemeStyles } from "@/lib/course-theme";
import type { CourseTheme } from "@/types/learning";

interface MissionNavigationProps {
  theme: CourseTheme;
  onPrevious: () => void;
  onNext: () => void;
  previousDisabled?: boolean;
  nextDisabled?: boolean;
  previousLabel?: string;
  nextLabel?: string;
}

export function MissionNavigation({
  theme,
  onPrevious,
  onNext,
  previousDisabled = false,
  nextDisabled = false,
  previousLabel = "Anterior",
  nextLabel = "Siguiente",
}: MissionNavigationProps) {
  const styles = courseThemeStyles[theme];

  return (
    <nav
      aria-label="Navegación de la misión"
      className="border-t border-border bg-surface px-5 py-4 shadow-surface sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrevious}
          disabled={previousDisabled}
          className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary disabled:cursor-not-allowed disabled:text-disabled-text disabled:opacity-60"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {previousLabel}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className={`inline-flex min-h-11 items-center gap-2 px-5 py-2 text-sm font-semibold ${styles.primaryButton}`}
        >
          {nextLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </nav>
  );
}
