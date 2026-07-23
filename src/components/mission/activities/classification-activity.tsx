"use client";

import { useMemo, useState } from "react";
import { Check, GripVertical, RotateCcw, X } from "lucide-react";

export interface ClassificationCategory {
  id: string;
  label: string;
}

export interface ClassificationItem {
  id: string;
  label: string;
  categoryId: string;
  explanation?: string;
}

interface ClassificationActivityProps {
  categories: ClassificationCategory[];
  items: ClassificationItem[];
  onComplete: () => void;
  title?: string;
  /** immediate: valida al colocar. deferred: clasifica primero y comprueba al final. */
  validationMode?: "immediate" | "deferred";
  pendingLabel?: string;
}

function shuffleItems<T extends { id: string }>(items: T[]): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  if (
    next.length > 1 &&
    next.every((item, index) => item.id === items[index]?.id)
  ) {
    [next[0], next[1]] = [next[1], next[0]];
  }
  return next;
}

export function ClassificationActivity({
  categories,
  items,
  onComplete,
  title = "Clasifica cada elemento",
  validationMode = "immediate",
  pendingLabel = "Fichas pendientes",
}: ClassificationActivityProps) {
  const deferred = validationMode === "deferred";
  const [shuffleKey, setShuffleKey] = useState(0);
  const [orderedItems, setOrderedItems] = useState(() => shuffleItems(items));
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedItem, setSelectedItem] = useState<string>();
  const [draggingId, setDraggingId] = useState<string>();
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  }>();

  const pending = useMemo(
    () => orderedItems.filter((item) => !placements[item.id]),
    [orderedItems, placements],
  );

  const placedCount = Object.keys(placements).length;
  const allPlaced = placedCount === items.length && items.length > 0;

  const allCorrect =
    items.length > 0 &&
    items.every((item) => placements[item.id] === item.categoryId);

  const place = (itemId: string, categoryId: string) => {
    const item = items.find((entry) => entry.id === itemId);
    if (!item || checked) {
      return;
    }

    if (!deferred) {
      if (item.categoryId !== categoryId) {
        setFeedback({
          type: "error",
          message: "Esa clasificación no es correcta.",
        });
        setSelectedItem(undefined);
        return;
      }

      const next = { ...placements, [itemId]: categoryId };
      setPlacements(next);
      setSelectedItem(undefined);
      setFeedback({
        type: "success",
        message:
          Object.keys(next).length === items.length
            ? "¡Clasificación completa!"
            : "Correcto. Continúa con el siguiente.",
      });

      if (Object.keys(next).length === items.length) {
        onComplete();
      }
      return;
    }

    setPlacements((current) => ({ ...current, [itemId]: categoryId }));
    setSelectedItem(undefined);
    setFeedback(undefined);
  };

  const checkAnswers = () => {
    const nextResults: Record<string, boolean> = {};
    items.forEach((item) => {
      nextResults[item.id] = placements[item.id] === item.categoryId;
    });
    setResults(nextResults);
    setChecked(true);

    const correct = items.every((item) => nextResults[item.id]);
    setFeedback({
      type: correct ? "success" : "error",
      message: correct
        ? "Excelente. Reconociste las señales de riesgo."
        : "Revisa las fichas en rojo. Puedes reintentar la actividad.",
    });

    if (correct) {
      onComplete();
    }
  };

  const reset = () => {
    setPlacements({});
    setSelectedItem(undefined);
    setDraggingId(undefined);
    setChecked(false);
    setResults({});
    setFeedback(undefined);
    setOrderedItems(shuffleItems(items));
    setShuffleKey((value) => value + 1);
  };

  return (
    <section aria-label={title} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-text-secondary">
          {deferred
            ? "Arrastra cada ficha o selecciónala y elige una categoría. Comprueba al final."
            : "Arrastra cada elemento a una categoría, o selecciónalo y usa “Clasificar aquí”."}
        </p>
        {deferred ? (
          <p className="text-sm font-semibold text-primary">
            {placedCount} de {items.length} fichas clasificadas
          </p>
        ) : null}
      </div>

      <div>
        <p className="mb-3 text-eyebrow text-text-muted">{pendingLabel}</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {pending.map((item) => (
            <li key={`${item.id}-${shuffleKey}`}>
              <button
                type="button"
                draggable={!checked}
                aria-pressed={selectedItem === item.id}
                onDragStart={() => setDraggingId(item.id)}
                onDragEnd={() => setDraggingId(undefined)}
                onClick={() => {
                  if (checked) {
                    return;
                  }
                  setSelectedItem(item.id);
                  setFeedback(undefined);
                }}
                className={`focus-ring flex w-full min-h-14 items-start gap-3 rounded-ui-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                  selectedItem === item.id
                    ? "state-selected border-selected-border text-primary"
                    : "border-border bg-surface text-text-secondary hover:border-accent-border"
                }`}
              >
                <GripVertical
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-text-muted"
                />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
          {pending.length === 0 ? (
            <li className="rounded-ui-md border border-border bg-surface-alt px-4 py-3 text-sm text-text-secondary sm:col-span-2">
              {deferred
                ? "Todas las fichas están clasificadas. Puedes comprobar tus respuestas."
                : "Todos los elementos clasificados."}
            </li>
          ) : null}
        </ul>
      </div>

      <div
        className={`grid gap-4 ${
          categories.length <= 2
            ? "md:grid-cols-2"
            : "md:grid-cols-2 xl:grid-cols-3"
        }`}
      >
        {categories.map((category) => {
          const placed = orderedItems.filter(
            (item) => placements[item.id] === category.id,
          );

          return (
            <div
              key={category.id}
              onDragOver={(event) => {
                if (!checked) {
                  event.preventDefault();
                }
              }}
              onDrop={(event) => {
                event.preventDefault();
                if (draggingId && !checked) {
                  place(draggingId, category.id);
                  setDraggingId(undefined);
                }
              }}
              className="rounded-ui-xl border border-border bg-surface p-5 shadow-surface"
            >
              <h3 className="font-semibold text-text-primary">
                {category.label}
              </h3>
              <ul className="mt-4 min-h-24 space-y-2">
                {placed.map((item) => {
                  const result = checked ? results[item.id] : undefined;

                  return (
                    <li
                      key={item.id}
                      className={`rounded-ui-md border px-3 py-2 text-sm ${
                        result === true
                          ? "state-correct"
                          : result === false
                            ? "state-incorrect"
                            : "border-border bg-page-background-alt text-text-secondary"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {result === true ? (
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0"
                          />
                        ) : null}
                        {result === false ? (
                          <X
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0"
                          />
                        ) : null}
                        <div>
                          <p className="font-medium">{item.label}</p>
                          {checked && item.explanation ? (
                            <p className="mt-1 text-xs leading-5 opacity-90">
                              {item.explanation}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                disabled={!selectedItem || checked}
                onClick={() => {
                  if (selectedItem) {
                    place(selectedItem, category.id);
                  }
                }}
                className="button-secondary mt-4 inline-flex min-h-10 items-center px-4 py-2 text-xs font-semibold disabled:opacity-50"
              >
                Clasificar aquí
              </button>
            </div>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="flex min-h-10 flex-wrap items-center justify-between gap-3"
      >
        {feedback ? (
          <p
            className={`text-sm font-medium ${
              feedback.type === "success" ? "text-success" : "text-error"
            }`}
          >
            {feedback.message}
          </p>
        ) : (
          <span />
        )}

        <div className="flex flex-wrap gap-2">
          {deferred && allPlaced && !checked ? (
            <button
              type="button"
              onClick={checkAnswers}
              className="button-primary inline-flex min-h-10 items-center px-4 py-2 text-xs font-semibold"
            >
              Comprobar respuestas
            </button>
          ) : null}
          {deferred && checked ? (
            <button
              type="button"
              onClick={reset}
              className="button-secondary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reintentar actividad
            </button>
          ) : null}
          {!deferred && !allCorrect ? (
            <button
              type="button"
              onClick={reset}
              className="button-secondary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reiniciar
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
