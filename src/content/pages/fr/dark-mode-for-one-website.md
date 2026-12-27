---
title: Mode sombre pour un seul site dans Chrome, Firefox et Edge
metaTitle: 'Mode sombre pour un seul site : Chrome, Firefox, Edge · Shadeflip'
description: Comment activer le mode sombre pour un site précis, ou seulement pour certains sites, dans Chrome, Firefox et Edge, et comment en exclure quelques sites.
updated: 2026-12-27
---

Chrome, Firefox et Edge peuvent demander à tous les sites leur thème sombre. Sur un ordinateur, aucun n'a de réglage sombre pour un seul site. Pour cela, il faut utiliser le sélecteur du site ou une extension.
{.lede}

<figure>
<img src="/img/one-dark-site.jpg" width="1200" height="750" alt="Un site d'exemple est sombre. Les sites derrière sont clairs.">
</figure>

## Comment activer le mode sombre pour un site précis dans Chrome ? {#chrome}

Cherchez d'abord un thème sombre dans le menu ou les paramètres du site. YouTube, GitHub, Wikipédia et Reddit en ont un.

Si le site n'a pas de sélecteur, les paramètres de Chrome ne peuvent pas assombrir un seul site. Le réglage Apparence de Chrome demande le sombre à tous les sites à la fois, et le flag de chrome://flags qui force le mode sombre assombrit toutes les pages, sans liste de sites. Les deux sont expliqués sur la page consacrée au [mode sombre dans Chrome et Firefox](/fr/dark-mode-chrome-firefox.html).

Avec Shadeflip :

1. Installez Shadeflip depuis le [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=fr) ou [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/).
2. Ouvrez le site que vous voulez sombre.
3. Cliquez sur le bouton Shadeflip de la barre d'outils et choisissez Sombre. Ou appuyez sur <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> jusqu'à ce que l'icône indique Sombre.

Shadeflip enregistre le choix pour ce site. Le site s'ouvre en sombre à votre prochaine visite, et tous les autres gardent leurs couleurs habituelles. Un réglage vaut pour une adresse exacte, example.com et mail.example.com se règlent donc séparément.

## Comment utiliser le mode sombre pour certains sites dans Firefox ? {#firefox}

Firefox a un seul réglage pour tous les sites : Paramètres, puis Général, puis Apparence des sites web. Il n'a pas de liste de sites. Les sites qui ont leur propre sélecteur sombre marchent comme d'habitude.

Shadeflip fonctionne dans Firefox comme dans Chrome. Installez-la depuis [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/shadeflip/), ouvrez le site et choisissez Sombre dans le menu. L'extension est aussi proposée pour Firefox pour Android.

## Edge, Brave et les autres navigateurs Chromium {#edge}

Edge et Brave ont les mêmes réglages globaux que Chrome, y compris le flag qui force le mode sombre, à edge://flags et brave://flags. Shadeflip s'installe dans les deux depuis le [Chrome Web Store](https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=fr). Edge vous demande une fois d'autoriser les extensions d'autres boutiques.

## Comment exclure un site du mode sombre ? {#exclude-a-website}

Si vous voulez la plupart des sites en sombre et quelques-uns tels quels, mettez le réglage global sur sombre. Cliquez sur le bouton Shadeflip, ouvrez Paramètres et choisissez Sombre sous Réglage global. Ouvrez ensuite un site à garder tel quel et choisissez Désactivé dans le menu.

Un site sombre par conception se règle sur Clair de la même façon. Voyez comment [forcer le mode clair sur un site sombre](/fr/light-mode.html).

## Ce qui arrive à la page

Si le site a son propre thème sombre, Shadeflip l'active, vous voyez donc la page sombre conçue par les designers du site. S'il n'en a pas, Shadeflip inverse les couleurs de la page et garde les photos et les vidéos dans leurs vraies couleurs. Pour les détails, voyez [comment elle fonctionne](/fr/how-it-works.html).
