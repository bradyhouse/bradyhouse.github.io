import { createApp, type App } from 'vue'
import '@hetalhouse/cathode/style'
import './site.css'
import HeroTerminal from './islands/HeroTerminal.vue'
import LibGrid from './islands/LibGrid.vue'

// The page is already static HTML (render.ts). Cathode mounts over it as
// islands — and only where it can: needs WebGL, and the grid needs width.
function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

const term = document.getElementById('term')
const libs = document.getElementById('libs')

if (!hasWebGL()) {
  term?.remove()            // cards stay as the libraries view
} else {
  if (term) createApp(HeroTerminal).mount(term)

  if (libs) {
    const flat = libs.innerHTML                      // the static cards
    const wide = matchMedia('(min-width: 701px)')    // phones keep the flat cards
    let app: App | null = null
    const sync = () => {
      if (wide.matches && !app) {
        libs.replaceChildren()
        app = createApp(LibGrid)
        app.mount(libs)
      } else if (!wide.matches && app) {
        app.unmount(); app = null
        libs.innerHTML = flat
      }
    }
    wide.addEventListener('change', sync)
    sync()
  }
}
