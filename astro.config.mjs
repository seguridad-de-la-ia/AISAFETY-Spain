// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { hastVision } from './src/plugins/hast-vision.mjs';
import { guiaFiestasVigente } from './src/data/guia-fiestas.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://aisafety.es',
  integrations: [
    react(),
    sitemap({
      // La guía de las fiestas sale del sitemap en cuanto la web se publique después del 7-1-2027
      filter: (page) => guiaFiestasVigente() || !page.includes('/guia-fiestas'),
      // Sin barra final, como los canonicals (ver Layout.astro); la portada es la única que la lleva
      serialize: (item) => ({ ...item, url: item.url.replace(/([^/])\/$/, (m, c, pos, url) => (new URL(url).pathname === '/' ? m : c)) })
    })
  ],

  // Mismo procesador de Markdown de siempre (Sätteri); el plugin solo actúa sobre los documentos fundacionales (ver el propio plugin)
  markdown: {
    processor: satteri({ hastPlugins: [hastVision] })
  },

  vite: {
    plugins: [tailwindcss()]
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
