# Guía de marca · UGT FeSMC Canarias

PWA sin servidor para el equipo de comunicación de UGT FeSMC Canarias: colores, tipografía, logotipo, fondos, usos correctos e incorrectos, reglas de federaciones y territorios, aplicaciones de marca, argumentario con mensajes para WhatsApp, decálogo de comunicación con lista «Antes de publicar» y un test de uso del logo.

**App:** https://ttttooonni.github.io/fesmc-canarias-marca/

- Next.js (exportación estática) en GitHub Pages, sin backend, sin cuentas y sin servicios de pago.
- Instalable (manifest + service worker) y funciona sin conexión.
- Tipografía Roboto autoalojada (la oficial gratuita del manual; Panton es comercial).
- La lista «Antes de publicar» se guarda solo en el navegador (localStorage).

## Desarrollo

```bash
npm ci
npm test
npm run lint
npx tsc --noEmit
NEXT_PUBLIC_BASE_PATH=/fesmc-canarias-marca npm run build   # genera out/
```

Cada push a `main` publica en GitHub Pages (`.github/workflows/pages.yml`).

## Contenido y derechos

Resumen del *Manual de marca* y las *Aplicaciones de marca* de UGT (nov. 2021), el argumentario «a la ofensiva» (marzo 2021), el *Decálogo de comunicación* de FeSMC-UGT y el vídeo «Somos UGT». Solo se incluyen extractos de páginas como referencia; los documentos completos no se publican.

**Marcas, logotipos, textos e imágenes pertenecen a la Unión General de Trabajadoras y Trabajadores (UGT).** Ante cualquier duda, manda el manual oficial y la Oficina de la Marca.
