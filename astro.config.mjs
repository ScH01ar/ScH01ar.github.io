// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sch01ar.github.io',
  // Avoid /path vs /path/ 404s in local preview
  trailingSlash: 'ignore',
});
