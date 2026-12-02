import { readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"

export const RUTAS = ["", "marca/", "aplicaciones/", "argumentario/", "decalogo/", "recursos/", "test-logo/", "buscar/", "offline.html", "manifest.webmanifest"]

/** Todos los archivos de /public que el service worker debe guardar para funcionar sin conexión. */
export function listarRecursos(publicDir) {
  const salida = []
  const recorrer = (dir) => {
    for (const nombre of readdirSync(dir).sort()) {
      const ruta = join(dir, nombre)
      if (statSync(ruta).isDirectory()) recorrer(ruta)
      else salida.push(relative(publicDir, ruta).split("\\").join("/"))
    }
  }
  for (const carpeta of ["icons", "logos", "paginas"]) recorrer(join(publicDir, carpeta))
  return salida
}
