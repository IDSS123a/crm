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
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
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
