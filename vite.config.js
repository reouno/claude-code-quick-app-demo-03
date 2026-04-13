import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repository name must match the GitHub Pages path
export default defineConfig({
  plugins: [react()],
  base: '/claude-code-quick-app-demo-03/',
})
