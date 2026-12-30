const PREFIX='b737-edto-study:'+self.registration.scope+':';
const CACHE=PREFIX+'v2';
const SHELL=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith(PREFIX)&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>{const cached=await c.match(e.request);if(cached)return cached;try {const response=await fetch(e.request);if(response.ok)await c.put(e.request,response.clone());return response}catch(error){if(e.request.mode==='navigate')return await c.match('./index.html')||Response.error();return Response.error()}}))});
