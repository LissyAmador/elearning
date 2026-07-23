"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Map } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

interface NavigationTarget {
  href: string;
  label: string;
}

interface NavigationProps {
  courseHref: string;
  previous?: NavigationTarget;
  next?: NavigationTarget;
}

export function Navigation({
  courseHref,
  previous,
  next,
}: NavigationProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label="Navegación entre misiones"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduceMotion ? 0 : 0.35 }}
      className="grid gap-3 border-t border-border pt-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center"
    >
      <div>
        {previous ? (
          <Link
            href={previous.href}
            className="focus-ring group inline-flex min-h-11 items-center gap-3 rounded-ui-md px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-0.5"
            />
            <span>
              <span className="block text-xs text-text-muted">Anterior</span>
              {previous.label}
            </span>
          </Link>
        ) : null}
      </div>

      <Link
        href={courseHref}
        className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-ui-md px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-surface-hover"
      >
        <Map aria-hidden="true" className="size-4" />
        Ver mapa
      </Link>

      <div className="text-left sm:text-right">
        {next ? (
          <Link
            href={next.href}
            className="focus-ring group inline-flex min-h-11 items-center gap-3 rounded-ui-md px-3 py-2 text-left text-sm text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary sm:text-right"
          >
            <span>
              <span className="block text-xs text-text-muted">Siguiente</span>
              {next.label}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        ) : null}
      </div>
    </motion.nav>
  );
}
