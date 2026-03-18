// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'  // Official plugin for direct Tailwind processing in Vite

export default defineConfig({
    plugins: [
        tailwindcss(),  // Must come before or after react(); order usually doesn't matter here
        react(),
    ],
})