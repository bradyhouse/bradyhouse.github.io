import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { renderPage } from './src/render'
import { LIBS, type Stats } from './src/content'

// Numbers come from the gallery's own manifest, so the page can't drift from it.
const manifest: { framework: string; live?: boolean }[] =
  JSON.parse(readFileSync(new URL('../fiddles/manifest.json', import.meta.url), 'utf8'))
const stats: Stats = {
  total: manifest.length,
  live: manifest.filter(f => f.live).length,
  frameworks: new Set(manifest.map(f => f.framework)).size,
  libs: LIBS.length,
}

// Bakes the static page (content.ts → HTML) into index.html at build + dev time.
// That HTML is the first paint and the no-JS / no-WebGL fallback; cathode mounts over it.
const staticPage = (): Plugin => ({
  name: 'static-page',
  transformIndexHtml: html => html
    .replace('<!--PAGE-->', renderPage(stats))
    .replaceAll('{{TOTAL}}', String(stats.total)),
})

// Builds INTO THE REPO ROOT: index.html + assets/. The root also holds the fiddles archive,
// the cathode demo and classic/, so never empty it — `npm run build` clears only ../assets.
export default defineConfig({
  plugins: [vue(), staticPage()],
  base: '/',
  define: { __STATS__: JSON.stringify(stats) },
  build: { outDir: '..', emptyOutDir: false },
})
