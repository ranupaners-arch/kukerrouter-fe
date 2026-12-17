import { useT } from '../lang'
import type { ModelStats } from '../modelStats'
import type { BillingInfo } from './billingInfo'
import { formatRp } from './formatPrice'

// Markup disclosure sama dengan FAQ home (digerakkan oleh useClerkInteractions lewat aria-controls)
function Item({ n, q, children }: { n: number; q: string; children: React.ReactNode }) {
  const btn = `pricing-faq-btn-${n}`
  const panel = `pricing-faq-panel-${n}`
  return (
    <div data-analytics={`pricing-faq-question-${n}`} className="group/disclosure border-b border-gray-950/5">
      <button
        id={btn}
        className="group/button relative flex w-full cursor-pointer justify-between gap-x-3 py-6 text-start text-base/6 font-medium text-pretty text-gray-950 focus-visible:outline-none after:pointer-events-none after:absolute after:inset-0 after:hidden after:outline after:outline-2 after:outline-(--focus-outline) group-data-[expanded]/disclosure:after:bottom-2 data-[focus-visible]:after:block after:motion-safe:transition-all"
        type="button"
        tabIndex={0}
        aria-expanded="false"
        aria-controls={panel}
        slot="trigger"
      >
        {q}
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="mt-0.5 size-5 flex-none stroke-gray-400 transition-colors group-data-hovered/button:stroke-gray-950 motion-safe:transition">
          <path strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" d="M4.75 6.75L8 10.25L11.25 6.75" />
        </svg>
      </button>
      <div
        className="relative -top-3 motion-safe:h-(--disclosure-panel-height) motion-safe:[transition:height_spring(175ms),opacity_175ms_var(--default-transition-timing-function)] -mx-1 overflow-clip px-1"
        id={panel}
        role="group"
        aria-labelledby={btn}
        aria-hidden="true"
        hidden
        style={{ ['--disclosure-panel-width' as string]: '0px', ['--disclosure-panel-height' as string]: '0px' }}
      >
        <div className="[&>.typography:first-child>:first-child]:mt-0! [&>:first-child]:mt-0! [&>.typography:last-child>:last-child]:mb-0! [&>:last-child]:mb-0! pt-1 pb-3">
          <div className="typography typography-tight">{children}</div>
        </div>
      </div>
    </div>
  )
}

/** FAQ harga. Jawaban hanya memuat fakta yang sudah ada di home, di dashboard, atau di API publik. */
export default function PricingFaq({ stats, billing }: { stats: ModelStats; billing: BillingInfo }) {
  const t = useT()
  const en = t('Beranda') === 'Home'
  return (
    <div className="overflow-hidden bg-gray-50 pt-10 pb-0 contain-[paint] lg:pt-28">
      <div className="light mx-auto w-full px-6 sm:max-w-[40rem] md:max-w-[48rem] md:px-8 lg:max-w-[64rem] xl:max-w-[79rem]">
        <section id="faq" aria-labelledby="pricing-faq-heading" className="relative isolate pb-20 sm:pb-32">
          <div className="px-2.5 sm:px-6 lg:flex lg:gap-x-16 lg:px-8 xl:px-16">
            <h2 id="pricing-faq-heading" className="heading-5 sm:heading-4 relative flex-none text-balance text-gray-950 lg:w-80">
              {t('Pertanyaan soal harga')}
            </h2>
            <div className="relative mt-10 min-w-0 flex-auto lg:-mt-6">
              <Item n={0} q={t("Bagaimana cara bayarnya?")}>
                <p>
                  {en
                    ? `Top up your balance with QRIS in Rupiah, no credit card. Top-up amounts range from ${formatRp(billing.minTopupIdr)} to ${formatRp(billing.maxTopupIdr)}. Your balance is used according to your model usage.`
                    : `Top-up saldo pakai QRIS dalam Rupiah, tanpa kartu kredit. Nominal top-up ${formatRp(billing.minTopupIdr)} sampai ${formatRp(billing.maxTopupIdr)}. Saldo terpakai sesuai penggunaan modelmu.`}
                </p>
              </Item>
              <Item n={1} q={t("Berapa harga tiap model?")}>
                <p>
                  {en
                    ? 'See the price table per model above. Prices are in Rupiah per 1 million tokens, with input, output, and cache read priced separately. The full, up-to-date list is also at https://api.kukerjain.dev/v1/models.'
                    : 'Lihat tabel harga per model di atas. Harganya dalam Rupiah per 1 juta token, dengan harga input, output, dan cache read terpisah. Daftar lengkap dan harga terkini juga ada di https://api.kukerjain.dev/v1/models.'}
                </p>
              </Item>
              <Item n={2} q={t("Ada model gratis?")}>
                <p>
                  {en
                    ? `Yes. ${stats.free} of ${stats.total} models are free, marked Free in the table. Great for exploring.`
                    : `Ada. ${stats.free} dari ${stats.total} model tidak dikenai harga, ditandai Gratis di tabel. Cocok untuk eksplorasi.`}
                </p>
              </Item>
              <Item n={3} q={t("Apa itu harga cache read?")}>
                <p>
                  {en
                    ? 'Cache read is the price for input tokens read from the cache. It is separate from regular input and usually cheaper. Models without a cache price show a dash.'
                    : 'Cache read adalah harga untuk token input yang dibaca dari cache. Harganya terpisah dari input biasa dan biasanya lebih murah. Model yang belum punya harga cache tampil dengan tanda strip.'}
                </p>
              </Item>
              <Item n={4} q={t("Apa itu konteks panjang dan off-peak?")}>
                <p>
                  {en
                    ? 'Some models have a different price for very long prompts. That price appears on a second row right below the model price in the table. Models with off-peak pricing have a marker under their name; click it to see the numbers and hours.'
                    : 'Beberapa model punya harga berbeda untuk prompt yang sangat panjang. Harga itu tampil di baris kedua tepat di bawah harga model tersebut di tabel. Model dengan harga off-peak punya penanda di bawah namanya; klik penanda itu untuk melihat angka dan jamnya.'}
                </p>
              </Item>
              <Item n={5} q={t("Apakah datanya disimpan?")}>
                <p>
                  {en
                    ? `KukerKey offers Zero Data Retention (ZDR), so you can choose models whose prompts are not stored. ${stats.zdr} models are marked ZDR in the table.`
                    : `KukerKey menyediakan opsi Zero Data Retention (ZDR), jadi kamu bisa memilih model yang prompt-nya tidak disimpan. ${stats.zdr} model ditandai ZDR di tabel.`}
                </p>
              </Item>
              <Item n={6} q={t("Apakah kompatibel dengan SDK OpenAI?")}>
                <p>
                  {t('Ya. KukerKey memakai format standar OpenAI, jadi SDK OpenAI, LangChain, LiteLLM, dan tools lain bisa langsung dipakai dengan mengganti base URL dan API key. Format Anthropic juga didukung.')}
                </p>
              </Item>
              <Item n={7} q={t("Bagaimana cara mulai?")}>
                <p>{t('Daftar, top-up lewat QRIS, buat API key, lalu kirim request pertamamu ke https://api.kukerjain.dev/v1/chat/completions.')}</p>
              </Item>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
