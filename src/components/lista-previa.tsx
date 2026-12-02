"use client"

import { useEffect, useState } from "react"
import { alternar, CLAVE_LISTA, estadoVacio, leerEstado, listaPrePublicacion, progreso, resumenLista, type EstadoLista } from "@/lib/decalogo"
import { enlaceWhatsApp } from "@/lib/whatsapp"
import { BotonCopiar } from "./copiar"
import { RotateCcw, Share2 } from "./iconos"

export function ListaPrevia() {
  const [estado, setEstado] = useState<EstadoLista>(estadoVacio)
  const [cargado, setCargado] = useState(false)

  useEffect(() => {
    let guardado: string | null = null
    try {
      guardado = localStorage.getItem(CLAVE_LISTA)
    } catch {
      // Sin almacenamiento: la lista funciona igual, sin guardar.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEstado(leerEstado(guardado))
    setCargado(true)
  }, [])

  useEffect(() => {
    if (!cargado) return
    try {
      localStorage.setItem(CLAVE_LISTA, JSON.stringify(estado))
    } catch {
      // Ignorado.
    }
  }, [estado, cargado])

  const p = progreso(estado)
  const resumen = resumenLista(estado)
  return (
    <div className="grid gap-4 rounded-3xl bg-papel p-4 sm:p-6">
      <label className="grid gap-1.5 text-sm font-medium">
        ¿Qué vas a publicar?
        <input
          type="text"
          value={estado.pieza}
          maxLength={140}
          placeholder="Ej.: post sobre el convenio de contact center"
          onChange={(e) => setEstado({ ...estado, pieza: e.target.value })}
          className="min-h-12 rounded-xl border border-gris-435 bg-white px-3 text-base font-normal"
        />
      </label>
      <div>
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-medium">{p.listo ? "¡Lista para publicar!" : `${p.hechos} de ${p.total} revisados`}</span>
          <span className="text-gris-437">{p.porcentaje} %</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.porcentaje} aria-label="Progreso de la revisión">
          <div className={`h-full rounded-full transition-all ${p.listo ? "bg-[#319B42]" : "bg-rojo"}`} style={{ width: `${p.porcentaje}%` }} />
        </div>
      </div>
      <ul className="grid gap-2">
        {listaPrePublicacion.map((item) => {
          const marcado = estado.marcados.includes(item.id)
          return (
            <li key={item.id}>
              <label className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl bg-white p-3 ring-1 ${marcado ? "ring-[#319B42]" : "ring-gris-435/60"}`}>
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#319B42]" checked={marcado} onChange={() => setEstado(alternar(estado, item.id))} />
                <span className="text-sm">
                  {item.texto}
                  <span className="block text-xs text-gris-437">{item.origen}</span>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      <div className="grid gap-2 sm:grid-cols-3">
        <BotonCopiar texto={resumen} etiqueta="Copiar resumen" variante="suave" className="bg-white" />
        <a href={enlaceWhatsApp(resumen)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1F7A4D] px-3 text-sm font-medium text-white">
          <Share2 className="size-4" aria-hidden /> Enviar por WhatsApp
        </a>
        <button type="button" onClick={() => setEstado({ ...estadoVacio })} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-medium ring-1 ring-gris-435">
          <RotateCcw className="size-4" aria-hidden /> Empezar otra pieza
        </button>
      </div>
      <p className="text-xs text-gris-437">Se guarda solo en este dispositivo (almacenamiento local del navegador).</p>
    </div>
  )
}
