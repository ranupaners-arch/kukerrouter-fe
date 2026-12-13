import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { prevNext } from './docsNav'

export default function PrevNext({ pathname }: { pathname: string }) {
  const { prev, next } = prevNext(pathname)
  if (!prev && !next) return null
  return (
    <nav aria-label="Halaman sebelum dan sesudah" className="rk-dc-pn">
      {prev ? (
        <Link to={prev.href as '/'} className="rk-dc-pn-prev" rel="prev" activeOptions={{ exact: true }}>
          <span><ArrowLeftIcon size={14} aria-hidden="true" /> Sebelumnya</span>
          <strong>{prev.title}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.href as '/'} className="rk-dc-pn-next" rel="next" activeOptions={{ exact: true }}>
          <span>Berikutnya <ArrowRightIcon size={14} aria-hidden="true" /></span>
          <strong>{next.title}</strong>
        </Link>
      ) : null}
    </nav>
  )
}
