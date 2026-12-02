export type Regla = { titulo: string; texto: string; pagina: number; apartado: string }

export const identidad = {
  lema: "comprometidos con el progreso social",
  hashtags: ["#aLaOfensiva", "#Redvolución"],
  organizacion: "UGT FeSMC Canarias",
  federacion: "Federación de Servicios, Movilidad y Consumo",
  descripcion:
    "La marca es el signo principal de identidad de UGT: el símbolo de las dos manos y el logotipo UGT, siempre juntos y en sus versiones normalizadas. El rojo Pantone 185 C le da un estilo propio y reconocible.",
}

export const guiaRapida: Regla[] = [
  {
    titulo: "En digital, siempre policromática",
    texto: "La marca policromática (con degradados) es la principal y se usa siempre en entornos digitales. La monocromática nunca se usa en digital.",
    pagina: 24,
    apartado: "1.20",
  },
  {
    titulo: "Deja aire alrededor",
    texto: "Área de protección mínima: 2/3 de x por cada lado, siendo x la altura de la letra T.",
    pagina: 20,
    apartado: "1.16",
  },
  {
    titulo: "Nunca más pequeña de 18 mm",
    texto: "Reducción máxima de la marca UGT: 18 mm de ancho la policromática y 15 mm la monocromática.",
    pagina: 20,
    apartado: "1.16",
  },
  {
    titulo: "No la toques",
    texto: "Sin deformar, sin cambiar colores, posición, tamaño de los elementos ni tipografía. Sin invertir el blanco y el rojo del símbolo.",
    pagina: 21,
    apartado: "1.17",
  },
]

export const tipografias = [
  {
    nombre: "Panton",
    pesos: "Thin, Light, Regular, Bold, ExtraBold",
    uso: "Tipografía de marca. ExtraBold en el logotipo UGT; Bold en los nombres de Federaciones y Uniones Territoriales (niveles 1 y 2, marcas estables).",
    licencia: "Comercial (Linotype). No es gratuita, por eso esta app no la usa.",
    enlace: "https://www.linotype.com/es/1491539/panton-familia.html",
    pagina: 19,
    apartado: "1.15",
  },
  {
    nombre: "Roboto",
    pesos: "Light, Regular, Medium, Bold",
    uso: "Elementos de comunicación y niveles editables de la marca (niveles 3, 4 y 5). Papelería: Roboto Medium, Light y Regular.",
    licencia: "Gratuita (Google Fonts, licencia Apache 2.0). Es la tipografía de esta app.",
    enlace: "https://fonts.google.com/specimen/Roboto",
    pagina: 19,
    apartado: "1.15",
  },
  {
    nombre: "Arial",
    pesos: "Regular, Bold",
    uso: "Documentos internos y aplicaciones ofimáticas (Word, PowerPoint…) y firma de correo electrónico.",
    licencia: "Instalada en Windows y macOS.",
    enlace: "",
    pagina: 19,
    apartado: "1.15",
  },
]

export const construccion: Regla[] = [
  {
    titulo: "Logotipo",
    texto: "Letras UGT en mayúsculas, Panton ExtraBold. La versión principal es policromática, con tramas degradadas del rojo 185 C (C0 M95 Y80 K0) al mismo rojo con K80.",
    pagina: 7,
    apartado: "1.03",
  },
  {
    titulo: "Símbolo",
    texto: "La unión de dos manos en líneas blancas sobre un fondo de dos colores planos y una trama degradada. Lleva un área de reserva blanca igual al grosor del trazo de las manos: 1/26 de la altura total (a).",
    pagina: 8,
    apartado: "1.04",
  },
  {
    titulo: "Proporción logotipo y símbolo",
    texto: "Siempre la misma. Referencias: x (altura de la T) y a (altura de la G y del símbolo). La separación entre logotipo y símbolo es 1/4 de x.",
    pagina: 10,
    apartado: "1.06",
  },
  {
    titulo: "Con mancheta",
    texto: "La marca puede ir centrada en una mancheta roja 185 C, separada del borde 1/4 de x por arriba, abajo y a los lados. No se alteran sus proporciones.",
    pagina: 12,
    apartado: "1.08",
  },
  {
    titulo: "Vertical para pancartas",
    texto: "Uso restringido a soportes de proporción estrictamente vertical.",
    pagina: 14,
    apartado: "1.10",
  },
  {
    titulo: "Trama de multiplicidad",
    texto: "Para repetir la marca: separación horizontal igual a x y vertical de 2/3 de x; las filas no se alinean en vertical.",
    pagina: 22,
    apartado: "1.18",
  },
]

export const versiones = [
  { nombre: "Policromática (con volumen)", uso: "Uso principal. Siempre en digital y preferente en impresos.", pagina: 11, logo: "ugt-volumen" },
  { nombre: "Negativa policromática (con volumen)", uso: "Sobre rojo corporativo y fondos oscuros: UGT en blanco y símbolo con reserva blanca. Hay archivo oficial transparente y montado sobre rojo #E4002B.", pagina: 11, logo: "ugt-neg-volumen" },
  { nombre: "Con perfil blanco", uso: "Archivo oficial con volumen y un perfil blanco alrededor de letras y símbolo, pensado para fondos de color u oscuros.", pagina: 11, logo: "ugt-perfil" },
  { nombre: "Monocromática (plana), positiva y negativa", uso: "Solo cuando se imprime a una tinta plana (motivos técnicos o económicos) o para máxima visibilidad a distancia en actos. Nunca en digital.", pagina: 11, logo: "ugt-plano" },
]

export const fondos: Regla[] = [
  {
    titulo: "Fondos corporativos",
    texto: "Sobre blanco, versión policromática. Sobre rojo 185 C, versión negativa (UGT en blanco): existe en archivo oficial para UGT y para FeSMC federal. Sobre gris oscuro 438 C, negativa como principal; la UGT en rojo es la versión secundaria.",
    pagina: 16,
    apartado: "1.12",
  },
  {
    titulo: "Fondos de distintas intensidades",
    texto: "En grises claros, la marca en color. A partir de grises medios y oscuros, la versión negativa. La monocromática en negro es una versión NO preferente.",
    pagina: 17,
    apartado: "1.13",
  },
  {
    titulo: "Fondos fotográficos",
    texto: "En fotos claras, policromática o monocromática; en fotos oscuras, sus versiones negativas. Busca siempre una zona tranquila de la imagen.",
    pagina: 18,
    apartado: "1.14",
  },
]

export const usosIncorrectos = [
  { texto: "No distorsionar las proporciones de la marca", demo: "ancho" },
  { texto: "No componer el logotipo con otra tipografía", demo: "tipografia" },
  { texto: "No alterar la posición de los elementos", demo: "posicion" },
  { texto: "No alterar el tamaño de los elementos", demo: "tamano" },
  { texto: "No distorsionar la altura de la marca", demo: "alto" },
  { texto: "No alterar el tamaño de la mancheta", demo: "mancheta" },
  { texto: "No invertir el blanco y el rojo en el símbolo", demo: "invertir" },
  { texto: "No cambiar los colores corporativos", demo: "colores" },
] as const

export type DemoIncorrecta = (typeof usosIncorrectos)[number]["demo"]

export const nivelesFederacion = [
  { nivel: 1, nombre: "Federación", ejemplo: "UGT | FeSMC", tipo: "Marca estable", tipografia: "Panton Bold" },
  { nivel: 2, nombre: "Federación + descriptor", ejemplo: "UGT | FeSMC Servicios, Movilidad y Consumo", tipo: "Marca estable", tipografia: "Panton Bold" },
  { nivel: 3, nombre: "Federación + territorial + provincia o comarca", ejemplo: "UGT [bandera] FICA Badajoz", tipo: "Marca editable", tipografia: "Roboto Medium y Regular" },
  { nivel: "3 · insular", nombre: "Federación + territorial + isla (aplicación canaria)", ejemplo: "UGT [bandera] FeSMC Canarias Tenerife", tipo: "Archivo oficial del equipo", tipografia: "Roboto (como el nivel 3)" },
  { nivel: 4, nombre: "Sector + federación", ejemplo: "UGT | Aéreo FeSMC", tipo: "Marca editable", tipografia: "Roboto Medium y Light" },
  { nivel: 5, nombre: "Sección sindical + federación", ejemplo: "UGT | OPEL FICA", tipo: "Marca editable", tipografia: "Roboto Medium y Light" },
]

export const reglasFederacion: Regla[] = [
  {
    titulo: "FeSMC tiene marca propia estable",
    texto: "La Federación de Servicios, Movilidad y Consumo tiene marcas de nivel 1 (UGT | FeSMC) y nivel 2 (con el descriptor «Servicios, Movilidad y Consumo»), en positivo y negativo; las cuatro están en Recursos. No son editables.",
    pagina: 75,
    apartado: "5.05",
  },
  {
    titulo: "Con denominación territorial: la bandera",
    texto: "Las federaciones que se subdividen por territorio llevan la bandera regional simplificada entre el símbolo de UGT y el nombre de la federación, en el tamaño estipulado. Es el esquema del logo FeSMC Canarias.",
    pagina: 82,
    apartado: "5.12",
  },
  {
    titulo: "Nivel insular: FeSMC Canarias Tenerife",
    texto: "El archivo oficial añade la isla en una tercera línea bajo «Canarias». El manual no nombra el nivel insular: la isla ocupa el lugar que reserva a provincia o comarca (nivel 3, Roboto), y se mantiene el máximo de 4 líneas. Para otras islas, pide la marca a la Oficina de la Marca en lugar de componerla.",
    pagina: 84,
    apartado: "5.14",
  },
  {
    titulo: "Bandera de Canarias simplificada",
    texto: "Cada Unión Territorial tiene una bandera simplificada de proporciones invariables. La de Canarias acompaña a la marca UGT en las marcas de UGT Canarias y en las de federaciones con denominación canaria.",
    pagina: 48,
    apartado: "4.04",
  },
  {
    titulo: "Niveles editables con Roboto",
    texto: "Sector (nivel 4) y sección sindical (nivel 5) se componen en Roboto Medium y Roboto Light. Ejemplo del manual: «Hostelería, Restauración, Social y Turismo / FeSMC».",
    pagina: 81,
    apartado: "5.11",
  },
  {
    titulo: "Límites",
    texto: "Nunca más de 4 líneas. Los casos que no encajen en la norma son excepcionales y se consultan a la Oficina de la Marca, que dispone de plantillas para las marcas editables.",
    pagina: 71,
    apartado: "5.01",
  },
  {
    titulo: "Usos incorrectos de marcas de federación",
    texto: "No distorsionar proporciones ni altura, no usar otra tipografía, no alterar el tamaño ni el orden de los elementos, no eliminar la bandera y no cambiar los colores corporativos.",
    pagina: 85,
    apartado: "5.15",
  },
]

export const convivenciaCcoo = [
  { opcion: "Opción 1 · Igual alto", texto: "Marca UGT principal (policromática o monocromática) a la misma altura que la de CCOO. Configuración preferente.", pagina: 87 },
  { opcion: "Opción 2 · Igual ancho", texto: "Marca UGT principal con el mismo ancho que la de CCOO. Configuración secundaria.", pagina: 87 },
  { opcion: "Opción 3 · Igual alto y ancho", texto: "Marca UGT monocromática con mancheta, igual en alto y ancho.", pagina: 87 },
]

export const submarcas = [
  { nombre: "UGT_LGTBI", texto: "Integra los colores del arcoíris en logotipo y símbolo. No se reproduce a una tinta.", pagina: 26, color: "arcoiris" },
  { nombre: "UGT_Mujer trabajadora", texto: "Sustituye el rojo por el morado Pantone 2602 C.", pagina: 32, color: "#87189D" },
  { nombre: "UGT_Medio Ambiente", texto: "Sustituye el rojo por el verde Pantone 7739 C.", pagina: 36, color: "#319B42" },
]

export const causasMensuales = [
  { mes: "Enero", causa: "Por la educación y la justicia" },
  { mes: "Febrero", causa: "Por el desarrollo tecnológico" },
  { mes: "Marzo", causa: "Por la igualdad" },
  { mes: "Abril", causa: "Por la prevención" },
  { mes: "Mayo", causa: "Por los derechos fundamentales y por lo público" },
  { mes: "Junio", causa: "Por un entorno sostenible" },
  { mes: "Julio", causa: "Por la pluralidad y la diversidad" },
  { mes: "Agosto", causa: "Por los derechos de la juventud" },
  { mes: "Septiembre", causa: "Por la negociación colectiva" },
  { mes: "Octubre", causa: "Por el trabajo decente" },
  { mes: "Noviembre", causa: "Contra la violencia de género" },
  { mes: "Diciembre", causa: "Por la solidaridad" },
]

/** Medidas derivadas para el logo FeSMC Canarias. */
export const tamanoMinimo = {
  ugtPolicromaticaMm: 18,
  ugtMonocromaticaMm: 15,
  /** En el logo FeSMC Canarias, UGT + símbolo ocupan ≈ 57,8 % del ancho total (medido sobre el archivo oficial). */
  proporcionUgtEnLogo: 0.578,
}

export function mmAPx(mm: number, ppp = 96): number {
  return Math.round((mm / 25.4) * ppp)
}

export function anchoMinimoLogoMm(): number {
  return Math.round((tamanoMinimo.ugtPolicromaticaMm / tamanoMinimo.proporcionUgtEnLogo) * 10) / 10
}
