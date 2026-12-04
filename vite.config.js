import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    // Keep fonts and icons as separate files so the strict Content-Security-Policy needs no exceptions.
    assetsInlineLimit: 0,
  },
});
