/**
 * Tautan internal ke halaman detail model: /models/<id>.
 * "/" dan ":" di dalam id tidak di-encode (valid di path); karakter lain di-encode per segmen.
 * Semua tautan ke halaman model harus lewat fungsi ini.
 */
export function modelHref(id: string): string {
  const path = id
    .split('/')
    .map((seg) => encodeURIComponent(seg).replace(/%3A/gi, ':'))
    .join('/')
  return '/models/' + path
}

/** Kebalikan dari modelHref: path splat (tanpa awalan /models/) menjadi id. Mengembalikan null kalau encoding rusak. */
export function modelIdFromSplat(splat: string): string | null {
  try {
    return splat
      .split('/')
      .map((seg) => decodeURIComponent(seg))
      .join('/')
  } catch {
    return null
  }
}
