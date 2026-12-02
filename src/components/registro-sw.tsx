"use client"

import { useEffect } from "react"
import { BASE } from "@/lib/rutas"

export function RegistroSw() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return
    navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/`, updateViaCache: "none" }).catch(() => {
      // Sin service worker la guía sigue funcionando en línea.
    })
  }, [])
  return null
}
