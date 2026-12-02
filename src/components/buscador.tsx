"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { buscar, construirIndice } from "@/lib/buscar"
import { Search } from "./iconos"

const sugerencias = ["rojo", "Roboto", "tamaño mínimo", "fondo rojo", "bandera", "WhatsApp", "inclusivo", "firma correo"]

export function Buscador() {
  const indice = useMemo(() => construirIndice(), [])
  const [q, setQ] = useState("")
  useEffect(() => {
    const inicial = new URLSearchParams(window.location.search).get("q")
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (inicial) setQ(inicial)
  }, [])
  const resultados = useMemo(() => buscar(q, indice), [q, indice])
  return (
    <div className="grid gap-5">
      <label className="relative block">
        <span className="sr-only">Buscar en la guía</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gris-437" aria-hidden />
        <input
          type="search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Color, tipografía, logo, mensaje…"
          className="min-h-14 w-full rounded-2xl border border-gris-435 bg-white pr-4 pl-12 text-lg"
        />
      </label>
      {!q ? (
        <div className="flex flex-wrap gap-2">
          {sugerencias.map((s) => (
            <button key={s} type="button" onClick={() => setQ(s)} className="min-h-11 rounded-full bg-papel px-4 text-sm hover:bg-rojo-suave">
              {s}
            </button>
          ))}
        </div>
      ) : null}
      <p className="text-sm text-gris-437" aria-live="polite">
        {q ? (resultados.length ? `${resultados.length} resultados` : "Sin resultados. Prueba con otra palabra.") : ""}
      </p>
      <ul className="grid gap-2">
        {resultados.map((r) => (
          <li key={r.id}>
            <Link href={r.ruta} className="block rounded-2xl p-4 ring-1 ring-gris-435/60 hover:ring-2 hover:ring-rojo">
              <span className="text-xs font-medium tracking-wider text-rojo uppercase">{r.seccion}</span>
              <span className="mt-0.5 block font-medium">{r.titulo}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-gris-437">{r.texto}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
