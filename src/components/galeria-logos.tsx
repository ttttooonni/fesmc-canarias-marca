import { grupos, logosOficiales, rutaLogo, type Grupo } from "@/lib/logos"
import { recurso } from "@/lib/rutas"
import { Download } from "./iconos"
import { LogoOficialImg } from "./logo"

const fondos = { blanco: "bg-white", rojo: "bg-rojo", oscuro: "bg-gris-438", cian: "bg-cian", tablero: "tablero" }

export function GaleriaLogos({ soloGrupos, descargas = true }: { soloGrupos?: Grupo[]; descargas?: boolean }) {
  return (
    <div className="grid gap-10">
      {(soloGrupos || grupos).map((g) => (
        <section key={g} aria-labelledby={`grupo-${g}`}>
          <h3 id={`grupo-${g}`} className="mb-3 text-lg font-medium">{g}</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {logosOficiales
              .filter((l) => l.grupo === g)
              .map((l) => (
                <li key={l.id} id={`logo-${l.id}`} className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl ring-1 ring-gris-435/60">
                  <div className={`flex items-center justify-center overflow-hidden p-5 ${fondos[l.fondo]} ${l.archivo.startsWith("ugt-vertical") ? "h-56" : "aspect-[16/7]"}`}>
                    <LogoOficialImg archivo={l.archivo} alt={l.nombre} className={l.archivo.startsWith("ugt-vertical") ? "h-full w-auto object-contain" : "max-h-full max-w-full object-contain"} />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 p-4">
                    <h4 className="font-medium">{l.nombre}</h4>
                    <p className="text-sm text-gris-437">{l.uso}</p>
                    <p className="text-xs text-gris-437">
                      {l.transparente ? "PNG transparente" : "PNG con fondo"} · archivo oficial n.º {l.origen}
                    </p>
                    {descargas ? (
                      <a href={recurso(rutaLogo(l, "png"))} download={`${l.archivo}.png`} className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-rojo px-4 text-sm font-medium text-white hover:bg-rojo-oscuro">
                        <Download className="size-4" aria-hidden /> Descargar PNG
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
