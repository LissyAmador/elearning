"use client";

import type { LucideIcon } from "lucide-react";

interface MissionOpeningProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  description?: string;
  icon?: LucideIcon;
}

export function MissionOpening({
  eyebrow,
  title,
  subtitle,
  description,
  icon: Icon,
}: MissionOpeningProps) {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <p className="text-eyebrow">{eyebrow}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
        {title}
      </h1>
      <p className="mx-auto mt-5 max-w-3xl text-xl font-medium text-text-secondary">
        {subtitle}
      </p>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-text-secondary">
          {description}
        </p>
      ) : null}
      {Icon ? (
        <span className="mx-auto mt-8 grid size-16 place-items-center rounded-ui-xl border border-accent-border bg-accent-soft text-primary">
          <Icon aria-hidden="true" className="size-8" />
        </span>
      ) : null}
    </section>
  );
}
