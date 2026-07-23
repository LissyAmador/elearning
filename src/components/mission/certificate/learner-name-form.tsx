"use client";

import { useState, type FormEvent } from "react";

interface LearnerNameFormProps {
  initialName?: string;
  onSave: (name: string) => boolean;
}

export function LearnerNameForm({
  initialName = "",
  onSave,
}: LearnerNameFormProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState(Boolean(initialName.trim()));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError("Escribe tu nombre para continuar.");
      setSaved(false);
      return;
    }

    const ok = onSave(trimmed);
    if (!ok) {
      setError("No pudimos guardar tu nombre. Inténtalo de nuevo.");
      setSaved(false);
      return;
    }

    setError(undefined);
    setSaved(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card mx-auto max-w-xl space-y-4 p-6 text-left"
    >
      <div>
        <label
          htmlFor="learner-name"
          className="text-sm font-semibold text-text-primary"
        >
          Nombre del participante
        </label>
        <p className="mt-1 text-sm text-text-secondary">
          Se usará en tu certificado de finalización.
        </p>
      </div>
      <input
        id="learner-name"
        name="learnerName"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setSaved(false);
          setError(undefined);
        }}
        className="focus-ring w-full rounded-ui-md border border-border bg-surface px-4 py-3 text-sm text-text-primary"
        placeholder="Escribe tu nombre completo"
        autoComplete="name"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="button-primary inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
        >
          {saved ? "Actualizar nombre" : "Guardar nombre"}
        </button>
        {saved ? (
          <p className="text-sm font-medium text-success">Nombre guardado.</p>
        ) : null}
      </div>
      <div aria-live="polite" className="min-h-5">
        {error ? <p className="text-sm text-error">{error}</p> : null}
      </div>
    </form>
  );
}
