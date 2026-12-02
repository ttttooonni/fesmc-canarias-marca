import { aplicaciones } from "./aplicaciones"
import { mensajes, ugtEs } from "./argumentario"
import { todosLosColores } from "./colores"
import { decalogo, listaPrePublicacion } from "./decalogo"
import { causasMensuales, construccion, convivenciaCcoo, fondos, guiaRapida, reglasFederacion, submarcas, tipografias, usosIncorrectos, versiones } from "./marca"
import { logosOficiales } from "./logos"
import { normalizar } from "./texto"

export type Entrada = { id: string; titulo: string; texto: string; ruta: string; seccion: string }

export function construirIndice(): Entrada[] {
  const e: Entrada[] = []
  todosLosColores.forEach((c) =>
    e.push({ id: `color-${c.id}`, titulo: `${c.nombre} · ${c.pantone}`, texto: [c.hex && `#${c.hex}`, c.rgb && `RGB ${c.rgb}`, c.cmyk, c.uso].filter(Boolean).join(" · "), ruta: "/marca/#colores", seccion: "Marca" }),
  )
  tipografias.forEach((t) => e.push({ id: `tipo-${t.nombre}`, titulo: `Tipografía ${t.nombre}`, texto: `${t.uso} ${t.licencia}`, ruta: "/marca/#tipografia", seccion: "Marca" }))
  ;[...guiaRapida, ...construccion].forEach((r, i) => e.push({ id: `regla-${i}`, titulo: r.titulo, texto: r.texto, ruta: "/marca/#logotipo", seccion: "Marca" }))
  versiones.forEach((v, i) => e.push({ id: `version-${i}`, titulo: `Versión ${v.nombre}`, texto: v.uso, ruta: "/marca/#logotipo", seccion: "Marca" }))
  e.push({ id: "area", titulo: "Área de protección y tamaño mínimo", texto: "2/3 de x alrededor. 18 mm policromática, 15 mm monocromática. Reducción máxima.", ruta: "/marca/#area", seccion: "Marca" })
  fondos.forEach((f, i) => e.push({ id: `fondo-${i}`, titulo: f.titulo, texto: f.texto, ruta: "/marca/#fondos", seccion: "Marca" }))
  usosIncorrectos.forEach((u, i) => e.push({ id: `incorrecto-${i}`, titulo: u.texto, texto: "Uso incorrecto de la marca", ruta: "/marca/#usos", seccion: "Marca" }))
  reglasFederacion.forEach((r, i) => e.push({ id: `fed-${i}`, titulo: r.titulo, texto: r.texto, ruta: "/marca/#federaciones", seccion: "Marca" }))
  convivenciaCcoo.forEach((c, i) => e.push({ id: `ccoo-${i}`, titulo: `Convivencia con CCOO: ${c.opcion}`, texto: c.texto, ruta: "/marca/#ccoo", seccion: "Marca" }))
  submarcas.forEach((s) => e.push({ id: `sub-${s.nombre}`, titulo: `Submarca ${s.nombre}`, texto: s.texto, ruta: "/marca/#submarcas", seccion: "Marca" }))
  causasMensuales.forEach((c) => e.push({ id: `causa-${c.mes}`, titulo: `${c.mes}: ${c.causa}`, texto: "Causa temática mensual", ruta: "/marca/#causas", seccion: "Marca" }))
  aplicaciones.forEach((a) => e.push({ id: `app-${a.id}`, titulo: a.titulo, texto: `${a.categoria}. ${a.resumen} ${a.claves.join(". ")}`, ruta: `/aplicaciones/#app-${a.id}`, seccion: "Aplicaciones" }))
  ugtEs.forEach((v, i) => e.push({ id: `valor-${i}`, titulo: `UGT es ${v.texto}`, texto: "Valores del argumentario", ruta: "/argumentario/#valores", seccion: "Argumentario" }))
  mensajes.forEach((m) => e.push({ id: `msg-${m.id}`, titulo: m.texto, texto: `${m.tema}. ${m.hashtags.map((h) => `#${h}`).join(" ")} ${m.fuente}`, ruta: `/argumentario/#m-${m.id}`, seccion: "Argumentario" }))
  decalogo.forEach((p) => e.push({ id: `punto-${p.n}`, titulo: `${p.n}. ${p.titulo}`, texto: `${p.idea} ${p.ejemplo || ""}`, ruta: `/decalogo/#punto-${p.n}`, seccion: "Decálogo" }))
  listaPrePublicacion.forEach((i) => e.push({ id: `lista-${i.id}`, titulo: i.texto, texto: `Lista antes de publicar · ${i.origen}`, ruta: "/decalogo/#lista", seccion: "Decálogo" }))
  logosOficiales.forEach((l) => e.push({ id: `logo-${l.id}`, titulo: `Logo ${l.nombre}`, texto: `${l.grupo}. ${l.uso} Descargar PNG.`, ruta: `/recursos/#logo-${l.id}`, seccion: "Recursos" }))
  e.push({ id: "logos", titulo: "Descargar logos oficiales", texto: "PNG WebP transparente negativo volumen plano FeSMC Canarias Tenerife símbolo iconos", ruta: "/recursos/#logos", seccion: "Recursos" })
  e.push({ id: "app-equipo", titulo: "App del equipo de comunicación", texto: "Fichas, coordinación, calendario editorial, Sindi y Cato", ruta: "/recursos/#enlaces", seccion: "Recursos" })
  e.push({ id: "test", titulo: "¿Está bien usado el logo?", texto: "Test de uso de la marca", ruta: "/test-logo/", seccion: "Test" })
  return e
}

export function buscar(consulta: string, indice: Entrada[] = construirIndice(), limite = 40): Entrada[] {
  const terminos = normalizar(consulta).split(" ").filter((t) => t.length > 1 || /\d/.test(t))
  if (!terminos.length) return []
  const puntuadas = indice
    .map((entrada) => {
      const titulo = normalizar(entrada.titulo)
      const texto = normalizar(entrada.texto)
      let puntos = 0
      for (const t of terminos) {
        if (titulo.includes(t)) puntos += 3
        else if (texto.includes(t)) puntos += 1
        else return { entrada, puntos: 0 }
      }
      return { entrada, puntos }
    })
    .filter((p) => p.puntos > 0)
  puntuadas.sort((a, b) => b.puntos - a.puntos)
  return puntuadas.slice(0, limite).map((p) => p.entrada)
}
