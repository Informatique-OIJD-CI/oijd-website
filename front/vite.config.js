import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Redirige /api vers le backend Spring Boot en développement.
    proxy: { '/api': 'http://localhost:8080' },
  },
});
