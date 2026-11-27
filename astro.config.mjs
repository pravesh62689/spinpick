import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://spinpick-app.pages.dev',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always'
  }
});
