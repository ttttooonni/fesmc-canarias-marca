import { recurso } from "@/lib/rutas"

/* eslint-disable @next/next/no-img-element */
export function LogoFesmc({ className = "", variante = "transparente", alt = "UGT FeSMC Canarias" }: { className?: string; variante?: "transparente" | "web" | "cian"; alt?: string }) {
  const archivo = variante === "cian" ? "/logos/oficiales/fesmc-canarias-sobre-cian.webp" : variante === "web" ? "/logos/oficiales/fesmc-canarias.webp" : "/logos/oficiales/fesmc-canarias-1400.webp"
  return <img src={recurso(archivo)} alt={alt} className={className} decoding="async" draggable={false} />
}

/** Símbolo oficial: con volumen (policromático) o plano (monocromático). */
export function SimboloUgt({ className = "", mono = false, alt = "" }: { className?: string; mono?: boolean; alt?: string }) {
  return <img src={recurso(mono ? "/logos/oficiales/simbolo-ugt-plano.webp" : "/logos/oficiales/simbolo-ugt-volumen.webp")} alt={alt} className={className} decoding="async" draggable={false} />
}

export function LogoOficialImg({ archivo, className = "", alt = "" }: { archivo: string; className?: string; alt?: string }) {
  return <img src={recurso(`/logos/oficiales/${archivo}.webp`)} alt={alt} className={className} decoding="async" loading="lazy" draggable={false} />
}
