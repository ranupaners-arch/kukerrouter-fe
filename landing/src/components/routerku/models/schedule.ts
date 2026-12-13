/**
 * Jadwal off-peak dari API (jam UTC per hari ISO 1–7) dikonversi ke WIB (UTC+7), termasuk yang melewati tengah malam.
 * Hasil: satu baris per kelompok hari dengan jam yang sama, contoh "Sen–Jum: 00:00–08:00, 17:00–24:00".
 */
import type { OffWindow } from '../pricing/priceRows'

const DAY = 1440
const WEEK = DAY * 7
const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}
const fmt = (min: number) => String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0')

function dayList(days: number[]): string {
  const consecutive = days.length > 2 && days.every((d, i) => i === 0 || d === days[i - 1] + 1)
  return consecutive ? DAYS[days[0]] + '–' + DAYS[days[days.length - 1]] : days.map((d) => DAYS[d]).join(', ')
}

export function scheduleLinesTz(windows: OffWindow[], offsetMin = 420): string[] {
  const spans: [number, number][] = []
  for (const w of windows) {
    for (const wd of w.weekdays) {
      if (wd < 1 || wd > 7) continue
      for (const r of w.hours_utc) {
        const [a, b] = r.split('-')
        let s = toMin(a)
        let e = toMin(b)
        if (e <= s) e += DAY // "10:00-00:00" berakhir tengah malam; "00:00-00:00" seharian
        const base = (wd - 1) * DAY
        let start = (base + s + offsetMin) % WEEK
        let end = start + (e - s)
        if (end > WEEK) {
          spans.push([start, WEEK])
          start = 0
          end -= WEEK
        }
        spans.push([start, end])
      }
    }
  }
  // potong per hari lalu gabungkan rentang yang bersambung
  const perDay: [number, number][][] = Array.from({ length: 7 }, () => [])
  for (const [s, e] of spans) {
    for (let d = Math.floor(s / DAY); d * DAY < e; d++) {
      const lo = Math.max(s, d * DAY) - d * DAY
      const hi = Math.min(e, (d + 1) * DAY) - d * DAY
      if (hi > lo) perDay[d % 7].push([lo, hi])
    }
  }
  const text = perDay.map((list) => {
    const sorted = list.sort((x, y) => x[0] - y[0])
    const merged: [number, number][] = []
    for (const [s, e] of sorted) {
      const last = merged[merged.length - 1]
      if (last && s <= last[1]) last[1] = Math.max(last[1], e)
      else merged.push([s, e])
    }
    if (merged.length === 1 && merged[0][0] === 0 && merged[0][1] === DAY) return 'seharian'
    return merged.map(([s, e]) => fmt(s) + '–' + fmt(e)).join(', ')
  })
  const groups = new Map<string, number[]>()
  text.forEach((t, d) => {
    if (!t) return
    groups.set(t, [...(groups.get(t) ?? []), d])
  })
  return [...groups.entries()].sort((a, b) => a[1][0] - b[1][0]).map(([t, days]) => dayList(days) + ': ' + t)
}
