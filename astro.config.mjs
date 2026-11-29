// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// GitHub Pages project site. For a custom domain later: set `site` to the
// domain and remove `base`. Every internal link goes through src/lib/url.ts.
export default defineConfig({
  site: 'https://sean-cannon.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  integrations: [react(), mdx()],
});
