export type Categoria = "Papelería" | "Ofimática" | "Digital" | "Redes sociales" | "Actos" | "Merchandising"

export type Aplicacion = {
  id: string
  titulo: string
  categoria: Categoria
  resumen: string
  claves: string[]
  imagen: string
  pagina: number
  apartado: string
}

export const categorias: Categoria[] = ["Papelería", "Ofimática", "Digital", "Redes sociales", "Actos", "Merchandising"]

export const aplicaciones: Aplicacion[] = [
  {
    id: "papeleria-federaciones",
    titulo: "Papelería de Federaciones",
    categoria: "Papelería",
    resumen: "Carta, sobre DIN DL, tarjetón y tarjeta de visita con la marca de la federación.",
    claves: [
      "Carta DIN A4: «Unión General de Trabajadoras y Trabajadores» en Roboto Medium 11 pt",
      "Dirección en Roboto Light 8,5 pt y web en Roboto Regular 14 pt",
      "Impresión en CMYK: marca en CMYK, resto en Pantone 185 y 437",
    ],
    imagen: "/paginas/aplic-27.webp",
    pagina: 27,
    apartado: "1.23–1.25",
  },
  {
    id: "tarjeta-visita",
    titulo: "Tarjeta de visita",
    categoria: "Papelería",
    resumen: "Anverso blanco con la marca de la federación y reverso rojo con la versión negativa.",
    claves: [
      "85 × 55 mm",
      "Nombre: Roboto Light 9 pt · Cargo: Roboto Medium 8 pt",
      "Dirección: Roboto Light 7 pt · Web: Roboto Regular 10 pt",
      "Incluye @redes y web (ej.: www.fesmcugt.org)",
    ],
    imagen: "/paginas/aplic-30.webp",
    pagina: 30,
    apartado: "1.26",
  },
  {
    id: "papeleria-territorial",
    titulo: "Papelería de Uniones Territoriales",
    categoria: "Papelería",
    resumen: "El mismo sistema con la marca territorial (UGT + bandera).",
    claves: ["Carta, sobres, tarjetón, tarjeta, carpeta y portafolios", "Mismas cotas y tipografías que la papelería confederal"],
    imagen: "/paginas/aplic-16.webp",
    pagina: 16,
    apartado: "1.12",
  },
  {
    id: "carta-articulo",
    titulo: "Carta y artículo",
    categoria: "Ofimática",
    resumen: "Plantillas Word en DIN A4 para cartas y artículos.",
    claves: [
      "Mecanografiado: dirección y fecha en Arial 10 pt",
      "Bloque de texto en Arial 11 pt, interlineado sencillo",
      "Las plantillas se piden a la Oficina de la Marca",
    ],
    imagen: "/paginas/aplic-39.webp",
    pagina: 39,
    apartado: "2.01",
  },
  {
    id: "comunicado-prensa",
    titulo: "Comunicado y nota de prensa",
    categoria: "Ofimática",
    resumen: "DIN A4 con banda roja vertical que identifica el tipo de documento.",
    claves: ["Comunicado de prensa y nota de prensa con el mismo sistema", "También hay circular, carta circular, previsiones informativas, nota interna e informes", "Plantilla Word en la Oficina de la Marca"],
    imagen: "/paginas/aplic-41.webp",
    pagina: 41,
    apartado: "2.03",
  },
  {
    id: "conjunto-ccoo",
    titulo: "Carta y documento conjunto UGT-CCOO",
    categoria: "Ofimática",
    resumen: "Las dos marcas a la misma altura, cada una en su lado.",
    claves: ["DIN A4", "Sigue las reglas de convivencia de marcas (manual, cap. 6)"],
    imagen: "/paginas/aplic-44.webp",
    pagina: 44,
    apartado: "2.06",
  },
  {
    id: "firma-correo",
    titulo: "Firma de correo electrónico",
    categoria: "Digital",
    resumen: "Firma normalizada con la marca UGT y los datos de contacto.",
    claves: [
      "Nombre, cargo y teléfonos: Arial 10/12,5 pt",
      "«Unión General de Trabajadoras y Trabajadores»: Arial Bold 11 pt",
      "Dirección y web: Arial 9 pt",
      "Plantilla Word en la Oficina de la Marca",
    ],
    imagen: "/paginas/aplic-51.webp",
    pagina: 51,
    apartado: "4.01",
  },
  {
    id: "rrss",
    titulo: "Perfiles de redes sociales",
    categoria: "Redes sociales",
    resumen: "Avatar específico con la marca dentro de un círculo o cuadrado rojo para Instagram, Facebook y X.",
    claves: [
      "El uso de esta marca es exclusivo para estos soportes",
      "La marca va centrada con sus márgenes fijos (cotas en fracciones de a)",
      "Avatar e imagen de cabecera coherentes con la identidad",
    ],
    imagen: "/paginas/aplic-52.webp",
    pagina: 52,
    apartado: "4.02",
  },
  {
    id: "banderas",
    titulo: "Banderas",
    categoria: "Actos",
    resumen: "Banderas blancas, rojas y temáticas (LGTBI, morada, verde) para actos y manifestaciones.",
    claves: ["70 × 45 cm: marca UGT de 62 cm de ancho", "100 × 70 cm: marca UGT de 88 cm de ancho"],
    imagen: "/paginas/aplic-54.webp",
    pagina: 54,
    apartado: "5.01",
  },
  {
    id: "roll-up",
    titulo: "Roll up",
    categoria: "Actos",
    resumen: "Roll up horizontal y vertical con la marca y la web.",
    claves: ["850 × 2.000 mm", "Versiones con marcas temáticas (pág. 58)"],
    imagen: "/paginas/aplic-57.webp",
    pagina: 57,
    apartado: "5.04",
  },
  {
    id: "tarjetas-empleado",
    titulo: "Tarjetas de empleado, visitas y lanyard",
    categoria: "Merchandising",
    resumen: "Acreditaciones con la marca y lanyard con la trama de multiplicidad.",
    claves: ["Tarjeta 85 × 54 mm", "Lanyard 900 × 15 mm", "Degradados de las formas curvas iguales a los de la marca"],
    imagen: "/paginas/aplic-46.webp",
    pagina: 46,
    apartado: "3.01",
  },
  {
    id: "elementos-marca",
    titulo: "Elementos de marca",
    categoria: "Merchandising",
    resumen: "Funda de móvil, bolígrafo, memoria USB y paraguas en rojo corporativo.",
    claves: ["Marca en negativo sobre rojo 185 C", "Útil para el «merchandising que no se queda en casa» del decálogo"],
    imagen: "/paginas/aplic-47.webp",
    pagina: 47,
    apartado: "3.02",
  },
  {
    id: "chapas",
    titulo: "Chapas",
    categoria: "Merchandising",
    resumen: "Chapas blancas, rojas y temáticas: la marca presente sin parecer un photocall.",
    claves: ["Dos versiones de composición", "Versiones LGTBI, morada y verde"],
    imagen: "/paginas/aplic-48.webp",
    pagina: 48,
    apartado: "3.03",
  },
]
