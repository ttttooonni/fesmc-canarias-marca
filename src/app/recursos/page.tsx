import type { Metadata } from "next"
import { ArrowUpRight, Download } from "@/components/iconos"
import { PanelInstalar } from "@/components/instalar"
import { CabeceraSeccion, TituloBloque } from "@/components/titulo"
import { APP_EQUIPO, recurso } from "@/lib/rutas"

export const metadata: Metadata = { title: "Recursos" }

const descargas = [
  { titulo: "Logo FeSMC Canarias · fondo transparente", archivo: "/logos/logo-fesmc-canarias-transparente.png", formato: "PNG", vista: "/logos/logo-fesmc-canarias-transparente.webp", fondo: "tablero", uso: "Para fondos blancos o claros." },
  { titulo: "Logo FeSMC Canarias · fondo blanco", archivo: "/logos/logo-fesmc-canarias-blanco.png", formato: "PNG", vista: "/logos/logo-fesmc-canarias-web.webp", fondo: "bg-white", uso: "Documentos e impresos sobre blanco." },
  { titulo: "Logo FeSMC Canarias · web ligera", archivo: "/logos/logo-fesmc-canarias-web.webp", formato: "WebP", vista: "/logos/logo-fesmc-canarias-web.webp", fondo: "bg-white", uso: "Webs y correos (poco peso)." },
  { titulo: "Logo FeSMC Canarias · fondo cian", archivo: "/logos/logo-fesmc-canarias-cian.png", formato: "PNG", vista: "/logos/logo-fesmc-canarias-cian.webp", fondo: "bg-cian", uso: "Versión oficial sobre cian #009FDF." },
  { titulo: "Símbolo UGT · policromático", archivo: "/logos/simbolo-ugt.png", formato: "PNG 1024 px", vista: "/logos/simbolo-ugt-256.webp", fondo: "tablero", uso: "Iconos y avatares digitales." },
]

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
        Logos listos para usar, enlaces útiles y la app del equipo. Para versiones negativas, vectoriales o plantillas, pregunta a la Oficina de la Marca.
      </CabeceraSeccion>
      <div className="grid gap-14">
        <section aria-labelledby="logos">
          <TituloBloque id="logos" titulo="Logos" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {descargas.map((d) => (
              <li key={d.archivo} className="flex flex-col overflow-hidden rounded-2xl ring-1 ring-gris-435/60">
                <div className={`grid aspect-[16/7] place-items-center p-5 ${d.fondo}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={recurso(d.vista)} alt="" className="max-h-full max-w-full object-contain" loading="lazy" />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <h3 className="font-medium">{d.titulo}</h3>
                  <p className="text-sm text-gris-437">{d.uso}</p>
                  <a href={recurso(d.archivo)} download className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-rojo px-4 text-sm font-medium text-white hover:bg-rojo-oscuro">
                    <Download className="size-4" aria-hidden /> Descargar {d.formato}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl border-l-4 border-rojo bg-papel p-3 text-sm">
            El archivo original del logo FeSMC Canarias usa un rojo algo más vivo (#FF0D33) que el oficial (#E4002B). Para impresos importantes, pide el archivo vectorial oficial a la Oficina de la Marca.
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
