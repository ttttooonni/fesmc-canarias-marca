import { contraste, formatosParaCopiar, type Color } from "@/lib/colores"
import { BotonCopiar } from "./copiar"

export function TarjetaColor({ color, grande = false }: { color: Color; grande?: boolean }) {
  const fondo = color.hex ? `#${color.hex}` : color.muestra || "#ccc"
  const textoSobre = color.hex && contraste(color.hex, "FFFFFF") >= 4.5 ? "#FFFFFF" : "#584446"
  const ratio = color.hex ? Math.max(contraste(color.hex, "FFFFFF"), contraste(color.hex, "584446")) : 0
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gris-435/60">
      <div className={`flex flex-col justify-end p-4 ${grande ? "min-h-44" : "min-h-28"}`} style={{ background: fondo, color: textoSobre }}>
        <p className="text-sm opacity-90">{color.nombre}</p>
        <p className={`${grande ? "text-3xl" : "text-xl"} font-light`}>{color.pantone}</p>
        {!color.hex ? <p className="mt-1 text-xs">Muestra orientativa</p> : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <dl className="grid grid-cols-[4.5rem_1fr] gap-x-2 gap-y-1 text-sm">
          <dt className="text-gris-437">HEX</dt>
          <dd className="font-mono">{color.hex ? `#${color.hex}` : "—"}</dd>
          <dt className="text-gris-437">RGB</dt>
          <dd className="font-mono">{color.rgb || "—"}</dd>
          <dt className="text-gris-437">CMYK</dt>
          <dd className="font-mono">{color.cmyk || "—"}</dd>
        </dl>
        <p className="text-sm text-gris-437">{color.uso}</p>
        {color.nota ? <p className="rounded-lg bg-papel p-2 text-xs text-gris-437">{color.nota}</p> : null}
        <div className="mt-auto flex flex-wrap gap-2" aria-label={`Copiar valores de ${color.pantone}`}>
          {formatosParaCopiar(color).map((f) => (
            <BotonCopiar key={f.etiqueta} texto={f.valor} etiqueta={f.etiqueta} descripcion={`Copiar ${f.etiqueta} de ${color.pantone}: ${f.valor}`} variante="chip" />
          ))}
        </div>
        <p className="text-xs text-gris-437">
          Manual {color.apartado} · pág. {color.pagina}
          {ratio ? ` · contraste con texto ${textoSobre === "#FFFFFF" ? "blanco" : "gris 438"}: ${ratio.toFixed(1)}:1` : ""}
        </p>
      </div>
    </article>
  )
}
