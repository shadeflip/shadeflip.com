---
title: So funktioniert es und warum es sicher ist
metaTitle: So funktioniert es und warum es sicher ist · Shadeflip
description: Wie Shadeflip eine Website dunkel oder hell stellt, was es speichert, wozu jede Berechtigung dient und warum es dich nicht verfolgen kann. Der Code ist offen.
updated: 2026-12-27
---

Der Code von Shadeflip ist offen, und du kannst ihn ganz lesen. Diese Seite beschreibt, was es auf einer Website ändert, was es speichert und wofür es jede Browser-Berechtigung nutzt.
{.lede}

<figure>
<img src="/img/button.jpg" width="1200" height="750" alt="Die Schaltfläche der Erweiterung mit dem dunklen Symbol vor einer Beispiel-Nachrichtenseite im Dunkelmodus.">
</figure>

## Kurzfassung

- **Größe:** etwa 80 KB Code, dazu etwa 27 KB Symbole, eine Schriftart mit 25 KB und etwa 240 KB Übersetzungen. Der Code ist reines JavaScript, CSS und HTML ohne Bibliotheken und ohne Build-Schritt. Was du installierst, ist also der Quellcode, wie er geschrieben wurde.
- **Netzwerk:** Shadeflip nimmt nie Kontakt zu einem Server auf. Es hat keine Analysetools und keine Werbung, sucht nicht selbst nach Updates und lädt keinen Code von woanders nach. Updates erledigt dein Browser über den Store.
- **Tracking:** Shadeflip führt keinen Verlauf. Es hinterlässt auch keine feste Markierung auf Seiten, eine Website kann dich also nicht daran erkennen oder verfolgen.
- **Lizenz:** Der ganze Quellcode steht auf [GitHub](https://github.com/shadeflip/shadeflip) unter der BSD-3-Klausel-Lizenz.

## Was passiert, wenn du eine Website einstellst

1. Du klickst auf die Schaltfläche in der Symbolleiste und wählst im Menü Hell, Dunkel oder Aus, oder du drückst <span class="alt-key"><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd></span>, um durch die drei zu schalten. Das Symbol der Schaltfläche zeigt, was für die Website eingestellt ist.
2. Shadeflip prüft den Hintergrund der Seite als Ganzes, um zu erkennen, ob sie schon dunkel oder hell aussieht. Ein dunkles Banner, ein Videoplayer oder eine dunkle Fußzeile zählen nicht. Die Prüfung läuft auf deinem Gerät und liest nur Farben. Den Text der Seite liest sie nicht.
3. Wenn sich die Seite ändern muss, probiert Shadeflip zuerst das eigene Design der Website. Es teilt den Stilregeln der Seite mit, dass du dunkel oder hell bevorzugst, und probiert die Einstellungen, die Websites für Designs nutzen, etwa ein `data-theme`-Attribut oder eine `dark`-Klasse. Nach jedem Versuch prüft es die Seite erneut und behält die Änderung nur, wenn die Seite jetzt so aussieht wie gewünscht und der Text lesbar ist.
4. Hat die Website kein Design, das funktioniert, fügt Shadeflip einen einzigen CSS-Filter hinzu, der die Farben der Seite invertiert. Fotos, Videos und eingebettete Inhalte invertiert es danach noch einmal, damit sie ihre echten Farben behalten.
5. Shadeflip speichert deine Wahl für genau diese Adresse, etwa example.com, und wendet sie beim nächsten Laden der Website an, bevor die Seite erscheint. Die Einstellung gilt nicht für andere Adressen, auch nicht für mail.example.com.

Wenn du dunkel wählst und die Website schon dunkel ist, tut Shadeflip nichts. Wenn du den eigenen Hell-Dunkel-Schalter der Website benutzt und die Seite damit von deiner Shadeflip-Einstellung abweicht, stellt Shadeflip diese Website auf Aus und lässt sie in Ruhe. Aus zeigt die Seite wieder genau so, wie die Website sie ausliefert.

## So invertiert es die Farben einer Website {#invert-colors}

Das Invertieren ist eine Zeile CSS auf dem Wurzelelement der Seite: `filter: invert(1) hue-rotate(180deg)`. `invert(1)` tauscht hell und dunkel, ein weißer Hintergrund wird also schwarz und schwarzer Text weiß. Für sich allein würde das auch Blau zu Orange machen, deshalb dreht `hue-rotate(180deg)` die Farben wieder in Richtung ihrer ursprünglichen Töne. Gedimmt und Sanft nutzen `invert(.94)` und `invert(.88)`. Damit wird Weiß dunkelgrau und nicht schwarz.

Fotos, Videos, Canvas-Elemente und eingebettete Seiten bekommen denselben Filter ein zweites Mal. Zwei Inversionen heben sich auf, diese Inhalte erscheinen auf der invertierten Seite also in ihren echten Farben.

## Was es speichert

Shadeflip speichert deine globale Einstellung und eine Liste der Websites, die du eingestellt hast, mit Dunkel, Hell oder Aus. Es speichert auch, wie dunkel Dunkel sein soll, ob Shadeflip an ist und ob Seiten das Rechtsklickmenü haben. Für jede Website auf dieser Liste merkt es sich auch, was beim letzten Mal funktioniert hat, etwa welche Design-Einstellung der Website es genutzt hat, damit beim Laden gleich die richtige Farbe erscheint. Eine Website, die du auf Aus schaltest, wird aus der Liste entfernt, außer deine globale Einstellung ist Dunkel oder Hell. Websites, die du besuchst, aber nicht eingestellt hast, speichert Shadeflip nicht.

Dein Browser bewahrt deine Einstellungen in seinem Erweiterungsspeicher auf. Wenn du die Synchronisierung deines Browsers nutzt, kann der Browser sie auf deine anderen Geräte kopieren; Shadeflip selbst sendet sie nirgendwohin. In einem privaten Fenster bleibt eine Website, die du einstellst, so, bis du den Tab schließt, und Shadeflip speichert nichts.

## Warum Websites dich darüber nicht verfolgen können

Um eine Seite zu invertieren, markiert Shadeflip sie mit einem Attribut. Der Name des Attributs ist zufällig: Shadeflip denkt sich bei jedem Laden einer Seite einen neuen aus und speichert ihn nie. Seine CSS-Regeln fügt Shadeflip außerdem nur auf Seiten ein, die es invertiert. Eine Website hat deshalb keinen bekannten Namen, nach dem sie suchen könnte. Und weil nichts, was Shadeflip hinzufügt, auf zwei Websites oder bei zwei Besuchen gleich ist, kann keine Website deine Besuche damit verknüpfen.

Wenn Shadeflip das eigene Design einer Website nutzt, ändert es dieselben Einstellungen, die auch der Schalter der Website ändert. Eine Website, die danach sucht, könnte bemerken, dass ihr Design von außen umgeschaltet wurde. Das verrät ihr nichts darüber, wer du bist, und gibt ihr nichts, womit sie dich verfolgen könnte.

## Wofür jede Berechtigung da ist

- **Zugriff auf alle Websites.** Um deine Wahl beim Laden einer Seite anzuwenden, bevor du sie siehst, auf jeder Website, die du auswählst, ohne für jede Website einzeln um Erlaubnis zu fragen. Shadeflip liest nur die Adresse einer Seite, ihre Farben und ihre Stilregeln. Den Text der Seite liest es nicht.
- **Speicher.** Um deine Einstellungen zu speichern.
- **Aktiver Tab und Scripting.** Um einen Tab zu ändern, der schon offen war, als du Shadeflip installiert hast, und um die Regeln zum Invertieren auf einer Seite einzufügen, die sie braucht.
- **Kontextmenüs.** Um Hell, Dunkel, Aus und Dunkelheit ins Rechtsklickmenü zu setzen, auf der Schaltfläche und auf Seiten. Das Menü auf Seiten kannst du in den Einstellungen ausschalten.

Es fragt nicht nach deinem Verlauf, deiner Tab-Liste, deinen Downloads, deinen Cookies oder deinem Netzwerkverkehr.

## Prüf es selbst

Die ganze Erweiterung besteht aus 13 kleinen Dateien, ihren Symbolen, einer Schriftart und einem Ordner mit Übersetzungen. `content.js` ändert die Seiten, `background.js` kümmert sich um Tastenkürzel und Rechtsklickmenü. Der Rest ist das Menü, die Einstellungsseite und ihre Styles. Lies sie auf [GitHub](https://github.com/shadeflip/shadeflip) oder vergleich sie mit den Dateien, die dein Browser installiert hat. Wenn du ein Problem findest, [eröffne ein Issue](https://github.com/shadeflip/shadeflip/issues). Siehe auch die [Datenschutzerklärung](/de/privacy.html).

## Mehr dazu

Wir haben auch darüber geschrieben, warum es Shadeflip gibt und wie es [im Vergleich zu Dark Reader abschneidet](https://expiredqueues.com/shadeflip-dark-reader-firefox-chrome-extension/), und in [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) (auf Englisch) andere Wege zum Dunkelmodus gesammelt.
