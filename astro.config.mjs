// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://humanamente-lider.org',
  devToolbar: { enabled: false },
  adapter: cloudflare(),
  integrations: [
    sitemap({
      // /Nosotros es dinámica (prerender = false), así que se agrega a mano
      customPages: ['https://humanamente-lider.org/Nosotros'],
    }),
  ],
});