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
