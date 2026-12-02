import type { Metadata } from "next"
import { ListaPrevia } from "@/components/lista-previa"
import { CabeceraSeccion, TituloBloque } from "@/components/titulo"
import { decalogo, introDecalogo, redesFesmc } from "@/lib/decalogo"

export const metadata: Metadata = { title: "Decálogo" }

export default function Decalogo() {
  return (
    <>
      <CabeceraSeccion antetitulo="Decálogo de comunicación FeSMC-UGT" titulo="Decálogo">
        {introDecalogo}
      </CabeceraSeccion>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="puntos">
          <h2 id="puntos" className="sr-only">Los 10 puntos</h2>
          <ol className="grid gap-3">
            {decalogo.map((p) => (
              <li key={p.n} id={`punto-${p.n}`} className="relative scroll-mt-24 overflow-hidden rounded-2xl bg-white p-5 ring-1 ring-gris-435/60">
                <span className="pointer-events-none absolute -top-3 right-2 text-8xl font-bold text-rojo-suave select-none" aria-hidden>{p.n}</span>
                <div className="relative">
                  <h3 className="text-lg font-medium text-rojo">
                    <span className="sr-only">Punto {p.n}: </span>
                    {p.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed">{p.idea}</p>
                  {p.ejemplo ? <p className="mt-2 rounded-lg bg-papel p-3 text-sm text-gris-437 italic">{p.ejemplo}</p> : null}
                  <p className="mt-2 text-xs text-gris-437">Decálogo · pág. {p.pagina}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm">
            Cuentas oficiales: {redesFesmc.map((r) => `${r.usuario} (${r.red})`).join(" · ")}
          </p>
        </section>
        <section aria-labelledby="lista" className="lg:sticky lg:top-20 lg:self-start">
          <TituloBloque id="lista" titulo="Antes de publicar">
            Repasa esta lista con cada pieza. Sale del decálogo y del manual de marca.
          </TituloBloque>
          <ListaPrevia />
        </section>
      </div>
    </>
  )
}
