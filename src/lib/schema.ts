// The JSON-LD data that search engines read.
import { SITE, NAME, REPO, RELEASE, PAGES, path, isoDate, type Language } from './site';
import type { Ui } from './content';

export interface Question { q: string; a: string }

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: '\u00a0' };

const plain = (html: string) => html
  .replace(/<[^>]+>/g, '')
  .replace(/&(#?\w+);/g, (all, name) => ENTITIES[name] ?? all)
  .replace(/[ \t\r\n]+/g, ' ')
  .trim();

/** The questions of a rendered page: each heading of that level, with the text up to the next heading. */
export function questionsIn(html: string, level: 2 | 3): Question[] {
  return [...html.matchAll(new RegExp(`<h${level}[^>]*>(.*?)</h${level}>(.*?)(?=<h[1-${level}]|$)`, 'gs'))]
    .map(([, q, a]) => ({ q, a: a.replace(/<(figure)\b.*?<\/\1>/gs, '') }));
}

const website = {
  '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, alternateName: 'Shadeflip',
  inLanguage: 'en', publisher: { '@id': `${SITE}/#author` },
};

const author = {
  '@type': 'Person', '@id': `${SITE}/#author`, name: 'Adrian Noel', url: 'https://nxa.me',
  sameAs: ['https://x.com/theadriannoel', 'https://github.com/nxame'],
};

const questionList = (questions: Question[]) => questions.map(({ q, a }) => ({
  '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) },
}));

export function homeSchema(language: Language, ui: Ui, updated: Date, questions: Question[]) {
  const url = SITE + path(language);
  return [
    website,
    author,
    {
      '@type': 'SoftwareApplication', '@id': `${SITE}/#app`, name: NAME, alternateName: 'Shadeflip', url: `${SITE}/`,
      description: "A free browser extension for Firefox and Chrome that sets each site to dark, light or off. It uses the site's own dark or light theme when the site has one, inverts colors when it doesn't, and remembers the choice per site.",
      applicationCategory: 'BrowserApplication',
      applicationSubCategory: 'Browser extension',
      operatingSystem: 'Windows, macOS, Linux, Android',
      browserRequirements: 'Firefox 140 or newer, Firefox for Android 142 or newer, Chrome, Edge, Brave and other Chromium browsers',
      softwareVersion: RELEASE.version,
      datePublished: '2026-09-27',
      dateModified: isoDate(updated),
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      installUrl: [ui.stores.firefox, ui.stores.chrome],
      downloadUrl: `${REPO}/releases`,
      sameAs: [ui.stores.firefox, ui.stores.chrome, REPO],
      image: `${url}og-cover.jpg`,
      screenshot: `${SITE}/screenshot-1280x800.jpg`,
      featureList: [
        'Dark, Light or Off for each site',
        "Uses a site's own dark or light theme when it has one",
        'Inverts colors on sites with only one look, and keeps photos and video in their real colors',
        'Three levels of dark: Black, Dim and Soft',
        'Toolbar menu and keyboard shortcut',
        'Toolbar icon shows the current setting',
        'One setting for all websites, Dark or Light, or only the sites you set',
        'No tracking, no network requests, no account',
      ],
      license: 'https://opensource.org/licenses/BSD-3-Clause',
      softwareHelp: { '@type': 'WebPage', url: `${SITE}/support.html` },
      author: { '@id': `${SITE}/#author` },
      publisher: { '@id': `${SITE}/#author` },
    },
    {
      '@type': 'FAQPage', '@id': `${url}#faq`, url, inLanguage: language.tag,
      isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#app` },
      mainEntity: questionList(questions),
    },
  ];
}

interface PageText { title: string; description: string; breadcrumb?: string; updated: Date }

export function pageSchema(language: Language, ui: Ui, page: string, text: PageText, html: string) {
  const { schema, published } = PAGES[page];
  const url = SITE + path(language, page);
  const home = SITE + path(language);
  return [
    {
      '@type': schema, '@id': `${url}#page`, url, name: text.title,
      ...(published && { headline: text.title, image: `${home}og-cover.jpg`, datePublished: published }),
      description: text.description,
      inLanguage: language.tag,
      dateModified: isoDate(text.updated),
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#app` },
      author: { '@id': `${SITE}/#author` },
      ...(schema === 'FAQPage' && { mainEntity: questionList(questionsIn(html, 2)) }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Shadeflip', item: home },
        { '@type': 'ListItem', position: 2, name: text.breadcrumb ?? ui.pages[page as keyof Ui['pages']], item: url },
      ],
    },
    website,
    author,
  ];
}
