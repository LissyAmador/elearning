"use client";

import Link from "next/link";
import { FlaskConical } from "lucide-react";

import { useViewMode } from "@/components/view-mode/view-mode-provider";

interface DemoModeBannerProps {
  courseSlug: string;
}

export function DemoModeBanner({ courseSlug }: DemoModeBannerProps) {
  const { isDemo, clearMode } = useViewMode();

  if (!isDemo) {
    return null;
  }

  return (
    <div
      role="status"
      className="border-b border-selected-border bg-selected-surface px-5 py-2.5 sm:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
          <FlaskConical aria-hidden="true" className="size-4" />
          Modo demostración activo · El progreso del alumno no se modifica
        </p>
        <Link
          href={`/cursos/${courseSlug}`}
          onClick={clearMode}
          className="text-xs font-semibold text-primary underline-offset-2 hover:underline"
        >
          Volver al dashboard
        </Link>
      </div>
    </div>
  );
}
