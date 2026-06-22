import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base-pad: op GitHub Pages draait de app onder /chablo-configurator/.
// Lokaal (vite dev/preview) gebruiken we gewoon '/'.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/chablo-configurator/' : '/',
  plugins: [react()],
  server: { host: true },
})
