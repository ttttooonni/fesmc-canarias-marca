export type Valor = { texto: string; color: string }

export const ugtEs: Valor[] = [
  { texto: "fuerte, vanguardista y humana", color: "#E4002B" },
  { texto: "reivindicativa, negociadora y cercana", color: "#FF8200" },
  { texto: "independiente, solidaria y diversa", color: "#FFD100" },
  { texto: "ecológica, democrática y legítima", color: "#319B42" },
  { texto: "europeísta e internacionalista", color: "#385E9D" },
  { texto: "feminista, igualitaria e inclusiva", color: "#87189D" },
]

export type Mensaje = {
  id: string
  tema: "Identidad" | "Valores" | "Progreso" | "Diversidad" | "Comunicación"
  texto: string
  hashtags: string[]
  fuente: string
}

export const mensajes: Mensaje[] = [
  {
    id: "lema",
    tema: "Identidad",
    texto: "UGT, comprometidos con el progreso social.",
    hashtags: ["aLaOfensiva"],
    fuente: "Argumentario, pág. 1 · vídeo de marca",
  },
  {
    id: "siempre",
    tema: "Identidad",
    texto: "Desde siempre y para siempre. Estamos comprometidos con el progreso social, y evolución es progreso.",
    hashtags: ["somosUGT"],
    fuente: "Vídeo de marca «Somos UGT»",
  },
  {
    id: "ugt-es",
    tema: "Valores",
    texto:
      "UGT es fuerte, vanguardista y humana; reivindicativa, negociadora y cercana; independiente, solidaria y diversa; ecológica, democrática y legítima; europeísta e internacionalista; feminista, igualitaria e inclusiva.",
    hashtags: [],
    fuente: "Argumentario, pág. 2",
  },
  {
    id: "hechos",
    tema: "Progreso",
    texto: "Convertimos palabras en hechos y reivindicaciones en realidades.",
    hashtags: ["Redvolución"],
    fuente: "Argumentario, pág. 6",
  },
  {
    id: "revitalizamos",
    tema: "Progreso",
    texto: "Nos revitalizamos ante el progreso: ampliar, convertir y adaptar para ser más visibles, más claros y más entendibles.",
    hashtags: [],
    fuente: "Argumentario, pág. 9",
  },
  {
    id: "digital",
    tema: "Progreso",
    texto: "Nos adaptamos a los usos digitales y a la nueva sociedad.",
    hashtags: [],
    fuente: "Argumentario, pág. 7",
  },
  {
    id: "acuerdos",
    tema: "Progreso",
    texto: "Los acuerdos, los derechos y el entorno: convenios, salario mínimo, ERTEs, conciliación, igualdad, LGTBI, convivencia, medio ambiente y transición justa.",
    hashtags: [],
    fuente: "Argumentario, pág. 3",
  },
  {
    id: "pluralidad",
    tema: "Diversidad",
    texto: "En pluralidad, evolucionamos. Somos LGTBI, somos ecologistas, somos UGT.",
    hashtags: ["somosUGT"],
    fuente: "Vídeo de marca «Somos UGT»",
  },
  {
    id: "vanguardia",
    tema: "Diversidad",
    texto: "Somos vanguardia: UGT LGTBI, Mujer trabajadora y Medio Ambiente, comprometidos con el progreso social.",
    hashtags: ["Redvolución"],
    fuente: "Argumentario, pág. 13–14",
  },
  {
    id: "otra-mirada",
    tema: "Identidad",
    texto: "«El país requiere otra mirada. Tenemos una oportunidad». Pepe Álvarez",
    hashtags: [],
    fuente: "Argumentario, pág. 12",
  },
  {
    id: "habla-ugt",
    tema: "Comunicación",
    texto: "La comunicación inclusiva no deja a nadie fuera del mensaje: las personas trabajadoras. Lo que decimos no es ajeno: habla la UGT.",
    hashtags: [],
    fuente: "Decálogo FeSMC-UGT, punto 8",
  },
  {
    id: "mensaje-corto",
    tema: "Comunicación",
    texto: "Mensajes cortos, concisos, contundentes e inclusivos. Si no lo sabes, no lo inventes: lo buscamos y te respondemos.",
    hashtags: [],
    fuente: "Decálogo FeSMC-UGT, punto 6",
  },
]

export const temas = ["Identidad", "Valores", "Progreso", "Diversidad", "Comunicación"] as const

export const frasesVideo = [
  "Desde siempre y para siempre",
  "Estamos comprometidos con el progreso social",
  "…y evolución es progreso",
  "UGT",
  "en pluralidad",
  "evolucionamos",
  "somos LGTBI",
  "somos ecologistas",
  "somos UGT",
  "UGT, comprometidos con el progreso social",
]
