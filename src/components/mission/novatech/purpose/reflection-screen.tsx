"use client";

import {
  BookOpen,
  Download,
  ExternalLink,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

const resources: {
  id: string;
  title: string;
  description: string;
  action: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}[] = [
  {
    id: "day-one-guide",
    title: "Guía del Primer Día",
    description: "Orientación breve para tu incorporación.",
    action: "Descargar",
    href: "/media/novatech/recursos/guia-primer-dia.pdf",
    icon: Download,
  },
  {
    id: "ethics-code",
    title: "Código de Ética",
    description: "Principios que guían nuestras decisiones.",
    action: "Descargar",
    href: "/media/novatech/recursos/codigo-de-etica.pdf",
    icon: Scale,
  },
  {
    id: "collaborator-portal",
    title: "Portal del Colaborador",
    description: "Accesos, políticas y canales de apoyo.",
    action: "Abrir portal",
    href: "#portal-colaborador",
    icon: BookOpen,
    external: true,
  },
];

export function ReflectionScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-4xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:50 · Recursos</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Recursos útiles
        </h1>
        <p className="mt-4 text-text-secondary">
          Materiales preparados para tu primer día. Algunos enlaces aún son
          placeholder.
        </p>
      </div>

      <SofiaGuide
        mood="encourage"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="Guarda estos recursos. No necesitas leerlos ahora; solo saber dónde encontrarlos."
        compact
      />

      <div className="grid gap-4">
        {resources.map((resource, index) => {
          const Icon = resource.icon;

          return (
            <motion.article
              key={resource.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.08,
                duration: reduceMotion ? 0 : 0.35,
              }}
              className="flex flex-col gap-4 rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-ui-md border border-accent-border bg-accent-soft text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">
                    {resource.title}
                  </h2>
                  <p className="mt-1 text-sm text-text-secondary">
                    {resource.description}
                  </p>
                </div>
              </div>

              <a
                href={resource.href}
                className="button-secondary inline-flex min-h-11 shrink-0 items-center justify-center gap-2 px-5 py-2 text-sm font-semibold"
                {...(resource.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : { download: true })}
                onClick={(event) => {
                  if (resource.href.startsWith("#")) {
                    event.preventDefault();
                  }
                }}
              >
                {resource.action}
                {resource.external ? (
                  <ExternalLink aria-hidden="true" className="size-4" />
                ) : (
                  <Download aria-hidden="true" className="size-4" />
                )}
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
