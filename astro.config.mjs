// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://localserver2112.github.io',
  base: '/serverpark',
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
