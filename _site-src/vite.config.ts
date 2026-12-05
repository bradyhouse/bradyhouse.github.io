import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// P0–P3 build to /next/ beside the live site; P4 flips base/outDir to the root.
export default defineConfig({
  plugins: [vue()],
  base: '/next/',
  build: { outDir: '../next', emptyOutDir: true },
})
