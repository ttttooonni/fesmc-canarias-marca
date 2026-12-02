import { existsSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { aplicaciones } from "@/lib/aplicaciones"
import { mensajes, ugtEs } from "@/lib/argumentario"
import { decalogo, listaPrePublicacion } from "@/lib/decalogo"
import { anchoMinimoLogoMm, causasMensuales, mmAPx } from "@/lib/marca"
import { mensajeFinal, preguntas, puntuar } from "@/lib/test-logo"

const pub = join(__dirname, "..", "public")

describe("contenido", () => {
  it("el decálogo tiene 10 puntos numerados", () => {
    expect(decalogo.map((p) => p.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })
  it("12 causas mensuales y 6 valores", () => {
    expect(causasMensuales).toHaveLength(12)
    expect(ugtEs).toHaveLength(6)
  })
  it("todas las imágenes de aplicaciones existen", () => {
    for (const a of aplicaciones) expect(existsSync(join(pub, a.imagen)), a.imagen).toBe(true)
  })
  it("ids únicos en mensajes, aplicaciones y lista", () => {
    for (const lista of [mensajes, aplicaciones, listaPrePublicacion]) expect(new Set(lista.map((x) => x.id)).size).toBe(lista.length)
  })
  it("tamaño mínimo derivado", () => {
    expect(mmAPx(18)).toBe(68)
    expect(anchoMinimoLogoMm()).toBeCloseTo(31.1, 1)
  })
  it("el test del logo puntúa bien", () => {
    const todo = Object.fromEntries(preguntas.map((p) => [p.id, p.correcto]))
    expect(puntuar(todo)).toEqual({ aciertos: preguntas.length, total: preguntas.length })
    expect(puntuar({}).aciertos).toBe(0)
    expect(mensajeFinal(11, 11)).toMatch(/Pleno/)
    expect(preguntas.some((p) => p.correcto) && preguntas.some((p) => !p.correcto)).toBe(true)
  })
})
