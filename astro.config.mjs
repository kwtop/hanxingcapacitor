import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import { translatedPaths } from './src/i18n/routes.ts';
const devPortIndex=process.argv.indexOf('--port');
const devPort=devPortIndex>=0?process.argv[devPortIndex+1]:'default';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://www.hanxingcapacitor.com',
  output: 'server',
  integrations: [react(), {
    name: 'hanxing-localized-templates',
    hooks: {
      'astro:route:setup': ({ route }) => {
        // The prerendered ES and AR routes rewrite to their English templates.
        // Astro needs those templates in the same build, even with the Node adapter.
        if (!process.argv.includes('build')) return;
        if (!route.component.startsWith('src/pages/') || !route.component.endsWith('.astro')) return;
        const path = route.component.slice('src/pages'.length).replace(/(?:\/index)?\.astro$/, '/');
        if (translatedPaths.has(path)) route.prerender = true;
      },
    },
  }],
  // Concurrent builds must not replace the dev server's React JSX runtime.
  vite: {
    cacheDir: process.argv.includes('dev')
      ? `node_modules/.vite-hanxing-dev${process.env.HANXING_VISUAL_PREVIEW === 'satechi' ? '-satechi' : ''}-${devPort}`
      : 'node_modules/.vite-hanxing-build',
    server: {watch: {ignored: ['**/.cloudflare-*/**','**/.backend-functions/**','**/.wrangler/**','**/.qa/**']}},
  },
  devToolbar: { enabled: false },
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'always',
  server: { port: 4321 },
});
