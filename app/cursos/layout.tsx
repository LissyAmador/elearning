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
            href="/cursos"
            className="rounded-ui-sm text-sm font-bold tracking-[0.18em] text-primary focus-ring"
          >
            EDUKIDS
          </Link>
          <span className="hidden text-xs font-medium text-text-muted sm:block">
            Experiencias que se viven
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}
