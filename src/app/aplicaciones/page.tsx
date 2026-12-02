import type { Metadata } from "next"
import { ListaAplicaciones } from "@/components/lista-aplicaciones"
import { CabeceraSeccion } from "@/components/titulo"

export const metadata: Metadata = { title: "Aplicaciones" }

export default function Aplicaciones() {
  return (
    <>
      <CabeceraSeccion antetitulo="Aplicaciones de marca UGT" titulo="Aplicaciones">
        Cómo se aplica la marca en papelería, documentos, entorno digital, redes y actos. Las plantillas oficiales (Word, firma de correo, marcas editables) se piden a la Oficina de la Marca.
      </CabeceraSeccion>
      <ListaAplicaciones />
    </>
  )
}
