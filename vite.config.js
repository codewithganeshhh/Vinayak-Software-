import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps the built site working from any static folder,
// including a GitHub Pages project site (username.github.io/repo-name/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
