import { BrainIcon, ImageIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { ModelLogo } from '../ProviderLogo'
import { formatRpPrice, formatUsdPrice } from '../pricing/formatPrice'
import type { CatalogModel } from './catalogRows'

/** Ikon kemampuan dengan teks untuk pembaca layar dan tooltip. */
export function Caps({ m }: { m: CatalogModel }) {
  const items: [boolean, typeof ImageIcon, string][] = [
    [m.vision, ImageIcon, 'Baca gambar'],
    [m.reasoning, BrainIcon, 'Reasoning'],
    [m.zdr, ShieldCheckIcon, 'ZDR'],
  ]
  const on = items.filter(([ok]) => ok)
  if (!on.length) return <span className="rk-md-na">—</span>
  return (
    <span className="rk-md-caps">
      {on.map(([, Icon, label]) => (
        <span key={label} className="rk-md-cap" title={label}>
          <Icon size={15} aria-hidden="true" />
          <span className="rk-md-sr">{label}</span>
        </span>
      ))}
    </span>
  )
}

/** Tile logo penyedia (logo bila ada, selain itu tile inisial). */
export function LogoTile({ m, size = 32 }: { m: CatalogModel; size?: number }) {
  return (
    <span className="rk-md-tile" style={{ width: size, height: size }} aria-hidden="true">
      <ModelLogo slug={m.id} size={Math.round(size * 0.55)} />
    </span>
  )
}

/** Harga Rp per 1 jt token dengan USD kecil di bawahnya. `empty` = tidak ada harga (mis. output embedding). */
export function PriceCell({ m, rp, usd, discounted }: { m: CatalogModel; rp: number | null; usd: number | null; discounted?: boolean }) {
  if (m.free) return <span className="rk-md-free">GRATIS</span>
  if (rp === null || (rp === 0 && !m.free)) return <span className="rk-md-na">—</span>
  return (
    <span className="rk-md-price">
      <span className="rk-md-rp">
        {formatRpPrice(rp)}
        {discounted && m.discount ? <span className="rk-md-disc">{m.discount}</span> : null}
      </span>
      {usd !== null ? <span className="rk-md-usd">{formatUsdPrice(usd)}</span> : null}
    </span>
  )
}
