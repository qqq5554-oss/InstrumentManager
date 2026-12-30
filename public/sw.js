// Service Worker for Web Push notifications
// 這個 SW 只處理推播通知，不做離線快取（避免干擾既有的版本更新機制）

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('push', event => {
  let data = {}
  try {
    data = event.data ? event.data.json() : {}
  } catch (e) {
    data = { body: event.data ? event.data.text() : '' }
  }

  const title = data.title || '大群儀器管理'
  const options = {
    body: data.body || '',
    icon: '/InstrumentManager/logo_180x180.png',
    badge: '/InstrumentManager/logo_180x180.png',
    tag: data.tag || undefined,
    data: { url: data.url || '/InstrumentManager/' },
  }

  event.waitUntil(self.registration.showNotification(title, options))
})

// 系統已併入「大群專案管理」：點到以前留下的通知，一律開新的儀器頁面
self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil(self.clients.openWindow('https://focushvac-pm.vercel.app/instruments'))
})
