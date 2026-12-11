import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://buyguidelab.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
