import { describe, expect, it } from "vitest"
import { alternar, estadoVacio, leerEstado, listaPrePublicacion, progreso, resumenLista } from "@/lib/decalogo"

describe("lista antes de publicar", () => {
  it("tolera datos corruptos o ajenos", () => {
    expect(leerEstado(null)).toEqual(estadoVacio)
    expect(leerEstado("{no es json")).toEqual(estadoVacio)
    const e = leerEstado(JSON.stringify({ pieza: 5, marcados: ["fuente", "inventado", 3, "fuente"] }))
    expect(e.marcados).toEqual(["fuente"])
    expect(e.pieza).toBe("")
  })
  it("marca, desmarca y calcula progreso", () => {
    let e = alternar(estadoVacio, "fuente", new Date("2026-12-02T10:00:00Z"))
    expect(e.marcados).toEqual(["fuente"])
    expect(e.actualizado).toBe("2026-12-02T10:00:00.000Z")
    e = alternar(e, "fuente")
    expect(e.marcados).toEqual([])
    const todo = listaPrePublicacion.reduce((acc, i) => alternar(acc, i.id), estadoVacio)
    expect(progreso(todo)).toMatchObject({ listo: true, porcentaje: 100 })
  })
  it("el resumen lista lo pendiente", () => {
    const r = resumenLista({ pieza: "Post convenio", marcados: [], actualizado: null })
    expect(r).toContain("Post convenio")
    expect(r).toContain("Pendiente")
  })
})
