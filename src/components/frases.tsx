"use client"

import { useEffect, useState } from "react"
import { frasesVideo } from "@/lib/argumentario"

/** Secuencia del vídeo «Somos UGT» con el punto rojo. Respeta «reducir movimiento». */
export function FrasesVideo() {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  useEffect(() => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducir || pausa) return
    const t = window.setInterval(() => setI((n) => (n + 1) % frasesVideo.length), 2200)
    return () => window.clearInterval(t)
  }, [pausa])
  return (
    <div className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-papel px-4 py-3">
      <p key={i} className="aparecer punto-rojo text-lg font-light text-gris-438 sm:text-xl" aria-live="off">
        {frasesVideo[i]}
      </p>
      <button type="button" onClick={() => setPausa((p) => !p)} className="min-h-11 shrink-0 rounded-full px-3 text-xs font-medium text-gris-437 hover:bg-white" aria-pressed={pausa}>
        {pausa ? "Seguir" : "Pausar"}
      </button>
    </div>
  )
}
