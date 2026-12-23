import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
  vite: {
    server: {
      watch: {
        // Visual Studio locks its search indexes on Windows.
        ignored: ['**/.vs/**'],
      },
    },
  },
});
