---
title: Comment Shadeflip fonctionne et pourquoi elle est sûre
metaTitle: Fonctionnement et sécurité · Shadeflip
description: Comment Shadeflip rend un site sombre ou clair, ce qu'elle enregistre, à quoi sert chaque autorisation et pourquoi elle ne peut pas vous pister. Code ouvert.
updated: 2026-12-27
---

Le code de Shadeflip est ouvert et vous pouvez le lire en entier. Cette page décrit ce qu'elle change sur un site, ce qu'elle enregistre et à quoi lui sert chaque autorisation du navigateur.
{.lede}

<figure>
<img src="/img/button.jpg" width="1200" height="750" alt="Le bouton de l'extension avec son icône sombre, devant un site d'actualités d'exemple en mode sombre.">
</figure>

## En bref

- **Taille :** environ 80 Ko de code, plus environ 27 Ko d'icônes, une police de 25 Ko et environ 240 Ko de traductions. Le code est du JavaScript, du CSS et du HTML, sans bibliothèque ni étape de compilation. Ce que vous installez est donc le code source tel qu'il a été écrit.
- **Réseau :** Shadeflip ne contacte jamais de serveur. Elle n'a ni mesure d'audience ni publicité, ne cherche pas elle-même les mises à jour et ne charge aucun code venu d'ailleurs. Votre navigateur gère les mises à jour par la boutique.
- **Pistage :** Shadeflip ne garde aucun historique. Elle ne laisse pas non plus de marque fixe sur les pages, un site ne peut donc pas s'en servir pour vous reconnaître ou vous suivre.
- **Licence :** tout le code source est sur [GitHub](https://github.com/shadeflip/shadeflip), sous licence BSD à 3 clauses.

## Ce qui se passe quand vous réglez un site

1. Vous cliquez sur le bouton de la barre d'outils et choisissez clair, sombre ou désactivé dans le menu, ou vous appuyez sur <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> pour passer de l'un à l'autre. L'icône du bouton indique le réglage du site.
2. Shadeflip regarde l'arrière-plan de la page dans son ensemble pour savoir si elle paraît déjà sombre ou claire. Une bannière, un lecteur vidéo ou un pied de page sombres ne comptent pas. La vérification se fait sur votre appareil et ne lit que des couleurs. Elle ne lit pas le texte de la page.
3. Si la page doit changer, Shadeflip essaie d'abord le thème du site. Elle indique aux règles de style de la page que vous préférez le sombre ou le clair, puis elle essaie les réglages que les sites utilisent pour leurs thèmes, comme un attribut `data-theme` ou une classe `dark`. Après chaque essai, elle regarde la page à nouveau et ne garde le changement que si la page a l'apparence demandée et que le texte est lisible.
4. Si le site n'a aucun thème qui marche, Shadeflip ajoute un seul filtre CSS qui inverse les couleurs de la page, puis inverse une seconde fois les photos, les vidéos et les contenus intégrés pour qu'ils gardent leurs vraies couleurs.
5. Shadeflip enregistre votre choix pour cette adresse exacte, par exemple example.com, et l'applique au prochain chargement du site, avant que la page s'affiche. Le réglage ne vaut pas pour les autres adresses, y compris mail.example.com.

Si vous demandez du sombre et que le site est déjà sombre, Shadeflip ne fait rien. Si vous utilisez le sélecteur clair/sombre du site et qu'il éloigne la page de votre réglage Shadeflip, Shadeflip règle ce site sur désactivé et n'y touche plus. Désactivé remet la page exactement telle que le site la sert.

## Comment elle inverse les couleurs d'un site {#invert-colors}

L'inversion tient en une ligne de CSS sur l'élément racine de la page : `filter: invert(1) hue-rotate(180deg)`. `invert(1)` échange le clair et le sombre, un fond blanc devient donc noir et un texte noir devient blanc. Seul, il changerait aussi le bleu en orange, alors `hue-rotate(180deg)` ramène les couleurs vers ce qu'elles étaient. Tamisé et Doux utilisent `invert(.94)` et `invert(.88)`, qui changent le blanc en gris foncé et non en noir.

Les photos, les vidéos, les canvas et les pages intégrées reçoivent le même filtre une seconde fois. Deux inversions s'annulent, ils s'affichent donc dans leurs vraies couleurs sur la page inversée.

## Ce qu'elle enregistre

Shadeflip enregistre votre réglage global et une liste des sites que vous avez réglés, marqués sombre, clair ou désactivé. Elle enregistre aussi le niveau d'obscurité voulu, si Shadeflip est activé et si les pages ont le menu du clic droit. Pour chaque site de cette liste, elle note aussi ce qui a marché la dernière fois, par exemple quel réglage de thème du site elle a utilisé, pour que la bonne couleur s'affiche pendant le chargement. Un site que vous passez sur désactivé sort de la liste, sauf si votre réglage global est Sombre ou Clair. Shadeflip n'enregistre pas les sites que vous visitez sans les régler.

Votre navigateur garde vos réglages dans son stockage d'extensions. Si vous utilisez la synchronisation de votre navigateur, il peut les copier sur vos autres appareils ; Shadeflip, elle, ne les envoie nulle part. Dans une fenêtre privée, un site que vous réglez le reste jusqu'à la fermeture de l'onglet, et Shadeflip n'enregistre rien.

## Pourquoi les sites ne peuvent pas s'en servir pour vous pister

Pour inverser une page, Shadeflip la marque avec un attribut. Le nom de l'attribut est aléatoire : Shadeflip en invente un nouveau à chaque chargement de page et ne le garde jamais. De plus, Shadeflip n'ajoute ses règles CSS qu'aux pages qu'elle inverse. Un site n'a donc aucun nom connu à chercher, et comme rien de ce que Shadeflip ajoute n'est identique sur deux sites ou lors de deux visites, aucun site ne peut s'en servir pour relier vos visites.

Quand Shadeflip utilise le thème d'un site, elle change les mêmes réglages que le sélecteur du site. Un site qui le chercherait pourrait remarquer que son thème a été changé de l'extérieur. Cela ne lui apprend rien sur vous et ne lui donne rien pour vous suivre.

## À quoi sert chaque autorisation

- **Accès à tous les sites web.** Pour appliquer votre choix pendant le chargement de la page, avant que vous la voyiez, sur n'importe quel site que vous choisissez, sans demander l'autorisation site par site. Shadeflip ne lit que l'adresse de la page, ses couleurs et ses règles de style. Elle ne lit pas le texte de la page.
- **Stockage.** Pour enregistrer vos réglages.
- **Onglet actif et scripting.** Pour changer un onglet déjà ouvert quand vous avez installé Shadeflip, et pour ajouter les règles d'inversion à une page qui en a besoin.
- **Menus contextuels.** Pour mettre Clair, Sombre, Désactivé et Obscurité dans le menu du clic droit, sur le bouton et sur les pages. Celui des pages se désactive dans les paramètres.

Elle ne demande ni votre historique, ni la liste de vos onglets, ni vos téléchargements, ni vos cookies, ni votre trafic réseau.

## Vérifiez par vous-même

Toute l'extension tient en 13 petits fichiers, ses icônes, une police et un dossier de traductions. `content.js` change les pages et `background.js` gère le raccourci et le menu du clic droit. Le reste, c'est le menu, la page des paramètres et leurs styles. Lisez-les sur [GitHub](https://github.com/shadeflip/shadeflip) ou comparez-les aux fichiers que votre navigateur a installés. Si vous trouvez un problème, [ouvrez un ticket](https://github.com/shadeflip/shadeflip/issues). Consultez aussi la [politique de confidentialité](/fr/privacy.html).

## Pour aller plus loin

Nous avons aussi écrit sur la raison d'être de Shadeflip et sur [la comparaison avec Dark Reader](https://expiredqueues.com/shadeflip-dark-reader-firefox-chrome-extension/), et réuni d'autres façons d'avoir un mode sombre dans [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) (en anglais).
