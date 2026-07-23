"use client";

import Link from "next/link";
import {
  Check,
  Compass,
  Clock3,
  HeartHandshake,
  LockKeyhole,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { useProgress } from "@/hooks/use-progress";
import { formatDuration } from "@/lib/course-theme";
import type {
  CourseTheme,
  Mission,
  MissionIcon,
  MissionStatus,
} from "@/types/learning";

interface CourseMapProps {
  missions: Mission[];
  missionBasePath: string;
  theme: CourseTheme;
}

const statusMeta: Record<
  MissionStatus,
  { label: string; action: string; icon: LucideIcon }
> = {
  locked: {
    label: "Bloqueada",
    action: "Completa la misión anterior",
    icon: LockKeyhole,
  },
  available: {
    label: "Disponible",
    action: "Iniciar misión",
    icon: Play,
  },
  "in-progress": {
    label: "Disponible",
    action: "Iniciar misión",
    icon: Play,
  },
  completed: {
    label: "Completada",
    action: "Revisar misión",
    icon: Check,
  },
};

const missionIcons: Record<MissionIcon, LucideIcon> = {
  sparkles: Sparkles,
  compass: Compass,
  "heart-handshake": HeartHandshake,
  users: Users,
  wrench: Wrench,
  "shield-check": ShieldCheck,
  rocket: Rocket,
};

export function CourseMap({
  missions,
  missionBasePath,
  theme: _theme,
}: CourseMapProps) {
  void _theme;
  const reduceMotion = useReducedMotion();
  const { statusFor } = useProgress();

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-6 top-8 w-px bg-primary/20 lg:left-1/2"
      />

      <ol className="relative space-y-8 lg:space-y-5">
        {missions.map((mission, index) => {
          const missionStatus = statusFor(mission.id);
          const isLocked = missionStatus === "locked";
          const isCompleted = missionStatus === "completed";
          const isLeft = index % 2 === 0;
          const status = statusMeta[missionStatus];
          const StatusIcon = status.icon;
          const MissionIcon = missionIcons[mission.icon];

          const cardClassName = isLocked
            ? "state-locked border-border bg-surface-alt"
            : isCompleted
              ? "state-completed border-completed-border bg-surface hover:border-success"
              : "border-accent-border bg-surface shadow-surface hover:border-primary";

          const cardContent = (
            <div
              className={`relative overflow-hidden rounded-ui-xl border p-5 sm:p-6 ${cardClassName}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`relative grid size-11 shrink-0 place-items-center rounded-ui-md border ${
                    isCompleted
                      ? "border-completed-border bg-completed-surface text-success"
                      : isLocked
                        ? "border-border bg-page-background-alt text-text-muted"
                        : "border-accent-border bg-accent-soft text-primary"
                  }`}
                >
                  {isLocked ? (
                    <LockKeyhole aria-hidden="true" className="size-5" />
                  ) : (
                    <MissionIcon aria-hidden="true" className="size-5" />
                  )}
                </span>
                <span
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    isCompleted
                      ? "bg-completed-surface text-success"
                      : isLocked
                        ? "bg-page-background-alt text-text-muted"
                        : "bg-accent-soft text-primary"
                  }`}
                >
                  <StatusIcon aria-hidden="true" className="size-3.5" />
                  {status.label}
                </span>
              </div>

              <div className="relative mt-5">
                <h3
                  className={`text-lg font-semibold ${
                    isLocked ? "text-text-muted" : "text-text-primary"
                  }`}
                >
                  {mission.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    isLocked ? "text-text-muted" : "text-text-secondary"
                  }`}
                >
                  {mission.description}
                </p>
              </div>

              <div className="relative mt-6 flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-2 text-xs text-text-muted">
                  <Clock3 aria-hidden="true" className="size-3.5" />
                  {formatDuration(mission.durationMinutes)}
                </span>

                {isLocked ? (
                  <button
                    type="button"
                    disabled
                    className="min-h-10 cursor-not-allowed rounded-full border border-disabled-border bg-disabled-surface px-4 py-2 text-xs font-semibold text-disabled-text"
                  >
                    {status.action}
                  </button>
                ) : (
                  <span
                    className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                      isCompleted
                        ? "button-secondary"
                        : "button-primary shadow-surface"
                    }`}
                  >
                    {status.action}
                    {isCompleted ? (
                      <Check aria-hidden="true" className="size-3.5" />
                    ) : (
                      <Play aria-hidden="true" className="size-3.5" />
                    )}
                  </span>
                )}
              </div>
            </div>
          );

          return (
            <motion.li
              key={mission.id}
              className="relative grid pl-14 lg:grid-cols-[1fr_64px_1fr] lg:pl-0"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.05,
              }}
            >
              <span
                aria-hidden="true"
                className={`absolute left-6 top-8 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full border-4 border-page-background text-xs font-bold lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2 ${
                  isCompleted
                    ? "bg-success text-on-brand"
                    : isLocked
                      ? "bg-locked text-text-secondary"
                      : "bg-primary text-on-brand"
                }`}
              >
                {index + 1}
              </span>

              <span
                aria-hidden="true"
                className={`absolute top-1/2 hidden h-px w-8 lg:block ${
                  isLeft ? "left-[calc(50%-2rem)]" : "left-1/2"
                } ${
                  isCompleted
                    ? "bg-success/70"
                    : isLocked
                      ? "bg-border"
                      : "bg-primary/35"
                }`}
              />

              <div
                className={
                  isLeft
                    ? "lg:col-start-1 lg:row-start-1 lg:pr-8"
                    : "lg:col-start-3 lg:row-start-1 lg:pl-8"
                }
              >
                {isLocked ? (
                  <div aria-disabled="true">{cardContent}</div>
                ) : (
                  <Link
                    href={`${missionBasePath}/${mission.slug}`}
                    className="focus-ring block rounded-ui-xl"
                  >
                    {cardContent}
                  </Link>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
