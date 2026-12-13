import { proyectos, type Proyecto } from "@/data/perfil";
import { Vista } from "./Vista";

function Etiquetas({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-borde bg-panel px-2 py-0.5 font-mono text-xs text-suave">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Texto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-acento">
          {proyecto.tipo} · {proyecto.anio}
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{proyecto.nombre}</h3>
      </div>
      <p className="text-suave">{proyecto.resumen}</p>
      <ul className="space-y-1.5 text-sm text-suave">
        {proyecto.puntos.map((p) => (
          <li key={p} className="flex gap-2">
            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-acento" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <Etiquetas items={proyecto.stack} />
      {(proyecto.nota || proyecto.enlace) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-suave/80">
          {proyecto.enlace && (
            <a
              href={proyecto.enlace.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-acento underline-offset-4 hover:underline"
            >
              {proyecto.enlace.texto} ↗
            </a>
          )}
          {proyecto.nota && <span>{proyecto.nota}</span>}
        </div>
      )}
    </div>
  );
}

// Proyecto destacado: ocupa todo el ancho, con la vista a un lado en pantallas grandes.
function Destacado({ proyecto, invertido }: { proyecto: Proyecto; invertido: boolean }) {
  return (
    <article className="grid items-center gap-6 rounded-3xl border border-borde bg-panel/60 p-5 sm:p-7 lg:grid-cols-2 lg:gap-10">
      <div className={invertido ? "lg:order-2" : ""}>
        <Vista proyecto={proyecto} />
      </div>
      <Texto proyecto={proyecto} />
    </article>
  );
}

function Tarjeta({ proyecto }: { proyecto: Proyecto }) {
  return (
    <article className="flex flex-col gap-5 rounded-3xl border border-borde bg-panel/60 p-5 transition-colors hover:border-acento/40">
      <Vista proyecto={proyecto} />
      <Texto proyecto={proyecto} />
    </article>
  );
}

export function Proyectos() {
  const destacados = proyectos.filter((p) => p.destacado);
  const resto = proyectos.filter((p) => !p.destacado);
  return (
    <div className="flex flex-col gap-6">
      {destacados.map((p, i) => (
        <Destacado key={p.id} proyecto={p} invertido={i % 2 === 1} />
      ))}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resto.map((p) => (
          <Tarjeta key={p.id} proyecto={p} />
        ))}
      </div>
    </div>
  );
}
