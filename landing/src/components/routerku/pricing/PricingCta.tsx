import { T } from '../lang'
const REGISTER = 'https://api.kukerjain.dev/register'
const LOGIN = 'https://api.kukerjain.dev/login'


/** Ajakan daftar di bawah tabel harga, di area terang seperti bagian bawah home. */
export default function PricingCta() {
  return (
    <section className="light bg-gray-50 pt-16 pb-4 sm:pt-24" aria-labelledby="pricing-cta-heading">
      <div className="mx-auto w-full px-6 sm:max-w-[40rem] md:max-w-[48rem] md:px-8 lg:max-w-[64rem] xl:max-w-[79rem]">
        <div className="text-center">
          <h2 id="pricing-cta-heading" className="heading-5 sm:heading-4 mx-auto max-w-xl text-balance text-gray-950">
            <T k="Mulai pakai KukerKey" />
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[0.9375rem] leading-6 text-pretty text-gray-500">
            <T k="Daftar, top-up lewat QRIS dalam Rupiah tanpa kartu kredit, buat API key, lalu kirim request pertamamu." />
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={REGISTER} className="kj-btn kj-btn--lg kj-btn--primary">
              <T k="Dapatkan API Key Sekarang" />
            </a>
            <a href={LOGIN} className="kj-btn kj-btn--lg kj-btn--outline">
              <T k="Masuk" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
