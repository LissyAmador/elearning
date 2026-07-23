"use client";

import { useState, type FormEvent } from "react";
import {
  BadgeCheck,
  Check,
  IdCard,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { SofiaGuide } from "@/components/mission/sofia-guide";

interface JourneyScreenProps {
  learnerName: string;
  onNameSave: (name: string) => boolean;
  onComplete: () => void;
  completed: boolean;
}

const steps = [
  {
    id: "registro",
    title: "Registro",
    description: "Confirma quién eres para iniciar tu ingreso.",
    icon: UserRound,
  },
  {
    id: "identificacion",
    title: "Identificación",
    description: "Valida tu identidad ante recepción.",
    icon: IdCard,
  },
  {
    id: "credencial",
    title: "Credencial",
    description: "Activa tu acceso provisional de colaborador.",
    icon: BadgeCheck,
  },
] as const;

export function JourneyScreen({
  learnerName,
  onNameSave,
  onComplete,
  completed,
}: JourneyScreenProps) {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [name, setName] = useState(learnerName);
  const [nameError, setNameError] = useState<string>();
  const [idConfirmed, setIdConfirmed] = useState(false);
  const [credentialReady, setCredentialReady] = useState(false);
  const [authorized, setAuthorized] = useState(completed);

  const markAuthorized = () => {
    setAuthorized(true);
    onComplete();
  };

  const handleRegister = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setNameError("Escribe tu nombre para registrarte.");
      return;
    }

    const saved = onNameSave(trimmed);
    if (!saved) {
      setNameError("No pudimos guardar tu nombre. Inténtalo de nuevo.");
      return;
    }

    setNameError(undefined);
    setActiveStep(1);
  };

  const handleIdentify = () => {
    setIdConfirmed(true);
    window.setTimeout(() => setActiveStep(2), reduceMotion ? 0 : 450);
  };

  const handleActivateCredential = () => {
    setCredentialReady(true);
    window.setTimeout(() => markAuthorized(), reduceMotion ? 0 : 700);
  };

  return (
    <section className="mx-auto max-w-4xl space-y-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-eyebrow">08:15 · Recepción</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-5xl">
          Completa tu ingreso
        </h1>
        <p className="mt-4 text-text-secondary">
          Tres pasos breves. Como en un día real de incorporación.
        </p>
      </div>

      <SofiaGuide
        mood="explain"
        avatarSrc="/media/novatech/sofia/sofia-avatar.png"
        message="Pasa por recepción con calma. Cada paso te acerca a tu acceso autorizado."
        compact
      />

      <ol className="grid gap-3 sm:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const done =
            authorized ||
            index < activeStep ||
            (index === 1 && idConfirmed && activeStep >= 2) ||
            (index === 2 && credentialReady);
          const current = !authorized && index === activeStep;

          return (
            <li
              key={step.id}
              className={`rounded-ui-xl border px-4 py-4 ${
                done
                  ? "border-completed-border bg-completed-surface"
                  : current
                    ? "border-selected-border bg-selected-surface shadow-surface"
                    : "border-border bg-surface"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-9 place-items-center rounded-full ${
                    done
                      ? "bg-success text-on-brand"
                      : current
                        ? "bg-primary text-on-brand"
                        : "bg-page-background-alt text-text-muted"
                  }`}
                >
                  {done ? (
                    <Check aria-hidden="true" className="size-4" />
                  ) : (
                    <Icon aria-hidden="true" className="size-4" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    Paso {index + 1}
                  </p>
                  <p className="text-sm text-text-secondary">{step.title}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait">
        {!authorized && activeStep === 0 ? (
          <motion.form
            key="registro"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            onSubmit={handleRegister}
            className="rounded-ui-xl border border-border bg-surface p-6 shadow-surface sm:p-8"
          >
            <h2 className="text-xl font-semibold text-text-primary">
              Paso 1 · Registro
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Indica tu nombre para el registro de llegada.
            </p>
            <label htmlFor="arrival-name" className="sr-only">
              Nombre completo
            </label>
            <input
              id="arrival-name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setNameError(undefined);
              }}
              className="focus-ring mt-5 w-full rounded-ui-md border border-border bg-page-background px-4 py-3 text-sm text-text-primary"
              placeholder="Tu nombre completo"
              autoComplete="name"
            />
            <button
              type="submit"
              className="button-primary mt-5 inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
            >
              Confirmar registro
            </button>
            <div aria-live="polite" className="mt-3 min-h-5">
              {nameError ? (
                <p className="text-sm text-error">{nameError}</p>
              ) : null}
            </div>
          </motion.form>
        ) : null}

        {!authorized && activeStep === 1 ? (
          <motion.div
            key="identificacion"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            className="rounded-ui-xl border border-border bg-surface p-6 shadow-surface sm:p-8"
          >
            <h2 className="text-xl font-semibold text-text-primary">
              Paso 2 · Identificación
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              Recepción solicita verificar tu identidad antes de entregarte el
              acceso provisional.
            </p>
            <button
              type="button"
              onClick={handleIdentify}
              className="button-primary mt-6 inline-flex min-h-11 items-center gap-2 px-5 py-2 text-sm font-semibold"
            >
              <IdCard aria-hidden="true" className="size-4" />
              Mostrar identificación
            </button>
            {idConfirmed ? (
              <p className="mt-4 text-sm font-medium text-success">
                Identidad verificada.
              </p>
            ) : null}
          </motion.div>
        ) : null}

        {!authorized && activeStep === 2 ? (
          <motion.div
            key="credencial"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            className="rounded-ui-xl border border-border bg-surface p-6 shadow-surface sm:p-8"
          >
            <h2 className="text-xl font-semibold text-text-primary">
              Paso 3 · Credencial
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              Activa tu credencial temporal. Más adelante recibirás la versión
              completa de tu primer día.
            </p>
            <button
              type="button"
              onClick={handleActivateCredential}
              disabled={credentialReady}
              className="button-primary mt-6 inline-flex min-h-11 items-center gap-2 px-5 py-2 text-sm font-semibold"
            >
              <BadgeCheck aria-hidden="true" className="size-4" />
              {credentialReady ? "Activando…" : "Activar credencial"}
            </button>
          </motion.div>
        ) : null}

        {authorized ? (
          <motion.div
            key="authorized"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: reduceMotion ? "tween" : "spring",
              duration: reduceMotion ? 0 : 0.55,
            }}
            className="rounded-ui-xl border border-completed-border bg-completed-surface px-6 py-10 text-center shadow-surface sm:px-10"
          >
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-success text-on-brand shadow-elevated">
              <ShieldCheck aria-hidden="true" className="size-8" />
            </span>
            <p className="mt-6 text-eyebrow text-success">Recepción</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-4xl">
              Acceso autorizado
            </h2>
            <p className="mx-auto mt-3 max-w-md text-text-secondary">
              {name.trim() || learnerName || "Nuevo colaborador"}, ya puedes
              continuar hacia tus primeros objetivos del día.
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
