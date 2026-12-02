import type { Metadata } from "next"
import { Buscador } from "@/components/buscador"
import { CabeceraSeccion } from "@/components/titulo"

export const metadata: Metadata = { title: "Buscar" }

export default function Pagina() {
  return (
    <>
      <CabeceraSeccion antetitulo="Toda la guía" titulo="Buscar" />
      <Buscador />
    </>
  )
}
