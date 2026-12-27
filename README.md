# shadeflip.com

The website of [Shadeflip](https://github.com/shadeflip/shadeflip), a dark mode
and light mode extension for Chrome and Firefox. Report problems with the
extension in [its own repository](https://github.com/shadeflip/shadeflip/issues).

The site is the static files in `site/`. English pages are at the top level and
translations are in a folder per language, with the same file names. A change to
an English page usually needs the same change in the translations.

When you change a page's text, update its `dateModified` and its `lastmod` in
`sitemap.xml`.

## Preview

```sh
pnpm dlx wrangler dev
```

## Deploy

Cloudflare deploys `site/` when a change reaches `main`, using
`wrangler.jsonc`. The IndexNow workflow then tells search engines which pages
changed.

## After a release of the extension

Update in all languages:

- a new entry in `changelog.html`, with `id="v<version>"` on its heading
- the version, link and date in the footer, `<p class="ver">`
- `softwareVersion` in `index.html` and `text.html`
- the version in `llms.txt`
- pages that describe something the release changed
