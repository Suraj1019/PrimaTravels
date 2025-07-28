import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // ✅ Ensure correct base path for deployment
  base: '/',

  define: {
    BUILD_DATE: JSON.stringify(new Date().toISOString()),
  },

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    chunkSizeWarningLimit: 1500,
  },

  server: {
    hmr: true,
    cors: true
  },
});
