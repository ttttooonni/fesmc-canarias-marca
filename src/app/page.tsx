import Link from "next/link"
import { FrasesVideo } from "@/components/frases"
import { ArrowUpRight } from "@/components/iconos"
import { PanelInstalar } from "@/components/instalar"
import { LogoFesmc } from "@/components/logo"
import { colorPrincipal, coloresSecundarios } from "@/lib/colores"
import { guiaRapida, identidad } from "@/lib/marca"
import { APP_EQUIPO, secciones } from "@/lib/rutas"

export default function Inicio() {
  return (
    <div className="grid gap-12">
      <section className="aparecer grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-rojo uppercase">Guía de marca y comunicación</p>
          <h1 className="mt-3 text-5xl leading-[1.05] font-light tracking-tight text-gris-438 sm:text-6xl">
            <span className="font-bold text-rojo">UGT</span>
            <br />
            comprometidos
            <br />
            con el progreso
            <br />
            <span className="punto-rojo">social</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gris-437">
            Todo lo que el equipo de comunicación de <strong className="font-medium text-gris-438">{identidad.organizacion}</strong> necesita para aplicar bien la marca y hablar con una sola voz.
          </p>
          <p className="mt-3 text-sm font-medium text-rojo">{identidad.hashtags.join("  ·  ")}</p>
        </div>
        <div className="grid gap-4">
          <div className="grid place-items-center rounded-3xl bg-white p-8 ring-1 ring-gris-435/60 sm:p-12">
            <LogoFesmc className="w-full max-w-md" alt="Logo UGT FeSMC Canarias" />
          </div>
          <FrasesVideo />
        </div>
      </section>

      <section aria-labelledby="identidad">
        <h2 id="identidad" className="text-2xl font-medium">La identidad en 30 segundos</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-gris-437">{identidad.descripcion}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[colorPrincipal, ...coloresSecundarios].map((c) => (
            <Link key={c.id} href="/marca/#colores" className="group overflow-hidden rounded-2xl ring-1 ring-gris-435/60 hover:ring-rojo">
              <span className="block h-20" style={{ background: `#${c.hex}` }} />
              <span className="block p-3">
                <span className="block text-sm font-medium">{c.pantone}</span>
                <span className="block font-mono text-xs text-gris-437">#{c.hex}</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-gris-437">
          Tipografía de marca: <strong className="font-medium text-gris-438">Panton</strong> (comercial). Para comunicación y niveles editables: <strong className="font-medium text-gris-438">Roboto</strong> (gratuita). En ofimática: <strong className="font-medium text-gris-438">Arial</strong>.
        </p>
      </section>

      <section aria-labelledby="rapida">
        <h2 id="rapida" className="text-2xl font-medium">Guía rápida del logo</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {guiaRapida.map((r, i) => (
            <li key={r.titulo} className="rounded-2xl bg-papel p-5">
              <span className="text-3xl font-light text-rojo">{i + 1}</span>
              <h3 className="mt-1 font-medium text-gris-438">{r.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gris-437">{r.texto}</p>
              <p className="mt-2 text-xs text-gris-437">Manual {r.apartado} · pág. {r.pagina}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="secciones">
        <h2 id="secciones" className="text-2xl font-medium">Secciones</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...secciones.slice(1), { ruta: "/test-logo/", titulo: "¿Está bien usado el logo?", corto: "", descripcion: "Pon a prueba tu ojo con 11 casos reales." }].map((s) => (
            <li key={s.ruta}>
              <Link href={s.ruta} className="group flex h-full items-start justify-between gap-3 rounded-2xl p-5 ring-1 ring-gris-435/60 transition hover:ring-2 hover:ring-rojo">
                <span>
                  <span className="block text-lg font-medium text-gris-438">{s.titulo}</span>
                  <span className="mt-1 block text-sm text-gris-437">{s.descripcion}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-rojo transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <PanelInstalar />
        <a href={APP_EQUIPO} className="flex items-start justify-between gap-3 rounded-2xl bg-gris-438 p-5 text-white hover:bg-[#4a3a3c]">
          <span>
            <span className="block text-lg font-medium">App de comunicación del equipo</span>
            <span className="mt-1 block text-sm text-white/80">Fichas, coordinación, calendario editorial y Sindi y Cato.</span>
          </span>
          <ArrowUpRight className="size-5 shrink-0" aria-hidden />
        </a>
      </section>
    </div>
  )
}
