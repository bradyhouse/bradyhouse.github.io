import { createApp, type App, type Component } from 'vue'
import '@hetalhouse/cathode/style'
import './site.css'
import HeroTerminal from './islands/HeroTerminal.vue'
import LibGrid from './islands/LibGrid.vue'
import StatsGauges from './islands/StatsGauges.vue'
import ProjectsWorkspace from './islands/ProjectsWorkspace.vue'

// The page is already static HTML (render.ts). Cathode mounts over it as
// islands — and only where it can: needs WebGL, and some islands need width.
function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

/** Mount `comp` over `el` while the media query matches; restore the static HTML when it stops. */
function island(el: HTMLElement | null, comp: Component, query = 'all') {
  if (!el) return
  const flat = el.innerHTML
  const mq = matchMedia(query)
  let app: App | null = null
  const sync = () => {
    if (mq.matches && !app) {
      el.replaceChildren()
      app = createApp(comp)
      app.mount(el)
    } else if (!mq.matches && app) {
      app.unmount(); app = null
      el.innerHTML = flat
    }
  }
  mq.addEventListener('change', sync)
  sync()
}

const byId = (id: string) => document.getElementById(id)
const WIDE = '(min-width: 701px)'     // phones keep the flat cards

// `no-islands` releases the space CSS reserves for the islands and un-hides the static page.
const noIslands = () => document.documentElement.classList.add('no-islands')

if (!hasWebGL()) {
  byId('term')?.remove()
  noIslands()
} else {
  try {
    island(byId('term'), HeroTerminal)
    island(byId('libs'), LibGrid, WIDE)
    island(byId('stats'), StatsGauges)
    island(byId('projects'), ProjectsWorkspace, WIDE)
  } catch (e) {
    console.error(e)
    noIslands()
  }
}
