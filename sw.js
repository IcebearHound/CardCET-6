const CACHE='cet6-word-solitaire-v2.0.1';
const FILES=['./','./index.html','./vocabulary-categories.js?v=2.0.1','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('cet6-word-solitaire-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET'||url.origin!==self.location.origin||!request.url.startsWith(self.registration.scope))return;
if(url.pathname.endsWith('/version.json')){event.respondWith(fetch(request,{cache:'no-store'}));return}
if(request.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(request,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}return response}catch(e){return await caches.match('./index.html')||Response.error()}})());return}
event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;const response=await fetch(request);if(response.ok&&url.pathname.endsWith('/vocabulary-categories.js')){const cache=await caches.open(CACHE);await cache.put(request,response.clone())}return response})())
});
