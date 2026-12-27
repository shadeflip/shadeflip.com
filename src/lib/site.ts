export const SITE = 'https://shadeflip.com';
export const NAME = 'Shadeflip - Dark Mode & Light Mode';
export const REPO = 'https://github.com/shadeflip/shadeflip';

// The extension's current release. Shown in the footer, llms.txt and the data for search engines.
export const RELEASE = { version: '2.0.0', date: '2026-12-27' };

// The first one is the default and has no folder in the address.
export const LANGUAGES = [
  { folder: 'en', tag: 'en', name: 'English', dates: 'en-GB' },
  { folder: 'es', tag: 'es', name: 'Español', dates: 'es' },
  { folder: 'pt-br', tag: 'pt-BR', name: 'Português (Brasil)', dates: 'pt-BR' },
  { folder: 'de', tag: 'de', name: 'Deutsch', dates: 'de' },
  { folder: 'fr', tag: 'fr', name: 'Français', dates: 'fr' },
  { folder: 'ja', tag: 'ja', name: '日本語', dates: 'ja' },
] as const;

export type Language = (typeof LANGUAGES)[number];

// What is the same for a page in all languages. The text is in src/content/pages.
interface Page {
  schema: 'WebPage' | 'Article' | 'TechArticle' | 'FAQPage';
  published?: string;
  // Open Graph type, "article" unless set
  og?: 'website';
  related: string[];
}

export const PAGES: Record<string, Page> = {
  'how-it-works': { schema: 'TechArticle', published: '2026-09-28', related: ['is-dark-mode-extension-safe', 'privacy', 'shortcut', 'why-is-this-website-dark'] },
  shortcut: { schema: 'WebPage', related: ['how-it-works', 'support', 'accessibility', 'dark-mode-for-one-website'] },
  privacy: { schema: 'WebPage', og: 'website', related: ['is-dark-mode-extension-safe', 'how-it-works', 'support', 'changelog'] },
  support: { schema: 'FAQPage', og: 'website', related: ['shortcut', 'how-it-works', 'why-is-this-website-dark', 'dark-mode-for-one-website'] },
  changelog: { schema: 'WebPage', related: ['how-it-works', 'translate', 'press', 'support'] },
  press: { schema: 'WebPage', related: ['changelog', 'how-it-works', 'dark-reader-alternative', 'translate'] },
  translate: { schema: 'WebPage', related: ['changelog', 'press', 'support', 'how-it-works'] },
  'dark-reader-alternative': { schema: 'Article', published: '2026-12-09', related: ['dark-mode-chrome-firefox', 'dark-mode-for-one-website', 'is-dark-mode-extension-safe', 'light-mode'] },
  'light-mode': { schema: 'Article', published: '2026-12-09', related: ['why-is-this-website-dark', 'dark-mode-for-one-website', 'dark-mode-chrome-firefox', 'dark-reader-alternative'] },
  'dark-mode-chrome-firefox': { schema: 'Article', published: '2026-12-09', related: ['dark-mode-for-one-website', 'dark-reader-alternative', 'light-mode', 'why-is-this-website-dark'] },
  'dark-mode-for-one-website': { schema: 'Article', published: '2026-12-15', related: ['dark-mode-chrome-firefox', 'dark-reader-alternative', 'light-mode', 'how-it-works'] },
  'why-is-this-website-dark': { schema: 'Article', published: '2026-12-15', related: ['light-mode', 'dark-mode-chrome-firefox', 'dark-mode-for-one-website', 'how-it-works'] },
  'is-dark-mode-extension-safe': { schema: 'Article', published: '2026-12-15', related: ['privacy', 'how-it-works', 'dark-reader-alternative', 'dark-mode-for-one-website'] },
  accessibility: { schema: 'WebPage', related: ['shortcut', 'light-mode', 'how-it-works', 'support'] },
};

// The home page in the Classic look. It counts as the home page for search engines.
export const CLASSIC = { page: 'text', related: ['dark-mode-for-one-website', 'dark-reader-alternative', 'light-mode', 'how-it-works'] };

export const FOOTER = {
  main: ['how-it-works', 'shortcut', 'privacy', 'support'],
  project: ['changelog', 'press', 'translate'],
  guides: ['dark-reader-alternative', 'light-mode', 'dark-mode-chrome-firefox', 'dark-mode-for-one-website', 'why-is-this-website-dark', 'is-dark-mode-extension-safe', 'accessibility'],
};

/** The path of a page in a language. Without a page, the home page. */
export function path(language: Language, page = ''): string {
  const folder = language === LANGUAGES[0] ? '/' : `/${language.folder}/`;
  return page ? `${folder}${page}.html` : folder;
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
