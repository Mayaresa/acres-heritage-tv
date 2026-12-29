/* the book moved to acresalliance.org: clear the copy saved here and step aside */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('acres-alliance-')).map(n=>caches.delete(n)))).then(()=>registration.unregister())));
