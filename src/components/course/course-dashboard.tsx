"use client";

import {
  Award,
  BookOpenCheck,
  FlaskConical,
  GraduationCap,
  LockKeyhole,
  Play,
  RotateCcw,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { Course } from "@/types/learning";
import type { CourseViewMode } from "@/lib/storage/view-mode-storage";

interface CourseDashboardProps {
  course: Course;
  onSelectMode: (mode: CourseViewMode) => void;
}

export function CourseDashboard({
  course,
  onSelectMode,
}: CourseDashboardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-16"
    >
      <section className="relative isolate overflow-hidden rounded-ui-xl border border-hero-border bg-hero-background px-6 py-12 shadow-elevated sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-72 rounded-full bg-hero-glow blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-80 [background-image:var(--ds-hero-grid)] [background-size:36px_36px]"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cta">
            NovaTech · Prototipo
          </p>
          <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-hero-text sm:text-5xl">
            {course.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-hero-text-secondary sm:text-lg">
            Elige cómo quieres recorrer la experiencia antes de entrar al curso.
          </p>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
          className="flex flex-col rounded-ui-xl border border-border bg-surface p-6 shadow-surface sm:p-8"
        >
          <span className="grid size-12 place-items-center rounded-ui-md border border-accent-border bg-accent-soft text-primary">
            <GraduationCap aria-hidden="true" className="size-6" />
          </span>
          <h2 className="mt-6 text-2xl font-semibold text-text-primary">
            Modo Alumno
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text-secondary">
            <li className="flex gap-2">
              <Play aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              Continuar curso con experiencia real.
            </li>
            <li className="flex gap-2">
              <LockKeyhole
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Progreso y misiones bloqueadas.
            </li>
            <li className="flex gap-2">
              <Award
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Certificado al completar el recorrido.
            </li>
          </ul>
          <button
            type="button"
            onClick={() => onSelectMode("student")}
            className="button-primary mt-8 inline-flex min-h-12 items-center justify-center px-6 py-3 text-sm font-semibold"
          >
            Entrar como alumno
          </button>
        </motion.article>

        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 0.08,
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="flex flex-col rounded-ui-xl border border-selected-border bg-selected-surface p-6 shadow-elevated sm:p-8"
        >
          <span className="grid size-12 place-items-center rounded-ui-md border border-selected-border bg-surface text-primary">
            <FlaskConical aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-4 inline-flex w-fit rounded-full border border-selected-border bg-surface px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-primary">
            Demostración
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-text-primary">
            Modo Demostración
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text-secondary">
            <li className="flex gap-2">
              <Play aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              Ver cualquier misión y abrir actividades.
            </li>
            <li className="flex gap-2">
              <BookOpenCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Sección Diseño Instruccional para entrevista.
            </li>
            <li className="flex gap-2">
              <Award
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Ver certificado y reiniciar demostración.
            </li>
            <li className="flex gap-2">
              <RotateCcw
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              No altera el progreso del alumno.
            </li>
          </ul>
          <button
            type="button"
            onClick={() => onSelectMode("demo")}
            className="button-secondary mt-8 inline-flex min-h-12 items-center justify-center px-6 py-3 text-sm font-semibold"
          >
            Abrir demostración
          </button>
        </motion.article>
      </section>
    </main>
  );
}
