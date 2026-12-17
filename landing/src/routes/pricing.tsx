import { createFileRoute } from '@tanstack/react-router'
import { T } from '#/components/routerku/lang'
import Card77 from '#/components/clerk/ui/Card77'
import Block226 from '#/components/clerk/ui/Block226'
import ClerkShell from '#/components/clerk/ClerkShell'
import HomeHeader from '#/components/routerku/HomeHeader'
import HomeFooter from '#/components/routerku/HomeFooter'
import { getModelStats } from '#/components/routerku/modelStats'
import { getBillingInfo } from '#/components/routerku/pricing/billingInfo'
import PayAsYouGoCard from '#/components/routerku/pricing/PayAsYouGoCard'
import PricingCta from '#/components/routerku/pricing/PricingCta'
import PricingFaq from '#/components/routerku/pricing/PricingFaq'
import ModelPriceTable from '#/components/routerku/pricing/ModelPriceTable'
import { getModelPrices } from '#/components/routerku/pricing/modelPrices'

const TITLE = 'Harga | Kukerjain Router'
const DESC =
  'Bayar sesuai pemakaian: top-up saldo Rupiah lewat QRIS tanpa kartu kredit, lalu pakai 70+ model AI dari satu API key.'

export const Route = createFileRoute('/pricing')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESC },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESC },
      { property: 'og:url', content: 'https://router.kukerjain.dev/pricing' },
      { name: 'twitter:title', content: TITLE },
      { name: 'twitter:description', content: DESC },
    ],
    links: [
      { rel: 'canonical', href: 'https://router.kukerjain.dev/pricing' },
      { rel: 'stylesheet', href: '/clerk/css/2hlgekfp619hd-d5286d685377.css' },
      { rel: 'stylesheet', href: '/clerk/css/27ppyhgh8tqcn-ded861c22c91.css' },
      { rel: 'stylesheet', href: '/clerk/css/2ylmq-mj70ubd-8d47df755b6c.css' },
    ],
  }),
  staticData: {
    htmlClass:
      'WpjB7a_variable _0kru0G_variable FMl8Nq_variable bH8fPa_variable h-full scroll-pt-(--root-scroll-pt,4rem) bg-(--root-bg) antialiased [--root-bg:var(--light,var(--color-gray-50))_var(--dark,var(--color-gray-950))] [font-synthesis-weight:none] signed-out dark rk-kj',
    htmlStyle: '--root-pr:0px;color-scheme:dark',
    bodyClass: 'flex min-h-full flex-col bg-(--root-bg)',
  },
  loader: async () => {
    const [stats, billing, prices] = await Promise.all([getModelStats(), getBillingInfo(), getModelPrices()])
    return { stats, billing, prices }
  },
  component: PricingPage,
})

function PricingPage() {
  const { stats, billing, prices } = Route.useLoaderData()
  return (
    <ClerkShell slug="routerku-pricing">
      <div hidden></div>
      <div className="isolate flex flex-auto flex-col bg-(--root-bg) rk-theme">
        <Card77 />
        <HomeHeader theme="dark" />
        <main id="main" className="[--header-height:42px] [--header-offset:8px]">
          <div className="dark relative flow-root -mt-[calc(var(--header-height)+var(--header-offset))] overflow-clip bg-gray-950 pb-[calc(--spacing(32)_+_--spacing(11))]">
            <div className="relative mx-auto w-full px-6 sm:max-w-[40rem] md:max-w-[48rem] md:px-8 lg:max-w-[64rem] xl:max-w-[79rem]">
              <div className="pointer-events-none absolute top-0 -left-10 mt-[calc(-220/16*1rem)] h-[calc(480/16*1rem)] w-[calc(1000/16*1rem)] -translate-x-1/2 select-none md:left-1/2 md:mt-[calc(-248/16*1rem)] md:w-[calc(1100/16*1rem)] lg:mt-[calc(-290/16*1rem)] lg:h-[calc(640/16*1rem)] lg:w-[calc(1450/16*1rem)] xl:mt-[calc(-400/16*1rem)] xl:h-[calc(794/16*1rem)] xl:w-[calc(2100/16*1rem)]">
                <img alt="" width="3688" height="2170" decoding="async" className="absolute inset-0" style={{ color: 'transparent' }} src="/clerk/assets/circuit-board2xq753u-5_40ulpm0i-6c7097b0f08c.webp" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mt-[calc(-650/16*1rem)] pl-[25%] mix-blend-overlay select-none">
                <picture>
                  <source srcSet="/clerk/assets/hero-glow-color2xq253wj9vmzde025b-b1c6797eb064.avif" type="image/avif" />
                  <source srcSet="/clerk/assets/hero-glow-color2x2axk70dfket6w-72bf135b668d.png" type="image/png" />
                  <img alt="" width="2270" height="2270" decoding="async" className="ml-[calc(-544/16*1rem)] w-[calc(1458/16*1rem)] max-w-none" style={{ color: 'transparent' }} src="/clerk/assets/hero-glow-color2x2axk70dfket6w-72bf135b668d.png" />
                </picture>
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mt-[calc(-150/16*1rem)] pl-[35%] mix-blend-overlay select-none">
                <picture>
                  <source srcSet="/clerk/assets/hero-glow-light2xq25454sdzj2fcgxv-05f83197dc1f.avif" type="image/avif" />
                  <source srcSet="/clerk/assets/hero-glow-light2x00d1k7jj1yrm7-7a96c6074383.png" type="image/png" />
                  <img alt="" width="2454" height="1714" decoding="async" className="ml-[calc(-544/16*1rem)] w-[calc(1458/16*1rem)] max-w-none" style={{ color: 'transparent' }} src="/clerk/assets/hero-glow-light2x00d1k7jj1yrm7-7a96c6074383.png" />
                </picture>
              </div>
              <div className="relative z-20">
                <h1 className="heading-3 md:heading-2 lg:heading-1 mt-[calc(126/16*1rem)] text-balance text-white md:text-center lg:mt-[calc(142/16*1rem)] xl:mt-[calc(150/16*1rem)]">
                  <T k="Bayar sesuai pemakaian, pakai Rupiah" />
                </h1>
                <p className="body-1 mt-4 text-balance text-gray-400 md:text-center">
                  <T k="Top-up saldo lewat QRIS tanpa kartu kredit, lalu pakai model mana saja dari satu API key." />
                </p>
              </div>
              <section className="relative z-10 mt-[calc(52/16*1rem)] md:mt-[calc(62/16*1rem)] lg:mt-20" aria-label="Bayar sesuai pemakaian">
                <PayAsYouGoCard stats={stats} billing={billing} />
              </section>
              <ModelPriceTable prices={prices} billing={billing} />
            </div>
          </div>
          <Block226 />
          <PricingCta />
          <PricingFaq stats={stats} billing={billing} />
        </main>
        <div className="light bg-gray-50">
          <HomeFooter />
        </div>
      </div>
      <div id="clerk-components"></div>
    </ClerkShell>
  )
}
