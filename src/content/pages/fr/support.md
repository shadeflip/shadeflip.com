---
title: Aide
metaTitle: Aide et assistance · Shadeflip - Mode sombre et mode clair
description: Corriger un site qui s'affiche mal, modifier le raccourci, trouver les paramètres ou signaler un problème avec Shadeflip, l'extension de mode sombre et clair.
updated: 2026-12-27
---

Des solutions aux problèmes les plus courants.
{.lede}

## Un site s'affiche mal

Cliquez sur le bouton Shadeflip et choisissez Désactivé. Le site redevient comme avant. C'est aussi comme cela que vous gardez un site tel quel quand votre réglage global est Sombre ou Clair.

## Le sélecteur de mode sombre du site a arrêté Shadeflip

C'est voulu. Quand vous utilisez le sélecteur clair/sombre d'un site, Shadeflip règle ce site sur désactivé pour que les deux ne se gênent pas. Choisissez Clair ou Sombre dans le menu de Shadeflip pour régler le site à nouveau.

## Le raccourci ne marche pas

Une autre extension utilise peut-être <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span> ; Dark Reader l'utilise aussi. Modifiez le raccourci dans Chrome à l'adresse chrome://extensions/shortcuts, ou dans Firefox depuis la page des modules complémentaires : cliquez sur la roue dentée, puis sur Gérer les raccourcis d'extensions. La mise à jour de 1.1.0 vers 2.0.0 réinitialise le raccourci une fois, vous devrez donc peut-être le régler à nouveau.

## Rien ne se passe sur certaines pages

Les navigateurs ne laissent aucune extension modifier leurs propres pages, comme les paramètres, la page Nouvel onglet ou les boutiques d'extensions. Les onglets déjà ouverts quand vous avez installé Shadeflip doivent être rechargés pour que vos choix enregistrés s'y appliquent. Votre navigateur peut aussi bloquer Shadeflip sur un site. Le menu le dit alors et propose un bouton Autoriser.

## Le menu

Cliquez sur le bouton Shadeflip de la barre d'outils pour l'ouvrir. Faites glisser la lune sur le soleil, ou choisissez Clair, Sombre ou Désactivé. Obscurité règle à quel point une page devient sombre quand Shadeflip l'inverse : Noir, Tamisé ou Doux. Ce choix vaut pour tous les sites, et il est grisé sur un site qui a son propre thème sombre.

<figure>
<img src="/menu.jpg" width="1200" height="566" loading="lazy" alt="Le menu de Shadeflip trois fois, sur Clair, Sombre et Désactivé. Il contient un soleil et une lune, les trois choix, les niveaux d'obscurité et le raccourci.">
<figcaption>Le menu en Clair, Sombre et Désactivé.</figcaption>
</figure>

## La page des paramètres

Cliquez sur Paramètres dans le menu, ou faites un clic droit sur le bouton Shadeflip et choisissez Paramètres de Shadeflip.

<figure>
<img src="/settings.png" width="1200" height="1712" class="framed" loading="lazy" alt="La page des paramètres de Shadeflip : un interrupteur général, le réglage global, une liste de trois sites d'example.com, trois niveaux d'obscurité, le raccourci et le menu du clic droit.">
<figcaption>La page des paramètres avec trois sites réglés.</figcaption>
</figure>

- **Shadeflip est activé** est l'interrupteur pour tous les sites. Si vous l'éteignez, aucun site n'est modifié. Votre liste est gardée pour quand vous le rallumez.
- **Réglage global** est Clair ou Sombre pour tous les sites, ou Sites ci-dessous seulement, qui ne change que les sites de votre liste. Ceux qui correspondent déjà ne changent pas.
- **Réglages par site** liste les sites que vous avez réglés. Passez-en un de Clair à Sombre, ou supprimez-le avec le ×. Pour ajouter un site sans le visiter, tapez son adresse dans le champ et cliquez sur Ajouter. Un site de cette liste l'emporte toujours sur le réglage global. Désactivé n'apparaît ici que si le réglage global est Clair ou Sombre.
- **Sombre à quel point ?** est Noir, Tamisé ou Doux, pour les sites qui n'ont pas de thème sombre à eux.
- **Raccourci** affiche les touches actuelles. Modifier le raccourci ouvre la page des raccourcis de votre navigateur. Voyez la page sur [le raccourci clavier](/fr/shortcut.html).
- **Menu du clic droit** est l'interrupteur de Shadeflip dans le menu qui s'ouvre quand vous faites un clic droit sur une page.

## Pourquoi les photos ont-elles l'air normales sur une page sombre ?

Si le site a son propre thème sombre, Shadeflip l'utilise, et c'est le site qui décide de l'apparence des photos. Sinon, Shadeflip assombrit la page en inversant ses couleurs, puis inverse à nouveau les photos et les vidéos pour qu'elles gardent leurs vraies couleurs.

## Un réglage vaut-il pour tout un domaine ?

Non. Chaque adresse se règle séparément, mail.example.com et example.com peuvent donc avoir des réglages différents.

## Signaler un problème

[Ouvrez un ticket sur GitHub](https://github.com/shadeflip/shadeflip/issues) avec l'adresse du site, votre navigateur et sa version, et une capture d'écran si possible. Il vous faut un compte GitHub gratuit.
