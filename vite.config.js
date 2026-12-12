import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas para que funcione en GitHub Pages
  // (https://siragon222.github.io/BytesGames/) y en cualquier otro hosting
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
