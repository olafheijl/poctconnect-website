import { defineConfig } from 'astro/config';

// Alleen statische publieke pagina's. Geen deploy- of /ui-configuratie.
export default defineConfig({
  output: 'static',
  vite: {
    server: {
      watch: {
        // Visual Studio locks its search indexes on Windows.
        ignored: ['**/.vs/**'],
      },
    },
  },
});
