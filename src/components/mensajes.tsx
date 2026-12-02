"use client"

import { useState } from "react"
import { mensajes, temas } from "@/lib/argumentario"
import { enlaceWhatsApp, textoMensaje } from "@/lib/whatsapp"
import { BotonCopiar } from "./copiar"
import { Share2 } from "./iconos"

export function Mensajes() {
  const [tema, setTema] = useState<(typeof temas)[number] | "Todos">("Todos")
  const [hashtags, setHashtags] = useState(true)
  const [firma, setFirma] = useState(true)
  const visibles = tema === "Todos" ? mensajes : mensajes.filter((m) => m.tema === tema)
  return (
    <>
      <div className="mb-5 grid gap-3">
        <div role="group" aria-label="Filtrar por tema" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {(["Todos", ...temas] as const).map((t) => (
            <button key={t} type="button" aria-pressed={tema === t} onClick={() => setTema(t)} className="min-h-11 shrink-0 rounded-full border border-gris-435 px-4 text-sm font-medium aria-pressed:border-rojo aria-pressed:bg-rojo aria-pressed:text-white">
              {t}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2">
            <input type="checkbox" className="size-5 accent-[#E4002B]" checked={hashtags} onChange={(e) => setHashtags(e.target.checked)} />
            Añadir hashtags
          </label>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2">
            <input type="checkbox" className="size-5 accent-[#E4002B]" checked={firma} onChange={(e) => setFirma(e.target.checked)} />
            Firmar como UGT FeSMC Canarias
          </label>
        </div>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {visibles.map((m) => {
          const texto = textoMensaje(m.texto, { hashtags: hashtags ? m.hashtags : [], firma })
          return (
            <li key={m.id} id={`m-${m.id}`} className="aparecer flex scroll-mt-24 flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-gris-435/60">
              <p className="text-xs font-medium tracking-wider text-rojo uppercase">{m.tema}</p>
              <p className="text-xl leading-snug font-light whitespace-pre-line text-gris-438">{texto}</p>
              <p className="text-xs text-gris-437">Fuente: {m.fuente}</p>
              <div className="mt-auto grid grid-cols-2 gap-2">
                <BotonCopiar texto={texto} etiqueta="Copiar" descripcion="Copiar el mensaje" />
                <a href={enlaceWhatsApp(texto)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1F7A4D] px-3 text-sm font-medium text-white hover:bg-[#17603c]">
                  <Share2 className="size-4" aria-hidden /> WhatsApp
                </a>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
