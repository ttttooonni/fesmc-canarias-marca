"use client"

import Link from "next/link"
import { useState } from "react"
import { mensajeFinal, preguntas, puntuar } from "@/lib/test-logo"
import { EscenaLogo } from "./escena"
import { CheckCircle2, RotateCcw, XCircle } from "./iconos"

export function TestLogo() {
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState<Record<string, boolean>>({})
  const fin = paso >= preguntas.length
  if (fin) {
    const { aciertos, total } = puntuar(respuestas)
    return (
      <div className="grid gap-4 rounded-3xl bg-papel p-6 text-center">
        <p className="text-6xl font-light text-rojo">
          {aciertos}/{total}
        </p>
        <p className="text-xl">{mensajeFinal(aciertos, total)}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => { setPaso(0); setRespuestas({}) }} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-rojo px-5 font-medium text-white">
            <RotateCcw className="size-4" aria-hidden /> Repetir
          </button>
          <Link href="/marca/#usos" className="inline-flex min-h-12 items-center rounded-xl bg-white px-5 font-medium ring-1 ring-gris-435">Repasar usos</Link>
        </div>
      </div>
    )
  }
  const p = preguntas[paso]
  const respondida = p.id in respuestas
  const acierto = respuestas[p.id] === p.correcto
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <EscenaLogo escena={p.escena} etiqueta={p.contexto} />
      <div className="grid gap-4">
        <p className="text-sm text-gris-437">Caso {paso + 1} de {preguntas.length}</p>
        <p className="text-lg">{p.contexto}</p>
        <p className="font-medium">¿Está bien usado el logo?</p>
        <div className="grid grid-cols-2 gap-3">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              type="button"
              disabled={respondida}
              onClick={() => setRespuestas({ ...respuestas, [p.id]: v })}
              className={`min-h-14 rounded-xl text-lg font-medium ring-1 ring-gris-435 disabled:opacity-60 ${respondida && respuestas[p.id] === v ? "bg-gris-438 text-white" : "bg-white hover:ring-rojo"}`}
            >
              {v ? "Sí, correcto" : "No, incorrecto"}
            </button>
          ))}
        </div>
        {respondida ? (
          <div role="status" className={`rounded-2xl p-4 ${acierto ? "bg-[#e7f4ea]" : "bg-rojo-suave"}`}>
            <p className="flex items-center gap-2 font-medium">
              {acierto ? <CheckCircle2 className="size-5 text-[#1F7A4D]" aria-hidden /> : <XCircle className="size-5 text-rojo" aria-hidden />}
              {acierto ? "¡Bien visto!" : "No exactamente."} {p.correcto ? "Es un uso correcto." : "Es un uso incorrecto."}
            </p>
            <p className="mt-1 text-sm">{p.explicacion}</p>
            <p className="mt-1 text-xs text-gris-437">{p.referencia}</p>
            <button type="button" onClick={() => setPaso(paso + 1)} className="mt-3 min-h-12 w-full rounded-xl bg-rojo font-medium text-white">
              {paso + 1 < preguntas.length ? "Siguiente caso" : "Ver resultado"}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
