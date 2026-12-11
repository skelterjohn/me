import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        subitosfz: fileURLToPath(
          new URL('./subitosfz/index.html', import.meta.url),
        ),
        relily: fileURLToPath(new URL('./relily/index.html', import.meta.url)),
      },
    },
  },
})
