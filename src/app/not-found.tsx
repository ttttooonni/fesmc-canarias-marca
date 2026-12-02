import Link from "next/link"

export default function NoEncontrada() {
  return (
    <div className="grid gap-4 py-16 text-center">
      <h1 className="text-4xl font-light">Página no encontrada</h1>
      <Link href="/" className="mx-auto inline-flex min-h-12 items-center rounded-xl bg-rojo px-5 font-medium text-white">Volver al inicio</Link>
    </div>
  )
}
