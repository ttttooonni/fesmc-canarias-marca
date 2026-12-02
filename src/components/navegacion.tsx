"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { secciones } from "@/lib/rutas"
import { BookOpen, ClipboardCheck, Download, Home, LayoutGrid, Megaphone, Palette, Search } from "./iconos"
import { LogoFesmc } from "./logo"

const iconos: Record<string, typeof Home> = {
  "/": Home,
  "/marca/": Palette,
  "/aplicaciones/": LayoutGrid,
  "/argumentario/": Megaphone,
  "/decalogo/": ClipboardCheck,
  "/recursos/": Download,
}

function activa(ruta: string, actual: string) {
  const limpia = actual.endsWith("/") ? actual : `${actual}/`
  return ruta === "/" ? limpia === "/" : limpia.startsWith(ruta)
}

export function Cabecera() {
  const actual = usePathname() || "/"
  return (
    <header className="sticky top-0 z-30 border-b border-gris-435/50 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex shrink-0 items-center rounded-lg py-2" aria-label="Inicio · Guía de marca UGT FeSMC Canarias">
          <LogoFesmc className="h-8 w-auto sm:h-9" alt="" />
        </Link>
        <nav aria-label="Secciones" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {secciones.map((s) => (
              <li key={s.ruta}>
                <Link
                  href={s.ruta}
                  aria-current={activa(s.ruta, actual) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium text-gris-438 hover:bg-papel aria-[current=page]:bg-rojo aria-[current=page]:text-white"
                >
                  {s.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/buscar/" className="ml-auto grid size-11 place-items-center rounded-full text-gris-438 hover:bg-papel lg:ml-1" aria-label="Buscar en la guía" aria-current={activa("/buscar/", actual) ? "page" : undefined}>
          <Search className="size-5" aria-hidden />
        </Link>
        <Link href="/test-logo/" className="hidden min-h-11 items-center gap-1.5 rounded-full border border-gris-435 px-3 text-sm font-medium hover:border-rojo sm:inline-flex" aria-current={activa("/test-logo/", actual) ? "page" : undefined}>
          <BookOpen className="size-4 text-rojo" aria-hidden /> Test del logo
        </Link>
      </div>
    </header>
  )
}

export function BarraInferior() {
  const actual = usePathname() || "/"
  return (
    <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-30 border-t border-gris-435/60 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="mx-auto grid max-w-xl grid-cols-6">
        {secciones.map((s) => {
          const Icono = iconos[s.ruta]
          const on = activa(s.ruta, actual)
          return (
            <li key={s.ruta}>
              <Link href={s.ruta} aria-current={on ? "page" : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-1 px-0.5 text-[11px] leading-tight font-medium ${on ? "text-rojo" : "text-gris-437"}`}>
                <span className={`grid h-7 w-11 place-items-center rounded-full ${on ? "bg-rojo-suave" : ""}`}>
                  <Icono className="size-5" aria-hidden />
                </span>
                {s.corto}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
