import { recurso } from "@/lib/rutas"

/* eslint-disable @next/next/no-img-element */
export function LogoFesmc({ className = "", variante = "transparente", alt = "UGT FeSMC Canarias" }: { className?: string; variante?: "transparente" | "web" | "cian"; alt?: string }) {
  const archivo = variante === "cian" ? "/logos/logo-fesmc-canarias-cian.webp" : variante === "web" ? "/logos/logo-fesmc-canarias-web.webp" : "/logos/logo-fesmc-canarias-transparente.webp"
  return <img src={recurso(archivo)} alt={alt} className={className} decoding="async" draggable={false} />
}

export function SimboloUgt({ className = "", mono = false, alt = "" }: { className?: string; mono?: boolean; alt?: string }) {
  return <img src={recurso(mono ? "/logos/simbolo-ugt-mono-256.webp" : "/logos/simbolo-ugt-256.webp")} alt={alt} className={className} decoding="async" draggable={false} />
}
