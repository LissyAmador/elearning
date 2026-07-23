"use client";

import { useState, type ReactNode } from "react";
import {
  FolderLock,
  HandHeart,
  Scale,
  Users,
} from "lucide-react";

import { ClassificationActivity } from "@/components/mission/activities/classification-activity";
import { ScenarioSequence } from "@/components/mission/activities/scenario-sequence";
import { DayMoment } from "@/components/mission/day-moment";
import { ExpandableCard } from "@/components/mission/expandable-card";
import { MissionAccessGuard } from "@/components/mission/mission-access-guard";
import { MissionFinalAssessment } from "@/components/mission/mission-final-assessment";
import { MissionLayout } from "@/components/mission/mission-layout";
import { MissionOpening } from "@/components/mission/mission-opening";
import { SofiaGuide } from "@/components/mission/sofia-guide";
import type { QuizOption } from "@/components/mission/quiz-card";
import { useProgress } from "@/hooks/use-progress";
import type { Course, Mission } from "@/types/learning";

interface NovaTechCrewMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 7;

const finalOptions: QuizOption[] = [
  {
    id: "protect",
    label:
      "Proteger la información, consultar canales autorizados y explicar el límite con respeto.",
    correct: true,
  },
  {
    id: "share",
    label: "Compartir la información confidencial para no incomodar.",
    correct: false,
  },
  {
    id: "ignore",
    label: "Ignorar la solicitud sin orientar a la persona.",
    correct: false,
  },
];

function CrewMissionExperience({
  course,
  mission,
}: NovaTechCrewMissionProps) {
  const { progress, completeMission, setMissionStep, statusFor } =
    useProgress();
  const savedStep = progress.missions[mission.id]?.currentStep ?? 1;
  const initialStep =
    statusFor(mission.id) === "completed"
      ? TOTAL_STEPS
      : Math.min(Math.max(savedStep, 1), TOTAL_STEPS);
  const [step, setStep] = useState(initialStep);
  const [decisionDone, setDecisionDone] = useState(initialStep > 2);
  const [expandedId, setExpandedId] = useState<string>();
  const [classificationDone, setClassificationDone] = useState(
    initialStep > 4,
  );
  const [scenariosDone, setScenariosDone] = useState(initialStep > 5);
  const [finalAnswer, setFinalAnswer] = useState<string>();
  const [saveError, setSaveError] = useState<string>();
  const missionIndex = course.missions.findIndex(
    (item) => item.id === mission.id,
  );
  const nextMission = course.missions[missionIndex + 1];

  const goToStep = (nextStep: number) => {
    const safeStep = Math.min(Math.max(nextStep, 1), TOTAL_STEPS);
    setMissionStep(mission.id, safeStep);
    setStep(safeStep);
  };

  const topics = [
    {
      id: "confidential",
      title: "Confidencialidad",
      summary: "Protege datos sensibles y accesos.",
      details:
        "La información de clientes, personas y proyectos se comparte solo por canales autorizados y con necesidad legítima.",
      icon: FolderLock,
    },
    {
      id: "respect",
      title: "Respeto",
      summary: "Cuida la forma al poner un límite.",
      details:
        "Decir “no” a una solicitud indebida puede hacerse con claridad y respeto, ofreciendo la vía correcta.",
      icon: HandHeart,
    },
    {
      id: "resources",
      title: "Uso de recursos",
      summary: "Los recursos son para el trabajo autorizado.",
      details:
        "Sistemas, archivos y herramientas se usan para fines laborales definidos, no para favores informales.",
      icon: Scale,
    },
    {
      id: "interest",
      title: "Conflictos de interés",
      summary: "Declara cuando hay un conflicto.",
      details:
        "Si una situación beneficia indebidamente a alguien cercano, se reporta y se evita decidir en solitario.",
      icon: Users,
    },
  ];

  const screens: Record<number, ReactNode> = {
    1: (
      <div className="space-y-6">
        <DayMoment time="10:00" label="Reunión de equipo" />
        <MissionOpening
          eyebrow="Misión 4 · Ética en acción"
          title="Una solicitud difícil aparece"
          subtitle="No todas las decisiones difíciles tienen una respuesta evidente."
          icon={Scale}
        />
        <SofiaGuide
          mood="reflect"
          message="No todas las decisiones difíciles tienen una respuesta evidente. Pensemos antes de actuar."
          audioSrc="/media/novatech/sofia/sofia-reflection.mp3"
        />
      </div>
    ),
    2: (
      <section className="mx-auto max-w-4xl space-y-6">
        <article className="card p-5 sm:p-8">
          <p className="text-eyebrow">Situación</p>
          <h2 className="mt-3 text-2xl font-semibold text-text-primary">
            Un compañero te pide información confidencial
          </h2>
          <p className="mt-4 text-sm leading-7 text-text-secondary">
            Después de la reunión, alguien del equipo te escribe: “¿Me pasas el
            archivo de salarios del área? Lo necesito rápido y no quiero abrir
            un ticket.”
          </p>
        </article>
        <ScenarioSequence
          onComplete={() => setDecisionDone(true)}
          scenarios={[
            {
              id: "confidential-request",
              prompt: "¿Qué decides hacer?",
              options: [
                {
                  id: "protect",
                  label:
                    "No compartir el archivo y orientar al canal autorizado.",
                  correct: true,
                },
                {
                  id: "send",
                  label: "Enviar el archivo para ayudar y ganar confianza.",
                  correct: false,
                },
                {
                  id: "copy",
                  label: "Copiar los datos a un chat personal.",
                  correct: false,
                },
              ],
              correctFeedback:
                "Correcto. Proteges la información y mantienes el respeto.",
              incorrectFeedback:
                "La ayuda no justifica exponer información confidencial.",
            },
          ]}
        />
      </section>
    ),
    3: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Marcos éticos</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Ahora revisemos los criterios
          </h1>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {topics.map((topic) => (
            <ExpandableCard
              key={topic.id}
              icon={topic.icon}
              title={topic.title}
              summary={topic.summary}
              details={topic.details}
              expanded={expandedId === topic.id}
              onToggle={() =>
                setExpandedId((current) =>
                  current === topic.id ? undefined : topic.id,
                )
              }
            />
          ))}
        </div>
      </section>
    ),
    4: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Clasificación</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            ¿Ético o no ético?
          </h1>
        </div>
        <ClassificationActivity
          onComplete={() => setClassificationDone(true)}
          categories={[
            { id: "yes", label: "Ético" },
            { id: "no", label: "No ético" },
          ]}
          items={[
            {
              id: "channel",
              label: "Usar el canal autorizado para solicitar un archivo",
              categoryId: "yes",
            },
            {
              id: "limit",
              label: "Explicar con respeto por qué no puedes compartir",
              categoryId: "yes",
            },
            {
              id: "leak",
              label: "Enviar datos sensibles por un favor personal",
              categoryId: "no",
            },
            {
              id: "hide",
              label: "Ocultar un conflicto de interés",
              categoryId: "no",
            },
            {
              id: "declare",
              label: "Declarar un posible conflicto de interés",
              categoryId: "yes",
            },
          ]}
        />
      </section>
    ),
    5: (
      <section className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Más situaciones</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Practica el criterio
          </h1>
        </div>
        <ScenarioSequence
          onComplete={() => setScenariosDone(true)}
          scenarios={[
            {
              id: "resource",
              prompt:
                "Te piden usar una licencia corporativa para un proyecto personal.",
              options: [
                {
                  id: "decline",
                  label: "Declinar y explicar el uso correcto del recurso.",
                  correct: true,
                },
                {
                  id: "allow",
                  label: "Aceptar porque “nadie se dará cuenta”.",
                  correct: false,
                },
              ],
              correctFeedback: "Así se cuida el uso responsable de recursos.",
              incorrectFeedback: "Los recursos corporativos tienen un propósito definido.",
            },
            {
              id: "conflict",
              prompt:
                "Debes evaluar a un proveedor donde trabaja un familiar cercano.",
              options: [
                {
                  id: "declare",
                  label: "Declarar el conflicto y pedir orientación.",
                  correct: true,
                },
                {
                  id: "decide",
                  label: "Decidir en silencio para no complicar.",
                  correct: false,
                },
              ],
              correctFeedback: "Declarar el conflicto protege la integridad.",
              incorrectFeedback: "La transparencia evita conflictos ocultos.",
            },
          ]}
        />
      </section>
    ),
    6: (
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="text-eyebrow">Puente</p>
        <h1 className="mt-4 text-3xl font-semibold text-text-primary">
          Siguiente: recorrido por las instalaciones
        </h1>
        <SofiaGuide
          mood="encourage"
          message="Buen criterio. Ahora observaremos el espacio físico con la misma atención."
        />
      </section>
    ),
    7: (
      <MissionFinalAssessment
        missionId={mission.id}
        courseSlug={course.slug}
        nextMissionSlug={nextMission?.slug}
        nextMissionLabel="Continuar a la Misión 5"
        eyebrow="Evaluación final"
        title="Cuando te piden información sensible"
        badgeTitle="Insignia Criterio Ético"
        badgeDescription="Misión 4 completada. Siguiente: recorrido por instalaciones."
        question="¿Cuál es la mejor respuesta ante una solicitud confidencial indebida?"
        options={finalOptions}
        selectedId={finalAnswer}
        onSelect={(option) => {
          setFinalAnswer(option.id);
          setSaveError(undefined);
          if (option.correct && !completeMission(mission.id)) {
            setSaveError(
              "No pudimos guardar el progreso. Revisa el almacenamiento del navegador e inténtalo nuevamente.",
            );
          }
        }}
        error={saveError}
        correctFeedback="Correcto. Proteges, consultas y comunicas el límite."
        incorrectFeedback="Recuerda proteger la información con respeto."
      />
    ),
  };

  const nextDisabled =
    (step === 2 && !decisionDone) ||
    (step === 4 && !classificationDone) ||
    (step === 5 && !scenariosDone);

  return (
    <MissionLayout
      missionNumber={missionIndex + 1}
      step={step}
      totalSteps={TOTAL_STEPS}
      theme={course.theme}
      onPrevious={() => goToStep(step - 1)}
      onNext={() => goToStep(step + 1)}
      previousDisabled={step === 1}
      nextDisabled={nextDisabled}
      showNavigation={step < TOTAL_STEPS}
    >
      {screens[step]}
    </MissionLayout>
  );
}

export function NovaTechCrewMission(props: NovaTechCrewMissionProps) {
  return (
    <MissionAccessGuard
      missionId={props.mission.id}
      mapHref={`/cursos/${props.course.slug}`}
    >
      <CrewMissionExperience {...props} />
    </MissionAccessGuard>
  );
}
