// Miskart service worker: sirf notifications ke liye (cache nahi karta)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) {
      if ('focus' in c) { c.postMessage({ type: 'open', pid: d.pid || '' }); return c.focus(); }
    }
    return self.clients.openWindow(d.url || self.registration.scope);
  }));
});
