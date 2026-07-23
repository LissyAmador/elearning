"use client";

import { useState, type ReactNode } from "react";
import { PhoneCall, Rocket } from "lucide-react";

import { ClassificationActivity } from "@/components/mission/activities/classification-activity";
import { DragDropActivity } from "@/components/mission/activities/drag-drop-activity";
import { ScenarioSequence } from "@/components/mission/activities/scenario-sequence";
import { DayMoment } from "@/components/mission/day-moment";
import { MissionAccessGuard } from "@/components/mission/mission-access-guard";
import { MissionFinalAssessment } from "@/components/mission/mission-final-assessment";
import { MissionLayout } from "@/components/mission/mission-layout";
import { MissionOpening } from "@/components/mission/mission-opening";
import { SofiaGuide } from "@/components/mission/sofia-guide";
import type { QuizOption } from "@/components/mission/quiz-card";
import { useProgress } from "@/hooks/use-progress";
import type { Course, Mission } from "@/types/learning";

interface NovaTechSecurityMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 7;

const finalOptions: QuizOption[] = [
  {
    id: "connect",
    label:
      "Conectar ciberseguridad, ética, colaboración e instalaciones según cada evento.",
    correct: true,
  },
  {
    id: "one-rule",
    label: "Aplicar siempre la misma respuesta a cualquier situación.",
    correct: false,
  },
  {
    id: "wait",
    label: "Esperar instrucciones en cada evento sin decidir nada.",
    correct: false,
  },
];

function SecurityMissionExperience({
  course,
  mission,
}: NovaTechSecurityMissionProps) {
  const { progress, completeMission, setMissionStep, statusFor } =
    useProgress();
  const savedStep = progress.missions[mission.id]?.currentStep ?? 1;
  const initialStep =
    statusFor(mission.id) === "completed"
      ? TOTAL_STEPS
      : Math.min(Math.max(savedStep, 1), TOTAL_STEPS);
  const [step, setStep] = useState(initialStep);
  const [orderDone, setOrderDone] = useState(initialStep > 3);
  const [scenariosDone, setScenariosDone] = useState(initialStep > 5);
  const [classificationDone, setClassificationDone] = useState(
    initialStep > 6,
  );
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

  const screens: Record<number, ReactNode> = {
    1: (
      <div className="space-y-6">
        <DayMoment time="13:30" label="Primer reto integrado" />
        <MissionOpening
          eyebrow="Misión 6 · Simulación"
          title="La tarde se complica"
          subtitle="Varios eventos llegan al mismo tiempo. Tú decides."
          icon={Rocket}
        />
        <SofiaGuide
          mood="encourage"
          message="Ahora no te explicaré qué hacer. Quiero ver cómo conectas todo lo aprendido."
        />
      </div>
    ),
    2: (
      <section className="mx-auto max-w-4xl space-y-6">
        <div className="card space-y-4 p-6 sm:p-8">
          <div className="flex items-center gap-3 text-primary">
            <PhoneCall aria-hidden="true" className="size-5" />
            <p className="text-sm font-semibold">Secuencia del reto</p>
          </div>
          <ul className="space-y-3 text-sm text-text-secondary">
            <li className="rounded-ui-md border border-border bg-surface-alt px-4 py-3">
              Un cliente llama con urgencia.
            </li>
            <li className="rounded-ui-md border border-border bg-surface-alt px-4 py-3">
              Llega un correo dudoso.
            </li>
            <li className="rounded-ui-md border border-border bg-surface-alt px-4 py-3">
              Un compañero pide ayuda y datos sensibles.
            </li>
            <li className="rounded-ui-md border border-border bg-surface-alt px-4 py-3">
              Aparece información confidencial en pantalla.
            </li>
            <li className="rounded-ui-md border border-border bg-surface-alt px-4 py-3">
              Suena una emergencia en el edificio.
            </li>
          </ul>
        </div>
      </section>
    ),
    3: (
      <section className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Prioridades</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Ordena tus primeras decisiones
          </h1>
        </div>
        <DragDropActivity
          mode="order"
          onComplete={() => setOrderDone(true)}
          items={[
            {
              id: "emergency",
              label: "Atender la emergencia y evacuar con seguridad.",
            },
            {
              id: "email",
              label: "No abrir el correo dudoso y reportarlo.",
            },
            {
              id: "screen",
              label: "Proteger la información confidencial visible.",
            },
            {
              id: "help",
              label: "Orientar al compañero sin exponer datos sensibles.",
            },
            {
              id: "client",
              label: "Retomar al cliente por el canal adecuado.",
            },
          ]}
        />
      </section>
    ),
    4: (
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <SofiaGuide
          mood="alert"
          message="Mantén la calma. Cada evento pide una competencia distinta."
          audioSrc="/media/novatech/sofia/sofia-alert.mp3"
        />
        <p className="text-text-secondary">
          Continúa: vas a decidir caso por caso.
        </p>
      </section>
    ),
    5: (
      <section className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Decisiones conectadas</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Responde cada evento
          </h1>
        </div>
        <ScenarioSequence
          onComplete={() => setScenariosDone(true)}
          scenarios={[
            {
              id: "client",
              prompt: "El cliente llama molesto porque no encuentra información.",
              options: [
                {
                  id: "listen",
                  label: "Escuchar, validar y canalizar por el proceso correcto.",
                  correct: true,
                },
                {
                  id: "promise",
                  label: "Prometer datos confidenciales para calmarlo.",
                  correct: false,
                },
              ],
              correctFeedback: "Comunicación clara y ética con el cliente.",
              incorrectFeedback: "No expongas información para apaciguar.",
            },
            {
              id: "mail",
              prompt: "Llega un correo pidiendo credenciales.",
              options: [
                {
                  id: "report",
                  label: "No abrirlo y reportarlo.",
                  correct: true,
                },
                {
                  id: "open",
                  label: "Abrirlo porque el cliente está esperando.",
                  correct: false,
                },
              ],
              correctFeedback: "Ciberseguridad primero.",
              incorrectFeedback: "La urgencia no justifica abrir un riesgo.",
            },
            {
              id: "colleague",
              prompt: "Un compañero pide un archivo confidencial “solo un momento”.",
              options: [
                {
                  id: "guide",
                  label: "Negar el acceso directo y orientar al canal autorizado.",
                  correct: true,
                },
                {
                  id: "share",
                  label: "Compartirlo para no frenar al equipo.",
                  correct: false,
                },
              ],
              correctFeedback: "Ética y colaboración pueden ir juntas.",
              incorrectFeedback: "Ayudar no implica saltarse la confidencialidad.",
            },
            {
              id: "emergency",
              prompt: "Suena la alarma de evacuación.",
              options: [
                {
                  id: "evacuate",
                  label: "Seguir la ruta de evacuación y punto de reunión.",
                  correct: true,
                },
                {
                  id: "finish",
                  label: "Terminar el correo del cliente antes de salir.",
                  correct: false,
                },
              ],
              correctFeedback: "La seguridad ocupacional tiene prioridad.",
              incorrectFeedback: "En emergencia, evacúa primero.",
            },
          ]}
        />
      </section>
    ),
    6: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Evidencia por competencia</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Relaciona acción y competencia
          </h1>
        </div>
        <ClassificationActivity
          onComplete={() => setClassificationDone(true)}
          categories={[
            { id: "cyber", label: "Ciberseguridad" },
            { id: "ethics", label: "Ética profesional" },
            { id: "safety", label: "Seguridad ocupacional" },
            { id: "comms", label: "Comunicación" },
            { id: "decide", label: "Toma de decisiones" },
          ]}
          items={[
            {
              id: "report-mail",
              label: "Reportar el correo dudoso",
              categoryId: "cyber",
            },
            {
              id: "deny-file",
              label: "No compartir el archivo confidencial",
              categoryId: "ethics",
            },
            {
              id: "evacuate",
              label: "Evacuar ante la alarma",
              categoryId: "safety",
            },
            {
              id: "client",
              label: "Escuchar y canalizar al cliente",
              categoryId: "comms",
            },
            {
              id: "priority",
              label: "Priorizar emergencia antes que pendientes",
              categoryId: "decide",
            },
          ]}
        />
      </section>
    ),
    7: (
      <MissionFinalAssessment
        missionId={mission.id}
        courseSlug={course.slug}
        nextMissionSlug={nextMission?.slug}
        nextMissionLabel="Continuar al cierre del día"
        eyebrow="Evaluación final"
        title="Simulación integrada"
        badgeTitle="Insignia Decisión Conectada"
        badgeDescription="Misión 6 completada. Siguiente: cierre, reflexión y certificado."
        question="¿Qué demuestra este reto de la tarde?"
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
        correctFeedback="Exacto. Conectaste competencias según cada evento."
        incorrectFeedback="El reto pide conectar, no repetir una sola respuesta."
      />
    ),
  };

  const nextDisabled =
    (step === 3 && !orderDone) ||
    (step === 5 && !scenariosDone) ||
    (step === 6 && !classificationDone);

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

export function NovaTechSecurityMission(
  props: NovaTechSecurityMissionProps,
) {
  return (
    <MissionAccessGuard
      missionId={props.mission.id}
      mapHref={`/cursos/${props.course.slug}`}
    >
      <SecurityMissionExperience {...props} />
    </MissionAccessGuard>
  );
}
