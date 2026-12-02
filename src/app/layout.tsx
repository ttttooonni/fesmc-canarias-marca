import "@fontsource/roboto/300.css"
import "@fontsource/roboto/400.css"
import "@fontsource/roboto/500.css"
import "@fontsource/roboto/700.css"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import Link from "next/link"
import { EstadoRed } from "@/components/estado-red"
import { BarraInferior, Cabecera } from "@/components/navegacion"
import { RegistroSw } from "@/components/registro-sw"
import { recurso } from "@/lib/rutas"

export const metadata: Metadata = {
  title: { default: "Guía de marca · UGT FeSMC Canarias", template: "%s · Guía de marca UGT FeSMC Canarias" },
  description: "Guía de marca y comunicación del equipo de UGT FeSMC Canarias: colores, tipografía, logos, aplicaciones, argumentario y decálogo. Funciona sin conexión.",
  manifest: recurso("/manifest.webmanifest"),
  applicationName: "Marca FeSMC Canarias",
  appleWebApp: { capable: true, title: "Marca FeSMC", statusBarStyle: "default" },
  icons: { apple: recurso("/icons/apple-touch-icon.png") },
}

export const viewport: Viewport = {
  themeColor: "#E4002B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh">
        <a href="#contenido" className="sr-only z-50 rounded-lg bg-rojo px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Saltar al contenido
        </a>
        <EstadoRed />
        <Cabecera />
        <main id="contenido" className="mx-auto max-w-6xl px-4 pt-6 pb-28 lg:pb-16">
          {children}
        </main>
        <footer className="border-t border-gris-435/50 bg-papel pb-24 lg:pb-0">
          <div className="mx-auto grid max-w-6xl gap-2 px-4 py-6 text-xs text-gris-437">
            <p>
              Contenido basado en el <strong>Manual de marca</strong> y las <strong>Aplicaciones de marca</strong> de UGT (Vicesecretaría General de Organización y Secretaría de Comunicación, Redes Sociales y Agenda Digital, nov. 2021), el argumentario «a la ofensiva» (marzo 2021) y el Decálogo de comunicación de FeSMC-UGT. Marcas, logotipos y textos pertenecen a la Unión General de Trabajadoras y Trabajadores (UGT).
            </p>
            <p>
              Guía de consulta interna del equipo de comunicación de UGT FeSMC Canarias. Ante cualquier duda, manda la Oficina de la Marca de UGT. · <Link href="/recursos/#acerca" className="underline underline-offset-2">Acerca de esta guía</Link>
            </p>
          </div>
        </footer>
        <BarraInferior />
        <RegistroSw />
      </body>
    </html>
  )
}
