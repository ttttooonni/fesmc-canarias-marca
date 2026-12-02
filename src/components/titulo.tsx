export function CabeceraSeccion({ antetitulo, titulo, children }: { antetitulo: string; titulo: string; children?: React.ReactNode }) {
  return (
    <header className="aparecer mb-8 max-w-3xl">
      <p className="text-xs font-medium tracking-[0.16em] text-rojo uppercase">{antetitulo}</p>
      <h1 className="mt-2 text-4xl font-light tracking-tight text-gris-438 sm:text-5xl">
        <span className="punto-rojo">{titulo}</span>
      </h1>
      {children ? <div className="mt-3 text-base leading-relaxed text-gris-437 sm:text-lg">{children}</div> : null}
    </header>
  )
}

export function TituloBloque({ id, titulo, children }: { id: string; titulo: string; children?: React.ReactNode }) {
  return (
    <div className="mb-5 max-w-3xl">
      <h2 id={id} className="scroll-mt-24 text-2xl font-medium text-gris-438 sm:text-3xl">
        {titulo}
      </h2>
      {children ? <div className="mt-1.5 text-sm leading-relaxed text-gris-437 sm:text-base">{children}</div> : null}
    </div>
  )
}
