import type { Escena } from "@/lib/test-logo"
import { LogoFesmc, LogoOficialImg, SimboloUgt } from "./logo"

const caja = "relative grid aspect-[16/9] w-full place-items-center overflow-hidden rounded-2xl ring-1 ring-gris-435/60"

function LineasTexto({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-1.5 ${className}`} aria-hidden>
      <span className="h-2 w-4/5 rounded bg-gris-435" />
      <span className="h-2 w-full rounded bg-gris-435" />
      <span className="h-2 w-3/5 rounded bg-gris-435" />
    </div>
  )
}

export function EscenaLogo({ escena, etiqueta }: { escena: Escena; etiqueta?: string }) {
  const alt = etiqueta || "Ejemplo de uso del logo"
  switch (escena) {
    case "correcto-blanco":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[70%]" alt="" />
        </div>
      )
    case "correcto-cian":
      return (
        <div className={`${caja} bg-cian`} role="img" aria-label={alt}>
          <LogoFesmc variante="cian" className="h-full w-full object-cover" alt="" />
        </div>
      )
    case "deformado":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[55%] scale-x-[1.65]" alt="" />
        </div>
      )
    case "estirado":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[70%] scale-y-[2.2]" alt="" />
        </div>
      )
    case "recoloreado":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[70%] [filter:hue-rotate(150deg)_saturate(1.3)]" alt="" />
        </div>
      )
    case "girado":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[62%] -rotate-[18deg]" alt="" />
        </div>
      )
    case "sobre-rojo":
      return (
        <div className={`${caja} bg-rojo`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[70%]" alt="" />
        </div>
      )
    case "pequeno":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <div className="absolute inset-[8%] grid content-start gap-4">
            <span className="h-4 w-2/3 rounded bg-gris-438/80" aria-hidden />
            <LineasTexto />
            <LineasTexto />
          </div>
          <LogoFesmc className="absolute right-[6%] bottom-[7%] w-[11%]" alt="" />
        </div>
      )
    case "sin-aire":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <div className="absolute inset-0 flex items-start">
            <LogoFesmc className="w-[64%]" alt="" />
            <div className="mt-1 grid flex-1 gap-1.5 bg-gris-438 p-2" aria-hidden>
              <span className="h-2 w-full rounded bg-white/70" />
              <span className="h-2 w-4/5 rounded bg-white/70" />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-papel" aria-hidden />
        </div>
      )
    case "mono-digital":
      return (
        <div className={`${caja} bg-papel`} role="img" aria-label={alt}>
          <div className="flex w-[78%] items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white ring-2 ring-gris-435 sm:size-20">
              <SimboloUgt mono className="size-12 sm:size-16" />
            </span>
            <div className="grid flex-1 gap-2" aria-hidden>
              <span className="h-3 w-2/3 rounded bg-gris-438/80" />
              <span className="h-2 w-full rounded bg-gris-435" />
              <span className="h-2 w-1/2 rounded bg-gris-435" />
            </div>
          </div>
        </div>
      )
    case "negativo-oficial":
      return (
        <div className={`${caja} bg-rojo`} role="img" aria-label={alt}>
          <LogoOficialImg archivo="ugt-negativo-volumen" className="w-[62%]" alt="" />
        </div>
      )
    case "mancheta":
      return (
        <div className={`${caja} bg-white`} role="img" aria-label={alt}>
          <div className="bg-rojo pt-[3%] pr-[18%] pb-[9%] pl-[3%]">
            <LogoOficialImg archivo="ugt-negativo-plano" className="w-40 sm:w-48" alt="" />
          </div>
        </div>
      )
    case "foto-ruidosa":
      return (
        <div className={`${caja} foto-ruidosa`} role="img" aria-label={alt}>
          <LogoFesmc className="w-[70%]" alt="" />
        </div>
      )
  }
}
