"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";

import { useViewMode } from "@/components/view-mode/view-mode-provider";
import { useProgress } from "@/hooks/use-progress";

interface MissionAccessGuardProps {
  missionId: string;
  mapHref: string;
  children: ReactNode;
}

export function MissionAccessGuard({
  missionId,
  mapHref,
  children,
}: MissionAccessGuardProps) {
  const { ready, statusFor } = useProgress();
  const { isDemo } = useViewMode();

  if (!ready) {
    return (
      <main
        id="main-content"
        aria-busy="true"
        className="grid min-h-[calc(100svh-4rem)] place-items-center bg-page-background px-5"
      >
        <p className="text-sm text-text-secondary">Recuperando tu progreso...</p>
      </main>
    );
  }

  if (!isDemo && statusFor(missionId) === "locked") {
    return (
      <main
        id="main-content"
        className="grid min-h-[calc(100svh-4rem)] place-items-center bg-page-background px-5"
      >
        <section className="max-w-lg text-center">
          <span className="mx-auto grid size-20 place-items-center rounded-ui-xl border border-border bg-surface-alt text-text-muted">
            <LockKeyhole aria-hidden="true" className="size-9" />
          </span>
          <h1 className="mt-7 text-3xl font-semibold text-text-primary">
            Esta misión todavía está bloqueada
          </h1>
          <p className="mt-4 leading-7 text-text-secondary">
            Completa la misión anterior para continuar tu recorrido.
          </p>
          <Link
            href={mapHref}
            className="button-primary mt-8 inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Volver al mapa
          </Link>
        </section>
      </main>
    );
  }

  return children;
}
