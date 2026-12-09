import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
<<<<<<< HEAD
const backendUrl = process.env.VITE_BACKEND_URL || 'http://localhost:5000';

=======
>>>>>>> origin/main
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
<<<<<<< HEAD
        target: backendUrl,
=======
        target: 'http://localhost:5000',
>>>>>>> origin/main
        changeOrigin: true,
        secure: false,
      },
      '/screenshots': {
<<<<<<< HEAD
        target: backendUrl,
=======
        target: 'http://localhost:5000',
>>>>>>> origin/main
        changeOrigin: true,
        secure: false,
      }
    },
  },
});
