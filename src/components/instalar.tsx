"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { Download } from "./iconos"

type PromptInstalacion = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> }

const nada = () => () => {}
const esIos = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
const instalada = () => window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as { standalone?: boolean }).standalone)

export function PanelInstalar() {
  const [prompt, setPrompt] = useState<PromptInstalacion | null>(null)
  const [hecho, setHecho] = useState(false)
  const ios = useSyncExternalStore(nada, esIos, () => false)
  const yaInstalada = useSyncExternalStore(nada, instalada, () => false)

  useEffect(() => {
    const guardar = (e: Event) => {
      e.preventDefault()
      setPrompt(e as PromptInstalacion)
    }
    window.addEventListener("beforeinstallprompt", guardar)
    return () => window.removeEventListener("beforeinstallprompt", guardar)
  }, [])

  if (yaInstalada || hecho) {
    return <p className="rounded-2xl bg-papel p-4 text-sm">La guía ya está instalada en este dispositivo y funciona sin conexión.</p>
  }

  return (
    <section className="rounded-2xl bg-papel p-5" aria-labelledby="instalar-titulo">
      <h2 id="instalar-titulo" className="flex items-center gap-2 text-lg font-medium text-gris-438">
        <Download className="size-5 text-rojo" aria-hidden /> Instalar en el móvil u ordenador
      </h2>
      <p className="mt-1 text-sm text-gris-437">Queda como una app con el símbolo de UGT y se puede consultar sin cobertura.</p>
      {prompt ? (
        <button
          type="button"
          className="mt-4 min-h-12 w-full rounded-xl bg-rojo px-4 text-base font-medium text-white hover:bg-rojo-oscuro"
          onClick={async () => {
            await prompt.prompt()
            const r = await prompt.userChoice
            if (r.outcome === "accepted") setHecho(true)
          }}
        >
          Instalar ahora
        </button>
      ) : ios ? (
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
          <li>En Safari, pulsa <strong>Compartir</strong> (el cuadrado con la flecha).</li>
          <li>Elige <strong>Añadir a pantalla de inicio</strong>.</li>
          <li>Confirma con <strong>Añadir</strong>.</li>
        </ol>
      ) : (
        <p className="mt-3 text-sm">En Chrome o Edge, abre el menú del navegador y elige <strong>Instalar aplicación</strong> o <strong>Añadir a pantalla de inicio</strong>.</p>
      )}
    </section>
  )
}
