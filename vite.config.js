import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On GitHub Pages the site lives at /VisionAssociates/. Locally (and on Netlify/Vercel
// or a custom domain) it lives at the root, so the base only changes in the GitHub build.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/VisionAssociates/' : '/',
  plugins: [react()],
});
