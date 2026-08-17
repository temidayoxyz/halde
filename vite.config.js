import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/halde/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        wines: resolve(__dirname, 'wines.html'),
        estate: resolve(__dirname, 'estate.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
