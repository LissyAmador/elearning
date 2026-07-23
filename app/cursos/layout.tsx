import Link from "next/link";

export default function CoursesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-ui-md bg-primary px-4 py-2 text-sm font-semibold text-on-brand shadow-elevated transition-transform focus:translate-y-0 focus-ring"
      >
        Saltar al contenido
      </a>
      <header className="border-b border-border bg-surface shadow-surface">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/cursos/novatech"
            className="focus-ring group max-w-[min(100%,28rem)] rounded-ui-sm py-1"
            aria-label="Desarrollado e implementado por Lissy Amador"
          >
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-text-muted sm:text-[0.7rem]">
              Desarrollado e implementado por
            </span>
            <span className="mt-1 block text-base font-bold tracking-[0.08em] text-cta transition-colors group-hover:text-cta-hover sm:text-lg sm:tracking-[0.12em]">
              Lissy Amador
            </span>
          </Link>
          <span className="hidden text-right text-xs font-medium uppercase tracking-[0.18em] text-text-muted sm:block">
            Experiencias que se viven
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}
