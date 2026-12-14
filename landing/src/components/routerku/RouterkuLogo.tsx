import type { SVGProps } from 'react'

// Logo KukerKey: bingkai kotak bulat + tiga node yang bertemu jadi satu (3 ke 1).
// Warna mengikuti currentColor; versi statis ada di public/logo-routerku.svg (#6B2BD9).
export default function RouterkuLogo({ size, ...props }: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      fill="none"
      focusable="false"
      {...props}
    >
      <rect x="92" y="85" width="840" height="846" rx="135" stroke="currentColor" strokeWidth="74" />
      <g stroke="currentColor" strokeWidth="50" strokeLinecap="round" strokeLinejoin="round">
        <path d="M512 282V757" />
        <path d="M277 282V350C277 410 300 440 340 460L420 500C480 532 512 580 512 650" />
        <path d="M747 282V350C747 410 724 440 684 460L604 500C544 532 512 580 512 650" />
      </g>
      <g fill="currentColor">
        <circle cx="277" cy="282" r="63" />
        <circle cx="512" cy="282" r="63" />
        <circle cx="747" cy="282" r="63" />
        <circle cx="512" cy="757" r="63" />
      </g>
    </svg>
  )
}
