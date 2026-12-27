---
title: Dark mode and light mode for the sites you choose
metaTitle: Shadeflip - Dark Mode & Light Mode for Firefox and Chrome
description: Free dark mode and light mode extension for Chrome and Firefox. Set any website to dark, light or off. Uses the site's own dark theme first.
updated: 2026-12-27
---

Shadeflip is a free, small dark and light mode extension for Firefox and Chromium browsers. Click the extension button <img src="/favicon.png" alt="Shadeflip toggle button" width="24" height="24"> to open its menu, and pick light, dark or off for the site you're on.
{.lede}

It saves the setting for that site, so that site looks the same the next time you visit. Other sites keep their usual colors.

<div class="flip" aria-hidden="true">
<div class="l"><b>example.com</b>Before: the site's normal colors.</div>
<div class="d"><b>example.com</b>After picking Dark. It stays this way on your next visit.</div>
</div>

## Get it

<p class="stores">
<a href="https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk" rel="noopener noreferrer">
<picture>
<source srcset="/chrome-web-store-dark.png" media="not all" data-dark>
<img src="/chrome-web-store.png" width="192" height="58" alt="Available in the Chrome Web Store">
</picture>
</a>
<a href="https://addons.mozilla.org/en-US/firefox/addon/shadeflip/" rel="noopener noreferrer">
<img src="/firefox-addons.svg" width="166" height="58" alt="Get the add-on for Firefox">
</a>
</p>

Use the Chrome Web Store for Chrome, Edge, Brave and other Chromium browsers, and Firefox Add-ons for Firefox.

## How it works

- The Shadeflip button is in your browser toolbar. Click it to open the menu, and pick light, dark or off for the site you're on.
- To skip the menu, press <span class="alt-key"><kbd>Alt/Opt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>. That steps the site through light, dark and off. The button's icon shows which one the site is set to.
- If the site has its own dark or light theme, Shadeflip switches to that theme. It changes the colors itself only when the site has no theme of its own.
- Before it changes anything, the extension checks the page. If you asked for dark and the site is already dark, it leaves the page as it is.
- If you want dark on most sites, set the global setting to Dark on the settings page. Then set the few sites that look better light.

## How it darkens a page

Many sites already have a dark theme and a light theme. On those, Shadeflip switches the site to the theme you asked for, so the page looks the way its designers made it.

On a site with only one look, Shadeflip inverts the page's colors and then inverts photos and video a second time, which puts them back to their real colors. This is fast and works on almost any site. The trade-off is that some colors, such as a brand's blue or orange, can come out slightly different. You can pick how dark these pages get: Black, Dim or Soft.

If you use a site's own light or dark switch, Shadeflip sets that site to off and leaves it alone.

<figure>
<img src="/screenshot.png" width="1200" height="460" loading="lazy" alt="The same example.com article twice: in its normal light colors, and after Shadeflip turns it dark. The photo keeps its real colors in both, and the toolbar icon shows Light on one and Dark on the other.">
<figcaption>The same article before and after Shadeflip.</figcaption>
</figure>

## Questions

### Can I use dark mode on only some websites?

Yes. That is what Shadeflip is for. Set the sites you want dark, and every other site keeps its usual colors.

### How do I turn off dark mode for one site?

Open the site, click the Shadeflip button and pick Off. If your global setting is Dark, this keeps that one site as it is.

### Can it make a dark website light?

Yes. Set the site to Light. Shadeflip uses the site's own light theme if it has one, and inverts the page if it doesn't. [More about light mode](/light-mode.html).

### Does it work in Edge, Brave and other browsers?

Yes. Install it from the Chrome Web Store in Chrome, Edge, Brave and other Chromium browsers, and from Firefox Add-ons in Firefox.

### How is it different from Dark Reader?

Dark Reader darkens every site with its own color engine and has many controls for brightness, contrast and fonts. Shadeflip uses a site's own dark or light theme when there is one, works one site at a time, and has only three levels of dark. [See the full comparison](/dark-reader-alternative.html).

### Is this a night mode extension?

Yes. Night mode and dark mode are two names for a dark page with light text, and Shadeflip gives you that on the sites you choose. It doesn't dim the screen or make colors warmer in the evening. Your system's night light setting does that.

### Is it free?

Yes, and the code is open source under the BSD 3-Clause License. There are no ads, no paid version and no account.

## Privacy

You don't need an account, and the extension doesn't collect analytics or make network requests. Your settings stay in your browser.

- The extension is 13 small files of open source code, plus its icons, a font and translations. It uses no libraries and doesn't load code from anywhere else.
- It saves only the sites you've set, and nothing in a private window.
- It doesn't leave a fixed marker on the page, so a website can't use it to recognize you or follow you between sites.

For the details, see [how it works and why it's safe](/how-it-works.html) and the [privacy policy](/privacy.html).
