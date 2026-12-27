---
title: Is a dark mode extension safe?
metaTitle: Is a dark mode extension safe? What to check first · Shadeflip
description: Dark mode extensions need access to every website you open. What that access allows, what to check before installing one, and what Shadeflip does with it.
breadcrumb: Is a dark mode extension safe?
updated: 2026-12-27
---

A dark mode extension is allowed to read and change the pages you open, because that is how it changes a page's colors. Whether one is safe depends on who makes it and what else it does with that access. This page lists what to check, and gives our answers for Shadeflip.
{.lede}

## Why does a dark mode extension need access to all websites? {#why-all-websites}

To recolor a page, an extension has to run on that page. To do it on any site, before the page appears, it needs the permission the stores describe as reading and changing your data on all websites.

The same permission would let an extension read what is on the page. The store's warning can't tell you which extensions do that. You have to check the extension.

## What to check before you install {#what-to-check}

- **The publisher.** Popular extensions get copied under similar names. Check the publisher's name and that the listing links to the project's own website.
- **The other permissions.** A dark mode extension has no need for your history, cookies, downloads or network traffic.
- **What it says about data.** The Chrome Web Store has a privacy section on its listings, and Firefox Add-ons shows the permissions and a privacy policy. Read them.
- **The source code.** If the code is public, anyone can read what it does. A small extension takes less time to read.
- **Network requests.** An extension that only changes colors can work without contacting a server.
- **Updates and owners.** Extensions are sometimes sold, and a new owner can change what an update does. A changelog and a public repository show what changed.

## Is Dark Reader safe? {#dark-reader}

Dark Reader is open source under the MIT license, is published by Dark Reader Ltd, and had about 7 million users on Chrome in December 2026. We make a different extension, so read its own privacy policy and don't take our word for it.

Copies are the usual problem. Several store listings use the name "Dark Reader" and are not made by Dark Reader Ltd. Install it from the links on its own website.

## What Shadeflip does with its access {#shadeflip}

- It reads a page's address, its colors and its style rules. It doesn't read the page's text.
- It never contacts a server. It has no analytics, no ads and no account.
- It saves your default and the list of sites you set, in the browser's extension storage. Sites you only visit aren't saved.
- It asks for access to all websites, storage, the active tab, scripting and the right-click menu. It doesn't ask for history, cookies, downloads or network traffic.
- It is 13 small files of plain JavaScript, CSS and HTML with no libraries, open source under the BSD 3-Clause License.

These points are explained in [how it works and why it's safe](/how-it-works.html) and in the [privacy policy](/privacy.html). The code is on [GitHub](https://github.com/shadeflip/shadeflip).

## How to check an extension you already have {#check-yourself}

**Chrome, Edge and Brave:** open the extensions page, click Details on the extension and look at Permissions and Site access. Site access can be changed from all sites to specific sites or to on click.

**Firefox:** open Extensions and themes, click the extension and open the Permissions tab.

If an extension asks for more than its job needs, remove it and pick another.
