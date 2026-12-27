# shadeflip.com

The website of [Shadeflip](https://github.com/shadeflip/shadeflip), a dark mode
and light mode extension for Chrome and Firefox. Report problems with the
extension in [its own repository](https://github.com/shadeflip/shadeflip/issues).

## Files

| Path | What it holds |
|---|---|
| `*.html` | The English pages |
| `es/`, `pt-br/`, `de/`, `fr/`, `ja/` | The translated pages, with the same file names |
| `css/` | Styles: `base.css` for all pages, `home.css` for the home page, `pages.css` for the others, `style.css` for Classic |
| `js/` | Scripts, and three.js in `js/lib/` |
| `img/` | Images. `img/og/` has the link previews, `img/press/` the press kit |
| `fonts/`, `audio/` | Fonts and their licences, and the sound of the film |
| `_redirects` | Language folders and old addresses |
| `.assetsignore` | Files that Cloudflare doesn't publish |

A change to an English page usually needs the same change in the translations.

When you change a page's text, update its `dateModified` and its `lastmod` in
`sitemap.xml`.

## Preview

```sh
pnpm dlx wrangler dev
```

## Deploy

Cloudflare deploys the site when a change reaches `main`, using
`wrangler.jsonc`. The IndexNow workflow then tells search engines which pages
changed.

## After a release of the extension

Update in all languages:

- a new entry in `changelog.html`, with `id="v<version>"` on its heading
- the version, link and date in the footer, `<p class="ver">`
- `softwareVersion` in `index.html` and `text.html`
- the version in `llms.txt`
- pages that describe something the release changed
