import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Forwards API calls from the React dev server to the Node/Express backend
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true
      }
    }
  }
});
