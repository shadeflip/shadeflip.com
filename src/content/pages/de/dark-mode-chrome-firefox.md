---
title: 'Dunkelmodus in Chrome und Firefox: die Möglichkeiten'
metaTitle: 'Dunkelmodus in Chrome und Firefox: die Möglichkeiten · Shadeflip'
description: 'Fünf Wege zu dunklen Websites in Chrome und Firefox: System, Browser-Einstellungen, chrome://flags, der Schalter der Website und Erweiterungen.'
updated: 2026-12-23
---

Es gibt fünf Wege zu dunklen Websites in Chrome und Firefox. Jeder deckt andere Websites ab. Es hilft also zu wissen, was jeder tut, bevor du eine Erweiterung installierst.
{.lede}

## Was du nehmen solltest

<div class="scroll">

| Du willst | Nimm |
|---|---|
| Dunkel auf Websites, die es unterstützen, ohne Einrichtung | Den Dunkelmodus deines Systems |
| Ein helles System mit dunklen Websites, oder umgekehrt | Die Einstellung Erscheinungsbild von Websites in Firefox oder Darstellung in Chrome |
| Jede Website dunkel und nach Geschmack eingestellt | Dark Reader |
| Manche Websites dunkel und andere hell | Shadeflip. Siehe [Dunkelmodus für eine Website](/de/dark-mode-for-one-website.html) |
| Eine dunkle Website hell gemacht | Shadeflip. Siehe [heller Modus für dunkle Websites](/de/light-mode.html) |

</div>

## 1. Der Dunkelmodus deines Systems

Windows, macOS, Android und die meisten Linux-Desktops haben eine dunkle Einstellung. Chrome und Firefox folgen ihr standardmäßig. Symbolleiste und Menüs des Browsers werden dunkel, und der Browser teilt Websites mit, dass du dunkel bevorzugst.

Eine Website ändert sich nur, wenn ihre Macher ein dunkles Design gebaut haben, das auf diese Einstellung hört. Viele haben das. Andere bleiben weiß, und einige bieten ein dunkles Design nur über ihren eigenen Schalter an.

## 2. Die Einstellung des Browsers

**Chrome:** Öffne einen neuen Tab, klick unten rechts auf Chrome anpassen und wähl unter Darstellung Hell, Dunkel oder Gerät. Laut der Hilfeseite von Google werden damit die Startseite, die Symbolleiste, die Einstellungen und einige andere Seiten dunkel. Websites, die deiner Einstellung folgen, wechseln ebenfalls.

**Firefox:** Öffne die Einstellungen, geh zu Allgemein und such unter Sprache und Erscheinungsbild den Punkt Erscheinungsbild von Websites. Wähl System (früher Automatisch), Hell oder Dunkel. So kannst du Firefox hell lassen und von Websites trotzdem dunkel anfordern, oder umgekehrt.

Beide Einstellungen gelten für alle Websites zugleich und bewirken nichts auf einer Website ohne dunkles Design.

## 3. Chromes Flag für erzwungenen Dunkelmodus (chrome://flags) {#chrome-flags-dark-mode}

Chrome hat eine experimentelle Einstellung, die jede Seite dunkel macht. Gib chrome://flags in die Adressleiste ein, such nach "dark" und stell Auto Dark Mode for Web Contents auf Enabled. Direkt dorthin kommst du, wenn du chrome://flags/#enable-force-dark in die Adressleiste einfügst. Chrome verlangt einen Neustart, bevor die Änderung wirkt.

Das Menü des Flags hat mehrere Enabled-Optionen, die Seiten auf verschiedene Arten dunkel machen. Sieht eine Website falsch aus, wähl eine andere aus demselben Menü. Edge und Brave haben dasselbe Flag unter edge://flags/#enable-force-dark und brave://flags/#enable-force-dark.

### Welche Option des Flags soll ich nehmen? {#chrome-flags-dark-mode-best-option}

Fang mit Enabled an. Wenn Fotos oder Logos falsch aussehen, probier "Enabled with selective inversion of non-image elements". Diese Option macht die Seite dunkel und lässt Bilder in Ruhe.

### Wie schalte ich das Dunkelmodus-Flag in Chrome aus? {#chrome-flags-dark-mode-off}

Öffne chrome://flags/#enable-force-dark, stell Auto Dark Mode for Web Contents auf Default und starte Chrome neu. Websites zeigen wieder ihre eigenen Farben.

### Was das Flag nicht kann

Es wirkt auf Websites ohne dunkles Design. Auf einem Computer gilt es für jede Website, ohne Liste von Ausnahmen, und manche Seiten bekommen seltsame Farben. Flags sind Experimente, Google kann dieses also mit jedem Update ändern oder entfernen.

## 4. Der Schalter der Website

YouTube, GitHub, Wikipedia, Reddit und viele andere haben in ihren Einstellungen oder im Menü einen Hell-Dunkel-Schalter. Das sieht meist am besten aus, weil die Designer der Website das Design gemacht haben. Du musst den Schalter auf jeder Website suchen, und manche zeigen ihn erst mit einem Konto.

<figure>
<img src="/img/site-switches.jpg" width="1200" height="750" loading="lazy" alt="Eine Beispiel-Mailseite mit geöffneter Designauswahl in den Einstellungen unter Darstellung.">
</figure>

## 5. Eine Erweiterung

Erweiterungen decken die Websites ohne dunkles Design ab und lassen dich jede Website einzeln einstellen.

- **Dark Reader** färbt standardmäßig jede Website mit seiner eigenen Farb-Engine um und hat Regler für Helligkeit, Kontrast und Schriften. Es passt zu Leuten, die alles dunkel haben und fein einstellen wollen.
- **Shadeflip** arbeitet Website für Website. Es schaltet eine Website auf ihr eigenes dunkles oder helles Design, wenn sie eines hat, und invertiert die Farben, wenn nicht. Es passt zu Leuten, die manche Websites dunkel, manche hell und den Rest unverändert haben wollen.

Beide vergleichen wir ausführlich unter [Shadeflip und Dark Reader](/de/dark-reader-alternative.html). Mehr Erweiterungen, darunter Night Eye, Midnight Lizard und Stylus, stehen in unserem Beitrag [Shadeflip alternatives](https://expiredqueues.com/dark-mode-extensions-chrome-firefox/) im Enqueue Magazine (auf Englisch).

## Wie schalte ich den Dunkelmodus in Firefox aus? {#firefox-turn-off-dark-mode}

Firefox teilt Websites mit, ob du dunkel bevorzugst, und Websites mit dunklem Design folgen dem. Damit sie hell werden, öffne die Einstellungen, geh zu Allgemein, such Erscheinungsbild von Websites und wähl Hell. Websites mit hellem Design wechseln dorthin.

Wenn du System gewählt hast, folgt Firefox deinem Computer. Schaltest du den Dunkelmodus in Windows oder macOS aus, werden auch die Websites hell.

Symbolleiste und Menüs von Firefox folgen seinem Theme. Wenn du auch die hell haben willst, öffne Erweiterungen und Themes, geh zu Themes und aktiviere Hell.

In Firefox für Android tipp auf das Drei-Punkte-Menü, dann auf Einstellungen und auf Anpassen. Wähl unter Theme Hell oder Geräte-Theme beachten, wenn dein Handy auf hell steht.

Bleibt eine Website danach dunkel, hat sie kein helles Design. Shadeflip kann diese eine Website auf Hell stellen. Siehe [heller Modus für dunkle Websites](/de/light-mode.html).

Die Menünamen stammen aus den Hilfeseiten von Google und Mozilla, Stand Dezember 2026, und können sich zwischen Browser-Versionen ändern.
{.note}
