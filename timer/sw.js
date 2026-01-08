self.addEventListener('install', event => {
	self.skipWaiting()
})

self.addEventListener('activate', event => {
	self.clients.claim()
})

self.addEventListener('notificationclick', event => {
	event.notification.close()
	event.waitUntil(clients.openWindow('/'))
})

self.addEventListener('fetch', event => {
	event.respondWith(fetch(event.request).catch(() => caches.match(event.request)))
})
