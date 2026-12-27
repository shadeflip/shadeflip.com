---
title: Mode sombre et mode clair pour les sites que vous choisissez
metaTitle: Shadeflip - Mode sombre et mode clair pour Firefox et Chrome
description: Extension gratuite de mode sombre et de mode clair pour Chrome et Firefox. Réglez chaque site sur sombre, clair ou désactivé en un clic. Utilise d'abord le thème du site.
updated: 2026-12-27
---

Shadeflip est une petite extension gratuite de mode sombre et clair pour Firefox et les navigateurs Chromium. Cliquez sur le bouton de l'extension <img src="/favicon.png" alt="Bouton Shadeflip" width="24" height="24"> pour ouvrir son menu, et choisissez clair, sombre ou désactivé pour le site où vous êtes.
{.lede}

Elle enregistre le réglage de ce site, qui aura donc le même aspect à votre prochaine visite. Les autres sites gardent leurs couleurs habituelles.

<div class="flip" aria-hidden="true">
<div class="l"><b>example.com</b>Avant : les couleurs normales du site.</div>
<div class="d"><b>example.com</b>Après avoir choisi Sombre. Le site reste ainsi à votre prochaine visite.</div>
</div>

## Installer

<p class="stores">
<a href="https://chromewebstore.google.com/detail/shadeflip/nbdfmpknchaboakjefemnlkfffjohkjk?hl=fr" rel="noopener noreferrer">
<picture>
<source srcset="/chrome-web-store-dark.png" media="not all" data-dark>
<img src="/chrome-web-store.png" width="192" height="58" alt="Disponible sur le Chrome Web Store">
</picture>
</a>
<a href="https://addons.mozilla.org/firefox/addon/shadeflip/" rel="noopener noreferrer">
<img src="/firefox-addons.svg" width="166" height="58" alt="Obtenir le module pour Firefox">
</a>
</p>

Passez par le Chrome Web Store pour Chrome, Edge, Brave et les autres navigateurs Chromium, et par Firefox Add-ons pour Firefox.

## Fonctionnement

- Le bouton Shadeflip se trouve dans la barre d'outils du navigateur. Cliquez dessus pour ouvrir le menu et choisissez clair, sombre ou désactivé pour le site où vous êtes.
- Pour vous passer du menu, appuyez sur <span class="alt-key"><kbd>Alt/Opt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>. Le site passe alors par clair, sombre et désactivé. L'icône du bouton indique le réglage du site.
- Si le site a son propre thème sombre ou clair, Shadeflip passe à ce thème. L'extension ne change elle-même les couleurs que si le site n'a pas de thème à lui.
- Avant de changer quoi que ce soit, l'extension examine la page. Si vous avez demandé sombre et que le site est déjà sombre, elle laisse la page telle quelle.
- Si vous voulez du sombre sur la plupart des sites, mettez le réglage global sur Sombre dans la page des paramètres. Mettez ensuite en clair les quelques sites qui rendent mieux ainsi.

## Comment elle assombrit une page

Beaucoup de sites ont déjà un thème sombre et un thème clair. Sur ceux-là, Shadeflip passe le site au thème demandé, et la page a l'aspect voulu par ses designers.

Sur un site qui n'a qu'un seul aspect, Shadeflip inverse les couleurs de la page, puis inverse une seconde fois les photos et les vidéos, ce qui leur rend leurs vraies couleurs. C'est rapide et cela marche sur presque tous les sites. En contrepartie, certaines couleurs, comme le bleu ou l'orange d'une marque, peuvent ressortir un peu différentes. Vous pouvez choisir à quel point ces pages s'assombrissent : Noir, Tamisé ou Doux.

Si vous utilisez le sélecteur clair/sombre du site lui-même, Shadeflip règle ce site sur désactivé et n'y touche plus.

<figure>
<img src="/screenshot.png" width="1200" height="460" loading="lazy" alt="Le même article d'example.com deux fois : dans ses couleurs claires normales, puis après que Shadeflip l'a assombri. La photo garde ses vraies couleurs dans les deux cas, et l'icône de la barre indique Clair pour l'un et Sombre pour l'autre.">
<figcaption>Le même article avant et après Shadeflip.</figcaption>
</figure>

## Questions

### Puis-je utiliser le mode sombre sur certains sites seulement ?

Oui. Shadeflip est fait pour ça. Réglez sur sombre les sites que vous voulez, et tous les autres gardent leurs couleurs habituelles.

### Comment désactiver le mode sombre pour un seul site ?

Ouvrez le site, cliquez sur le bouton Shadeflip et choisissez Désactivé. Si votre réglage global est Sombre, ce site-là reste tel qu'il est.

### Peut-elle rendre clair un site sombre ?

Oui. Réglez le site sur Clair. Shadeflip utilise le thème clair du site s'il en a un, et inverse la page sinon. [En savoir plus sur le mode clair](/fr/light-mode.html).

### Fonctionne-t-elle dans Edge, Brave et d'autres navigateurs ?

Oui. Installez-la depuis le Chrome Web Store dans Chrome, Edge, Brave et les autres navigateurs Chromium, et depuis Firefox Add-ons dans Firefox.

### En quoi est-elle différente de Dark Reader ?

Dark Reader assombrit tous les sites avec son propre moteur de couleurs et propose de nombreux réglages de luminosité, de contraste et de polices. Shadeflip utilise le thème sombre ou clair du site quand il existe, fonctionne site par site et n'a que trois niveaux d'obscurité. [Voir la comparaison complète](/fr/dark-reader-alternative.html).

### Est-ce une extension de mode nuit ?

Oui. Mode nuit et mode sombre sont deux noms pour une page sombre avec du texte clair, et c'est ce que Shadeflip vous donne sur les sites que vous choisissez. L'extension ne baisse pas la luminosité de l'écran et ne réchauffe pas les couleurs le soir. C'est le rôle de l'éclairage nocturne de votre système.

### Est-ce gratuit ?

Oui, et le code est open source sous licence BSD à 3 clauses. Il n'y a ni publicité, ni version payante, ni compte.

## Confidentialité

Vous n'avez pas besoin de compte, et l'extension ne collecte pas de statistiques et ne fait aucune requête réseau. Vos réglages restent dans votre navigateur.

- L'extension tient en 13 petits fichiers de code open source, plus ses icônes, une police et ses traductions. Elle n'utilise aucune bibliothèque et ne charge pas de code venu d'ailleurs.
- Elle n'enregistre que les sites que vous avez réglés, et rien dans une fenêtre privée.
- Elle ne laisse pas de marque fixe sur la page. Un site ne peut donc pas s'en servir pour vous reconnaître ou vous suivre d'un site à l'autre.

Pour les détails, consultez [comment elle fonctionne et pourquoi elle est sûre](/fr/how-it-works.html) et la [politique de confidentialité](/fr/privacy.html).
