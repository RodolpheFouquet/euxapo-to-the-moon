import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Hébergement à la racine du domaine (Cloudflare Pages)
export default defineConfig({
  plugins: [react()],
  base: '/',
})
