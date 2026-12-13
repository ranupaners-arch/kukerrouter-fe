const REGISTER = 'https://api.kukerjain.dev/register'
const LOGIN = 'https://api.kukerjain.dev/login'

const btnBase =
  'group relative isolate inline-flex h-10 items-center justify-center overflow-hidden rounded-md px-5 text-left text-sm font-medium shadow-[0_1px_--theme(--color-white/0.07)_inset,0_1px_3px_--theme(--color-gray-900/0.2)] ring-[0.5px] transition duration-300 ease-[cubic-bezier(0.4,0.36,0,1)] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-linear-to-b before:from-white/20 before:opacity-50 before:transition-opacity before:duration-300 hover:before:opacity-100 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-md after:bg-linear-to-b after:from-white/10 after:from-46% after:to-54% after:mix-blend-overlay'

/** Ajakan daftar di bawah tabel harga, di area terang seperti bagian bawah home. */
export default function PricingCta() {
  return (
    <section className="light bg-gray-50 pt-16 pb-4 sm:pt-24" aria-labelledby="pricing-cta-heading">
      <div className="mx-auto w-full px-6 sm:max-w-[40rem] md:max-w-[48rem] md:px-8 lg:max-w-[64rem] xl:max-w-[79rem]">
        <div className="text-center">
          <h2 id="pricing-cta-heading" className="heading-5 sm:heading-4 mx-auto max-w-xl text-balance text-gray-950">
            Mulai pakai routerKu
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[0.9375rem] leading-6 text-pretty text-gray-500">
            Daftar, top-up lewat QRIS dalam Rupiah tanpa kartu kredit, buat API key, lalu kirim request pertamamu.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={REGISTER} className={`${btnBase} bg-gray-700 text-white ring-gray-700`}>
              Dapatkan API Key Sekarang
            </a>
            <a href={LOGIN} className={`${btnBase} bg-white text-gray-950 ring-gray-300`}>
              Masuk
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
