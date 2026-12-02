"use client"

import { useState } from "react"
import { Check, Copy } from "./iconos"

export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto)
      return true
    }
  } catch {
    // Probamos el método clásico.
  }
  try {
    const area = document.createElement("textarea")
    area.value = texto
    area.setAttribute("readonly", "")
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand("copy")
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export function BotonCopiar({ texto, etiqueta, descripcion, className = "", variante = "suave" }: { texto: string; etiqueta: string; descripcion?: string; className?: string; variante?: "suave" | "solido" | "chip" }) {
  const [estado, setEstado] = useState<"" | "ok" | "error">("")
  const estilos = {
    suave: "min-h-11 rounded-xl bg-papel px-3 text-sm font-medium text-gris-438 hover:bg-rojo-suave",
    solido: "min-h-12 rounded-xl bg-rojo px-4 text-base font-medium text-white hover:bg-rojo-oscuro",
    chip: "min-h-11 rounded-full border border-gris-435 bg-white px-3 text-sm text-gris-438 hover:border-rojo",
  }[variante]
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 transition-colors ${estilos} ${className}`}
      aria-label={descripcion || `Copiar ${etiqueta}`}
      onClick={async () => {
        const ok = await copiarTexto(texto)
        setEstado(ok ? "ok" : "error")
        window.setTimeout(() => setEstado(""), 1800)
      }}
    >
      {estado === "ok" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span>{estado === "ok" ? "Copiado" : estado === "error" ? "No se pudo copiar" : etiqueta}</span>
      <span className="sr-only" aria-live="polite">{estado === "ok" ? `${etiqueta} copiado` : ""}</span>
    </button>
  )
}
