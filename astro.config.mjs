import { defineConfig } from 'astro/config';

// Alleen statische publieke pagina's. Geen deploy- of /ui-configuratie.
export default defineConfig({ output: 'static' });
