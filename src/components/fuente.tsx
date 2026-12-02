"use client"

import { useRef } from "react"
import { recurso } from "@/lib/rutas"
import { FileImage, X } from "./iconos"

/** Cita la página del manual y, si hay extracto, lo abre a pantalla completa. */
export function Fuente({ documento = "Manual de marca", pagina, apartado, imagen }: { documento?: string; pagina: number; apartado?: string; imagen?: string }) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const texto = `${documento} · ${apartado ? `${apartado} · ` : ""}pág. ${pagina}`
  if (!imagen) return <p className="text-xs text-gris-437">{texto}</p>
  return (
    <>
      <button type="button" onClick={() => dialogo.current?.showModal()} className="inline-flex min-h-11 items-center gap-1.5 text-left text-xs text-gris-437 underline decoration-gris-435 underline-offset-4 hover:text-rojo">
        <FileImage className="size-4 shrink-0" aria-hidden />
        {texto} · ver página
      </button>
      <dialog ref={dialogo} className="m-auto w-[min(96vw,1100px)] rounded-2xl bg-white p-0 shadow-2xl" aria-label={texto} onClick={(e) => e.target === dialogo.current && dialogo.current?.close()}>
        <div className="flex items-center justify-between gap-3 border-b border-gris-435/50 px-4 py-2">
          <p className="text-sm font-medium">{texto}</p>
          <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-papel" onClick={() => dialogo.current?.close()} aria-label="Cerrar">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={recurso(imagen)} alt={`Extracto: ${texto}`} className="block h-auto w-full" loading="lazy" />
        <p className="px-4 py-2 text-xs text-gris-437">Extracto del material oficial de UGT, solo como referencia.</p>
      </dialog>
    </>
  )
}
