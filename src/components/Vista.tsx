import Image from "next/image";
import type { Captura, Proyecto } from "@/data/perfil";

// Marco de celular para capturas de apps móviles.
function Celular({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={`relative aspect-[9/19] overflow-hidden rounded-[1.4rem] border-4 border-[#1b2531] bg-black shadow-2xl shadow-black/50 ${className}`}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 40vw, 220px" className="object-cover object-top" />
    </div>
  );
}

// Marco de navegador para capturas de escritorio.
function Navegador({ captura }: { captura: Captura }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-borde bg-[#0d1218] shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-borde px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <Image
        src={captura.src}
        alt={captura.alt}
        width={captura.ancho ?? 1200}
        height={captura.alto ?? 750}
        sizes="(max-width: 768px) 90vw, 560px"
        className="h-auto w-full"
      />
    </div>
  );
}

// Portada para proyectos sin capturas públicas: sigla y stack sobre la cuadrícula.
function Portada({ proyecto }: { proyecto: Proyecto }) {
  return (
    <div className="flex w-full flex-col justify-between gap-6 rounded-xl border border-borde bg-[#0d1218] p-5 font-mono">
      <div className="flex items-center justify-between text-xs text-suave">
        <span>~/proyectos/{proyecto.id}</span>
        <span className="size-2 rounded-full bg-acento/70" />
      </div>
      <p className="bg-gradient-to-br from-acento to-acento-2 bg-clip-text text-5xl font-semibold tracking-tight text-transparent sm:text-6xl">
        {proyecto.sigla}
      </p>
      <p className="text-xs leading-relaxed text-suave">
        <span className="text-acento">$</span> stack --list
        <br />
        {proyecto.stack.join(" · ")}
      </p>
    </div>
  );
}

export function Vista({ proyecto }: { proyecto: Proyecto }) {
  const capturas = proyecto.capturas ?? [];
  return (
    <div className="cuadricula flex min-h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-acento/10 via-transparent to-acento-2/10 p-5 sm:p-7">
      {proyecto.vista === "movil" && (
        <div className="flex w-full items-end justify-center gap-3 sm:gap-4">
          {capturas.map((c, i) => (
            <Celular
              key={c.src}
              src={c.src}
              alt={c.alt}
              className={`w-[30%] max-w-[190px] ${i === 1 ? "sm:-translate-y-4" : ""}`}
            />
          ))}
        </div>
      )}
      {proyecto.vista === "web" && capturas[0] && <Navegador captura={capturas[0]} />}
      {proyecto.vista === "portada" && <Portada proyecto={proyecto} />}
    </div>
  );
}
