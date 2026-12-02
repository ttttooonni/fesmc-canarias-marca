export const FIRMA = "UGT FeSMC Canarias"

export function textoMensaje(texto: string, opciones: { hashtags?: string[]; firma?: boolean } = {}): string {
  const partes = [texto.trim()]
  const etiquetas = (opciones.hashtags || []).map((h) => (h.startsWith("#") ? h : `#${h}`)).join(" ")
  if (etiquetas) partes.push(etiquetas)
  if (opciones.firma) partes.push(`— ${FIRMA}`)
  return partes.join("\n\n")
}

/** Enlace wa.me sin número: WhatsApp pregunta a quién enviarlo. */
export function enlaceWhatsApp(texto: string): string {
  return `https://wa.me/?text=${encodeURIComponent(texto)}`
}
