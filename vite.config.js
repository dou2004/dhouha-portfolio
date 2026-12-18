import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages user site (repo named "dou2004.github.io") and Vercel both serve from "/".
// If you deploy to a project repo (https://dou2004.github.io/<repo>/), build with:
//   VITE_BASE=/<repo>/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 600,
  },
});
