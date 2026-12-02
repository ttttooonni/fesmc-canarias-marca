import type { Metadata } from "next"
import { Fuente } from "@/components/fuente"
import { Mensajes } from "@/components/mensajes"
import { CabeceraSeccion, TituloBloque } from "@/components/titulo"
import { ugtEs } from "@/lib/argumentario"

export const metadata: Metadata = { title: "Argumentario" }

const ejes = [
  { verbo: "ampliar", detalle: "gamas cromáticas sin perder nuestro color representativo", meta: "visibles" },
  { verbo: "convertir", detalle: "el símbolo y el logotipo en una única composición, que transmite fortaleza", meta: "claros" },
  { verbo: "adaptar", detalle: "con degradados: más digital, más actual", meta: "entendibles" },
]

export default function Argumentario() {
  return (
    <>
      <CabeceraSeccion antetitulo="Argumentario · marzo 2021" titulo="Argumentario">
        <span className="font-medium text-rojo">#aLaOfensiva</span>. Los valores de UGT y los mensajes clave de la identidad, listos para copiar o enviar por WhatsApp.
      </CabeceraSeccion>

      <section aria-labelledby="valores" className="mb-14">
        <TituloBloque id="valores" titulo="UGT es…" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ugtEs.map((v) => (
            <li key={v.texto} className="flex items-center gap-4 rounded-2xl bg-papel p-4">
              <span className="size-6 shrink-0 rounded-full" style={{ background: v.color }} aria-hidden />
              <span className="text-lg font-light">{v.texto}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <Fuente documento="Argumentario" pagina={2} />
        </div>
      </section>

      <section aria-labelledby="revitalizamos" className="mb-14">
        <TituloBloque id="revitalizamos" titulo="Nos revitalizamos ante el progreso">
          Tres verbos para ser más visibles, más claros y más entendibles.
        </TituloBloque>
        <ol className="grid gap-3 md:grid-cols-3">
          {ejes.map((e) => (
            <li key={e.verbo} className="rounded-2xl border-l-4 border-rojo bg-white p-5 ring-1 ring-gris-435/60">
              <p className="text-3xl font-light text-rojo">{e.verbo}</p>
              <p className="mt-2 text-sm text-gris-437">{e.detalle}</p>
              <p className="mt-3 text-sm">para ser más <strong className="font-medium">{e.meta}</strong></p>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-sm text-gris-437">
          «Las manos se digitalizan y protagonizan la esfera siendo a la vez más humanas; nuestra denominación adquiere un lugar propio y destacado; somos más visibles».
        </p>
        <div className="mt-2">
          <Fuente documento="Argumentario" pagina={9} />
        </div>
      </section>

      <section aria-labelledby="mensajes">
        <TituloBloque id="mensajes" titulo="Mensajes para compartir">
          Tarjetas basadas en el argumentario, el vídeo de marca y el decálogo. Revisa siempre el contexto antes de publicar.
        </TituloBloque>
        <Mensajes />
      </section>
    </>
  )
}
