export const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "")

/** Ruta de un archivo de /public con el basePath de GitHub Pages. */
export function recurso(camino: string): string {
  return `${BASE}${camino.startsWith("/") ? camino : `/${camino}`}`
}

export const APP_EQUIPO = "https://ttttooonni.github.io/fesmc-canarias-comunicacion/"

export type Seccion = { ruta: string; titulo: string; corto: string; descripcion: string }

export const secciones: Seccion[] = [
  { ruta: "/", titulo: "Inicio", corto: "Inicio", descripcion: "Identidad y guía rápida." },
  { ruta: "/marca/", titulo: "Marca", corto: "Marca", descripcion: "Colores, tipografía, logotipo, fondos y usos." },
  { ruta: "/aplicaciones/", titulo: "Aplicaciones", corto: "Aplicaciones", descripcion: "Papelería, ofimática, digital, redes y actos." },
  { ruta: "/argumentario/", titulo: "Argumentario", corto: "Mensajes", descripcion: "Valores y mensajes para copiar o enviar por WhatsApp." },
  { ruta: "/decalogo/", titulo: "Decálogo", corto: "Decálogo", descripcion: "Los 10 consejos y la lista antes de publicar." },
  { ruta: "/recursos/", titulo: "Recursos", corto: "Recursos", descripcion: "Logos para descargar, enlaces y la app del equipo." },
]

export const rutasExtra = ["/test-logo/", "/buscar/"]

export const MANUAL = "Manual de marca UGT (nov. 2021)"
export const APLICACIONES = "Aplicaciones de marca UGT (nov. 2021)"
export const ARGUMENTARIO = "Argumentario «a la ofensiva» (marzo 2021)"
export const DECALOGO = "Decálogo de comunicación FeSMC-UGT"
