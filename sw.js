// لازم موجود علشان كروم يقبل تثبيت التطبيق. مابيخزنش حاجة، فالتحديثات بتوصل علطول.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
