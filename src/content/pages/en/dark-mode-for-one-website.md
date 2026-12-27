---
title: Dark mode for one website in Chrome, Firefox and Edge
metaTitle: Dark mode for one website in Chrome, Firefox and Edge · Shadeflip
description: How to turn on dark mode for a specific website, or only for some websites, in Chrome, Firefox and Edge, and how to keep a few sites out of dark mode.
updated: 2026-12-27
---

Chrome, Firefox and Edge can ask websites for their dark theme. On a computer, none of them has a dark setting for one website. For that you use the site's own switch or an extension.
{.lede}

<figure>
<img src="/img/one-dark-site.jpg" width="1200" height="750" alt="One example site is dark. The sites behind it are light.">
</figure>

## How do I turn on dark mode for a specific website in Chrome? {#chrome}

Check the site's menu or settings for a dark theme first. YouTube, GitHub, Wikipedia and Reddit all have one.

If the site has no switch, Chrome's own settings can't darken one site. Chrome's Appearance setting asks all websites for dark at once, and the chrome://flags force dark flag darkens all pages with no list of sites. Both are explained in [dark mode in Chrome and Firefox](/dark-mode-chrome-firefox.html).

With Shadeflip:

1. Install Shadeflip from the [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/shadeflip/).
2. Open the website you want dark.
3. Click the Shadeflip button in the toolbar and pick Dark. Or press <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> until the icon shows Dark.

Shadeflip saves the choice for that website. The site opens dark on your next visit, and other sites keep their usual colors. A setting covers one exact address, so example.com and mail.example.com are set separately.

## How do I use dark mode for specific websites in Firefox? {#firefox}

Firefox has one setting for all websites: Settings, then General, then Website appearance. It has no list of sites. Websites with their own dark switch still work as usual.

Shadeflip works the same way in Firefox as in Chrome. Install it from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/shadeflip/), open the site and pick Dark in the menu. The add-on is also listed for Firefox for Android.

## Edge, Brave and other Chromium browsers {#edge}

Edge and Brave have the same settings for all websites as Chrome, including the force dark flag at edge://flags and brave://flags. Shadeflip installs in both from the [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk). Edge asks you once to allow extensions from other stores.

## How do I exclude a website from dark mode? {#exclude-a-website}

If you want most websites dark and a few left alone, make dark the global setting. Click the Shadeflip button, open Settings and pick Dark under Global setting. Then open a site you want to keep as it is and pick Off in the menu.

A site that is dark by its own design can be set to Light the same way. See [force light mode on a dark website](/light-mode.html).

## What happens to the page

If the website has its own dark theme, Shadeflip switches it on, so you see the dark page the site's designers made. If it has none, Shadeflip inverts the page's colors and keeps photos and video in their real colors. The details are in [how it works](/how-it-works.html).
