/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module '@svg-maps/world' {
  interface SvgMapLocation {
    id: string
    name: string
    path: string
  }
  interface SvgMap {
    viewBox: string
    locations: SvgMapLocation[]
  }
  const world: SvgMap
  export default world
}
