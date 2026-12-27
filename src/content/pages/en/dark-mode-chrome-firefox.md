---
title: 'Dark mode in Chrome and Firefox: the options'
metaTitle: 'Dark mode in Chrome and Firefox: the options · Shadeflip'
description: 'Ways to get dark mode on websites in Chrome and Firefox: the system theme, browser settings, Chrome''s flag, a site''s own switch and extensions, and how to turn off dark mode in Firefox.'
updated: 2026-12-23
---

There are five ways to get dark websites in Chrome and Firefox. They cover different sites. If you know what you want, the table tells you which one to use.
{.lede}

## Which one to use

<div class="scroll">

| You want | Use |
|---|---|
| Dark on sites that support it, with no setup | Your system's dark mode |
| A light system with dark websites, or the reverse | Firefox's Website appearance setting, or Chrome's Appearance setting |
| All sites dark, tuned to taste | Dark Reader |
| Dark on some sites and light on others | Shadeflip. See [dark mode for one website](/dark-mode-for-one-website.html) |
| A dark site turned light | Shadeflip. See [light mode for dark websites](/light-mode.html) |

</div>

## 1. Your system's dark mode

Windows, macOS, Android and most Linux desktops have a dark setting. Chrome and Firefox follow it by default. The browser's own toolbar and menus turn dark, and the browser tells websites that you prefer dark.

A website changes only if its makers built a dark theme that listens for that preference. Many have. Others stay white, and a few offer a dark theme only through their own switch.

## 2. The browser's own setting

**Chrome:** open a new tab, click Customize Chrome in the bottom right corner, and under Appearance choose Light, Dark or Device. Google's help page says this darkens the home page, toolbar, settings and some other pages. Websites that follow your preference switch too.

**Firefox:** open Settings, go to General, and find Website appearance under Language and Appearance. Choose Automatic/System, Light or Dark. This lets you keep a light Firefox and still ask websites for dark, or the other way round.

Both settings apply to all sites at once, and they do nothing on a site that has no dark theme.

## 3. Chrome's force dark flag (chrome://flags) {#chrome-flags-dark-mode}

Chrome has an experimental setting that darkens all pages. Type chrome://flags in the address bar, search for "dark", and set Auto Dark Mode for Web Contents to Enabled. To go straight to it, paste chrome://flags/#enable-force-dark into the address bar. Chrome asks you to relaunch before it takes effect.

The flag's menu has several Enabled options that darken pages in different ways. If a site looks wrong, pick another one from the same menu. Edge and Brave have the same flag at edge://flags/#enable-force-dark and brave://flags/#enable-force-dark.

### Which force dark option should I pick? {#chrome-flags-dark-mode-best-option}

Start with Enabled. If photos or logos look wrong, try "Enabled with selective inversion of non-image elements", which darkens the page and leaves images alone.

### How do I turn the Chrome dark mode flag off? {#chrome-flags-dark-mode-off}

Open chrome://flags/#enable-force-dark, set Auto Dark Mode for Web Contents to Default and relaunch Chrome. Websites go back to their own colors.

### What the flag can't do

It works on sites that have no dark theme. On a computer it applies to all sites, with no list of sites to leave alone, and some pages come out with odd colors. Flags are experiments, so Google can change or remove this one in any update.

## 4. The site's own switch

YouTube, GitHub, Wikipedia, Reddit and many others have a light and dark switch in their settings or menu. This usually looks best, since the site's designers made the theme. You have to find the switch on the site, and some sites keep it behind an account.

<figure>
<img src="/img/site-switches.jpg" width="1200" height="750" loading="lazy" alt="An example mail site with its theme choice open in the Appearance settings.">
</figure>

## 5. An extension

Extensions cover the sites that have no dark theme, and they give you control per site.

- **Dark Reader** recolors all sites by default with its own color engine and has controls for brightness, contrast and fonts. It suits people who want everything dark and want to tune it.
- **Shadeflip** works one site at a time. It switches a site to its own dark or light theme when the site has one, and inverts colors when it doesn't. It suits people who want some sites dark, some light and the rest left alone.

The two are compared in detail on [Shadeflip and Dark Reader](/dark-reader-alternative.html). For more extensions, including Night Eye, Midnight Lizard and Stylus, see our post [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) on Enqueue Magazine.

## How do I turn off dark mode in Firefox? {#firefox-turn-off-dark-mode}

Firefox tells websites whether you prefer dark, and sites with a dark theme follow it. To make them light, open Settings, go to General, find Website appearance and choose Light. Sites that have a light theme switch to it.

If you chose Automatic/System, Firefox follows your computer, so turning off dark mode in Windows or macOS also makes sites light.

Firefox's own toolbar and menus follow its theme. If you want those light too, open Extensions and themes, go to Themes and enable Light.

In Firefox for Android, tap the three-dot menu, then Settings, then Customize. Under Theme choose Light, or Follow device theme if your phone is set to light.

If a site stays dark after this, it has no light theme. Shadeflip can set that one site to Light. See [light mode for dark websites](/light-mode.html).

Menu names are from Google's and Mozilla's help pages as of December 2026 and can change between browser versions.
{.note}
