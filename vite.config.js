import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,   // 👈 change to any free port (e.g., 5174, 5175)
    strictPort: true, // fail if port is taken, instead of reusing another project
  },
})
