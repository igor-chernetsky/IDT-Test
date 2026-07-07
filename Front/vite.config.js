import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/states': 'http://localhost:3000',
      '/state': 'http://localhost:3000',
    },
  },
})
