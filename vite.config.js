import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  // If VITE_BASE_PATH is not set, default to your GitHub Pages repo path
  base: process.env.VITE_BASE_PATH || "/my-chatbot/",
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
