import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' + HashRouter keeps the site working at any GitHub Pages URL
export default defineConfig({
  plugins: [react()],
  base: './',
});
