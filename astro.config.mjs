import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/site.config';

export default defineConfig({
  site: site.url,
  vite: { plugins: [tailwindcss()] },
});
