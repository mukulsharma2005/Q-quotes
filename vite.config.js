import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // server: {
  //   proxy: {
  //     // Proxy requests from '/api' to your backend API
  //     '/api': {
  //       target: '', // The URL of your backend API
  //       changeOrigin: true, // Changes the origin of the host header to the target URL
  //       rewrite: (path) => path.replace(/^\/api/, ''),
  //     },
  //   },
  // }
})
