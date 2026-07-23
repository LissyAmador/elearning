interface DayMomentProps {
  time: string;
  label: string;
}

export function DayMoment({ time, label }: DayMomentProps) {
  return (
    <p className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-primary shadow-surface">
      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-primary">
        {time}
      </span>
      <span className="text-text-secondary">{label}</span>
    </p>
  );
}
