/* Service worker de la Guía de marca UGT FeSMC Canarias. */
const CACHE = "fesmc-marca-v1"

async function guardar(cache, url) {
  try {
    const r = await fetch(url, { cache: "reload" })
    if (r.ok) await cache.put(url, r.clone())
    return r
  } catch {
    return null
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      const scope = self.registration.scope
      let lista = []
      try {
        lista = await (await fetch(new URL("precache.json", scope), { cache: "reload" })).json()
      } catch {
        lista = ["", "offline.html"]
      }
      const estaticos = new Set()
      await Promise.all(
        lista.map(async (ruta) => {
          const url = new URL(ruta, scope).href
          const r = await guardar(cache, url)
          if (r && (r.headers.get("content-type") || "").includes("text/html")) {
            const html = await r.text()
            for (const m of html.matchAll(/["'(]([^"'()\s]*\/_next\/static\/[^"'()\s]+)/g)) estaticos.add(new URL(m[1].replace(/\\/g, ""), url).href)
          }
        }),
      )
      const fuentes = new Set()
      await Promise.all(
        [...estaticos].map(async (href) => {
          const r = await guardar(cache, href)
          if (r && href.endsWith(".css")) {
            const css = await r.text()
            for (const m of css.matchAll(/url\(([^)]+\.woff2)\)/g)) {
              const f = new URL(m[1].replace(/["']/g, ""), href).href
              if (/latin/.test(f) || !/(cyrillic|greek|vietnamese|math|symbols)/.test(f)) fuentes.add(f)
            }
          }
        }),
      )
      await Promise.all([...fuentes].map((f) => guardar(cache, f)))
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const claves = await caches.keys()
      await Promise.all(claves.filter((c) => c.startsWith("fesmc-marca-") && c !== CACHE).map((c) => caches.delete(c)))
      await self.clients.claim()
    })(),
  )
})

self.addEventListener("fetch", (event) => {
  const req = event.request
  if (req.method !== "GET") return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  const esNavegacion = req.mode === "navigate"
  if (esNavegacion) {
    event.respondWith(
      fetch(req)
        .then((r) => {
          if (r.ok) {
            const copia = r.clone()
            caches.open(CACHE).then((c) => c.put(req, copia))
          }
          return r
        })
        .catch(async () => {
          const c = await caches.open(CACHE)
          const scope = self.registration.scope
          const conBarra = url.pathname.endsWith("/") ? url.href : `${url.origin}${url.pathname}/`
          return (await c.match(req, { ignoreSearch: true })) || (await c.match(conBarra, { ignoreSearch: true })) || (await c.match(new URL("offline.html", scope))) || (await c.match(scope))
        }),
    )
    return
  }

  // Recursos: primero caché, si no red (y se guarda).
  event.respondWith(
    caches.open(CACHE).then(async (c) => {
      const guardado = await c.match(req, { ignoreSearch: url.pathname.includes("/_next/static/") })
      if (guardado) return guardado
      try {
        const r = await fetch(req)
        if (r.ok && (url.pathname.includes("/_next/static/") || /\.(png|webp|jpg|svg|woff2|json|webmanifest)$/.test(url.pathname))) await c.put(req, r.clone())
        return r
      } catch {
        return new Response("", { status: 504, statusText: "Sin conexión" })
      }
    }),
  )
})
