import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from a custom domain, so it lives at the root.
export default defineConfig({
  base: '/',
  plugins: [react()],
});