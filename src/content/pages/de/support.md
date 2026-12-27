---
title: Hilfe
metaTitle: Hilfe und Support · Shadeflip - Dunkelmodus & Hellmodus
description: Eine Website sieht falsch aus, das Tastenkürzel soll anders sein, du suchst die Einstellungen oder willst ein Problem mit der Erweiterung Shadeflip melden.
updated: 2026-12-27
---

Lösungen für die häufigsten Probleme.
{.lede}

## Eine Website sieht falsch aus

Klick auf die Shadeflip-Schaltfläche und wähl Aus. Dann sieht die Website wieder aus wie vorher. So lässt du auch eine einzelne Website, wie sie ist, wenn deine globale Einstellung Dunkel oder Hell ist.

## Der eigene Dunkelmodus-Schalter einer Website hat Shadeflip angehalten

Das ist Absicht. Wenn du den eigenen Hell-Dunkel-Schalter einer Website benutzt, stellt Shadeflip diese Website auf Aus, damit sich die beiden nicht in die Quere kommen. Wähl im Shadeflip-Menü Hell oder Dunkel, um die Website wieder einzustellen.

## Das Tastenkürzel funktioniert nicht

Vielleicht nutzt eine andere Erweiterung <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>; Dark Reader nutzt es auch. Ändere das Tastenkürzel in Chrome unter chrome://extensions/shortcuts oder in Firefox über die Add-ons-Seite: Klick auf das Zahnrad und dann auf Tastenkombinationen von Erweiterungen verwalten. Das Update von 1.1.0 auf 2.0.0 setzt das Tastenkürzel einmal zurück, vielleicht musst du es also neu einstellen.

## Auf manchen Seiten passiert nichts

Browser lassen keine Erweiterung ihre eigenen Seiten ändern, etwa die Einstellungen, die Seite für neue Tabs oder die Erweiterungs-Stores. Tabs, die schon offen waren, als du Shadeflip installiert hast, musst du neu laden, bevor deine gespeicherten Einstellungen dort gelten. Dein Browser kann Shadeflip auf einer Website auch blockieren. Das Menü sagt es dann und hat eine Schaltfläche Erlauben.

## Das Menü

Klick auf die Shadeflip-Schaltfläche in der Symbolleiste, um es zu öffnen. Zieh den Mond über die Sonne oder wähl Hell, Dunkel oder Aus. Dunkelheit legt fest, wie dunkel eine Seite wird, wenn Shadeflip sie invertiert: Schwarz, Gedimmt oder Sanft. Diese Wahl gilt für alle Websites und ist ausgegraut, wenn eine Website ein eigenes dunkles Design hat.

<figure>
<img src="/menu.jpg" width="1200" height="566" loading="lazy" alt="Das Shadeflip-Menü dreimal, auf Hell, Dunkel und Aus. Es zeigt Sonne und Mond, die drei Optionen, die Dunkelstufen und das Tastenkürzel.">
<figcaption>Das Menü in Hell, Dunkel und Aus.</figcaption>
</figure>

## Die Einstellungsseite

Klick im Menü auf Einstellungen, oder klick mit rechts auf die Shadeflip-Schaltfläche und wähl Shadeflip-Einstellungen.

<figure>
<img src="/settings.png" width="1200" height="1712" class="framed" loading="lazy" alt="Die Einstellungsseite von Shadeflip: ein Schalter für an und aus, die globale Einstellung, eine Liste mit drei Websites von example.com, drei Dunkelstufen, das Tastenkürzel und das Rechtsklickmenü.">
<figcaption>Die Einstellungsseite mit drei eingestellten Websites.</figcaption>
</figure>

- **Shadeflip ist an** ist der Schalter für alle Websites. Schaltest du ihn aus, wird keine Website geändert. Deine Liste bleibt erhalten, bis du ihn wieder einschaltest.
- **Globale Einstellung** ist Hell oder Dunkel für alle Websites oder Nur Websites unten, dann ändern sich nur die Websites in deiner Liste. Websites, die schon passen, bleiben unverändert.
- **Einstellungen pro Website** führt die Websites auf, die du eingestellt hast. Schalte eine zwischen Hell und Dunkel um oder entferne sie mit dem ×. Um eine Website hinzuzufügen, ohne sie zu besuchen, gib ihre Adresse in das Feld ein und klick auf Hinzufügen. Eine Website in dieser Liste hat immer Vorrang vor der globalen Einstellung. Aus gibt es hier nur, wenn die globale Einstellung Hell oder Dunkel ist.
- **Wie dunkel ist Dunkel?** ist Schwarz, Gedimmt oder Sanft, für Websites ohne eigenes dunkles Design.
- **Tastenkürzel** zeigt die aktuellen Tasten. Tastenkürzel ändern öffnet die Tastenkürzel-Seite deines Browsers. Siehe [das Tastenkürzel](/de/shortcut.html).
- **Rechtsklickmenü** ist der Schalter für Shadeflip in dem Menü, das bei einem Rechtsklick auf eine Seite aufgeht.

## Warum sehen Fotos auf einer dunklen Seite normal aus?

Hat die Website ein eigenes dunkles Design, nutzt Shadeflip es, und die Website entscheidet, wie Fotos aussehen. Sonst macht Shadeflip die Seite dunkel, indem es ihre Farben invertiert, und dreht Fotos und Videos danach zurück, damit sie ihre echten Farben behalten.

## Gilt eine Einstellung für eine ganze Domain?

Nein. Jede Adresse wird für sich eingestellt, mail.example.com und example.com können also verschieden sein.

## Ein Problem melden

[Eröffne ein Issue auf GitHub](https://github.com/shadeflip/shadeflip/issues) mit der Adresse der Website, deinem Browser und seiner Version und, wenn möglich, einem Screenshot. Du brauchst dafür ein kostenloses GitHub-Konto.
