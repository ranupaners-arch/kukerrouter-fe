import '@tanstack/react-router'

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    htmlClass?: string
    htmlStyle?: string
    bodyClass?: string
  }
}
