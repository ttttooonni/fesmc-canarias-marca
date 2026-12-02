import type { Metadata } from "next"
import { BotonCopiar } from "@/components/copiar"
import { EscenaLogo } from "@/components/escena"
import { Fuente } from "@/components/fuente"
import { CheckCircle2, XCircle } from "@/components/iconos"
import { LogoFesmc, LogoOficialImg, SimboloUgt } from "@/components/logo"
import { logosOficiales } from "@/lib/logos"
import { TarjetaColor } from "@/components/tarjeta-color"
import { CabeceraSeccion, TituloBloque } from "@/components/titulo"
import { colorPrincipal, coloresSecundarios, coloresTematicos } from "@/lib/colores"
import { anchoMinimoLogoMm, causasMensuales, construccion, convivenciaCcoo, fondos, mmAPx, nivelesFederacion, reglasFederacion, submarcas, tamanoMinimo, tipografias, usosIncorrectos, versiones } from "@/lib/marca"

export const metadata: Metadata = { title: "Marca" }

const indice = [
  ["colores", "Colores"],
  ["tipografia", "Tipografía"],
  ["logotipo", "Logotipo"],
  ["area", "Área y tamaño"],
  ["fondos", "Fondos"],
  ["usos", "Usos correctos e incorrectos"],
  ["federaciones", "Federaciones y territorios"],
  ["ccoo", "Convivencia con CCOO"],
  ["submarcas", "Submarcas"],
  ["causas", "Causas mensuales"],
] as const

const demosVivas: Record<string, "deformado" | "estirado" | "recoloreado" | "mancheta" | undefined> = { ancho: "deformado", alto: "estirado", colores: "recoloreado", mancheta: "mancheta" }
const paginasConExtracto = [48, 52, 71, 75, 81, 82, 85]

export default function Marca() {
  const minLogo = anchoMinimoLogoMm()
  return (
    <>
      <CabeceraSeccion antetitulo="Manual de marca UGT" titulo="Marca">
        Colores, tipografía, logotipo y reglas de uso tal como las fija el manual oficial, aplicadas a FeSMC Canarias. Cada bloque indica la página del manual.
      </CabeceraSeccion>

      <nav aria-label="En esta página" className="sticky top-16 z-20 -mx-4 mb-10 overflow-x-auto border-b border-gris-435/40 bg-white/95 px-4 py-2 backdrop-blur">
        <ul className="flex w-max gap-2">
          {indice.map(([id, t]) => (
            <li key={id}>
              <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full bg-papel px-4 text-sm font-medium whitespace-nowrap hover:bg-rojo-suave">
                {t}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid gap-16">
        <section aria-labelledby="colores">
          <TituloBloque id="colores" titulo="Colores corporativos">
            Toca un valor para copiarlo. El rojo Pantone 185 C es el color básico de identidad; los grises son secundarios.
          </TituloBloque>
          <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <TarjetaColor color={colorPrincipal} grande />
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {coloresSecundarios.map((c) => (
                <TarjetaColor key={c.id} color={c} />
              ))}
            </div>
          </div>
          <div className="mt-3">
            <Fuente pagina={6} apartado="1.02" imagen="/paginas/manual-06.webp" />
          </div>
          <h3 className="mt-10 text-xl font-medium">Colores temáticos</h3>
          <p className="mt-1 max-w-3xl text-sm text-gris-437">Para las submarcas (LGTBI, Mujer trabajadora, Medio Ambiente) y las causas mensuales. No sustituyen al rojo en la marca principal.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coloresTematicos.map((c) => (
              <TarjetaColor key={c.id} color={c} />
            ))}
          </div>
          <div className="mt-3">
            <Fuente pagina={43} apartado="3.02" imagen="/paginas/manual-43.webp" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-papel p-4 text-sm">
            <span>Variables CSS para la web:</span>
            <BotonCopiar
              etiqueta="Copiar paleta CSS"
              variante="chip"
              texto={[":root {", "  --ugt-rojo-185: #E4002B;", "  --ugt-gris-438: #584446;", "  --ugt-gris-437: #7B6469;", "  --ugt-gris-435: #C1B2B6;", "}"].join("\n")}
            />
          </div>
        </section>

        <section aria-labelledby="tipografia">
          <TituloBloque id="tipografia" titulo="Tipografía">
            Panton es la tipografía de la marca, pero es comercial. Roboto es la tipografía oficial gratuita para la comunicación y la que usa esta guía.
          </TituloBloque>
          <div className="grid gap-4 lg:grid-cols-3">
            {tipografias.map((t) => (
              <article key={t.nombre} className="flex flex-col rounded-2xl p-5 ring-1 ring-gris-435/60">
                <p className="text-6xl font-light text-rojo" style={t.nombre === "Arial" ? { fontFamily: "Arial, Helvetica, sans-serif" } : undefined} aria-hidden>
                  {t.nombre === "Panton" ? <span className="font-bold">UGT</span> : "ABab"}
                </p>
                <h3 className="mt-3 text-xl font-medium">{t.nombre}</h3>
                <p className="text-xs text-gris-437">{t.pesos}</p>
                <p className="mt-2 text-sm leading-relaxed">{t.uso}</p>
                <p className="mt-2 text-sm text-gris-437">{t.licencia}</p>
                {t.enlace ? (
                  <a href={t.enlace} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-rojo underline underline-offset-4" rel="noopener">
                    {t.nombre === "Roboto" ? "Descargar Roboto gratis" : "Ver la familia Panton (Linotype)"}
                  </a>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-2 text-xs text-gris-437">La muestra de Panton se ve con Roboto Bold, porque Panton no puede incluirse en una web gratuita.</p>
          <div className="mt-6 grid gap-2 rounded-2xl bg-papel p-5">
            <p className="text-sm text-gris-437">Roboto en esta guía</p>
            <p className="text-2xl font-light sm:text-3xl">Roboto Light · comprometidos con el progreso social</p>
            <p className="text-xl sm:text-2xl">Roboto Regular · las personas trabajadoras</p>
            <p className="text-xl font-medium sm:text-2xl">Roboto Medium · FeSMC Canarias</p>
            <p className="text-xl font-bold sm:text-2xl">Roboto Bold · Servicios, Movilidad y Consumo</p>
          </div>
          <p className="mt-3 rounded-xl border-l-4 border-rojo bg-white p-3 text-sm">
            El logotipo UGT usa Panton ExtraBold y los nombres de federación, Panton Bold. Nunca recompongas el logotipo con otra tipografía: usa siempre los archivos oficiales.
          </p>
          <div className="mt-3">
            <Fuente pagina={19} apartado="1.15" imagen="/paginas/manual-19.webp" />
          </div>
        </section>

        <section aria-labelledby="logotipo">
          <TituloBloque id="logotipo" titulo="Logotipo y símbolo">
            La marca es la unión del logotipo UGT y el símbolo de las manos, con proporciones fijas.
          </TituloBloque>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="grid content-start gap-4">
              <div className="grid grid-cols-2 gap-3">
                <figure className="grid place-items-center gap-2 rounded-2xl bg-white p-5 ring-1 ring-gris-435/60">
                  <SimboloUgt className="size-28" alt="Símbolo UGT policromático" />
                  <figcaption className="text-center text-xs text-gris-437">Con volumen (policromático)</figcaption>
                </figure>
                <figure className="grid place-items-center gap-2 rounded-2xl bg-white p-5 ring-1 ring-gris-435/60">
                  <SimboloUgt mono className="size-28" alt="Símbolo UGT monocromático" />
                  <figcaption className="text-center text-xs text-gris-437">Plano (monocromático, solo una tinta)</figcaption>
                </figure>
              </div>
              <p className="text-xs text-gris-437">Recortados de los archivos oficiales n.º 12 y 04 · Manual 1.05 · pág. 9</p>
              <h3 className="mt-2 text-lg font-medium">Versiones de color</h3>
              <ul className="grid gap-2">
                {versiones.map((v) => {
                  const l = logosOficiales.find((x) => x.id === v.logo)
                  const fondo = v.logo === "ugt-neg-volumen" ? "bg-rojo" : v.logo === "ugt-perfil" ? "bg-gris-438" : "bg-white"
                  return (
                    <li key={v.nombre} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 rounded-xl bg-papel p-3 text-sm">
                      <span className={`grid h-14 place-items-center rounded-lg p-2 ${fondo}`}>{l ? <LogoOficialImg archivo={l.archivo} alt={l.nombre} className="max-h-full max-w-full" /> : null}</span>
                      <span>
                        <strong className="font-medium">{v.nombre}.</strong> {v.uso}
                      </span>
                    </li>
                  )
                })}
              </ul>
              <Fuente pagina={11} apartado="1.07" imagen="/paginas/manual-11.webp" />
              <a href="../recursos/#logos" className="inline-flex min-h-11 items-center text-sm font-medium text-rojo underline underline-offset-4">Descargar todas las versiones oficiales</a>
            </div>
            <ul className="grid content-start gap-3 sm:grid-cols-2">
              {construccion.map((r) => (
                <li key={r.titulo} className="rounded-2xl p-4 ring-1 ring-gris-435/60">
                  <h3 className="font-medium">{r.titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gris-437">{r.texto}</p>
                  {r.pagina === 12 ? <Fuente pagina={13} apartado="1.09" imagen="/paginas/manual-13.webp" /> : <p className="mt-2 text-xs text-gris-437">Manual {r.apartado} · pág. {r.pagina}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="area">
          <TituloBloque id="area" titulo="Área de protección y tamaño mínimo">
            Alrededor de la marca, un margen libre de 2/3 de x (x = altura de la letra T). Nada de textos, bordes ni imágenes dentro.
          </TituloBloque>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <figure className="rounded-2xl bg-papel p-4 sm:p-6">
              <div className="relative mx-auto w-full max-w-xl bg-white" style={{ padding: "7%" }}>
                <div className="pointer-events-none absolute inset-0 border-2 border-dashed border-rojo" aria-hidden />
                <span className="absolute top-0.5 left-1/2 -translate-x-1/2 text-[10px] font-medium text-rojo" aria-hidden>2/3 x</span>
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[10px] font-medium text-rojo" aria-hidden>2/3 x</span>
                <span className="absolute top-1/2 left-0.5 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-rojo" aria-hidden>2/3 x</span>
                <span className="absolute top-1/2 right-0.5 -translate-y-1/2 rotate-90 text-[10px] font-medium text-rojo" aria-hidden>2/3 x</span>
                <LogoFesmc className="w-full" alt="Logo FeSMC Canarias con su área de protección marcada" />
              </div>
              <figcaption className="mt-3 text-center text-xs text-gris-437">Área de protección aplicada al logo de FeSMC Canarias (esquema orientativo).</figcaption>
            </figure>
            <div className="grid content-start gap-3">
              <div className="rounded-2xl p-4 ring-1 ring-gris-435/60">
                <p className="text-sm text-gris-437">Marca UGT policromática</p>
                <p className="text-3xl font-light">
                  {tamanoMinimo.ugtPolicromaticaMm} mm <span className="text-base text-gris-437">≈ {mmAPx(tamanoMinimo.ugtPolicromaticaMm)} px</span>
                </p>
              </div>
              <div className="rounded-2xl p-4 ring-1 ring-gris-435/60">
                <p className="text-sm text-gris-437">Marca UGT monocromática</p>
                <p className="text-3xl font-light">
                  {tamanoMinimo.ugtMonocromaticaMm} mm <span className="text-base text-gris-437">≈ {mmAPx(tamanoMinimo.ugtMonocromaticaMm)} px</span>
                </p>
              </div>
              <div className="rounded-2xl bg-rojo-suave p-4">
                <p className="text-sm">Logo completo FeSMC Canarias (cálculo de esta guía)</p>
                <p className="text-3xl font-light">
                  ≈ {minLogo.toString().replace(".", ",")} mm <span className="text-base">≈ {mmAPx(minLogo)} px</span>
                </p>
                <p className="mt-1 text-xs">Para que la parte UGT + símbolo no baje de 18 mm (ocupa el 57,8 % del ancho). Píxeles a 96 ppp.</p>
              </div>
              <Fuente pagina={20} apartado="1.16" imagen="/paginas/manual-20.webp" />
            </div>
          </div>
        </section>

        <section aria-labelledby="fondos">
          <TituloBloque id="fondos" titulo="Fondos">
            El logo a color va sobre blanco o fondos claros. Sobre rojo, gris oscuro o fotos oscuras se usa la versión negativa oficial.
          </TituloBloque>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <figure className="grid gap-2">
              <EscenaLogo escena="correcto-blanco" etiqueta="Logo a color sobre blanco" />
              <figcaption className="flex items-center gap-1.5 text-sm"><CheckCircle2 className="size-4 shrink-0 text-[#319B42]" aria-hidden /> Sobre blanco</figcaption>
            </figure>
            <figure className="grid gap-2">
              <EscenaLogo escena="correcto-cian" etiqueta="Logo oficial sobre cian" />
              <figcaption className="flex items-center gap-1.5 text-sm"><CheckCircle2 className="size-4 shrink-0 text-[#319B42]" aria-hidden /> Versión oficial sobre cian #009FDF</figcaption>
            </figure>
            <figure className="grid gap-2">
              <EscenaLogo escena="sobre-rojo" etiqueta="Logo a color sobre rojo" />
              <figcaption className="flex items-center gap-1.5 text-sm"><XCircle className="size-4 shrink-0 text-rojo" aria-hidden /> A color sobre rojo: usa una negativa oficial</figcaption>
            </figure>
            <figure className="grid gap-2">
              <EscenaLogo escena="foto-ruidosa" etiqueta="Logo a color sobre foto oscura y cargada" />
              <figcaption className="flex items-center gap-1.5 text-sm"><XCircle className="size-4 shrink-0 text-rojo" aria-hidden /> Foto oscura y cargada</figcaption>
            </figure>
          </div>
          <ul className="mt-6 grid gap-3 lg:grid-cols-3">
            {fondos.map((f) => (
              <li key={f.titulo} className="grid content-start gap-2 rounded-2xl p-4 ring-1 ring-gris-435/60">
                <h3 className="font-medium">{f.titulo}</h3>
                <p className="text-sm leading-relaxed text-gris-437">{f.texto}</p>
                <Fuente pagina={f.pagina} apartado={f.apartado} imagen={`/paginas/manual-${f.pagina}.webp`} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="usos">
          <TituloBloque id="usos" titulo="Usos correctos e incorrectos">
            Cualquier cambio en la marca hace que pierda representatividad. Estos son los errores que señala el manual.
          </TituloBloque>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {usosIncorrectos.map((u) => {
              const demo = demosVivas[u.demo]
              return (
                <figure key={u.demo} className="grid content-start gap-2 rounded-2xl p-3 ring-1 ring-gris-435/60">
                  {demo ? (
                    <EscenaLogo escena={demo} etiqueta={`Ejemplo incorrecto: ${u.texto}`} />
                  ) : (
                    <div className="grid aspect-[16/9] place-items-center rounded-2xl bg-papel p-3 text-center text-xs text-gris-437">Ejemplo en la página 21 del manual</div>
                  )}
                  <figcaption className="flex items-start gap-1.5 text-sm">
                    <XCircle className="mt-0.5 size-4 shrink-0 text-rojo" aria-hidden /> {u.texto}
                  </figcaption>
                </figure>
              )
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <Fuente pagina={21} apartado="1.17" imagen="/paginas/manual-21.webp" />
            <Fuente pagina={24} apartado="1.20 Guía rápida" imagen="/paginas/manual-24.webp" />
          </div>
        </section>

        <section aria-labelledby="federaciones">
          <TituloBloque id="federaciones" titulo="Federaciones y Uniones Territoriales">
            Cómo encaja la marca de FeSMC Canarias en el sistema de marcas de UGT.
          </TituloBloque>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <div className="grid min-w-0 content-start gap-4">
              <ul className="grid gap-2 rounded-2xl bg-papel p-4" aria-label="Marcas oficiales de FeSMC por nivel">
                {[
                  ["fesmc-federal-positivo", "Nivel 1 · FeSMC federal"],
                  ["fesmc-federal-descriptor-positivo", "Nivel 2 · con descriptor"],
                  ["ugt-fesmc-bandera-canarias", "Con bandera de Canarias (5.12)"],
                  ["fesmc-canarias", "FeSMC Canarias"],
                  ["fesmc-canarias-tenerife", "Nivel insular · Tenerife"],
                ].map(([archivo, texto]) => (
                  <li key={archivo} className="grid grid-cols-[1fr_8.5rem] items-center gap-3 rounded-xl bg-white p-3 sm:grid-cols-[1fr_11rem]">
                    <LogoOficialImg archivo={archivo} alt={texto} className="max-h-12 w-full object-contain object-left" />
                    <span className="text-xs text-gris-437">{texto}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-papel p-5">
                <LogoFesmc className="w-full" alt="Logo UGT FeSMC Canarias" />
                <p className="mt-4 text-sm leading-relaxed">
                  <strong className="font-medium">UGT FeSMC Canarias</strong> sigue el esquema de <strong className="font-medium">federación con denominación territorial</strong> (manual 5.12): marca UGT + bandera simplificada de Canarias + nombre de la federación. La línea «Canarias» (y la isla en el nivel insular) va en Roboto, como los niveles editables. No hay versión negativa de FeSMC Canarias entre los archivos oficiales.
                </p>
              </div>
              <div className="overflow-x-auto rounded-2xl ring-1 ring-gris-435/60">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <caption className="sr-only">Niveles de marca de Federaciones y Uniones Estatales</caption>
                  <thead className="bg-papel text-xs text-gris-437">
                    <tr>
                      <th scope="col" className="p-3 font-medium">Nivel</th>
                      <th scope="col" className="p-3 font-medium">Composición</th>
                      <th scope="col" className="p-3 font-medium">Tipo</th>
                      <th scope="col" className="p-3 font-medium">Tipografía</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nivelesFederacion.map((n) => (
                      <tr key={n.nivel} className="border-t border-gris-435/40">
                        <td className={`p-3 font-light whitespace-nowrap text-rojo ${typeof n.nivel === "string" ? "text-sm" : "text-xl"}`}>{n.nivel}</td>
                        <td className="p-3">
                          {n.nombre}
                          <span className="block text-xs text-gris-437">{n.ejemplo}</span>
                        </td>
                        <td className="p-3">{n.tipo}</td>
                        <td className="p-3">{n.tipografia}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Fuente pagina={71} apartado="5.01" imagen="/paginas/manual-71.webp" />
            </div>
            <ul className="grid content-start gap-3">
              {reglasFederacion.map((r) => (
                <li key={r.titulo} className="grid gap-1 rounded-2xl p-4 ring-1 ring-gris-435/60">
                  <h3 className="font-medium">{r.titulo}</h3>
                  <p className="text-sm leading-relaxed text-gris-437">{r.texto}</p>
                  <Fuente pagina={r.pagina} apartado={r.apartado} imagen={paginasConExtracto.includes(r.pagina) ? `/paginas/manual-${r.pagina}.webp` : undefined} />
                </li>
              ))}
              <li className="grid gap-1 rounded-2xl p-4 ring-1 ring-gris-435/60">
                <h3 className="font-medium">UGT Canarias (Unión Territorial)</h3>
                <p className="text-sm leading-relaxed text-gris-437">Marca UGT + bandera canaria, con y sin la palabra «Canarias» (debajo o a la derecha, en Panton Bold), en positivo y negativo.</p>
                <Fuente pagina={52} apartado="4.08" imagen="/paginas/manual-52.webp" />
              </li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="ccoo">
          <TituloBloque id="ccoo" titulo="Convivencia con CCOO">
            Para soportes compartidos con CCOO hay tres opciones. Siempre que sea posible, la opción 1.
          </TituloBloque>
          <ul className="grid gap-3 md:grid-cols-3">
            {convivenciaCcoo.map((c, i) => (
              <li key={c.opcion} className={`rounded-2xl p-4 ${i === 0 ? "bg-rojo text-white" : "ring-1 ring-gris-435/60"}`}>
                <h3 className="font-medium">{c.opcion}</h3>
                <p className={`mt-1 text-sm ${i === 0 ? "text-white" : "text-gris-437"}`}>{c.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <Fuente pagina={87} apartado="6.01" imagen="/paginas/manual-87.webp" />
          </div>
        </section>

        <section aria-labelledby="submarcas">
          <TituloBloque id="submarcas" titulo="Submarcas">
            Versiones oficiales para causas concretas. No se combinan entre sí ni se recolorean.
          </TituloBloque>
          <ul className="grid gap-3 md:grid-cols-3">
            {submarcas.map((s) => (
              <li key={s.nombre} className="overflow-hidden rounded-2xl ring-1 ring-gris-435/60">
                <span
                  className="block h-3"
                  style={{ background: s.color === "arcoiris" ? "linear-gradient(90deg,#E4002B,#FF8200,#FFD100,#319B42,#385E9D,#87189D)" : s.color }}
                  aria-hidden
                />
                <div className="p-4">
                  <h3 className="font-medium">{s.nombre}</h3>
                  <p className="mt-1 text-sm text-gris-437">{s.texto}</p>
                  <p className="mt-2 text-xs text-gris-437">Manual cap. 2 · pág. {s.pagina}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="causas">
          <TituloBloque id="causas" titulo="Causas temáticas mensuales">
            Cada mes UGT defiende uno de sus principios, asociado a un color temático. Úsalas para planificar el calendario de contenidos.
          </TituloBloque>
          <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {causasMensuales.map((c) => (
              <li key={c.mes} className="flex items-baseline gap-3 rounded-xl bg-papel p-3">
                <span className="w-24 shrink-0 text-sm font-medium text-rojo">{c.mes}</span>
                <span className="text-sm">{c.causa}</span>
              </li>
            ))}
          </ol>
          <div className="mt-3">
            <Fuente pagina={42} apartado="3.01" imagen="/paginas/manual-42.webp" />
          </div>
        </section>
      </div>
    </>
  )
}
