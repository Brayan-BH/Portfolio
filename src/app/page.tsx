import Image from "next/image";
import { Navegacion } from "@/components/Navegacion";
import { Proyectos } from "@/components/Proyectos";
import { experiencia, formacion, perfil, stack } from "@/data/perfil";

function Seccion({
  id,
  etiqueta,
  titulo,
  children,
}: {
  id: string;
  etiqueta: string;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-acento">{etiqueta}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{titulo}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Navegacion />
      <main>
        <section id="inicio" className="cuadricula relative overflow-hidden border-b border-borde/70">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-acento/15 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-borde bg-panel px-3 py-1 font-mono text-xs text-suave">
                <span className="size-1.5 rounded-full bg-acento" />
                {perfil.rol} · {perfil.ubicacion}
              </p>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                Hola, soy{" "}
                <span className="bg-gradient-to-r from-acento to-acento-2 bg-clip-text text-transparent">
                  {perfil.nombre}
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-suave">{perfil.resumen}</p>
              <p className="mt-4 font-mono text-sm text-suave">
                Go · PostgreSQL · React · Next.js · TypeScript · Flutter
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
                <a
                  href="#proyectos"
                  className="rounded-lg bg-acento px-4 py-2.5 text-fondo transition-opacity hover:opacity-90"
                >
                  Ver proyectos
                </a>
                <a
                  href={perfil.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-borde bg-panel px-4 py-2.5 transition-colors hover:border-acento/50"
                >
                  GitHub ↗
                </a>
                <a
                  href={perfil.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-borde bg-panel px-4 py-2.5 transition-colors hover:border-acento/50"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <div className="relative mx-auto size-40 sm:size-48 lg:mx-0">
              <div aria-hidden className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-acento to-acento-2 opacity-60 blur" />
              <Image
                src="/brayan-basurto.jpg"
                alt="Foto de Brayan Basurto"
                width={240}
                height={288}
                priority
                className="relative size-full rounded-[1.75rem] border border-borde object-cover object-top"
              />
            </div>
          </div>
        </section>

        <Seccion id="proyectos" etiqueta="Trabajo" titulo="Proyectos">
          <Proyectos />
        </Seccion>

        <Seccion id="stack" etiqueta="Herramientas" titulo="Stack">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stack.map((g) => (
              <div key={g.grupo} className="rounded-2xl border border-borde bg-panel/60 p-5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-acento">{g.grupo}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-suave">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion id="experiencia" etiqueta="Trayectoria" titulo="Experiencia y formación">
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            <ol className="relative space-y-8 border-l border-borde pl-6">
              {experiencia.map((e) => (
                <li key={e.empresa + e.periodo} className="relative">
                  <span aria-hidden className="absolute -left-[1.85rem] top-1.5 size-2.5 rounded-full border-2 border-fondo bg-acento" />
                  <p className="font-mono text-xs text-suave">{e.periodo}</p>
                  <h3 className="mt-1 font-semibold">{e.cargo}</h3>
                  <p className="text-sm text-acento">{e.empresa}</p>
                  <p className="mt-2 text-sm text-suave">{e.detalle}</p>
                </li>
              ))}
            </ol>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-acento">Formación</h3>
              <ul className="mt-4 space-y-4">
                {formacion.map((f) => (
                  <li key={f.titulo} className="rounded-2xl border border-borde bg-panel/60 p-4">
                    <p className="text-sm font-medium">{f.titulo}</p>
                    <p className="mt-1 text-sm text-suave">{f.lugar}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Seccion>

        <section id="contacto" className="border-t border-borde/70">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-24">
            <p className="font-mono text-xs uppercase tracking-widest text-acento">Contacto</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">¿Trabajamos juntos?</h2>
            <p className="mx-auto mt-4 max-w-xl text-suave">
              Escríbeme por correo o LinkedIn. Respondo en español o en inglés.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium">
              <a
                href={`mailto:${perfil.correo}`}
                className="rounded-lg bg-acento px-4 py-2.5 text-fondo transition-opacity hover:opacity-90"
              >
                {perfil.correo}
              </a>
              <a
                href={perfil.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-borde bg-panel px-4 py-2.5 transition-colors hover:border-acento/50"
              >
                LinkedIn ↗
              </a>
              <a
                href={perfil.cv}
                download
                className="rounded-lg border border-borde bg-panel px-4 py-2.5 transition-colors hover:border-acento/50"
              >
                Descargar CV
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-borde/70 px-5 py-6 text-center font-mono text-xs text-suave">
        © {new Date().getFullYear()} {perfil.nombre} · Hecho con Next.js y TypeScript
      </footer>
    </>
  );
}
