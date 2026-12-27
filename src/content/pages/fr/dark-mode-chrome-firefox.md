---
title: 'Mode sombre dans Chrome et Firefox : les options'
metaTitle: 'Mode sombre dans Chrome et Firefox : les options · Shadeflip'
description: 'Cinq façons d''avoir des sites sombres dans Chrome et Firefox : le système, les paramètres du navigateur, chrome://flags, le sélecteur du site et les extensions.'
updated: 2026-12-23
---

Il y a cinq façons d'avoir des sites sombres dans Chrome et Firefox. Chacune couvre des sites différents, il vaut donc mieux savoir ce que fait chacune avant d'ajouter une extension.
{.lede}

## Laquelle utiliser

<div class="scroll">

| Vous voulez | Utilisez |
|---|---|
| Du sombre sur les sites qui le proposent, sans rien configurer | Le mode sombre de votre système |
| Un système clair avec des sites sombres, ou l'inverse | Le réglage Apparence des sites web de Firefox, ou le réglage Apparence de Chrome |
| Tous les sites en sombre, réglés à votre goût | Dark Reader |
| Du sombre sur certains sites et du clair sur d'autres | Shadeflip. Consultez [le mode sombre pour un seul site](/fr/dark-mode-for-one-website.html) |
| Un site sombre passé en clair | Shadeflip. Consultez [le mode clair pour les sites sombres](/fr/light-mode.html) |

</div>

## 1. Le mode sombre de votre système

Windows, macOS, Android et la plupart des environnements de bureau Linux ont un réglage sombre. Chrome et Firefox le suivent par défaut. La barre d'outils et les menus du navigateur deviennent sombres, et le navigateur indique aux sites que vous préférez le sombre.

Un site ne change que si ses auteurs ont prévu un thème sombre qui tient compte de cette préférence. Beaucoup l'ont fait. D'autres restent blancs, et quelques-uns ne proposent un thème sombre que par leur propre sélecteur.

## 2. Le réglage du navigateur

**Chrome :** ouvrez un nouvel onglet, cliquez sur Personnaliser Chrome en bas à droite et, sous Apparence, choisissez Clair, Sombre ou Appareil. D'après la page d'aide de Google, cela assombrit la page d'accueil, la barre d'outils, les paramètres et quelques autres pages. Les sites qui suivent votre préférence changent aussi.

**Firefox :** ouvrez les Paramètres, allez dans Général et cherchez Apparence des sites web sous Langue et apparence. Choisissez Système (auparavant Automatique), Clair ou Sombre. Vous pouvez ainsi garder un Firefox clair et demander du sombre aux sites, ou l'inverse.

Les deux réglages s'appliquent à tous les sites à la fois, et ils ne font rien sur un site sans thème sombre.

## 3. Le flag de Chrome pour forcer le mode sombre (chrome://flags) {#chrome-flags-dark-mode}

Chrome a un réglage expérimental qui assombrit toutes les pages. Tapez chrome://flags dans la barre d'adresse, cherchez « dark » et réglez Auto Dark Mode for Web Contents sur Enabled. Pour y aller directement, collez chrome://flags/#enable-force-dark dans la barre d'adresse. Chrome demande un redémarrage avant que le réglage prenne effet.

Le menu du flag propose plusieurs options Enabled qui assombrissent les pages de façons différentes. Si un site s'affiche mal, choisissez-en une autre dans le même menu. Edge et Brave ont le même flag à l'adresse edge://flags/#enable-force-dark et brave://flags/#enable-force-dark.

### Quelle option du flag choisir ? {#chrome-flags-dark-mode-best-option}

Commencez par Enabled. Si les photos ou les logos s'affichent mal, essayez « Enabled with selective inversion of non-image elements », qui assombrit la page et laisse les images telles quelles.

### Comment désactiver le flag de mode sombre de Chrome ? {#chrome-flags-dark-mode-off}

Ouvrez chrome://flags/#enable-force-dark, réglez Auto Dark Mode for Web Contents sur Default et redémarrez Chrome. Les sites retrouvent leurs propres couleurs.

### Ce que le flag ne sait pas faire

Il marche sur les sites sans thème sombre. Sur un ordinateur, il s'applique à tous les sites, sans liste de sites à laisser de côté, et certaines pages ressortent avec des couleurs bizarres. Les flags sont expérimentaux, Google peut donc modifier ou retirer celui-ci à n'importe quelle mise à jour.

## 4. Le sélecteur du site

YouTube, GitHub, Wikipédia, Reddit et beaucoup d'autres ont un sélecteur clair/sombre dans leurs paramètres ou leur menu. C'est en général le meilleur rendu, puisque le thème a été fait par les designers du site. Il faut trouver le sélecteur sur chaque site, et certains le réservent aux comptes connectés.

<figure>
<img src="/img/site-switches.jpg" width="1200" height="750" loading="lazy" alt="Un site de messagerie d'exemple avec le choix du thème ouvert dans les réglages d'apparence.">
</figure>

## 5. Une extension

Les extensions couvrent les sites sans thème sombre et vous donnent un réglage site par site.

- **Dark Reader** recolore par défaut tous les sites avec son propre moteur de couleurs et propose des réglages de luminosité, de contraste et de polices. L'extension convient à ceux qui veulent tout en sombre et veulent affiner le rendu.
- **Shadeflip** fonctionne site par site. L'extension passe un site à son propre thème sombre ou clair quand il en a un, et inverse les couleurs sinon. Elle convient à ceux qui veulent certains sites en sombre, d'autres en clair et le reste inchangé.

Nous comparons les deux en détail dans [Shadeflip et Dark Reader](/fr/dark-reader-alternative.html). Pour d'autres extensions, dont Night Eye, Midnight Lizard et Stylus, consultez notre article [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) sur Enqueue Magazine (en anglais).

## Comment désactiver le mode sombre dans Firefox ? {#firefox-turn-off-dark-mode}

Firefox indique aux sites si vous préférez le sombre, et les sites qui ont un thème sombre suivent. Pour les rendre clairs, ouvrez les Paramètres, allez dans Général, cherchez Apparence des sites web et choisissez Clair. Les sites qui ont un thème clair y passent.

Si vous avez choisi Système, Firefox suit votre ordinateur. Désactiver le mode sombre dans Windows ou macOS rend donc aussi les sites clairs.

La barre d'outils et les menus de Firefox suivent son thème. Si vous les voulez clairs aussi, ouvrez Extensions et thèmes, allez dans Thèmes et activez Clair.

Dans Firefox pour Android, touchez le menu à trois points, puis Paramètres, puis Personnaliser. Sous Thème, choisissez Clair, ou Suivre le thème de l'appareil si votre téléphone est en clair.

Si un site reste sombre après cela, il n'a pas de thème clair. Shadeflip peut régler ce seul site sur Clair. Consultez [le mode clair pour les sites sombres](/fr/light-mode.html).

Les noms des menus viennent des pages d'aide de Google et de Mozilla en décembre 2026 et peuvent changer d'une version du navigateur à l'autre.
{.note}
