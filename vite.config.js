import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // listen on 0.0.0.0 so other devices/hosts can access
    port: 5173,
    // Allow tunnel hosts (e.g. ngrok) to access the dev server
    allowedHosts: true,
  },
})

