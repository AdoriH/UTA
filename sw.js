// Garde le dictionnaire japonais sur le téléphone
self.addEventListener("fetch", e=>{
  if(!e.request.url.startsWith("https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/")) return;
  e.respondWith(caches.open("kuromoji-012").then(async c=>{
    const hit = await c.match(e.request);
    if(hit) return hit;
    const r = await fetch(e.request);
    if(r.ok) c.put(e.request, r.clone());
    return r;
  }));
});
