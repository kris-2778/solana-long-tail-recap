import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built site works on GitHub Pages under any repo name.
  base: './',
  plugins: [react(), tailwindcss()],
})
