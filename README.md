# shadeflip.com

The website of [Shadeflip](https://github.com/shadeflip/shadeflip), a dark mode
and light mode extension for Chrome and Firefox. It is a static site in six
languages, built with [Astro](https://astro.build).

Report problems with the extension in
[its own repository](https://github.com/shadeflip/shadeflip/issues).

## Set up

You need the [Node.js](https://nodejs.org) version in `.nvmrc`.

```sh
git clone https://github.com/shadeflip/shadeflip.com.git
cd shadeflip.com
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. To see it the way Cloudflare serves
it, with the redirects and the 404 page, run `npx wrangler dev` after a build.

## Files

| Path | What it holds |
|---|---|
| `src/content/pages/<language>/` | The text of all pages except the home page, in Markdown |
| `src/content/home/<language>.yaml` | The text of the home page |
| `src/content/ui/<language>.yaml` | Menu, footer, buttons and image descriptions |
| `src/lib/site.ts` | The current release, the languages, and what a page has in common in all languages |
| `src/lib/schema.ts` | The data for search engines |
| `src/layouts/`, `src/components/` | The HTML around the text |
| `src/pages/` | The routes, `sitemap.xml` and `llms.txt` |
| `public/` | Styles, scripts, images and fonts, served as they are |
| `wrangler.jsonc` | Cloudflare hosting |

## Edit a page

Change the Markdown file in all languages and set `updated` at the top to
today's date. The sitemap and the data for search engines use that date.

- `{.lede}` under a paragraph makes it the introduction, and `{.note}` makes it
  small print.
- `{#name}` after a heading sets its address, for links from other pages.
- HTML works too, for figures and anything else Markdown can't do.
- Use `example.com` wherever an example domain is needed.

The build stops if a text is missing in one of the languages.

## Add a page

1. Add `<page>.md` to each language folder in `src/content/pages/`.
2. Add the page to `PAGES` in `src/lib/site.ts`, and to `FOOTER` to link it from
   the footer.
3. Add its menu name to `pages` in `src/content.config.ts` and in each file in
   `src/content/ui/`.
4. Add it to the list in `src/pages/llms.txt.ts`.

The address is `/<page>.html`. Don't rename pages, because other sites and
search engines link to them.

## Add a language

1. Add it to `LANGUAGES` in `src/lib/site.ts`.
2. Translate the files in `src/content/` and `public/<language>/og-cover.jpg`.
3. Add its texts to `public/keys.js` and `public/top.js`, its home page to
   `public/_redirects`, and its link to `src/pages/llms.txt.ts`.

## Update after a release of the extension

1. Set the version and date in `RELEASE` in `src/lib/site.ts`. The footer, the
   data for search engines and `llms.txt` follow.
2. Add an entry to `changelog.md` in each language, with `{#v<version>}` on its
   heading.
3. Update the pages that describe something the release changed.

## Deploy

Cloudflare builds and deploys `main`, and makes a preview for each pull request.
The IndexNow workflow then tells search engines which pages changed.

## License

[BSD 3-Clause](LICENSE). The fonts have their own licenses, in `public/fonts/`
and `public/lib/`.
