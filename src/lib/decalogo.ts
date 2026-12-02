export type Punto = { n: number; titulo: string; idea: string; ejemplo?: string; pagina: number }

export const introDecalogo =
  "Queremos administrar de manera efectiva nuestra comunicación externa. Para hacerlo de la mejor manera posible, la FeSMC-UGT propone tener en cuenta estos consejos."

export const decalogo: Punto[] = [
  {
    n: 1,
    titulo: "Si nos coordinamos, ¡no nos contraprogramamos!",
    idea: "Comparte en los órganos federales y territoriales las acciones de impacto mediático que se vayan a hacer, para que nuestras propias convocatorias no se canibalicen y se priorice lo más urgente. La cobertura depende de los recursos del medio, no de los nuestros.",
    ejemplo: "La coordinación permite que las personas portavoces federales y confederales conozcan la movilización territorial y sectorial.",
    pagina: 2,
  },
  {
    n: 2,
    titulo: "Previsiones: ¡la comunicación que podemos controlar!",
    idea: "Controla y prevé otras comunicaciones de nuestro mismo ámbito de actualidad.",
    ejemplo: "No convoques a los medios durante un pleno del Congreso o del Parlamento autonómico. Si quieres entrar en directo en las noticias, convoca la rueda de prensa en un horario que lo facilite.",
    pagina: 2,
  },
  {
    n: 3,
    titulo: "Tenemos muchos canales de comunicación, ¡usémoslos!",
    idea: "Usa las webs para mostrar la posición oficial y como hemeroteca. La posición oficial no tiene que estar en todos los canales, pero sí, como mínimo, en la web a la que esté adscrita la actividad.",
    ejemplo: "Twitter o Instagram son canales de difusión, no fuentes oficiales: adjunta o consulta siempre la noticia de origen.",
    pagina: 2,
  },
  {
    n: 4,
    titulo: "¡Que el merchandising no se quede en casa! Comunicamos sin necesidad de hablar",
    idea: "La comunicación no verbal es esencial: la marca debe estar presente en todo momento, sin parecer un photocall móvil.",
    ejemplo: "Una pegatina de UGT a la altura de la solapa en las declaraciones a los medios durante una concentración.",
    pagina: 3,
  },
  {
    n: 5,
    titulo: "Cualquier cosa puede quedar grabada",
    idea: "Cuidado antes y después de unas declaraciones: todo se puede estar grabando. Lo que no digas en la entrevista, no lo digas con un micrófono o una cámara cerca. Pregunta siempre para qué medio vas a hablar.",
    ejemplo: "Ten detectados a los generadores de contenido que difunden bulos sobre la organización antes de decidir si atenderlos en una manifestación.",
    pagina: 3,
  },
  {
    n: 6,
    titulo: "No tengas miedo a los silencios, ¡menos es más!",
    idea: "Exposiciones cortas, concisas, contundentes e inclusivas. Nosotros elegimos lo que se traslada. ¡Pónselo fácil a los medios!",
    ejemplo: "Al presentar un estudio, escoge los datos más relevantes y tus propuestas estrella. Si no lo sabes, no inventes: emplázate a buscarlo y responder.",
    pagina: 3,
  },
  {
    n: 7,
    titulo: "Lo que no quieras responder, no lo respondas. Pero responde",
    idea: "No querer declarar sobre algo no significa no atender la llamada del medio.",
    ejemplo: "«Todavía es pronto para valorarlo». «Lo estamos estudiando, queremos ser cuidadosos». «No disponemos de la suficiente información, todavía. Cuando tengamos una posición en firme se lo haremos saber».",
    pagina: 4,
  },
  {
    n: 8,
    titulo: "Que el mensaje sume, no discrimine",
    idea: "La comunicación inclusiva no deja a nadie fuera del mensaje. Revisa comunicados y mensajes en redes antes de darle al botón de enviar.",
    ejemplo: "«Los trabajadores» < «Las personas trabajadoras». Recuerda que lo que digas no es ajeno: HABLA la UGT.",
    pagina: 4,
  },
  {
    n: 9,
    titulo: "No le pierdas la pista a tu colaboración",
    idea: "Haz seguimiento de cada noticia para evaluar su impacto y corregir errores. Las noticias no están grabadas a fuego: si no reflejan lo que dijimos, se puede pedir rectificación o matización.",
    ejemplo: "Pide a quien te entrevistó que te facilite la noticia: crea vínculo con esa persona profesional.",
    pagina: 4,
  },
  {
    n: 10,
    titulo: "Crea tu propia agenda",
    idea: "Ten detectados y actualizados los medios especializados en nuestros sectores y los que facilitan la difusión de nuestras acciones: deben estar en la línea de difusión y convocatoria preferente.",
    ejemplo: "Trabajar la propia agenda da buena capacidad de convocatoria.",
    pagina: 4,
  },
]

export const redesFesmc = [
  { red: "Instagram y X", usuario: "@fesmc_ugt" },
  { red: "Facebook", usuario: "@fesmc.ugt" },
]

export type ItemLista = { id: string; texto: string; origen: string }

export const listaPrePublicacion: ItemLista[] = [
  { id: "coordinado", texto: "Lo he coordinado con los órganos federales y territoriales si tiene impacto mediático.", origen: "Decálogo 1" },
  { id: "calendario", texto: "No coincide con otra convocatoria ni con un pleno o una noticia que nos quite foco.", origen: "Decálogo 2" },
  { id: "web-oficial", texto: "La posición oficial está publicada, como mínimo, en la web de la actividad.", origen: "Decálogo 3" },
  { id: "fuente", texto: "Enlazo o adjunto la noticia de origen (las redes no son fuente oficial).", origen: "Decálogo 3" },
  { id: "datos", texto: "Los datos están verificados: si no lo sé, no lo invento.", origen: "Decálogo 6" },
  { id: "breve", texto: "El mensaje es corto, conciso, contundente e inclusivo.", origen: "Decálogo 6" },
  { id: "inclusivo", texto: "Uso lenguaje inclusivo: «las personas trabajadoras».", origen: "Decálogo 8" },
  { id: "logo-version", texto: "El logo es la versión policromática oficial (nunca la monocromática en digital).", origen: "Manual 1.20" },
  { id: "logo-area", texto: "El logo respeta su área de protección y no baja de su tamaño mínimo.", origen: "Manual 1.16" },
  { id: "logo-intacto", texto: "El logo no está deformado, recoloreado ni recompuesto, y la bandera está presente.", origen: "Manual 1.17 y 5.15" },
  { id: "colores", texto: "Los colores son los corporativos (rojo 185 C y grises 438/437/435 C).", origen: "Manual 1.02" },
  { id: "redes", texto: "Menciono las cuentas oficiales: @fesmc_ugt y @fesmc.ugt.", origen: "Decálogo" },
  { id: "seguimiento", texto: "Tengo previsto hacer seguimiento de la publicación o de la noticia.", origen: "Decálogo 9" },
]

export type EstadoLista = { pieza: string; marcados: string[]; actualizado: string | null }

export const CLAVE_LISTA = "fesmc-marca:lista-prepublicacion:v1"

export const estadoVacio: EstadoLista = { pieza: "", marcados: [], actualizado: null }

/** Lee el estado guardado sin fiarse de lo que haya en localStorage. */
export function leerEstado(crudo: string | null, ids: string[] = listaPrePublicacion.map((i) => i.id)): EstadoLista {
  if (!crudo) return { ...estadoVacio }
  try {
    const datos = JSON.parse(crudo) as Partial<EstadoLista>
    const marcados = Array.isArray(datos.marcados) ? datos.marcados.filter((id): id is string => typeof id === "string" && ids.includes(id)) : []
    return {
      pieza: typeof datos.pieza === "string" ? datos.pieza.slice(0, 140) : "",
      marcados: [...new Set(marcados)],
      actualizado: typeof datos.actualizado === "string" ? datos.actualizado : null,
    }
  } catch {
    return { ...estadoVacio }
  }
}

export function alternar(estado: EstadoLista, id: string, ahora = new Date()): EstadoLista {
  const marcados = estado.marcados.includes(id) ? estado.marcados.filter((m) => m !== id) : [...estado.marcados, id]
  return { ...estado, marcados, actualizado: ahora.toISOString() }
}

export function progreso(estado: EstadoLista, total = listaPrePublicacion.length): { hechos: number; total: number; porcentaje: number; listo: boolean } {
  const hechos = estado.marcados.length
  return { hechos, total, porcentaje: total ? Math.round((hechos / total) * 100) : 0, listo: hechos === total }
}

export function resumenLista(estado: EstadoLista): string {
  const { hechos, total } = progreso(estado)
  const pendientes = listaPrePublicacion.filter((i) => !estado.marcados.includes(i.id))
  const cabecera = `Revisión antes de publicar${estado.pieza ? `: ${estado.pieza}` : ""} (${hechos}/${total})`
  if (!pendientes.length) return `${cabecera}\n✅ Todo revisado según el decálogo y el manual de marca.`
  return `${cabecera}\nPendiente:\n${pendientes.map((p) => `• ${p.texto}`).join("\n")}`
}
