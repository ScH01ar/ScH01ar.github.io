// @ts-check
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const legacyRedirects = JSON.parse(
  readFileSync(new URL('./src/data/legacy-redirects.json', import.meta.url), 'utf8'),
);

/** Directory indexes cover /old/path/. A sibling file covers /old/path without a slash. */
function legacyFlatRedirects() {
  return {
    name: 'legacy-flat-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = fileURLToPath(dir);
        for (const item of legacyRedirects) {
          const indexPath = path.join(root, ...item.from.split('/'), 'index.html');
          const flatPath = path.join(root, `${item.from}.html`);
          const html = readFileSync(indexPath);
          mkdirSync(path.dirname(flatPath), { recursive: true });
          writeFileSync(flatPath, html);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://sch01ar.github.io',
  // Avoid /path vs /path/ 404s in local preview
  trailingSlash: 'ignore',
  integrations: [legacyFlatRedirects()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        [
          rehypeKatex,
          {
            throwOnError: false,
            strict: 'ignore',
            trust: false,
          },
        ],
      ],
    }),
  },
});
