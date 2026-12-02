import { existsSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { logosOficiales, notaRojo, rutaLogo } from "@/lib/logos"
import { versiones } from "@/lib/marca"
import { preguntas } from "@/lib/test-logo"

const pub = join(__dirname, "..", "public")

describe("logos oficiales", () => {
  it("cada versión tiene PNG y WebP publicados", () => {
    for (const l of logosOficiales) {
      expect(existsSync(join(pub, rutaLogo(l, "png"))), l.archivo).toBe(true)
      expect(existsSync(join(pub, rutaLogo(l, "webp"))), l.archivo).toBe(true)
    }
  })
  it("ids y nombres únicos", () => {
    expect(new Set(logosOficiales.map((l) => l.id)).size).toBe(logosOficiales.length)
    expect(new Set(logosOficiales.map((l) => l.nombre)).size).toBe(logosOficiales.length)
  })
  it("hay negativas oficiales de UGT y FeSMC federal, pero no de FeSMC Canarias", () => {
    const negativos = logosOficiales.filter((l) => /negativo/i.test(l.nombre))
    expect(negativos.some((l) => l.grupo === "UGT")).toBe(true)
    expect(negativos.some((l) => l.grupo === "FeSMC federal")).toBe(true)
    expect(negativos.some((l) => l.grupo === "FeSMC Canarias")).toBe(false)
  })
  it("las versiones del manual apuntan a logos existentes", () => {
    for (const v of versiones) expect(logosOficiales.some((l) => l.id === v.logo), v.nombre).toBe(true)
  })
  it("la nota del rojo ya no menciona el valor erróneo #FF0D33", () => {
    expect(notaRojo).not.toContain("FF0D33")
    expect(notaRojo).toContain("C0 M95 Y80 K0")
  })
  it("el test incluye un caso correcto con la negativa oficial", () => {
    expect(preguntas.find((p) => p.escena === "negativo-oficial")?.correcto).toBe(true)
    expect(new Set(preguntas.map((p) => p.id)).size).toBe(preguntas.length)
  })
})
