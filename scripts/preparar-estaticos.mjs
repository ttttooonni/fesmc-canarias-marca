import { writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { listarRecursos, RUTAS } from "./recursos.mjs"

const raizDir = join(dirname(fileURLToPath(import.meta.url)), "..")
const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "")
const raiz = `${base}/`
const ruta = (c) => `${base}${c.startsWith("/") ? c : `/${c}`}`

const manifiesto = {
  id: raiz,
  name: "Guía de marca UGT FeSMC Canarias",
  short_name: "Marca FeSMC",
  description: "Colores, tipografía, logos, aplicaciones, argumentario y decálogo de comunicación de UGT FeSMC Canarias. Funciona sin conexión.",
  start_url: raiz,
  scope: raiz,
  display: "standalone",
  orientation: "any",
  lang: "es",
  dir: "ltr",
  background_color: "#FFFFFF",
  theme_color: "#E4002B",
  categories: ["productivity", "reference"],
  icons: [
    { src: ruta("/icons/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
    { src: ruta("/icons/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
    { src: ruta("/icons/icon-maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
}

writeFileSync(join(raizDir, "public/manifest.webmanifest"), `${JSON.stringify(manifiesto, null, 2)}\n`)
const precache = [...RUTAS, ...listarRecursos(join(raizDir, "public"))]
writeFileSync(join(raizDir, "public/precache.json"), `${JSON.stringify(precache, null, 2)}\n`)
console.log(`Manifiesto y precache listos (${precache.length} entradas, start_url=${raiz})`)
