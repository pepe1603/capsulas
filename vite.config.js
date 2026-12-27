import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// base relativa: el build funciona en cualquier carpeta o hosting.
export default defineConfig({ base: './', plugins: [vue(), tailwindcss()] })
