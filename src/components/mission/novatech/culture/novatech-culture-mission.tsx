"use client";

import { useState, type ReactNode } from "react";
import { MailWarning, ShieldAlert } from "lucide-react";

import { ClassificationActivity } from "@/components/mission/activities/classification-activity";
import { ScenarioSequence } from "@/components/mission/activities/scenario-sequence";
import { DayMoment } from "@/components/mission/day-moment";
import { ExpandableCard } from "@/components/mission/expandable-card";
import { MissionAccessGuard } from "@/components/mission/mission-access-guard";
import { MissionFinalAssessment } from "@/components/mission/mission-final-assessment";
import { MissionLayout } from "@/components/mission/mission-layout";
import { MissionOpening } from "@/components/mission/mission-opening";
import {
  QuizCard,
  type QuizOption,
} from "@/components/mission/quiz-card";
import { SofiaGuide } from "@/components/mission/sofia-guide";
import { useProgress } from "@/hooks/use-progress";
import type { Course, Mission } from "@/types/learning";

interface NovaTechCultureMissionProps {
  course: Course;
  mission: Mission;
}

const TOTAL_STEPS = 7;

const applyOptions: QuizOption[] = [
  {
    id: "verify-report",
    label: "No abrir el enlace, verificar el remitente y reportarlo.",
    correct: true,
  },
  {
    id: "open-fast",
    label: "Abrir el enlace para no perder tiempo.",
    correct: false,
  },
  {
    id: "forward",
    label: "Reenviarlo al equipo completo para que alguien lo revise.",
    correct: false,
  },
];

const finalOptions: QuizOption[] = [
  {
    id: "stop-verify",
    label: "Detenerte, verificar señales y reportar ante la duda.",
    correct: true,
  },
  {
    id: "trust-urgency",
    label: "Confiar siempre cuando el mensaje dice “urgente”.",
    correct: false,
  },
  {
    id: "share-pass",
    label: "Compartir contraseña si el correo parece oficial.",
    correct: false,
  },
];

function CultureMissionExperience({
  course,
  mission,
}: NovaTechCultureMissionProps) {
  const { progress, completeMission, setMissionStep, statusFor } =
    useProgress();
  const savedStep = progress.missions[mission.id]?.currentStep ?? 1;
  const initialStep =
    statusFor(mission.id) === "completed"
      ? TOTAL_STEPS
      : Math.min(Math.max(savedStep, 1), TOTAL_STEPS);
  const [step, setStep] = useState(initialStep);
  const [decisionDone, setDecisionDone] = useState(initialStep > 3);
  const [expandedId, setExpandedId] = useState<string>();
  const [classificationDone, setClassificationDone] = useState(
    initialStep > 5,
  );
  const [applyId, setApplyId] = useState<string>();
  const [applyCorrect, setApplyCorrect] = useState(initialStep > 6);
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

  const signals = [
    {
      id: "urgency",
      title: "Urgencia artificial",
      summary: "Presiona para actuar sin pensar.",
      details:
        "Los mensajes de phishing suelen exigir una acción inmediata para evitar que verifiques.",
      icon: ShieldAlert,
    },
    {
      id: "sender",
      title: "Remitente sospechoso",
      summary: "El dominio no coincide con canales oficiales.",
      details:
        "Revisa con detalle la dirección. Un nombre familiar no garantiza autenticidad.",
      icon: MailWarning,
    },
    {
      id: "link",
      title: "Enlace engañoso",
      summary: "La URL no lleva al sitio esperado.",
      details:
        "Pasa el cursor o inspecciona el destino antes de hacer clic. Ante duda, no abras.",
      icon: ShieldAlert,
    },
  ];

  const screens: Record<number, ReactNode> = {
    1: (
      <div className="space-y-6">
        <DayMoment time="09:00" label="Tu primera tarea" />
        <MissionOpening
          eyebrow="Misión 3 · Primera tarea"
          title="Acaba de llegar un correo"
          subtitle="Antes de abrirlo, pausa y observa."
          icon={MailWarning}
        />
      </div>
    ),
    2: (
      <section className="mx-auto max-w-3xl space-y-6">
        <SofiaGuide
          mood="alert"
          message="Acaba de llegar este correo. Antes de abrirlo, revisemos algo."
          audioSrc="/media/novatech/sofia/sofia-alert.mp3"
        />
        <article className="card border-incorrect-border p-5 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-error">
            Bandeja de entrada · Nuevo
          </p>
          <h2 className="mt-3 text-xl font-semibold text-text-primary">
            Asunto: Acción requerida — verifica tu cuenta ahora
          </h2>
          <p className="mt-2 text-sm text-text-muted">
            De: soporte-seguridad@novatech-secure.com
          </p>
          <p className="mt-5 text-sm leading-7 text-text-secondary">
            Detectamos actividad inusual. Debes ingresar tus credenciales en
            los próximos 10 minutos o tu acceso será suspendido. Haz clic aquí
            para continuar.
          </p>
        </article>
      </section>
    ),
    3: (
      <section className="mx-auto max-w-4xl space-y-6">
        <div className="text-center">
          <p className="text-eyebrow">Decisión</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            ¿Qué harías con este correo?
          </h1>
        </div>
        <ScenarioSequence
          onComplete={() => setDecisionDone(true)}
          scenarios={[
            {
              id: "email",
              prompt: "El correo pide credenciales con urgencia. ¿Qué haces?",
              options: [
                {
                  id: "report",
                  label: "No abrir el enlace y reportarlo.",
                  correct: true,
                },
                {
                  id: "open",
                  label: "Abrir el enlace para revisar de qué se trata.",
                  correct: false,
                },
                {
                  id: "reply",
                  label: "Responder con tus datos para no perder acceso.",
                  correct: false,
                },
              ],
              correctFeedback:
                "Bien. Primero te detienes y reportas. Ahora veremos por qué.",
              incorrectFeedback:
                "Ante urgencia y pedido de credenciales, no abras ni compartas datos.",
            },
          ]}
        />
      </section>
    ),
    4: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Señales de phishing</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Ahora sí: qué estabas viendo
          </h1>
        </div>
        <SofiaGuide
          mood="explain"
          message="La decisión correcta se apoya en señales. Revisémoslas juntos."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {signals.map((signal) => (
            <ExpandableCard
              key={signal.id}
              icon={signal.icon}
              title={signal.title}
              summary={signal.summary}
              details={signal.details}
              expanded={expandedId === signal.id}
              onToggle={() =>
                setExpandedId((current) =>
                  current === signal.id ? undefined : signal.id,
                )
              }
            />
          ))}
        </div>
      </section>
    ),
    5: (
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Clasificación</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            ¿Phishing o comunicación legítima?
          </h1>
        </div>
        <ClassificationActivity
          onComplete={() => setClassificationDone(true)}
          validationMode="deferred"
          pendingLabel="Fichas pendientes"
          categories={[
            { id: "phish", label: "Phishing" },
            { id: "ok", label: "Comunicación legítima" },
          ]}
          items={[
            {
              id: "urgent",
              label: "Correo que exige cambiar la contraseña en 10 minutos.",
              categoryId: "phish",
              explanation:
                "La urgencia artificial busca que actúes sin verificar.",
            },
            {
              id: "domain",
              label: "Remitente con dominio casi igual al oficial.",
              categoryId: "phish",
              explanation:
                "Un dominio similar es una señal clásica de suplantación.",
            },
            {
              id: "attachment",
              label: "Archivo inesperado de un remitente desconocido.",
              categoryId: "phish",
              explanation:
                "Adjuntos no solicitados pueden contener malware.",
            },
            {
              id: "official",
              label:
                "Aviso interno por un canal autorizado sin solicitar claves.",
              categoryId: "ok",
              explanation:
                "Canal oficial y sin pedir credenciales: comunicación válida.",
            },
            {
              id: "meeting",
              label: "Invitación de reunión desde el calendario corporativo.",
              categoryId: "ok",
              explanation:
                "Las invitaciones del calendario interno suelen ser legítimas.",
            },
            {
              id: "personal-data",
              label: "Solicitud urgente de datos personales por mensaje.",
              categoryId: "phish",
              explanation:
                "Pedir datos sensibles con prisa es una señal de riesgo.",
            },
            {
              id: "short-link",
              label: "Enlace acortado sin contexto.",
              categoryId: "phish",
              explanation:
                "Sin contexto claro, un enlace corto puede ocultar un destino malicioso.",
            },
            {
              id: "platform",
              label:
                "Notificación habitual desde una plataforma corporativa verificada.",
              categoryId: "ok",
              explanation:
                "Notificaciones rutinarias de plataformas verificadas son esperables.",
            },
          ]}
        />
      </section>
    ),
    6: (
      <section className="mx-auto max-w-3xl space-y-8">
        <div className="text-center">
          <p className="text-eyebrow">Nueva aplicación</p>
          <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
            Aplica lo aprendido
          </h1>
        </div>
        <QuizCard
          question="Llega otro mensaje similar. ¿Cuál es la mejor respuesta?"
          options={applyOptions}
          selectedId={applyId}
          onSelect={(option) => {
            setApplyId(option.id);
            setApplyCorrect(option.correct);
          }}
          correctFeedback="Correcto. Verificar y reportar protege al equipo."
          incorrectFeedback="Recuerda: no abrir, verificar y reportar."
        />
      </section>
    ),
    7: (
      <MissionFinalAssessment
        missionId={mission.id}
        courseSlug={course.slug}
        nextMissionSlug={nextMission?.slug}
        nextMissionLabel="Continuar a la Misión 4"
        eyebrow="Evaluación final"
        title="Ante un correo dudoso"
        badgeTitle="Insignia Primera Tarea Segura"
        badgeDescription="Misión 3 completada. Siguiente: una decisión ética con el equipo."
        question="¿Cuál es la actitud correcta ante un mensaje sospechoso?"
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
        correctFeedback="Exacto. Detenerte, verificar y reportar."
        incorrectFeedback="Prioriza verificación antes de actuar."
      />
    ),
  };

  const nextDisabled =
    (step === 3 && !decisionDone) ||
    (step === 5 && !classificationDone) ||
    (step === 6 && !applyCorrect);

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

export function NovaTechCultureMission(props: NovaTechCultureMissionProps) {
  return (
    <MissionAccessGuard
      missionId={props.mission.id}
      mapHref={`/cursos/${props.course.slug}`}
    >
      <CultureMissionExperience {...props} />
    </MissionAccessGuard>
  );
}
