---
title: Ist eine Dunkelmodus-Erweiterung sicher?
metaTitle: Ist eine Dunkelmodus-Erweiterung sicher? Erst prüfen · Shadeflip
description: Dunkelmodus-Erweiterungen brauchen Zugriff auf jede Website, die du öffnest. Was dieser Zugriff erlaubt, was du vor der Installation prüfst und was Shadeflip damit tut.
breadcrumb: Ist eine Dunkelmodus-Erweiterung sicher?
updated: 2026-12-27
---

Eine Dunkelmodus-Erweiterung darf jede Seite lesen und ändern, die du öffnest, denn so ändert sie die Farben einer Seite. Ob sie sicher ist, hängt davon ab, wer sie macht und was sie sonst noch mit diesem Zugriff tut. Diese Seite führt auf, was du prüfen solltest, und gibt unsere Antworten für Shadeflip.
{.lede}

## Warum braucht eine Dunkelmodus-Erweiterung Zugriff auf alle Websites? {#why-all-websites}

Um eine Seite umzufärben, muss eine Erweiterung auf dieser Seite laufen. Damit das auf jeder Website geht, bevor die Seite erscheint, braucht sie die Berechtigung, die die Stores als Lesen und Ändern deiner Daten auf allen Websites beschreiben.

Mit derselben Berechtigung könnte eine Erweiterung lesen, was auf der Seite steht. Die Warnung im Store kann dir nicht sagen, welche Erweiterungen das tun. Du musst die Erweiterung prüfen.

## Was du vor der Installation prüfen solltest {#what-to-check}

- **Der Herausgeber.** Beliebte Erweiterungen werden unter ähnlichen Namen kopiert. Prüf den Namen des Herausgebers und ob der Store-Eintrag auf die eigene Website des Projekts verlinkt.
- **Die anderen Berechtigungen.** Eine Dunkelmodus-Erweiterung braucht weder deinen Verlauf noch Cookies, Downloads oder Netzwerkverkehr.
- **Was sie über Daten sagt.** Der Chrome Web Store hat bei jedem Eintrag einen Abschnitt zum Datenschutz, und Firefox Add-ons zeigt die Berechtigungen und eine Datenschutzerklärung. Lies sie.
- **Der Quellcode.** Ist der Code öffentlich, kann jeder nachlesen, was er tut. Eine kleine Erweiterung ist schneller gelesen.
- **Netzwerkanfragen.** Eine Erweiterung, die nur Farben ändert, kommt ohne Kontakt zu einem Server aus.
- **Updates und Besitzer.** Erweiterungen werden manchmal verkauft, und ein neuer Besitzer kann ändern, was ein Update tut. Ein Änderungsprotokoll und ein öffentliches Repository zeigen, was sich geändert hat.

## Ist Dark Reader sicher? {#dark-reader}

Dark Reader ist quelloffen unter der MIT-Lizenz, wird von Dark Reader Ltd herausgegeben und hatte im Dezember 2026 etwa 7 Millionen Nutzer in Chrome. Wir machen eine andere Erweiterung, lies also seine eigene Datenschutzerklärung und verlass dich nicht auf unser Wort.

Das übliche Problem sind Kopien. Mehrere Store-Einträge nutzen den Namen „Dark Reader“ und stammen nicht von Dark Reader Ltd. Installier es über die Links auf seiner eigenen Website.

## Was Shadeflip mit seinem Zugriff tut {#shadeflip}

- Es liest die Adresse einer Seite, ihre Farben und ihre Stilregeln. Den Text der Seite liest es nicht.
- Es nimmt nie Kontakt zu einem Server auf. Es hat keine Analysetools, keine Werbung und kein Konto.
- Es speichert deinen Standard und die Liste der Websites, die du einstellst, im Erweiterungsspeicher des Browsers. Websites, die du nur besuchst, werden nicht gespeichert.
- Es verlangt Zugriff auf alle Websites, Speicher, den aktiven Tab, Scripting und das Rechtsklick-Menü. Es verlangt weder Verlauf noch Cookies, Downloads oder Netzwerkverkehr.
- Es besteht aus 13 kleinen Dateien mit reinem JavaScript, CSS und HTML ohne Bibliotheken, quelloffen unter der BSD-3-Klausel-Lizenz.

Jeder Punkt ist unter [So funktioniert es und warum es sicher ist](/de/how-it-works.html) und in der [Datenschutzerklärung](/de/privacy.html) erklärt. Der Code steht auf [GitHub](https://github.com/shadeflip/shadeflip).

## So prüfst du eine Erweiterung, die du schon hast {#check-yourself}

**Chrome, Edge und Brave:** Öffne die Erweiterungsseite, klick bei der Erweiterung auf Details und sieh dir Berechtigungen und Websitezugriff an. Der Websitezugriff lässt sich von „Auf allen Websites“ auf „Auf bestimmten Websites“ oder „Bei Klick“ umstellen.

**Firefox:** Öffne Erweiterungen und Themes, klick auf die Erweiterung und öffne den Tab Berechtigungen.

Wenn eine Erweiterung mehr verlangt, als ihre Aufgabe braucht, entferne sie und nimm eine andere.
