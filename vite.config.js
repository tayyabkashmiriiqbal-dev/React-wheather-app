import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- Add this import

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- Make sure this matches the import name above (tailwindcss, not tailwind)
  ],
})
