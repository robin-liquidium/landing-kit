import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'example-website',
    compatibilityDate: '2026-11-05',
    workersDev: true,
    previewUrls: false,
    assets: {
      notFoundHandling: '404-page',
    },
    domains: ['example.robin.build'],
  },
});
