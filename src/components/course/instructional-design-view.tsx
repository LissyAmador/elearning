"use client";

import {
  BookOpenCheck,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Layers3,
  ListTree,
  Map,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";

import {
  achievementIndicators,
  bloomProgression,
  courseMap,
  didacticResources,
  evaluationTypes,
  gagneEvents,
  generalCompetency,
  methodologies,
  projectSummary,
  specificCompetencies,
  technicalArchitecture,
  technicalNote,
} from "@/content/novatech-instructional-design";

const sections = [
  { id: "resumen", label: "Resumen" },
  { id: "competencias", label: "Competencias" },
  { id: "mapa", label: "Mapa" },
  { id: "metodologias", label: "Metodologías" },
  { id: "gagne", label: "Gagné" },
  { id: "bloom", label: "Bloom" },
  { id: "evaluacion", label: "Evaluación" },
  { id: "recursos", label: "Recursos" },
  { id: "indicadores", label: "Indicadores" },
  { id: "tecnica", label: "Técnica" },
] as const;

export function InstructionalDesignView() {
  return (
    <div className="mt-8 space-y-10">
      <header className="max-w-3xl">
        <p className="text-eyebrow">Capa de entrevista</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-4xl">
          Diseño Instruccional
        </h2>
        <p className="mt-4 text-base leading-7 text-text-secondary">
          Cómo se diseñó NovaTech desde la perspectiva del Diseñador
          Instruccional. Contenido alineado al Documento Maestro y al IDD.
        </p>
      </header>

      <nav
        aria-label="Secciones de diseño instruccional"
        className="sticky top-0 z-10 -mx-1 overflow-x-auto bg-page-background/95 px-1 py-3 backdrop-blur"
      >
        <ul className="flex min-w-max gap-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary transition-colors hover:border-accent-border hover:text-primary"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="resumen" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={ClipboardList}
          title="Resumen del proyecto"
          subtitle="Ficha rápida del prototipo NovaTech."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(
            [
              ["Proyecto", projectSummary.project],
              ["Tipo", projectSummary.type],
              ["Duración", projectSummary.duration],
              ["Modalidad", projectSummary.modality],
              ["Narrativa", projectSummary.narrative],
              ["Personaje guía", projectSummary.guide],
            ] as const
          ).map(([label, value]) => (
            <article
              key={label}
              className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                {label}
              </p>
              <p className="mt-3 text-lg font-semibold text-text-primary">
                {value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="competencias" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={Target}
          title="Competencias"
          subtitle="General y específicas definidas en el IDD."
        />
        <article className="rounded-ui-xl border border-hero-border bg-hero-background p-6 shadow-elevated sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cta">
            Competencia general
          </p>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-hero-text sm:text-xl">
            {generalCompetency}
          </p>
        </article>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specificCompetencies.map((item, index) => (
            <article
              key={item}
              className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-completed-surface px-2.5 py-1 text-xs font-semibold text-success">
                <CheckCircle2 aria-hidden="true" className="size-3.5" />
                Específica 0{index + 1}
              </span>
              <p className="mt-4 text-base font-semibold text-text-primary">
                {item}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="mapa" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={Map}
          title="Mapa del curso"
          subtitle="Siete misiones con competencia, tiempo, estrategias y evaluación."
        />
        <div className="grid gap-4">
          {courseMap.map((mission) => (
            <article
              key={mission.number}
              className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-primary">
                    {mission.number}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-text-primary">
                    {mission.title}
                  </h3>
                </div>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-text-secondary">
                  {mission.duration}
                </span>
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                    Competencia
                  </p>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {mission.competency}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                    Estrategias
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {mission.strategies.map((strategy) => (
                      <li
                        key={strategy}
                        className="rounded-full bg-page-background-alt px-2.5 py-1 text-xs font-medium text-text-secondary"
                      >
                        {strategy}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                    Evaluación
                  </p>
                  <p className="mt-2 text-sm font-medium text-primary">
                    {mission.evaluation}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="metodologias" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={Layers3}
          title="Metodologías utilizadas"
          subtitle="Qué son y cómo se aplicaron en NovaTech."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {methodologies.map((item) => (
            <article
              key={item.title}
              className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface sm:p-6"
            >
              <h3 className="text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                <span className="font-semibold text-primary">Qué es: </span>
                {item.what}
              </p>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                <span className="font-semibold text-primary">Aplicación: </span>
                {item.applied}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="gagne" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={Workflow}
          title="Modelo de Gagné"
          subtitle="Eventos de instrucción presentes en el recorrido."
        />
        <ol className="relative space-y-4 pl-2">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-6 top-3 w-px bg-primary/20"
          />
          {gagneEvents.map((event, index) => (
            <li key={event.title} className="relative grid grid-cols-[auto_1fr] gap-4">
              <span className="relative z-10 grid size-12 place-items-center rounded-full border-4 border-page-background bg-primary text-xs font-bold text-on-brand">
                {index + 1}
              </span>
              <article className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface">
                <h3 className="font-semibold text-text-primary">{event.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {event.how}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section id="bloom" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={ListTree}
          title="Taxonomía de Bloom"
          subtitle="Progresión cognitiva predominante por misiones."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bloomProgression.map((item, index) => (
            <article
              key={item.level}
              className="relative overflow-hidden rounded-ui-xl border border-border bg-surface p-5 shadow-surface"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cta">
                Nivel 0{index + 1}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-primary">
                {item.level}
              </h3>
              <p className="mt-2 text-sm font-medium text-text-primary">
                {item.missions}
              </p>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {item.focus}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="evaluacion" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={BookOpenCheck}
          title="Tipos de evaluación"
          subtitle="Sin examen tradicional: evidencia en el desempeño."
        />
        <div className="rounded-ui-xl border border-selected-border bg-selected-surface p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {evaluationTypes.map((item) => (
              <article
                key={item.title}
                className="rounded-ui-xl border border-border bg-surface p-5"
              >
                <h3 className="font-semibold text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold text-primary">
            Sin examen tradicional.
          </p>
        </div>
      </section>

      <section id="recursos" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={Sparkles}
          title="Recursos didácticos"
          subtitle="Por qué se seleccionó cada recurso."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {didacticResources.map((item) => (
            <article
              key={item.title}
              className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface"
            >
              <h3 className="font-semibold text-text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                {item.why}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="indicadores" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={ClipboardList}
          title="Indicadores de logro"
          subtitle="Competencia, actividad, evidencia y criterio de éxito."
        />
        <div className="overflow-x-auto rounded-ui-xl border border-border bg-surface shadow-surface">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-page-background-alt text-xs uppercase tracking-[0.12em] text-text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Competencia</th>
                <th className="px-4 py-3 font-semibold">Actividad</th>
                <th className="px-4 py-3 font-semibold">Evidencia</th>
                <th className="px-4 py-3 font-semibold">Criterio de éxito</th>
              </tr>
            </thead>
            <tbody>
              {achievementIndicators.map((row) => (
                <tr
                  key={row.competency}
                  className="border-t border-border align-top"
                >
                  <td className="px-4 py-4 font-medium text-text-primary">
                    {row.competency}
                  </td>
                  <td className="px-4 py-4 text-text-secondary">
                    {row.activity}
                  </td>
                  <td className="px-4 py-4 text-text-secondary">
                    {row.evidence}
                  </td>
                  <td className="px-4 py-4 text-text-secondary">
                    {row.success}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tecnica" className="scroll-mt-24 space-y-5">
        <SectionHeading
          icon={Boxes}
          title="Arquitectura técnica"
          subtitle="Stack del prototipo y principio de componentes."
        />
        <div className="flex flex-wrap gap-3">
          {technicalArchitecture.map((item) => (
            <span
              key={item}
              className="rounded-full border border-accent-border bg-accent-soft px-4 py-2 text-sm font-semibold text-primary"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="max-w-3xl text-sm leading-7 text-text-secondary">
          {technicalNote}
        </p>
      </section>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof Target;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-ui-md border border-accent-border bg-accent-soft text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-text-primary">
          {title}
        </h3>
        <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>
      </div>
    </div>
  );
}
