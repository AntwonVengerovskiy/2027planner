// Opens the planner with no signal, and shows notifications once they're switched on.
const C="planner-2027-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon-180.png"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url),font=u.host.endsWith("gstatic.com")||u.host==="fonts.googleapis.com";
  if(e.request.method!=="GET"||(u.origin!==location.origin&&!font))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(s=>s.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==="navigate"?caches.match("./"):Response.error()))));
});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.title||"2027 Planner",{body:d.body||"",icon:"icon-180.png",tag:d.tag}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(w=>w[0]?w[0].focus():self.clients.openWindow("./")))});
