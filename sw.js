// 吉方位さんぽ: オフラインでも開けるようにするための仕組み（個人の入力内容は保存しません）
const V='kippo-v2';
const FILES=['hero.jpg','./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res&&res.ok){ const c=res.clone(); caches.open(V).then(x=>x.put(r,c)); } return res; }).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
