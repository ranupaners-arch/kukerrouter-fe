// Penanda login untuk landing KukerKey (router.kukerjain.dev).
// Selama token dashboard masih berlaku, pasang cookie rk_signed_in=1 di domain kukerjain.dev; hapus setelah logout.
// Cookie hanya berisi angka 1, bukan token. Tidak mengubah logic login dashboard; hanya membaca localStorage.
;(function () {
  var DOMAIN = 'kukerjain.dev'
  var host = location.hostname
  if (host !== DOMAIN && host.slice(-(DOMAIN.length + 1)) !== '.' + DOMAIN) return
  var KEY = 'sumorouter.token'
  var NAME = 'rk_signed_in'
  var MAX = 30 * 24 * 3600

  function secondsLeft() {
    try {
      var t = localStorage.getItem(KEY)
      if (!t) return 0
      var p = t.split('.')
      if (p.length !== 3) return MAX
      var b = p[1].replace(/-/g, '+').replace(/_/g, '/')
      b += '===='.slice(0, (4 - (b.length % 4)) % 4)
      var exp = JSON.parse(atob(b)).exp
      if (typeof exp !== 'number') return MAX
      return Math.max(0, Math.min(MAX, Math.floor(exp - Date.now() / 1000)))
    } catch (e) {
      return 0
    }
  }

  var last = null
  function sync() {
    var left = secondsLeft()
    var on = left > 0
    if (on === last) return
    last = on
    document.cookie =
      NAME + '=' + (on ? '1' : '') + '; Domain=' + DOMAIN + '; Path=/; Max-Age=' + (on ? left : 0) + '; Secure; SameSite=Lax'
  }

  sync()
  window.addEventListener('storage', sync)
  document.addEventListener('visibilitychange', sync)
  // logout di tab yang sama tidak memicu event storage, jadi dicek berkala
  setInterval(sync, 5000)
})()
