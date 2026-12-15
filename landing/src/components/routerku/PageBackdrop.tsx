/**
 * Latar bagian atas halaman (pita hero), mengikuti hero /pricing: papan sirkuit + cahaya ungu, memudar ke latar biasa.
 * Dekoratif saja (aria-hidden, tanpa interaksi, statis). Aset sama dengan /pricing di public/clerk/assets.
 * variant "subtle" (docs): hanya cahaya ungu tipis, tanpa sirkuit, supaya tidak mengganggu bacaan panjang.
 */
export default function PageBackdrop({ variant = 'hero' }: { variant?: 'hero' | 'subtle' }) {
  return (
    <div className={'rk-bd rk-bd--' + variant} aria-hidden="true">
      {variant === 'hero' ? (
        <img
          className="rk-bd-circuit"
          alt=""
          width="3688"
          height="2170"
          decoding="async"
          loading="eager"
          src="/clerk/assets/circuit-board2xq753u-5_40ulpm0i-6c7097b0f08c.webp"
        />
      ) : null}
      <div className="rk-bd-glow" />
    </div>
  )
}
