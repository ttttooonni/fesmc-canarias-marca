import type { Metadata } from "next"
import { GaleriaLogos } from "@/components/galeria-logos"
import { ArrowUpRight } from "@/components/iconos"
import { PanelInstalar } from "@/components/instalar"
import { CabeceraSeccion, TituloBloque } from "@/components/titulo"
import { notaRojo } from "@/lib/logos"
import { APP_EQUIPO } from "@/lib/rutas"

export const metadata: Metadata = { title: "Recursos" }

const enlaces = [
  { titulo: "App de comunicación del equipo", detalle: "Fichas, coordinación, calendario editorial y Sindi y Cato.", url: APP_EQUIPO },
  { titulo: "UGT", detalle: "Web confederal.", url: "https://www.ugt.es/" },
  { titulo: "FeSMC-UGT", detalle: "Web de la Federación de Servicios, Movilidad y Consumo.", url: "https://www.fesmcugt.org/" },
  { titulo: "Roboto en Google Fonts", detalle: "Tipografía oficial gratuita.", url: "https://fonts.google.com/specimen/Roboto" },
]

export default function Recursos() {
  return (
    <>
      <CabeceraSeccion antetitulo="Descargas y enlaces" titulo="Recursos">
        Logos listos para usar, enlaces útiles y la app del equipo. Para vectoriales, plantillas o versiones que no estén aquí, pregunta a la Oficina de la Marca.
      </CabeceraSeccion>
      <div className="grid gap-14">
        <section aria-labelledby="logos">
          <TituloBloque id="logos" titulo="Logos oficiales">
            Archivos oficiales recortados y listos para web. Usa la versión con volumen en digital y la plana solo para impresión a una tinta.
          </TituloBloque>
          <GaleriaLogos />
          <p className="mt-6 rounded-xl border-l-4 border-rojo bg-papel p-3 text-sm">{notaRojo}</p>
          <p className="mt-3 rounded-xl bg-papel p-3 text-sm">
            Entre los archivos recibidos no hay versión negativa de FeSMC Canarias ni de FeSMC Canarias Tenerife. Sobre rojo o fondos oscuros, usa la negativa de UGT o la de FeSMC federal, o pide la negativa territorial a la Oficina de la Marca.
          </p>
        </section>

        <section aria-labelledby="enlaces">
          <TituloBloque id="enlaces" titulo="Enlaces" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {enlaces.map((e) => (
              <li key={e.url}>
                <a href={e.url} rel="noopener" className="flex h-full items-start justify-between gap-3 rounded-2xl p-5 ring-1 ring-gris-435/60 hover:ring-2 hover:ring-rojo">
                  <span>
                    <span className="block font-medium">{e.titulo}</span>
                    <span className="block text-sm text-gris-437">{e.detalle}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-rojo" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <PanelInstalar />

        <section aria-labelledby="acerca" className="rounded-2xl bg-papel p-5 text-sm leading-relaxed">
          <h2 id="acerca" className="text-lg font-medium">Acerca de esta guía</h2>
          <p className="mt-2">
            Guía de consulta interna del equipo de comunicación de UGT FeSMC Canarias. Resume el <strong className="font-medium">Manual de marca</strong> y las <strong className="font-medium">Aplicaciones de marca</strong> de UGT (nov. 2021), el argumentario «a la ofensiva» (marzo 2021), el <strong className="font-medium">Decálogo de comunicación</strong> de FeSMC-UGT y el vídeo «Somos UGT». Las imágenes de páginas son extractos de referencia; los documentos completos no se publican aquí.
          </p>
          <p className="mt-2">
            <strong className="font-medium">Marcas, logotipos, textos e imágenes pertenecen a la Unión General de Trabajadoras y Trabajadores (UGT).</strong> En caso de duda manda el manual oficial y la Oficina de la Marca.
          </p>
          <p className="mt-2">Funciona sin servidor ni cuentas: no recoge datos. La lista «Antes de publicar» se guarda solo en tu dispositivo.</p>
        </section>
      </div>
    </>
  )
}
