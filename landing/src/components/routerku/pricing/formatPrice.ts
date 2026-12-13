/** Format angka untuk halaman pricing. Dibuat manual (bukan Intl) supaya hasil SSR dan klien identik. */

const group = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

/** Rupiah bulat, contoh: Rp 10.000.000 */
export function formatRp(n: number): string {
  return 'Rp ' + group(Math.round(n))
}

/** Harga per 1 jt token dalam Rupiah: bulat kalau >= 1.000, selain itu maksimal 2 desimal, contoh: Rp 2.184, Rp 283,92, Rp 45,5 */
export function formatRpPrice(n: number): string {
  if (n === 0) return 'Rp 0'
  if (n >= 1000) return formatRp(n)
  const [int, dec = ''] = n.toFixed(2).replace(/0+$/, '').split('.')
  return 'Rp ' + group(Number(int)) + (dec ? ',' + dec : '')
}

/** Harga USD per 1 jt token apa adanya dari API: minimal 2 desimal, tanpa nol berlebih, contoh: $0.12, $2.40, $0.0156 */
export function formatUsdPrice(n: number): string {
  const [int, dec = ''] = n.toFixed(6).replace(/0+$/, '').split('.')
  return '$' + int + '.' + dec.padEnd(2, '0')
}

/** Angka bulat dengan titik ribuan, contoh: 100.000 */
export const formatCount = (n: number) => group(Math.round(n))

/** Batas token konteks panjang, dibulatkan ke ribuan terdekat: 199999 -> "200K", 272000 -> "272K". */
export function formatThreshold(n: number): string {
  if (n < 1000) return String(Math.round(n))
  if (n >= 1_000_000) {
    const m = Math.round(n / 100_000) / 10
    return String(m).replace('.', ',') + 'M'
  }
  return Math.round(n / 1000) + 'K'
}

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

/** Hari ISO 1-7: "Sen–Jum" untuk hari berurutan, selain itu dipisah koma. */
function dayList(days: number[]): string {
  const s = [...new Set(days)].filter((d) => d >= 1 && d <= 7).sort((a, b) => a - b)
  const consecutive = s.length > 2 && s.every((d, i) => i === 0 || d === s[i - 1] + 1)
  return consecutive ? DAYS[s[0] - 1] + '–' + DAYS[s[s.length - 1] - 1] : s.map((d) => DAYS[d - 1]).join(', ')
}

/** Satu baris per jendela jadwal (UTC), contoh: "Sen–Jum: 00:00–01:00, 10:00–24:00". */
export function scheduleLines(windows: { weekdays: number[]; hours_utc: string[] }[]): string[] {
  return windows.map((w) => {
    const hours = w.hours_utc.some((r) => r === '00:00-00:00')
      ? 'seharian'
      : w.hours_utc.map((r) => r.replace('-', '–').replace(/–00:00$/, '–24:00')).join(', ')
    return dayList(w.weekdays) + ': ' + hours
  })
}
