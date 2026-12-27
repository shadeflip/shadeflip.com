import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A missing or misspelled entry in any language stops the build.
const text = z.string().min(1);
const texts = z.array(text).min(1);

// The files are named by language folder and page, or by language alone.
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.\w+$/, '');

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '*/*.md', generateId }),
  schema: z.strictObject({
    title: text,
    metaTitle: text,
    description: text,
    // For search results, when the menu's name for the page is too short
    breadcrumb: text.optional(),
    updated: z.date(),
  }),
});

const home = defineCollection({
  loader: glob({ base: './src/content/home', pattern: '*.yaml', generateId }),
  schema: z.strictObject({
    metaTitle: text,
    description: text,
    updated: z.date(),
    scenes: text,
    hero: z.strictObject({ title: text, text }),
    hunt: z.strictObject({ title: text, text: texts }),
    keys: z.strictObject({ title: text, text: texts, mouse: text, finger: text }),
    sites: z.strictObject({ title: text, text: texts }),
    photos: z.strictObject({ title: text, text: texts, tags: texts }),
    button: z.strictObject({ title: text, text: texts, light: text, dark: text, off: text }),
    privacy: z.strictObject({ title: text, text: texts }),
    how: z.strictObject({ title: text, steps: texts, darkenTitle: text, darkenText: texts }),
    questions: z.strictObject({ title: text, items: z.array(z.strictObject({ q: text, a: text })) }),
    get: z.strictObject({ title: text, text: texts }),
    film: z.strictObject({
      watch: text, watchLabel: text, volume: text, unmute: text, pause: text,
      close: text, back: text, ahead: text, position: text,
    }),
    // Read by public/app.js
    words: z.strictObject({
      light: text, dark: text, count: text, mute: text, unmute: text, play: text, pause: text,
      where: texts.length(7), clicks: texts.length(7), caps: texts.length(8), tell: texts.length(7), start: text,
    }),
  }),
});

const ui = defineCollection({
  loader: glob({ base: './src/content/ui', pattern: '*.yaml', generateId }),
  schema: z.strictObject({
    ogLocale: text,
    ogImageAlt: text,
    stores: z.strictObject({ chrome: z.url(), chromeAlt: text, firefox: z.url(), firefoxAlt: text }),
    header: z.strictObject({ version: text, modern: text, classic: text, language: text, download: text, nav: text }),
    pages: z.strictObject({
      home: text, 'how-it-works': text, shortcut: text, privacy: text, support: text,
      changelog: text, press: text, translate: text,
      'dark-reader-alternative': text, 'light-mode': text, 'dark-mode-chrome-firefox': text,
      'dark-mode-for-one-website': text, 'why-is-this-website-dark': text,
      'is-dark-mode-extension-safe': text, accessibility: text,
    }),
    footer: z.strictObject({ download: text, project: text, guides: text, source: text, credit: text, version: text }),
    related: text,
    switch: z.strictObject({ label: text, light: text, dark: text, off: text }),
  }),
});

export const collections = { pages, home, ui };
