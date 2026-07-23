"use client";

import { useState, type ReactNode } from "react";
import {
  Armchair,
  Cable,
  DoorOpen,
  FireExtinguisher,
  LogOut,
  TriangleAlert,
} from "lucide-react";

import { ClassificationActivity } from "@/components/mission/activities/classification-activity";
import { DragDropActivity } from "@/components/mission/activities/drag-drop-activity";
import { DayMoment } from "@/components/mission/day-moment";
import { ExpandableCard } from "@/components/mission/expandable-card";
import { MissionAccessGuard } from "@/components/mission/mission-access-guard";
import { MissionCard } from "@/components/mission/mission-card";
import { MissionFinalAssessment } from "@/components/mission/mission-final-assessment";
import { MissionLayout } from "@/components/mission/mission-layout";
import { MissionOpening } from "@/components/mission/mission-opening";
import { SofiaGuide } from "@/components/mission/sofia-guide";
import type { QuizOption } from "@/components/mission/quiz-card";
import { useProgress } from "@/hooks/use-progress";
import type { Course, Mission } from "@/types/learning";

interface NovaTechToolsMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 7;

const finalOptions: QuizOption[] = [
  {
    id: "observe-report",
    label:
      "Observar el entorno, conocer salidas y reportar riesgos o incidentes.",
    correct: true,
  },
  {
    id: "ignore",
    label: "Ignorar señales porque “alguien más se encargará”.",
    correct: false,
  },
  {
    id: "block",
    label: "Bloquear una salida para guardar material temporalmente.",
    correct: false,
  },
];

function ToolsMissionExperience({
  course,
  mission,
}: NovaTechToolsMissionProps) {
  const { progress, completeMission, setMissionStep, statusFor } =
    useProgress();
  const savedStep = progress.missions[mission.id]?.currentStep ?? 1;
  const initialStep =
    statusFor(mission.id) === "completed"
      ? TOTAL_STEPS
      : Math.min(Math.max(savedStep, 1), TOTAL_STEPS);
  const [step, setStep] = useState(initialStep);
  const [hotspotId, setHotspotId] = useState<string>();
  const [classificationDone, setClassificationDone] = useState(
    initialStep > 4,
  );
  const [orderDone, setOrderDone] = useState(initialStep > 5);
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

  const hotspots = [
    {
      id: "cable",
      title: "Cable",
      summary: "Riesgo de tropiezo si está suelto.",
      details:
        "Los cables deben ir ordenados y señalizados. Si ves uno suelto en el paso, repórtalo.",
      icon: Cable,
    },
    {
      id: "door",
      title: "Puerta",
      summary: "Debe permanecer operable y libre.",
      details:
        "Nunca bloquees una puerta de circulación o emergencia con cajas o equipo.",
      icon: DoorOpen,
    },
    {
      id: "extinguisher",
      title: "Extintor",
      summary: "Ubica su lugar y acceso.",
      details:
        "El extintor debe estar visible, con acceso libre y señalización clara.",
      icon: FireExtinguisher,
    },
    {
      id: "exit",
      title: "Salida",
      summary: "Conoce la ruta de evacuación.",
      details:
        "Identifica la salida más cercana y el punto de reunión antes de necesitarla.",
      icon: LogOut,
    },
  ];

  const screens: Record<number, ReactNode> = {
    1: (
      <div className="space-y-6">
        <DayMoment time="11:00" label="Recorrido por las instalaciones" />
        <MissionOpening
          eyebrow="Misión 5 · Instalaciones"
          title="Recorramos el espacio juntos"
          subtitle="Observa con atención antes de continuar."
          icon={DoorOpen}
        />
        <SofiaGuide
          mood="explain"
          message="Acompáñame a recorrer las instalaciones. Observa con atención antes de continuar."
        />
      </div>
    ),
    2: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Hotspots</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Explora cada punto del recorrido
          </h1>
          <p className="mt-3 text-sm text-text-muted">
            Abre al menos un hotspot para continuar.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {hotspots.map((spot) => (
            <ExpandableCard
              key={spot.id}
              icon={spot.icon}
              title={spot.title}
              summary={spot.summary}
              details={spot.details}
              expanded={hotspotId === spot.id}
              onToggle={() =>
                setHotspotId((current) =>
                  current === spot.id ? undefined : spot.id,
                )
              }
            />
          ))}
        </div>
      </section>
    ),
    3: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Riesgos y ergonomía</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Cuidar el espacio también es trabajar bien
          </h1>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <MissionCard
            icon={TriangleAlert}
            title="Riesgos visibles"
            description="Cables, obstáculos y zonas húmedas deben reportarse de inmediato."
          />
          <MissionCard
            icon={Armchair}
            title="Ergonomía"
            description="Ajusta silla, pantalla y pausas para cuidar tu cuerpo durante la jornada."
          />
          <MissionCard
            icon={LogOut}
            title="Evacuación"
            description="Conoce salidas, rutas y el punto de reunión del edificio."
          />
        </div>
      </section>
    ),
    4: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Clasificación</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            ¿Seguro o riesgoso?
          </h1>
        </div>
        <ClassificationActivity
          onComplete={() => setClassificationDone(true)}
          categories={[
            { id: "safe", label: "Seguro" },
            { id: "risk", label: "Riesgoso" },
          ]}
          items={[
            {
              id: "clear-exit",
              label: "Mantener la salida libre",
              categoryId: "safe",
            },
            {
              id: "report",
              label: "Reportar un cable suelto",
              categoryId: "safe",
            },
            {
              id: "block",
              label: "Bloquear un extintor con cajas",
              categoryId: "risk",
            },
            {
              id: "wet",
              label: "Ignorar un piso mojado sin señalizar",
              categoryId: "risk",
            },
            {
              id: "posture",
              label: "Ajustar la altura de la silla",
              categoryId: "safe",
            },
          ]}
        />
      </section>
    ),
    5: (
      <section className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Evacuación</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Ordena la respuesta ante una emergencia
          </h1>
        </div>
        <DragDropActivity
          mode="order"
          onComplete={() => setOrderDone(true)}
          items={[
            { id: "alert", label: "Identificar la alarma o indicación" },
            { id: "secure", label: "Dejar el área en condición segura si es posible" },
            { id: "exit", label: "Dirigirse a la salida más cercana" },
            { id: "meet", label: "Reunirse en el punto de encuentro" },
            { id: "report", label: "Reportar incidentes o personas faltantes" },
          ]}
        />
      </section>
    ),
    6: (
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="text-eyebrow">Reporte</p>
        <h1 className="mt-4 text-3xl font-semibold text-text-primary">
          Si ves un incidente, repórtalo
        </h1>
        <p className="text-text-secondary">
          Usa los canales internos. No asumas que otra persona ya lo hizo.
        </p>
        <SofiaGuide
          mood="encourage"
          message="Buen ojo. En el siguiente bloque conectarás seguridad, ética y colaboración en un solo reto."
        />
      </section>
    ),
    7: (
      <MissionFinalAssessment
        missionId={mission.id}
        courseSlug={course.slug}
        nextMissionSlug={nextMission?.slug}
        nextMissionLabel="Continuar a la Misión 6"
        eyebrow="Evaluación final"
        title="En las instalaciones"
        badgeTitle="Insignia Recorrido Seguro"
        badgeDescription="Misión 5 completada. Siguiente: simulación integrada."
        question="¿Cuál es la mejor práctica durante tu recorrido por las instalaciones?"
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
        correctFeedback="Correcto. Observar, conocer salidas y reportar."
        incorrectFeedback="Prioriza observación y reporte responsable."
      />
    ),
  };

  const nextDisabled =
    (step === 2 && !hotspotId) ||
    (step === 4 && !classificationDone) ||
    (step === 5 && !orderDone);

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

export function NovaTechToolsMission(props: NovaTechToolsMissionProps) {
  return (
    <MissionAccessGuard
      missionId={props.mission.id}
      mapHref={`/cursos/${props.course.slug}`}
    >
      <ToolsMissionExperience {...props} />
    </MissionAccessGuard>
  );
}
