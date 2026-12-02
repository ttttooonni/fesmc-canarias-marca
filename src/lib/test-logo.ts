export type Escena =
  | "correcto-blanco"
  | "correcto-cian"
  | "deformado"
  | "estirado"
  | "recoloreado"
  | "girado"
  | "sobre-rojo"
  | "pequeno"
  | "sin-aire"
  | "mono-digital"
  | "foto-ruidosa"
  | "negativo-oficial"
  | "mancheta"

export type Pregunta = {
  id: string
  escena: Escena
  contexto: string
  correcto: boolean
  explicacion: string
  referencia: string
}

export const preguntas: Pregunta[] = [
  {
    id: "p1",
    escena: "correcto-blanco",
    contexto: "Cabecera de un comunicado en la web, fondo blanco, con margen alrededor.",
    correcto: true,
    explicacion: "Versión oficial a todo color sobre blanco y con su área de protección. Así es como debe usarse en digital.",
    referencia: "Manual 1.12, 1.16 y 1.20 (págs. 16, 20 y 24)",
  },
  {
    id: "p2",
    escena: "deformado",
    contexto: "Banner de la web: el logo se ha estirado para llenar el ancho.",
    correcto: false,
    explicacion: "No se distorsionan las proporciones de la marca. Escala siempre manteniendo la relación de aspecto.",
    referencia: "Manual 1.17 y 5.15 (págs. 21 y 85)",
  },
  {
    id: "p3",
    escena: "sobre-rojo",
    contexto: "Post de Instagram con fondo rojo corporativo y el logo a color encima.",
    correcto: false,
    explicacion: "Sobre rojo se usa la versión negativa (UGT en blanco). El logo a color se pierde sobre el rojo. FeSMC Canarias no tiene negativa entre los archivos oficiales: usa la negativa de UGT o de FeSMC federal, o cambia el fondo.",
    referencia: "Manual 1.07 y 1.12 (págs. 11 y 16)",
  },
  {
    id: "p4",
    escena: "correcto-cian",
    contexto: "Logo oficial FeSMC Canarias sobre el fondo cian con el que se distribuye.",
    correcto: true,
    explicacion: "Es una versión oficial del equipo. El fondo es Pantone Process Cyan C (#009FDF), un color de la paleta temática del manual.",
    referencia: "Manual 3.02 (pág. 43)",
  },
  {
    id: "p5",
    escena: "recoloreado",
    contexto: "Cartel en el que se han cambiado los colores del logo para que «combinen» con la foto.",
    correcto: false,
    explicacion: "No se cambian los colores corporativos. Las únicas variaciones de color son las submarcas oficiales.",
    referencia: "Manual 1.17 (pág. 21)",
  },
  {
    id: "p6",
    escena: "pequeno",
    contexto: "Pie de una pieza impresa con el logo de menos de 2 cm de ancho.",
    correcto: false,
    explicacion: "La parte UGT + símbolo no puede bajar de 18 mm de ancho (policromática). En el logo FeSMC Canarias eso supone unos 31 mm de ancho total.",
    referencia: "Manual 1.16 (pág. 20)",
  },
  {
    id: "p7",
    escena: "sin-aire",
    contexto: "Logo pegado al borde de la imagen y a un texto.",
    correcto: false,
    explicacion: "Hay que respetar un área de protección de 2/3 de x (la altura de la T) por cada lado.",
    referencia: "Manual 1.16 (pág. 20)",
  },
  {
    id: "p8",
    escena: "girado",
    contexto: "Logo girado en diagonal para dar dinamismo a un cartel.",
    correcto: false,
    explicacion: "No se altera la posición de los elementos ni la orientación de la marca.",
    referencia: "Manual 1.17 (pág. 21)",
  },
  {
    id: "p9",
    escena: "mono-digital",
    contexto: "Avatar de una cuenta de redes con el símbolo en versión monocromática (sin degradados).",
    correcto: false,
    explicacion: "La versión monocromática nunca se usa en entornos digitales. En digital, siempre policromática. Para perfiles hay un avatar específico.",
    referencia: "Manual 1.20 (pág. 24) · Aplicaciones 4.02 (pág. 52)",
  },
  {
    id: "p10",
    escena: "estirado",
    contexto: "El logo se ha alargado en vertical para encajar en una columna.",
    correcto: false,
    explicacion: "No se distorsiona la altura de la marca.",
    referencia: "Manual 1.17 (pág. 21)",
  },
  {
    id: "p11",
    escena: "foto-ruidosa",
    contexto: "Logo a color sobre una zona muy cargada y oscura de una foto.",
    correcto: false,
    explicacion: "Sobre fotos oscuras va la versión negativa y en una zona tranquila de la imagen.",
    referencia: "Manual 1.14 (pág. 18)",
  },
]

preguntas.splice(4, 0, {
  id: "p12",
  escena: "negativo-oficial",
  contexto: "Portada de un evento en rojo corporativo con el archivo oficial «UGT negativo con volumen».",
  correcto: true,
  explicacion: "Es la versión negativa policromática oficial, la indicada para fondos rojos. El archivo tiene exactamente el rojo #E4002B.",
  referencia: "Manual 1.07 y 1.12 (págs. 11 y 16)",
})

export function puntuar(respuestas: Record<string, boolean>): { aciertos: number; total: number } {
  const aciertos = preguntas.filter((p) => respuestas[p.id] === p.correcto).length
  return { aciertos, total: preguntas.length }
}

export function mensajeFinal(aciertos: number, total: number): string {
  const ratio = total ? aciertos / total : 0
  if (ratio === 1) return "¡Pleno! Dominas el manual de marca."
  if (ratio >= 0.75) return "Muy bien. Repasa las explicaciones de los fallos."
  if (ratio >= 0.5) return "Vas bien, pero conviene repasar la sección Marca."
  return "Repasa la sección Marca antes de publicar."
}
