self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", e => e.waitUntil(clients.claim()))
self.addEventListener("fetch", e => {
  const r = e.request
  if (r.method !== "GET" || r.headers.has("range") || !r.url.startsWith(registration.scope)) return
  const big = r.url.includes("/assets/")
  e.respondWith(caches.open("iwan").then(async c => {
    const net = fetch(r.url, {cache: big ? "default" : "no-cache"}).then(res => {
      if (res.status === 200) c.put(r, res.clone())
      return res
    })
    if (!big) return net.catch(() => c.match(r, {ignoreSearch: true}).then(x => x || Response.error()))
    const hit = await c.match(r)
    if (!hit) return net
    e.waitUntil(net.catch(() => {}))
    return hit
  }))
})
