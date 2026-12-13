import { perfil } from "@/data/perfil";

const enlaces = [
  { href: "#proyectos", texto: "Proyectos" },
  { href: "#stack", texto: "Stack" },
  { href: "#experiencia", texto: "Experiencia" },
  { href: "#contacto", texto: "Contacto" },
];

export function Navegacion() {
  return (
    <header className="sticky top-0 z-50 border-b border-borde/70 bg-fondo/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#inicio" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-acento">&lt;</span>brayan<span className="text-acento">/&gt;</span>
        </a>
        <ul className="flex items-center gap-1 overflow-x-auto text-sm text-suave sm:gap-2">
          {enlaces.map((e) => (
            <li key={e.href} className={e.href === "#stack" || e.href === "#experiencia" ? "hidden sm:block" : ""}>
              <a href={e.href} className="rounded-md px-2.5 py-1.5 transition-colors hover:bg-panel hover:text-texto">
                {e.texto}
              </a>
            </li>
          ))}
          <li>
            <a
              href={perfil.cv}
              download
              className="ml-1 rounded-md border border-acento/50 px-2.5 py-1.5 font-medium text-acento transition-colors hover:bg-acento/10"
            >
              CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
