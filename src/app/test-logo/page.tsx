import type { Metadata } from "next"
import { TestLogo } from "@/components/test"
import { CabeceraSeccion } from "@/components/titulo"

export const metadata: Metadata = { title: "¿Está bien usado el logo?" }

export default function Pagina() {
  return (
    <>
      <CabeceraSeccion antetitulo="Test rápido" titulo="¿Está bien usado el logo?">
        Casos habituales en redes, carteles y documentos. Cada respuesta explica la regla del manual.
      </CabeceraSeccion>
      <TestLogo />
    </>
  )
}
