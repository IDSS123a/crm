import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // EKSPLICITNO DODAJEMO ESBUILD KONFIGURACIJU ZA JSX
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  server: {
    port: 5173,
    host: true,
    open: true,
    proxy: {
      '/api': {
        target: 'https://script.google.com/macros/d/1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o/usercallable',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    // EKSPLICITNO DEFINIRANJE ULAZNE TOČKE
    rollupOptions: {
      input: '/index.html'
    }
  },
  // EKSPLICITNO DEFINIRANJE ROOT DIRECTORY
  root: '.',
  // RESOLVE CONFIG ZA BOLJU KOMPATIBILNOST
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
