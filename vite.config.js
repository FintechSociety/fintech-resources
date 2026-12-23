import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' + HashRouter keeps the site working at any GitHub Pages URL
export default defineConfig({
  plugins: [react()],
  base: './',
  // three.js alone is ~700 kB; it is already split out and only loaded by
  // the pages that render a WebGL scene.
  build: { chunkSizeWarningLimit: 800 },
});
