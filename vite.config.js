// Vite config: adds React support and connects the front-end to my Express server.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Any request starting with /api is passed on to Express
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});