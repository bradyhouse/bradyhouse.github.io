import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { renderPage } from './src/render'

// Bakes the static page (content.ts → HTML) into index.html at build + dev time.
// That HTML is the first paint and the no-JS / no-WebGL fallback; cathode mounts over it.
const staticPage = (): Plugin => ({
  name: 'static-page',
  transformIndexHtml: html => html.replace('<!--PAGE-->', renderPage()),
})

// P0–P3 build to /next/ beside the live page; P4 flips base/outDir to the root.
export default defineConfig({
  plugins: [vue(), staticPage()],
  base: '/next/',
  build: { outDir: '../next', emptyOutDir: true },
})
