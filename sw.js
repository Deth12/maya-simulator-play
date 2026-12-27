/* Cache only this game's shell; network remains authoritative whenever available. */
const CACHE = `maya-shell-v3:${new URL(self.registration.scope).pathname}`;
const SHELL = ['./', './manifest.webmanifest', './icons/maya-192.png', './icons/maya-512.png', './icons/maya-180.png', './assets/maya.glb', './assets/owner.glb', './assets/meadow.glb', './assets/things.glb', './assets/animals.glb', './assets/goose.glb', './assets/flat.glb', './audio/dig-1.m4a', './audio/dig-2.m4a', './audio/dig-3.m4a', './audio/dig-4.m4a', './audio/leash-1.m4a', './audio/leash-2.m4a', './audio/paws-1.m4a', './audio/paws-2.m4a', './audio/paws-3.m4a', './audio/paws-4.m4a', './audio/paws-5.m4a', './audio/paws-6.m4a', './audio/pigeon.m4a', './audio/pet.m4a', './audio/jump.m4a', './audio/letter.m4a', './audio/choose.m4a', './audio/reveal.m4a', './audio/pick.m4a', './audio/finished.m4a', './audio/taken.m4a', './audio/collect.m4a', './audio/roll.m4a', './audio/mail.m4a', './audio/arrived.m4a', './audio/gate.m4a', './audio/mark.m4a', './audio/watch.m4a', './audio/caught.m4a', './audio/chase.m4a', './audio/dirt-1.m4a', './audio/dirt-2.m4a', './audio/dirt-3.m4a', './audio/dirt-4.m4a', './audio/dirt-5.m4a', './audio/dirt-6.m4a', './audio/chew-1.m4a', './audio/chew-2.m4a', './audio/chew-3.m4a', './audio/chew-4.m4a', './audio/shake-1.m4a', './audio/shake-2.m4a', './audio/shake-3.m4a', './audio/shake-4.m4a', './audio/warning.m4a', './audio/score.m4a', './audio/bank.m4a', './audio/run-1.m4a', './audio/run-2.m4a', './audio/run-3.m4a', './audio/run-4.m4a', './audio/run-5.m4a', './audio/run-6.m4a'];
// A model's address carries the build, and the cache keeps one copy of each model.
const keyOf = request => new URL(request.url).pathname.endsWith('.glb') ? request.url.split('?')[0] : request;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(url => new Request(url, {cache:'reload'})));
    const html = await (await cache.match('./')).text();
    const resources = [...html.matchAll(/\b(?:src|href)="([^"]+\.(?:js|css))"/g)]
      .map(match => new URL(match[1], self.registration.scope).href)
      .filter(url => new URL(url).origin === self.location.origin);
    await cache.addAll(resources);
    // The walk and the flat are loaded by name from the first script, so follow the names it holds.
    for (const url of resources) {
      if (!url.endsWith('.js')) continue;
      const parts = [...(await (await cache.match(url)).text()).matchAll(/["'`](\.\/|\/?(?:[\w-]+\/)*assets\/)([\w.-]+\.(?:js|css))["'`]/g)]
        .map(match => new URL(match[1] === './' ? match[1]+match[2] : `assets/${match[2]}`, match[1] === './' ? url : self.registration.scope).href)
        .filter(part => !resources.includes(part));
      const fresh = [...new Set(parts)];
      await cache.addAll(fresh);
      resources.push(...fresh);
    }
    const fonts = await Promise.all(resources.filter(url => url.endsWith('.css')).map(async url =>
      [...(await (await cache.match(url)).text()).matchAll(/url\(["']?([^"')]+\.woff2)/g)].map(match => new URL(match[1], url).href)));
    await cache.addAll(fonts.flat());
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name === 'maya-shell-v2' && new URL(self.registration.scope).pathname === '/').map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        try { await cache.put(keyOf(request), response.clone()); } catch { /* Network responses still work if storage is unavailable. */ }
      }
      return response;
    } catch (error) {
      const cached = await cache.match(keyOf(request), {ignoreVary:true}) || (request.mode === 'navigate' ? await cache.match('./', {ignoreVary:true}) : undefined);
      if (cached) return cached;
      throw error;
    }
  })());
});
