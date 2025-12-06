// @ts-check
import { defineConfig } from 'astro/config';
import path from 'path'

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['gsap'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
  site: 'https://Nickolazy.github.io',
  base: '/my-creative-landing',
});
