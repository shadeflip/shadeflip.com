import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

const NOFOLLOW = ['x.com', 'www.cloudflare.com'];

// Links to other sites send no referrer. Two of them also ask search engines not to follow.
const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = String(node.properties?.href ?? '');
      if (!/^https?:/.test(href)) return;
      const rel = ['noopener', 'noreferrer'];
      if (NOFOLLOW.includes(new URL(href).host)) rel.unshift('nofollow');
      ctx.setProperty(node, 'rel', rel);
    },
  },
};

// Markdown has no way to say that a table's header cells belong to their columns.
const tableHeaders = {
  name: 'table-headers',
  element: {
    filter: ['th'],
    visit(node, ctx) {
      ctx.setProperty(node, 'scope', 'col');
    },
  },
};

export default defineConfig({
  site: 'https://shadeflip.com',
  // Addresses keep their .html ending: /privacy.html, /de/privacy.html, /de/
  build: { format: 'preserve' },
  compressHTML: false,
  markdown: {
    processor: satteri({
      // attributes: {#id} on headings, {.lede} on paragraphs
      features: { attributes: true, smartPunctuation: false },
      hastPlugins: [externalLinks, tableHeaders],
    }),
  },
});
