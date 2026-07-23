"use client";

interface CertificateProps {
  learnerName: string;
  courseTitle: string;
  completedAt: string;
  competencies: string[];
}

export function Certificate({
  learnerName,
  courseTitle,
  completedAt,
  competencies,
}: CertificateProps) {
  const formattedDate = new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(completedAt));

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <div
        id="novatech-certificate"
        className="certificate-sheet relative overflow-hidden rounded-ui-xl border-2 border-primary bg-surface p-8 shadow-elevated sm:p-12"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-2 bg-cta"
        />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-eyebrow">EDUKIDS · NovaTech</p>
            <p className="mt-2 text-sm font-semibold text-cta">
              CERTIFICADO DE FINALIZACIÓN
            </p>
          </div>
          <div
            aria-hidden="true"
            className="grid size-20 place-items-center rounded-full border-4 border-cta bg-accent-soft text-center"
          >
            <span className="text-[0.65rem] font-bold uppercase leading-tight tracking-wide text-primary">
              Sello
              <br />
              NovaTech
            </span>
          </div>
        </div>

        <p className="mt-10 text-sm text-text-secondary">Se certifica que:</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          {learnerName}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-text-secondary">
          ha completado satisfactoriamente la experiencia de onboarding:
        </p>
        <p className="mt-2 text-xl font-semibold text-text-primary">
          “{courseTitle}”
        </p>
        <p className="mt-4 text-sm font-medium text-success">
          Completó 7 de 7 misiones · 100% completado
        </p>
        <p className="mt-2 text-sm text-text-secondary">Fecha: {formattedDate}</p>

        <div className="mt-8">
          <p className="text-sm font-semibold text-text-primary">
            Competencias:
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {competencies.map((competency) => (
              <li
                key={competency}
                className="rounded-ui-md border border-border bg-surface-alt px-3 py-2 text-sm text-text-secondary"
              >
                {competency}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Equipo de Personas y Cultura
            </p>
            <p className="text-xs text-text-muted">Firma ficticia · NovaTech</p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            EDUKIDS
          </p>
        </div>
      </div>

      <div className="print-hidden flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={handlePrint}
          className="button-primary inline-flex min-h-12 items-center px-6 py-3 text-sm font-semibold"
        >
          Imprimir o guardar como PDF
        </button>
      </div>
    </section>
  );
}
