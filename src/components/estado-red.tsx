"use client"

import { useSyncExternalStore } from "react"
import { WifiOff } from "./iconos"

function suscribir(cb: () => void) {
  window.addEventListener("online", cb)
  window.addEventListener("offline", cb)
  return () => {
    window.removeEventListener("online", cb)
    window.removeEventListener("offline", cb)
  }
}

export function EstadoRed() {
  const enLinea = useSyncExternalStore(suscribir, () => navigator.onLine, () => true)
  if (enLinea) return null
  return (
    <p role="status" className="flex items-center justify-center gap-2 bg-gris-438 px-4 py-1.5 text-center text-xs text-white">
      <WifiOff className="size-4" aria-hidden /> Sin conexión: estás viendo la copia guardada en el dispositivo.
    </p>
  )
}
