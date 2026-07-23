"use client";

import { useState } from "react";
import { Compass, Eye, HeartHandshake, Target } from "lucide-react";

import { ExpandableCard } from "@/components/mission/expandable-card";
import { SofiaGuide } from "@/components/mission/sofia-guide";

const identityCards = [
  {
    id: "purpose",
    title: "Propósito",
    summary: "Por qué existimos.",
    details:
      "Convertir la complejidad en experiencias simples, responsables y útiles para personas y organizaciones.",
    icon: Compass,
  },
  {
    id: "mission",
    title: "Misión",
    summary: "Qué hacemos cada día.",
    details:
      "Diseñar soluciones claras que ayuden a equipos y clientes a avanzar con confianza.",
    icon: Target,
  },
  {
    id: "vision",
    title: "Visión",
    summary: "Hacia dónde vamos.",
    details:
      "Ser un referente de trabajo conectado, seguro y centrado en las personas.",
    icon: Eye,
  },
  {
    id: "values",
    title: "Valores",
    summary: "Cómo decidimos.",
    details:
      "Innovación con cuidado, colaboración real e integridad en cada acción cotidiana.",
    icon: HeartHandshake,
  },
];

export function ImpactScreen() {
  const [expandedId, setExpandedId] = useState<string>();

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:40 · Identidad</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Nuestra identidad
        </h1>
        <p className="mt-4 text-text-secondary">
          Abre cada tarjeta. Lee una a la vez.
        </p>
      </div>

      <SofiaGuide
        mood="explain"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="No intentes absorberlo todo de golpe. Explora cada idea y quédate con lo que te oriente en tu día a día."
        compact
      />

      <div className="grid gap-4 md:grid-cols-2 lg:items-start">
        {identityCards.map((card) => (
          <ExpandableCard
            key={card.id}
            icon={card.icon}
            title={card.title}
            summary={card.summary}
            details={card.details}
            expanded={expandedId === card.id}
            onToggle={() =>
              setExpandedId((current) =>
                current === card.id ? undefined : card.id,
              )
            }
          />
        ))}
      </div>
    </section>
  );
}
