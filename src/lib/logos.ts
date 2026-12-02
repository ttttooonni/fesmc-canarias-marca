export type Grupo = "UGT" | "Símbolo" | "FeSMC federal" | "FeSMC Canarias"

export type LogoOficial = {
  id: string
  nombre: string
  grupo: Grupo
  /** Archivo base en /public/logos/oficiales/ (sin extensión). Hay .png para descargar y .webp para ver. */
  archivo: string
  transparente: boolean
  /** Fondo para la vista previa. */
  fondo: "blanco" | "rojo" | "oscuro" | "cian" | "tablero"
  uso: string
  /** Número del archivo tal como lo envió el equipo. */
  origen: string
  /** Rojo medido en el archivo (RGB). */
  rojo: string
}

export const logosOficiales: LogoOficial[] = [
  { id: "ugt-volumen", nombre: "UGT horizontal con volumen", grupo: "UGT", archivo: "ugt-horizontal-volumen", transparente: true, fondo: "tablero", uso: "Versión principal (policromática). Siempre en digital y preferente en impresos.", origen: "12", rojo: "#E4002B" },
  { id: "ugt-plano", nombre: "UGT horizontal plano", grupo: "UGT", archivo: "ugt-horizontal-plano", transparente: true, fondo: "tablero", uso: "Versión monocromática: solo para impresión a una tinta o máxima visibilidad en actos. Nunca en digital.", origen: "04", rojo: "#E4002B" },
  { id: "ugt-plano-blanco", nombre: "UGT horizontal plano (fondo blanco)", grupo: "UGT", archivo: "ugt-horizontal-plano-fondo-blanco", transparente: false, fondo: "blanco", uso: "La versión plana sobre fondo blanco, sin transparencia.", origen: "06", rojo: "#E4002B" },
  { id: "ugt-perfil", nombre: "UGT con volumen y perfil blanco", grupo: "UGT", archivo: "ugt-horizontal-volumen-perfil-blanco", transparente: true, fondo: "oscuro", uso: "Con un perfil blanco alrededor de las letras y el símbolo, para fondos de color u oscuros.", origen: "07", rojo: "#E4002B" },
  { id: "ugt-neg-volumen", nombre: "UGT negativo con volumen", grupo: "UGT", archivo: "ugt-negativo-volumen", transparente: true, fondo: "rojo", uso: "Negativa policromática (uso principal sobre rojo y fondos oscuros): UGT en blanco y símbolo con reserva blanca.", origen: "09", rojo: "#E4002B" },
  { id: "ugt-neg-plano", nombre: "UGT negativo plano", grupo: "UGT", archivo: "ugt-negativo-plano", transparente: true, fondo: "rojo", uso: "Negativa monocromática, para impresión a una tinta.", origen: "01", rojo: "#E4002B" },
  { id: "ugt-neg-volumen-rojo", nombre: "UGT negativo con volumen sobre rojo", grupo: "UGT", archivo: "ugt-negativo-volumen-sobre-rojo", transparente: false, fondo: "rojo", uso: "La negativa con volumen ya montada sobre rojo #E4002B.", origen: "08", rojo: "#E4002B" },
  { id: "ugt-neg-plano-rojo", nombre: "UGT negativo plano sobre rojo", grupo: "UGT", archivo: "ugt-negativo-plano-sobre-rojo", transparente: false, fondo: "rojo", uso: "La negativa plana ya montada sobre rojo #E4002B.", origen: "05", rojo: "#E4002B" },
  { id: "ugt-vertical-volumen", nombre: "UGT vertical con volumen", grupo: "UGT", archivo: "ugt-vertical-volumen", transparente: true, fondo: "tablero", uso: "Para pancartas y soportes estrictamente verticales (uso restringido).", origen: "02", rojo: "#E3002B" },
  { id: "ugt-vertical-plano", nombre: "UGT vertical plano", grupo: "UGT", archivo: "ugt-vertical-plano", transparente: true, fondo: "tablero", uso: "Vertical a una tinta (uso restringido).", origen: "03", rojo: "#E3002B" },
  { id: "simbolo-volumen", nombre: "Símbolo UGT con volumen", grupo: "Símbolo", archivo: "simbolo-ugt-volumen", transparente: true, fondo: "tablero", uso: "Iconos y avatares digitales. Recortado del archivo oficial 12, con su reserva blanca.", origen: "12", rojo: "#E4002B" },
  { id: "simbolo-plano", nombre: "Símbolo UGT plano", grupo: "Símbolo", archivo: "simbolo-ugt-plano", transparente: true, fondo: "tablero", uso: "Símbolo a una tinta. Recortado del archivo oficial 04.", origen: "04", rojo: "#E4002B" },
  { id: "fesmc-positivo", nombre: "UGT | FeSMC", grupo: "FeSMC federal", archivo: "fesmc-federal-positivo", transparente: false, fondo: "blanco", uso: "Marca federal de nivel 1, en positivo sobre blanco.", origen: "15", rojo: "#E52330" },
  { id: "fesmc-negativo", nombre: "UGT | FeSMC negativo", grupo: "FeSMC federal", archivo: "fesmc-federal-negativo", transparente: false, fondo: "blanco", uso: "Marca federal de nivel 1, en negativo sobre rojo.", origen: "15", rojo: "#E52330" },
  { id: "fesmc-desc-positivo", nombre: "UGT | FeSMC Servicios, Movilidad y Consumo", grupo: "FeSMC federal", archivo: "fesmc-federal-descriptor-positivo", transparente: false, fondo: "blanco", uso: "Marca federal de nivel 2 (con descriptor), en positivo.", origen: "15", rojo: "#E52330" },
  { id: "fesmc-desc-negativo", nombre: "UGT | FeSMC Servicios, Movilidad y Consumo negativo", grupo: "FeSMC federal", archivo: "fesmc-federal-descriptor-negativo", transparente: false, fondo: "blanco", uso: "Marca federal de nivel 2, en negativo sobre rojo.", origen: "15", rojo: "#E52330" },
  { id: "fesmc-canarias", nombre: "FeSMC Canarias", grupo: "FeSMC Canarias", archivo: "fesmc-canarias", transparente: true, fondo: "tablero", uso: "La marca del equipo, a todo color. Para fondos blancos o claros.", origen: "16", rojo: "#E61A30" },
  { id: "fesmc-canarias-cian", nombre: "FeSMC Canarias sobre cian", grupo: "FeSMC Canarias", archivo: "fesmc-canarias-sobre-cian", transparente: false, fondo: "cian", uso: "Montada sobre cian #009FDF (Pantone Process Cyan C).", origen: "17", rojo: "#E61A30" },
  { id: "fesmc-canarias-tenerife", nombre: "FeSMC Canarias Tenerife", grupo: "FeSMC Canarias", archivo: "fesmc-canarias-tenerife", transparente: true, fondo: "tablero", uso: "Nivel insular: añade la isla bajo «Canarias».", origen: "13", rojo: "#E61A30" },
  { id: "ugt-fesmc-bandera", nombre: "UGT FeSMC con bandera de Canarias", grupo: "FeSMC Canarias", archivo: "ugt-fesmc-bandera-canarias", transparente: false, fondo: "blanco", uso: "Federación con la bandera canaria y sin la línea «Canarias» (esquema del manual 5.12, nivel 1).", origen: "14", rojo: "C0 M95 Y80 K0" },
]

export const grupos: Grupo[] = ["FeSMC Canarias", "FeSMC federal", "UGT", "Símbolo"]

export function rutaLogo(l: LogoOficial, ext: "png" | "webp"): string {
  return `/logos/oficiales/${l.archivo}.${ext}`
}

export const notaRojo =
  "Los archivos de UGT confederal tienen exactamente el rojo oficial #E4002B (los verticales, #E3002B, a una unidad). Los JPG de FeSMC Canarias están en CMYK con el rojo C0 M95 Y80 K0, el valor exacto del manual para Pantone 185 C; sus PNG llevan ese CMYK convertido a pantalla (#E61A30) y no el RGB del manual. La lámina federal de FeSMC usa #E52330. En pantalla la diferencia es mínima; para impresión, usa los archivos en CMYK."
