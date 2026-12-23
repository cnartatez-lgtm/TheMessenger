// This worker controls only this pilot's subdirectory. IndexedDB owns the
// binary packs on both HTTPS and private HTTP. Never cache unrelated pages.
const release="dd8aeb8d67462a75"
const resources=["assets/index-rzQ-Rl2L.js","assets/Cinzel-Dzu6Mfm8.ttf","assets/index-4vu_B649.css","index.html","llegada.html"]
const prefix='tm-patios:'+self.registration.scope+':'
const key=prefix+release
const home=new URL('index.html',self.registration.scope).href
const files=new Set(resources.map(path=>new URL(path,self.registration.scope).href))
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(key)
    await Promise.all([...files].map(async url=>{
      const r=await fetch(url,{cache:url.endsWith('.html')?'no-cache':'force-cache'})
      if(!r.ok)throw Error('No disponible')
      await cache.put(url,r)
    }))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==key)await caches.delete(old)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.search=''
  const exact=url.href===self.registration.scope?home:url.href
  if(!files.has(exact))return
  event.respondWith(caches.open(key).then(async cache=>{
    if(event.request.mode==='navigate'){
      try{
        const page=await fetch(event.request,{cache:'no-cache'})
        if(page.ok)return page
      }catch{/* Offline. Use the shell from this complete release. */}
    }
    return (await cache.match(exact))||fetch(event.request)
  }))
})
