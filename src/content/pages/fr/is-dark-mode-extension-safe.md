---
title: Une extension de mode sombre est-elle sûre ?
metaTitle: 'Extension de mode sombre : est-ce sûr ? Que vérifier · Shadeflip'
description: Les extensions de mode sombre accèdent à tous les sites que vous ouvrez. Ce que cet accès permet, que vérifier avant d'en installer une et ce que Shadeflip en fait.
breadcrumb: Une extension de mode sombre est-elle sûre ?
updated: 2026-12-27
---

Une extension de mode sombre a le droit de lire et de modifier toutes les pages que vous ouvrez, car c'est ainsi qu'elle change les couleurs d'une page. Sa sûreté dépend de qui la fait et de ce qu'elle fait d'autre avec cet accès. Cette page indique ce qu'il faut vérifier et donne nos réponses pour Shadeflip.
{.lede}

## Pourquoi une extension de mode sombre a-t-elle besoin d'accéder à tous les sites ? {#why-all-websites}

Pour recolorer une page, une extension doit s'exécuter sur cette page. Pour le faire sur n'importe quel site, avant que la page s'affiche, il lui faut l'autorisation que les boutiques décrivent ainsi : lire et modifier vos données sur tous les sites web.

La même autorisation permettrait à une extension de lire ce qu'il y a sur la page. L'avertissement de la boutique ne peut pas vous dire quelles extensions le font. Il faut vérifier l'extension.

## Que vérifier avant d'installer {#what-to-check}

- **L'éditeur.** Les extensions populaires sont copiées sous des noms proches. Vérifiez le nom de l'éditeur et assurez-vous que la fiche renvoie au site web du projet.
- **Les autres autorisations.** Une extension de mode sombre n'a besoin ni de votre historique, ni de vos cookies, ni de vos téléchargements, ni de votre trafic réseau.
- **Ce qu'elle dit des données.** Le Chrome Web Store a une section sur la confidentialité dans chaque fiche, et Firefox Add-ons affiche les autorisations et une politique de confidentialité. Lisez-les.
- **Le code source.** Si le code est public, tout le monde peut lire ce qu'il fait. Une petite extension se lit plus vite.
- **Les requêtes réseau.** Une extension qui ne change que des couleurs peut fonctionner sans contacter de serveur.
- **Les mises à jour et les propriétaires.** Les extensions sont parfois vendues, et un nouveau propriétaire peut changer ce que fait une mise à jour. Un journal des modifications et un dépôt public montrent ce qui a changé.

## Dark Reader est-il sûr ? {#dark-reader}

Dark Reader est open source sous licence MIT, il est publié par Dark Reader Ltd et comptait environ 7 millions d'utilisateurs sur Chrome en décembre 2026. Nous faisons une autre extension, alors lisez sa propre politique de confidentialité et ne nous croyez pas sur parole.

Le problème habituel, ce sont les copies. Plusieurs fiches des boutiques utilisent le nom « Dark Reader » et ne viennent pas de Dark Reader Ltd. Installez-le depuis les liens de son propre site.

## Ce que Shadeflip fait de son accès {#shadeflip}

- Elle lit l'adresse de la page, ses couleurs et ses règles de style. Elle ne lit pas le texte de la page.
- Elle ne contacte jamais de serveur. Elle n'a ni mesure d'audience, ni publicité, ni compte.
- Elle enregistre votre réglage par défaut et la liste des sites que vous réglez, dans le stockage d'extensions du navigateur. Les sites que vous ne faites que visiter ne sont pas enregistrés.
- Elle demande l'accès à tous les sites web, le stockage, l'onglet actif, le scripting et le menu du clic droit. Elle ne demande ni l'historique, ni les cookies, ni les téléchargements, ni le trafic réseau.
- Elle tient en 13 petits fichiers de JavaScript, CSS et HTML sans bibliothèque, open source sous licence BSD à 3 clauses.

Pour le détail de chaque point, voyez [comment elle fonctionne et pourquoi elle est sûre](/fr/how-it-works.html) et la [politique de confidentialité](/fr/privacy.html). Le code est sur [GitHub](https://github.com/shadeflip/shadeflip).

## Comment vérifier une extension que vous avez déjà {#check-yourself}

**Chrome, Edge et Brave :** ouvrez la page des extensions, cliquez sur Détails pour l'extension et regardez Autorisations et Accès au site. L'accès au site peut passer de tous les sites à des sites précis ou au seul clic sur l'extension.

**Firefox :** ouvrez Extensions et thèmes, cliquez sur l'extension et ouvrez l'onglet Permissions.

Si une extension demande plus que ce que son travail exige, supprimez-la et choisissez-en une autre.
