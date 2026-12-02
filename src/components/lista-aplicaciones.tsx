"use client"

import { useState } from "react"
import { aplicaciones, categorias, type Categoria } from "@/lib/aplicaciones"
import { recurso } from "@/lib/rutas"
import { Fuente } from "./fuente"

export function ListaAplicaciones() {
  const [filtro, setFiltro] = useState<Categoria | "Todas">("Todas")
  const visibles = filtro === "Todas" ? aplicaciones : aplicaciones.filter((a) => a.categoria === filtro)
  return (
    <>
      <div role="group" aria-label="Filtrar por tipo" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1">
        {(["Todas", ...categorias] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filtro === c}
            onClick={() => setFiltro(c)}
            className="min-h-11 shrink-0 rounded-full border border-gris-435 px-4 text-sm font-medium whitespace-nowrap aria-pressed:border-rojo aria-pressed:bg-rojo aria-pressed:text-white"
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{`${visibles.length} aplicaciones`}</p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((a) => (
          <li key={a.id} id={`app-${a.id}`} className="aparecer flex scroll-mt-24 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gris-435/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={recurso(a.imagen)} alt={`Página del manual de aplicaciones: ${a.titulo}`} className="aspect-[16/9] w-full bg-papel object-cover" loading="lazy" />
            <div className="flex flex-1 flex-col gap-2 p-4">
              <p className="text-xs font-medium tracking-wider text-rojo uppercase">{a.categoria}</p>
              <h2 className="text-lg font-medium">{a.titulo}</h2>
              <p className="text-sm text-gris-437">{a.resumen}</p>
              <ul className="mt-1 grid gap-1.5 text-sm">
                {a.claves.map((k) => (
                  <li key={k} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rojo" aria-hidden />
                    {k}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-2">
                <Fuente documento="Aplicaciones de marca" pagina={a.pagina} apartado={a.apartado} imagen={a.imagen} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
