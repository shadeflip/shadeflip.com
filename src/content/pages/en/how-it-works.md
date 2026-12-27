---
title: How it works, and why it's safe
metaTitle: How it works and why it's safe · Shadeflip - Dark Mode & Light Mode
description: How Shadeflip sets a site to dark or light, what it stores, what each permission is for, and why it can't track you. Open source code you can read yourself.
updated: 2026-12-27
---

Shadeflip's code is open, and you can read all of it. This page describes what it changes on a site, what it saves, and what it uses the browser permissions for.
{.lede}

<figure>
<img src="/img/button.jpg" width="1200" height="750" alt="The extension button with its dark icon, in front of an example news site in dark mode.">
</figure>

## Summary

- **Size:** about 80 KB of code, plus about 27 KB of icons, a 25 KB font and about 240 KB of translations. The code is plain JavaScript, CSS and HTML with no libraries and no build step, so what you install is the source code as written.
- **Network:** Shadeflip never contacts a server. It has no analytics or ads, doesn't check for updates itself, and doesn't load code from anywhere else. Your browser handles updates through the store.
- **Tracking:** Shadeflip keeps no history. It also doesn't leave a fixed marker on pages, so a website can't use it to recognize you or follow you.
- **License:** the full source is on [GitHub](https://github.com/shadeflip/shadeflip) under the BSD 3-Clause License.

## What happens when you set a site

1. You click the toolbar button and pick light, dark or off in the menu, or press <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> to step through the three. The button's icon shows which one the site is set to.
2. Shadeflip checks the background of the page as a whole to tell whether it already looks dark or light. A dark banner, video player or footer doesn't count. The check runs on your device and reads colors only. It doesn't read the page's text.
3. If the page needs to change, Shadeflip tries the site's own theme first. It tells the page's style rules that you prefer dark or light, and it tries the settings sites use for themes, such as a `data-theme` attribute or a `dark` class. After a try it checks the page again and keeps the change only if the page now has the look you asked for and the text is readable.
4. If the site has no theme that works, Shadeflip adds a single CSS filter that inverts the page's colors, then inverts photos, video and embeds again so they keep their real colors.
5. Shadeflip saves your choice for that exact address, such as example.com, and applies it the next time the site loads, before the page appears. The setting doesn't apply to other addresses, including mail.example.com.

If you ask for dark and the site is already dark, Shadeflip does nothing. If you use a site's own light or dark switch and it moves the page away from your Shadeflip setting, Shadeflip sets that site to off and leaves it alone. Off puts the page back exactly as the site serves it.

## How it inverts the colors of a website {#invert-colors}

The invert step is one line of CSS on the page's root element: `filter: invert(1) hue-rotate(180deg)`. `invert(1)` swaps light and dark, so a white background turns black and black text turns white. On its own it would also turn blue into orange, so `hue-rotate(180deg)` turns the colors back toward what they were. Dim and Soft use `invert(.94)` and `invert(.88)`, which turn white into dark gray and not black.

Photos, video, canvases and embedded pages get the same filter a second time. Two inversions cancel out, so they show in their real colors on the inverted page.

## What it stores

Shadeflip stores your global setting and a list of the sites you've set, marked dark, light or off. It also stores how dark you want Dark, whether Shadeflip is on, and whether pages have the right-click menu. For the sites on that list, it also notes what worked last time, such as which of the site's theme settings it used, so the right color shows while the page loads. A site you step to off is removed from the list, unless your global setting is Dark or Light. Shadeflip doesn't save sites that you visit but haven't set.

Your browser keeps your settings in its extension storage. If you use your browser's own sync, the browser may copy them to your other devices; Shadeflip itself never sends them anywhere. In a private window, a site you set stays that way until you close the tab, and Shadeflip saves nothing.

## Why websites can't track you through it

To invert a page, Shadeflip marks it with an attribute. The attribute's name is random: Shadeflip makes up a new one when a page loads and never stores it. Shadeflip also adds its CSS rules only to pages it inverts. As a result, a site has no known name to look for, and because nothing Shadeflip adds is the same on two sites or two visits, no site can use it to link your visits together.

When Shadeflip uses a site's own theme, it changes the same settings the site's own switch changes. A site that looks for it could notice that its theme was switched from outside. That tells the site nothing about who you are and gives it nothing to follow you with.

## What the permissions are for

- **Access to all websites.** To apply your choice as a page loads, before you see it, on any site you pick, without asking for permission site by site. Shadeflip reads only a page's address, its colors and its style rules. It doesn't read the page's text.
- **Storage.** To save your settings.
- **Active tab and scripting.** To change a tab that was already open when you installed Shadeflip, and to add the invert rules to a page that needs them.
- **Context menus.** To put Light, Dark, Off and Darkness in the right-click menu, on the toolbar button and on pages. You can turn off the one on pages in settings.

It doesn't ask for your history, tabs list, downloads, cookies or network traffic.

## Check it yourself

The whole extension is 13 small files, its icons, a font and a folder of translations. `content.js` changes the pages and `background.js` handles the shortcut and the right-click menu. The rest is the menu, the settings page and their styles. Read them on [GitHub](https://github.com/shadeflip/shadeflip), or compare them with the files your browser installed. If you find a problem, [open an issue](https://github.com/shadeflip/shadeflip/issues). See also the [privacy policy](/privacy.html).

## Further reading

We also wrote about why Shadeflip exists and how it [compares with Dark Reader](https://expiredqueues.com/shadeflip-dark-reader-firefox-chrome-extension/), and listed other ways to get dark mode in [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/).
