export type Color = {
  id: string
  nombre: string
  pantone: string
  /** CMYK tal como lo imprime el manual. Vacío si el manual no lo especifica. */
  cmyk: string
  /** RGB "r, g, b". Vacío si el manual no lo especifica. */
  rgb: string
  /** HEX sin almohadilla. Vacío si el manual no lo especifica. */
  hex: string
  /** Solo para pintar la muestra cuando el manual no da valores. */
  muestra?: string
  uso: string
  pagina: number
  apartado: string
  nota?: string
  claro?: boolean
  /** El manual imprime un HEX y un RGB que no coinciden exactamente. */
  discrepancia?: boolean
}

export const colorPrincipal: Color = {
  id: "rojo-185",
  nombre: "Rojo UGT",
  pantone: "Pantone 185 C",
  cmyk: "C0 M95 Y80 K0",
  rgb: "228, 0, 43",
  hex: "E4002B",
  uso: "Color básico de identidad corporativa. Marca, manchetas y elementos principales.",
  pagina: 6,
  apartado: "1.02",
  nota: "Pintura: NCS S 1085-Y90R · Vinilos: Avery 850 PC, Hexis HX20485B.",
}

export const coloresSecundarios: Color[] = [
  {
    id: "gris-438",
    nombre: "Gris oscuro",
    pantone: "Pantone 438 C",
    cmyk: "C42 M56 Y47 K77",
    rgb: "88, 68, 70",
    hex: "584446",
    uso: "Fondos oscuros y textos.",
    pagina: 6,
    apartado: "1.02",
  },
  {
    id: "gris-437",
    nombre: "Gris medio",
    pantone: "Pantone 437 C",
    cmyk: "C21 M40 Y18 K56",
    rgb: "123, 100, 105",
    hex: "7B6469",
    uso: "Textos secundarios. En papelería, «resto de elementos» junto al 185 C.",
    pagina: 6,
    apartado: "1.02",
  },
  {
    id: "gris-435",
    nombre: "Gris claro",
    pantone: "Pantone 435 C",
    cmyk: "C9 M16 Y8 K19",
    rgb: "193, 178, 184",
    hex: "C1B2B6",
    uso: "Fondos suaves, filetes y separadores.",
    pagina: 6,
    apartado: "1.02",
    claro: true,
    discrepancia: true,
    nota: "El manual imprime RGB 193, 178, 184 y HEX C1B2B6 (que equivale a 193, 178, 182). Se muestran tal cual; la diferencia no se aprecia a simple vista.",
  },
]

export const coloresTematicos: Color[] = [
  { id: "t-185", nombre: "Rojo", pantone: "Pantone 185 C", cmyk: "C0 M95 Y80 K0", rgb: "228, 0, 43", hex: "E4002B", uso: "LGTBI y causas mensuales.", pagina: 43, apartado: "3.02" },
  { id: "t-151", nombre: "Naranja", pantone: "Pantone 151 C", cmyk: "C0 M60 Y100 K0", rgb: "255, 130, 0", hex: "FF8200", uso: "LGTBI y causas mensuales.", pagina: 43, apartado: "3.02" },
  { id: "t-109", nombre: "Amarillo", pantone: "Pantone 109 C", cmyk: "C0 M9 Y100 K0", rgb: "255, 209, 0", hex: "FFD100", uso: "LGTBI y causas mensuales.", pagina: 43, apartado: "3.02", claro: true },
  { id: "t-7739", nombre: "Verde", pantone: "Pantone 7739 C", cmyk: "C78 M0 Y95 K5", rgb: "49, 155, 66", hex: "319B42", uso: "LGTBI, submarca Medio Ambiente y causas mensuales.", pagina: 43, apartado: "3.02" },
  {
    id: "t-7684",
    nombre: "Azul",
    pantone: "Pantone 7684 C",
    cmyk: "C90 M64 Y0 K0",
    rgb: "56, 94, 157",
    hex: "385E9D",
    uso: "LGTBI y causas mensuales.",
    pagina: 43,
    apartado: "3.02",
    nota: "El manual imprime «38E9D», una errata: el HEX se ha calculado a partir de su RGB (56, 94, 157).",
  },
  { id: "t-2602", nombre: "Morado", pantone: "Pantone 2602 C", cmyk: "C65 M100 Y0 K0", rgb: "135, 24, 157", hex: "87189D", uso: "LGTBI, submarca Mujer trabajadora y causas mensuales.", pagina: 43, apartado: "3.02" },
  { id: "t-cyan", nombre: "Cian", pantone: "Pantone Process Cyan C", cmyk: "C100 M0 Y0 K0", rgb: "0, 159, 223", hex: "009FDF", uso: "Causas mensuales. Es el fondo del logo FeSMC Canarias sobre azul.", pagina: 43, apartado: "3.02" },
  { id: "t-320", nombre: "Turquesa", pantone: "Pantone 320 C", cmyk: "C96 M0 Y31 K2", rgb: "0, 156, 166", hex: "009CA6", uso: "Causas mensuales.", pagina: 43, apartado: "3.02" },
  { id: "t-3275", nombre: "Verde agua", pantone: "Pantone 3275 C", cmyk: "C98 M0 Y59 K0", rgb: "0, 150, 129", hex: "009681", uso: "Causas mensuales.", pagina: 43, apartado: "3.02" },
  { id: "t-543", nombre: "Azul claro", pantone: "Pantone 543 C", cmyk: "", rgb: "", hex: "", muestra: "#9FCBEB", uso: "Causas mensuales.", pagina: 43, apartado: "3.02", nota: "El manual no da valores CMYK, RGB ni HEX: usa la referencia Pantone o pídelos a la Oficina de la Marca.", claro: true },
  { id: "t-266", nombre: "Violeta", pantone: "Pantone 266 C", cmyk: "", rgb: "", hex: "", muestra: "#5A3499", uso: "Causas mensuales.", pagina: 43, apartado: "3.02", nota: "El manual no da valores CMYK, RGB ni HEX: usa la referencia Pantone o pídelos a la Oficina de la Marca." },
]

export const todosLosColores: Color[] = [colorPrincipal, ...coloresSecundarios, ...coloresTematicos]

export function hexARgb(hex: string): [number, number, number] | null {
  const limpio = hex.replace(/^#/, "").trim()
  if (!/^[0-9a-f]{6}$/i.test(limpio)) return null
  return [0, 2, 4].map((i) => parseInt(limpio.slice(i, i + 2), 16)) as [number, number, number]
}

export function rgbATexto(rgb: string): [number, number, number] | null {
  const partes = rgb.split(",").map((parte) => Number(parte.trim()))
  if (partes.length !== 3 || partes.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null
  return partes as [number, number, number]
}

export function formatosParaCopiar(color: Color): { etiqueta: string; valor: string }[] {
  const formatos: { etiqueta: string; valor: string }[] = []
  if (color.hex) formatos.push({ etiqueta: "HEX", valor: `#${color.hex}` })
  if (color.rgb) formatos.push({ etiqueta: "RGB", valor: `rgb(${color.rgb})` })
  if (color.cmyk) formatos.push({ etiqueta: "CMYK", valor: color.cmyk })
  formatos.push({ etiqueta: "Pantone", valor: color.pantone })
  return formatos
}

/** Luminancia relativa WCAG 2.x */
export function luminancia(hex: string): number {
  const rgb = hexARgb(hex)
  if (!rgb) return 0
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contraste(hexA: string, hexB: string): number {
  const a = luminancia(hexA)
  const b = luminancia(hexB)
  const [claro, oscuro] = a > b ? [a, b] : [b, a]
  return (claro + 0.05) / (oscuro + 0.05)
}
