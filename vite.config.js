import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,       // always try to use 3000
    strictPort: true, // if 3000 is busy, throw an error instead of changing
  },
})
