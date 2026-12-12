import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import css from './dashboard/shadow.css?inline'

/**
 * Render children di dalam Shadow DOM dengan CSS sendiri (tailwind + kumo + token dashboard),
 * supaya komponen dashboard tidak bentrok dengan CSS hasil clone Clerk di halaman yang sama.
 * Client-only: sisi server hanya merender wadahnya.
 */
export default function ShadowScope({
  children,
  dark = false,
  className,
  rootClassName = '',
}: {
  children: ReactNode
  dark?: boolean
  className?: string
  rootClassName?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [mount, setMount] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const sr = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
    let el = sr.querySelector<HTMLElement>('.rk-root')
    if (!el) {
      const st = document.createElement('style')
      st.textContent = css
      sr.appendChild(st)
      el = document.createElement('div')
      sr.appendChild(el)
    }
    el.className = 'rk-root ' + rootClassName
    el.setAttribute('data-mode', dark ? 'dark' : 'light')
    setMount(el)
  }, [dark, rootClassName])

  return <div ref={hostRef} className={className}>{mount ? createPortal(children, mount) : null}</div>
}
