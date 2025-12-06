// @ts-check
import { defineConfig } from 'astro/config';
import path from 'path'

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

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
