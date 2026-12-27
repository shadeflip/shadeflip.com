---
title: Support
metaTitle: Help and support · Shadeflip - Dark Mode & Light Mode
description: Fix a site that looks wrong, change the shortcut, find the settings, or report a problem with the Shadeflip dark and light mode extension.
updated: 2026-12-27
---

Fixes for the most common problems.
{.lede}

## A site looks wrong

Click the Shadeflip button and pick Off. That puts the site back the way it was. It also keeps one site as it is when your global setting is Dark or Light.

## A site's own dark mode switch stopped Shadeflip

That is on purpose. When you use a site's own light or dark switch, Shadeflip sets that site to off so the two don't fight. Pick Light or Dark in the Shadeflip menu to set the site again.

## The shortcut doesn't work

Another extension may be using <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>; Dark Reader uses it too. Change the shortcut in Chrome at chrome://extensions/shortcuts, or in Firefox from the Add-ons page: click the gear icon, then Manage Extension Shortcuts. The update from 1.1.0 to 2.0.0 resets the shortcut once, so you may have to set it again.

## Nothing happens on some pages

Browsers don't let any extension change their own pages, such as settings, the new tab page or the extension stores. Tabs that were already open when you installed Shadeflip need a reload before they pick up your saved choices. Your browser can also keep Shadeflip off a site. The menu then says so and has an Allow button.

## The menu

Click the Shadeflip button in your toolbar to open it. Drag the moon over the sun, or pick Light, Dark or Off. Darkness sets how dark a page gets when Shadeflip inverts it: Black, Dim or Soft. That choice goes for all sites, and it is grayed out on a site that has its own dark theme.

<figure>
<img src="/menu.jpg" width="1200" height="566" loading="lazy" alt="The Shadeflip menu three times, set to Light, Dark and Off. It has a sun and moon, the three choices, the darkness levels and the shortcut.">
<figcaption>The menu in Light, Dark and Off.</figcaption>
</figure>

## The settings page

Click Settings in the menu, or right-click the Shadeflip button and choose Shadeflip settings.

<figure>
<img src="/settings.png" width="1200" height="1712" class="framed" loading="lazy" alt="Shadeflip's settings page: an on and off switch, the global setting, a list of three example.com sites, three levels of dark, the shortcut and the right-click menu.">
<figcaption>The settings page with three sites set.</figcaption>
</figure>

- **Shadeflip is on** is the switch for all sites. Turn it off and no site is changed. Your list is kept for when you turn it on again.
- **Global setting** is Light or Dark for all websites, or Only sites below, which changes just the sites in your list. Sites that already match are left alone.
- **Site settings** lists the sites you've set. Switch one between Light and Dark, or remove it with the ×. To add a site without visiting it, type its address in the box and click Add. A site in this list always wins over the global setting. Off is a choice here only while the global setting is Light or Dark.
- **How dark is Dark?** is Black, Dim or Soft, for sites that have no dark theme of their own.
- **Shortcut** shows the current keys. Change shortcut opens your browser's shortcut page. See [the keyboard shortcut](/shortcut.html).
- **Right-click menu** is the switch for Shadeflip in the menu you get when you right-click a page.

## Why do photos look normal on a dark page?

If the site has its own dark theme, Shadeflip uses it, and the site decides how photos look. Otherwise Shadeflip darkens the page by inverting its colors, then turns photos and video back so they keep their real colors.

## Does one setting cover a whole domain?

No. Each address is set on its own, so mail.example.com and example.com can be different.

## Report a problem

[Open an issue on GitHub](https://github.com/shadeflip/shadeflip/issues) with the site's address, your browser and its version, and a screenshot if you can. You'll need a free GitHub account.
