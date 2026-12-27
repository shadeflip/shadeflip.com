import { getHome, getPage } from '../lib/content';
import { LANGUAGES, PAGES, SITE, isoDate, path } from '../lib/site';

export async function GET() {
  const urls: string[] = [];
  for (const language of LANGUAGES) {
    const add = (updated: Date, page?: string) =>
      urls.push(`  <url><loc>${SITE}${path(language, page)}</loc><lastmod>${isoDate(updated)}</lastmod></url>`);
    add((await getHome(language)).updated);
    for (const page of Object.keys(PAGES)) add((await getPage(language, page)).data.updated, page);
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
}
