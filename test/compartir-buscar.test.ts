import { describe, expect, it } from "vitest"
import { buscar, construirIndice } from "@/lib/buscar"
import { normalizar } from "@/lib/texto"
import { enlaceWhatsApp, textoMensaje } from "@/lib/whatsapp"

describe("WhatsApp", () => {
  it("compone y codifica el mensaje", () => {
    const t = textoMensaje("UGT, comprometidos con el progreso social.", { hashtags: ["aLaOfensiva"], firma: true })
    expect(t).toBe("UGT, comprometidos con el progreso social.\n\n#aLaOfensiva\n\n— UGT FeSMC Canarias")
    const url = enlaceWhatsApp(t)
    expect(url.startsWith("https://wa.me/?text=")).toBe(true)
    expect(decodeURIComponent(url.split("text=")[1])).toBe(t)
  })
})

describe("búsqueda", () => {
  it("ignora tildes y mayúsculas", () => {
    expect(normalizar("  Tipografía  ÁREA ")).toBe("tipografia area")
    expect(buscar("tipografia").some((e) => e.ruta === "/marca/#tipografia")).toBe(true)
  })
  it("encuentra colores por HEX y el decálogo", () => {
    expect(buscar("E4002B")[0].ruta).toBe("/marca/#colores")
    expect(buscar("silencios").some((e) => e.ruta === "/decalogo/#punto-6")).toBe(true)
    expect(buscar("")).toEqual([])
  })
  it("índice con ids únicos", () => {
    const i = construirIndice()
    expect(new Set(i.map((e) => e.id)).size).toBe(i.length)
  })
})
