import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
// @ts-expect-error módulo JS sin tipos
import { listarRecursos, RUTAS } from "../scripts/recursos.mjs"
import { secciones, rutasExtra } from "@/lib/rutas"

const raiz = join(__dirname, "..")

describe("PWA", () => {
  it("cada página de la app está en la lista de precarga", () => {
    const paginas = readdirSync(join(raiz, "src/app"), { withFileTypes: true })
      .filter((d) => d.isDirectory() && existsSync(join(raiz, "src/app", d.name, "page.tsx")))
      .map((d) => `${d.name}/`)
    expect(new Set(RUTAS)).toEqual(new Set(["", ...paginas, "offline.html", "manifest.webmanifest"]))
    for (const r of [...secciones.map((s) => s.ruta), ...rutasExtra]) expect(RUTAS).toContain(r.slice(1))
  })
  it("precarga iconos, logos y extractos", () => {
    const lista: string[] = listarRecursos(join(raiz, "public"))
    for (const f of ["icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "logos/oficiales/fesmc-canarias.webp", "logos/oficiales/ugt-negativo-volumen.png", "paginas/manual-06.webp"]) expect(lista).toContain(f)
  })
  it("el service worker existe y lee precache.json", () => {
    const sw = readFileSync(join(raiz, "public/sw.js"), "utf8")
    expect(sw).toContain("precache.json")
    expect(sw).toContain("offline.html")
    expect(existsSync(join(raiz, "public/offline.html"))).toBe(true)
  })
  it("no se publican los PDF completos", () => {
    const todo: string[] = listarRecursos(join(raiz, "public"))
    expect(todo.some((f) => f.endsWith(".pdf"))).toBe(false)
  })
})
