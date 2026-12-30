import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Defaults to '/' for local dev/preview with nested multipage routes,
// and honors VITE_BASE_PATH (set automatically in GitHub Actions) for GitHub Pages.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
});
