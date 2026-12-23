self.addEventListener('push', e => {
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    if (list.some(c => c.focused)) return; // already looking at the app
    return self.registration.showNotification('Happy Hours', {
      body: 'Time to lock in \ud83d\udc97', icon: 'icon-192.png', tag: 'happy-hours', renotify: true });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : clients.openWindow(self.registration.scope);
  }));
});
