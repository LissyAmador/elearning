"use client";

import { useMemo, useState } from "react";
import { Check, GripVertical, RotateCcw } from "lucide-react";

export interface DragDropMatchItem {
  id: string;
  label: string;
  targetId: string;
}

export interface DragDropTarget {
  id: string;
  label: string;
}

export interface DragDropOrderItem {
  id: string;
  label: string;
}

interface MatchModeProps {
  mode: "match";
  items: DragDropMatchItem[];
  targets: DragDropTarget[];
  onComplete: () => void;
  title?: string;
}

interface OrderModeProps {
  mode: "order";
  items: DragDropOrderItem[];
  onComplete: () => void;
  title?: string;
}

type DragDropActivityProps = MatchModeProps | OrderModeProps;

export function DragDropActivity(props: DragDropActivityProps) {
  if (props.mode === "match") {
    return <MatchDragDrop {...props} />;
  }

  return <OrderDragDrop {...props} />;
}

function MatchDragDrop({
  items,
  targets,
  onComplete,
  title = "Relaciona cada elemento con su destino",
}: MatchModeProps) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [selectedItem, setSelectedItem] = useState<string>();
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  }>();
  const [draggingId, setDraggingId] = useState<string>();

  const unassigned = useMemo(
    () => items.filter((item) => !assignments[item.id]),
    [assignments, items],
  );

  const allCorrect =
    items.length > 0 &&
    items.every((item) => assignments[item.id] === item.targetId);

  const assign = (itemId: string, targetId: string) => {
    const item = items.find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }

    if (item.targetId !== targetId) {
      setFeedback({
        type: "error",
        message: "Esa relación no es correcta. Inténtalo de nuevo.",
      });
      setSelectedItem(undefined);
      return;
    }

    const next = { ...assignments, [itemId]: targetId };
    setAssignments(next);
    setSelectedItem(undefined);
    setFeedback({
      type: "success",
      message:
        Object.keys(next).length === items.length
          ? "¡Todas las relaciones son correctas!"
          : "Correcto. Continúa con el siguiente.",
    });

    if (Object.keys(next).length === items.length) {
      onComplete();
    }
  };

  const reset = () => {
    setAssignments({});
    setSelectedItem(undefined);
    setFeedback(undefined);
  };

  return (
    <section aria-label={title} className="space-y-5">
      <p className="text-sm text-text-secondary">
        Arrastra cada elemento o selecciónalo y luego elige su destino. También
        puedes usar teclado.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-eyebrow text-text-muted">Elementos</p>
          <ul className="grid gap-3">
            {unassigned.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  draggable
                  aria-pressed={selectedItem === item.id}
                  onDragStart={() => setDraggingId(item.id)}
                  onDragEnd={() => setDraggingId(undefined)}
                  onClick={() => {
                    setSelectedItem(item.id);
                    setFeedback(undefined);
                  }}
                  className={`focus-ring flex w-full min-h-12 items-center gap-3 rounded-ui-md border px-4 py-3 text-left text-sm font-medium ${
                    selectedItem === item.id
                      ? "state-selected border-selected-border"
                      : "border-border bg-surface text-text-secondary hover:border-accent-border"
                  }`}
                >
                  <GripVertical
                    aria-hidden="true"
                    className="size-4 shrink-0 text-text-muted"
                  />
                  {item.label}
                </button>
              </li>
            ))}
            {unassigned.length === 0 ? (
              <li className="rounded-ui-md border border-completed-border bg-completed-surface px-4 py-3 text-sm text-success">
                Todos los elementos están asignados.
              </li>
            ) : null}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-eyebrow text-text-muted">Destinos</p>
          <ul className="grid gap-3">
            {targets.map((target) => {
              const placed = items.filter(
                (item) => assignments[item.id] === target.id,
              );

              return (
                <li key={target.id}>
                  <div
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault();
                      if (draggingId) {
                        assign(draggingId, target.id);
                        setDraggingId(undefined);
                      }
                    }}
                    className="rounded-ui-md border border-border bg-surface-alt p-4"
                  >
                    <p className="font-semibold text-text-primary">
                      {target.label}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {placed.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1 rounded-full border border-completed-border bg-completed-surface px-3 py-1 text-xs font-medium text-success"
                        >
                          <Check aria-hidden="true" className="size-3.5" />
                          {item.label}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={!selectedItem}
                      onClick={() => {
                        if (selectedItem) {
                          assign(selectedItem, target.id);
                        }
                      }}
                      className="button-secondary mt-3 inline-flex min-h-10 items-center px-4 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Asignar aquí
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <ActivityFooter
        feedback={feedback}
        onReset={reset}
        complete={allCorrect}
      />
    </section>
  );
}

function OrderDragDrop({
  items,
  onComplete,
  title = "Ordena los pasos correctamente",
}: OrderModeProps) {
  const correctOrder = useMemo(() => items.map((item) => item.id), [items]);
  const [order, setOrder] = useState(() => shuffleIds(correctOrder));
  const [selectedId, setSelectedId] = useState<string>();
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  }>();
  const [draggingId, setDraggingId] = useState<string>();
  const [solved, setSolved] = useState(false);

  const labelById = useMemo(
    () => Object.fromEntries(items.map((item) => [item.id, item.label])),
    [items],
  );

  const moveItem = (fromId: string, toId: string) => {
    if (fromId === toId || solved) {
      return;
    }

    setOrder((current) => {
      const next = [...current];
      const fromIndex = next.indexOf(fromId);
      const toIndex = next.indexOf(toId);
      if (fromIndex < 0 || toIndex < 0) {
        return current;
      }
      next.splice(fromIndex, 1);
      next.splice(toIndex, 0, fromId);
      return next;
    });
    setSelectedId(undefined);
  };

  const checkOrder = () => {
    const isCorrect = order.every((id, index) => id === correctOrder[index]);
    if (!isCorrect) {
      setFeedback({
        type: "error",
        message: "El orden aún no es correcto. Reorganiza los pasos.",
      });
      return;
    }

    setSolved(true);
    setFeedback({
      type: "success",
      message: "¡Orden correcto!",
    });
    onComplete();
  };

  const reset = () => {
    setOrder(shuffleIds(correctOrder));
    setSelectedId(undefined);
    setFeedback(undefined);
    setSolved(false);
  };

  return (
    <section aria-label={title} className="space-y-5">
      <p className="text-sm text-text-secondary">
        Arrastra para reordenar, o selecciona un paso y luego otro para
        intercambiarlos. También puedes usar los botones Subir/Bajar.
      </p>

      <ol className="grid gap-3">
        {order.map((id, index) => (
          <li key={id}>
            <div
              draggable={!solved}
              onDragStart={() => setDraggingId(id)}
              onDragEnd={() => setDraggingId(undefined)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                if (draggingId) {
                  moveItem(draggingId, id);
                  setDraggingId(undefined);
                }
              }}
              className={`flex flex-wrap items-center gap-3 rounded-ui-md border px-4 py-3 ${
                selectedId === id
                  ? "state-selected border-selected-border"
                  : solved
                    ? "border-completed-border bg-completed-surface"
                    : "border-border bg-surface"
              }`}
            >
              <span className="grid size-8 place-items-center rounded-ui-sm bg-accent-soft text-xs font-bold text-primary">
                {index + 1}
              </span>
              <button
                type="button"
                disabled={solved}
                aria-pressed={selectedId === id}
                onClick={() => {
                  if (solved) {
                    return;
                  }
                  if (!selectedId) {
                    setSelectedId(id);
                    return;
                  }
                  if (selectedId === id) {
                    setSelectedId(undefined);
                    return;
                  }
                  moveItem(selectedId, id);
                }}
                className="focus-ring min-h-10 flex-1 text-left text-sm font-medium text-text-primary"
              >
                <span className="inline-flex items-center gap-2">
                  <GripVertical
                    aria-hidden="true"
                    className="size-4 text-text-muted"
                  />
                  {labelById[id]}
                </span>
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={solved || index === 0}
                  onClick={() => moveItem(id, order[index - 1])}
                  className="button-secondary min-h-9 px-3 text-xs font-semibold disabled:opacity-40"
                >
                  Subir
                </button>
                <button
                  type="button"
                  disabled={solved || index === order.length - 1}
                  onClick={() => moveItem(id, order[index + 1])}
                  className="button-secondary min-h-9 px-3 text-xs font-semibold disabled:opacity-40"
                >
                  Bajar
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {!solved ? (
        <button
          type="button"
          onClick={checkOrder}
          className="button-primary inline-flex min-h-11 items-center px-5 py-2 text-sm font-semibold"
        >
          Verificar orden
        </button>
      ) : null}

      <ActivityFooter feedback={feedback} onReset={reset} complete={solved} />
    </section>
  );
}

function ActivityFooter({
  feedback,
  onReset,
  complete,
}: {
  feedback?: { type: "success" | "error"; message: string };
  onReset: () => void;
  complete: boolean;
}) {
  return (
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
      {!complete ? (
        <button
          type="button"
          onClick={onReset}
          className="button-secondary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-semibold"
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Reiniciar
        </button>
      ) : null}
    </div>
  );
}

function shuffleIds(ids: string[]) {
  const next = [...ids];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  if (next.every((id, index) => id === ids[index]) && next.length > 1) {
    [next[0], next[1]] = [next[1], next[0]];
  }
  return next;
}
