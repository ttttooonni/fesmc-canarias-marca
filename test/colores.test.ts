import { describe, expect, it } from "vitest"
import { colorPrincipal, contraste, formatosParaCopiar, hexARgb, rgbATexto, todosLosColores } from "@/lib/colores"

describe("colores corporativos", () => {
  it("el rojo principal es el del manual (Pantone 185 C)", () => {
    expect(colorPrincipal.hex).toBe("E4002B")
    expect(colorPrincipal.rgb).toBe("228, 0, 43")
    expect(colorPrincipal.cmyk).toBe("C0 M95 Y80 K0")
  })
  it("cada HEX coincide con su RGB", () => {
    for (const c of todosLosColores.filter((c) => c.hex && !c.discrepancia)) {
      expect(hexARgb(c.hex), c.pantone).toEqual(rgbATexto(c.rgb))
    }
  })
  it("solo el 435 C tiene discrepancia documentada", () => {
    expect(todosLosColores.filter((c) => c.discrepancia).map((c) => c.pantone)).toEqual(["Pantone 435 C"])
  })
  it("los colores sin valores en el manual no inventan HEX/RGB", () => {
    const sinDatos = todosLosColores.filter((c) => !c.hex)
    expect(sinDatos.map((c) => c.pantone)).toEqual(["Pantone 543 C", "Pantone 266 C"])
    sinDatos.forEach((c) => expect(c.rgb + c.cmyk).toBe(""))
  })
  it("ids únicos y formatos para copiar", () => {
    expect(new Set(todosLosColores.map((c) => c.id)).size).toBe(todosLosColores.length)
    expect(formatosParaCopiar(colorPrincipal).map((f) => f.valor)).toEqual(["#E4002B", "rgb(228, 0, 43)", "C0 M95 Y80 K0", "Pantone 185 C"])
  })
  it("el texto de la app tiene contraste AA sobre blanco", () => {
    expect(contraste("584446", "FFFFFF")).toBeGreaterThan(7)
    expect(contraste("7B6469", "FFFFFF")).toBeGreaterThan(4.5)
    expect(contraste("E4002B", "FFFFFF")).toBeGreaterThan(4.5)
  })
  it("rechaza valores mal formados", () => {
    expect(hexARgb("38E9D")).toBeNull()
    expect(rgbATexto("300, 0, 0")).toBeNull()
  })
})
