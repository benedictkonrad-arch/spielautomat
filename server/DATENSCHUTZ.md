# Live-Übersicht „Der Spielautomat“: Beschreibung für Schulleitung und Datenschutz

*Entwurf zur Abstimmung. Bitte vor dem Einsatz mit der Schulleitung bzw. dem/der Datenschutzbeauftragten klären.
Aufbau wie bei der bereits beschriebenen Live-Übersicht von „Serverausfall“ (Klasse 8). Neu gegenüber der ersten Fassung:
Im Abschlussprojekt werden Projektheft und Arbeitsprotokoll übertragen (Stand 23.12.2026).*

## Zweck

„Der Spielautomat“ ist eine browserbasierte Lernumgebung für IMP Klasse 10 (Programmieren mit Python).
Die Live-Übersicht zeigt der Lehrkraft, wie weit die Schülerinnen und Schüler sind und wo jemand länger an einem Schritt
hängt, auch wenn zu Hause gearbeitet wird. In den Modulen 1–8 dient sie nur der Unterstützung im Unterricht, **nicht der Leistungsbewertung**.

**Ausnahme Abschlussprojekt (Modul 9):** Aus den geschafften Schritten schlägt die Lehrerseite bis zu 22 von 40 Projektpunkten vor. Die Lehrkraft
kann jede Zahl ändern und ergänzt 18 Punkte selbst (Projektheft, Gespräch, Idee, Gestaltung). Diese Punkte werden **nur im Browser der Lehrkraft** gespeichert,
nicht auf dem Server.

Im Abschlussprojekt liest die Lehrkraft außerdem das **Projektheft** (Spielplan, Tagebuch, Testprotokoll) mit und bewertet es. Dazu kommt ein
**Arbeitsprotokoll** mit vier Zahlen je Schritt. Zweck: nachvollziehen, wie das Spiel entstanden ist, und Anlässe für ein Gespräch finden, zum Beispiel
bei Verdacht auf fremde Hilfe oder KI. Die Zahlen sind kein Beweis, ergeben keine Punkte und lösen nichts automatisch aus. Die Schülerinnen und Schüler sehen ihr Protokoll selbst im Projektheft.

## Freiwilligkeit und Alternative

Die Teilnahme ist freiwillig. Im Dialog gibt es den Knopf „Ohne Klasse weiter“. Dann wird nichts übertragen, die
Lernumgebung funktioniert vollständig. Den Fortschritt kann man dann wie bisher über den Spielstand-Code zeigen.

## Welche Daten werden gespeichert?

| Angabe | Beispiel |
|---|---|
| Klassencode (von der Lehrkraft vergeben) | `K7Q-2MX` |
| Deckname (kein echter Name, siehe unten) | `Falke 27` |
| Modul und Schritt, in dem man gerade ist, mit dem Namen des Schritts | `Modul 2 · Schritt 4 · Randschutz` |
| in Modul 9 dazu die Nummer des Bauauftrags (steht im Namen des Schritts) | `Steuerung · Nr. 0417` |
| geschaffte Schritte | `1-1, 1-2, …` |
| reparierte Module | `1, 2` |
| **nur Modul 9:** Projektheft (selbst geschriebene Texte zu Plan, Tagebuch und Tests mit Datum) | `Das Komma fehlte …` |
| **nur Modul 9:** ausgesuchte Änderung | `Extraleben` |
| **nur Modul 9:** Arbeitsprotokoll je Schritt: Arbeitszeit, Anzahl Starts, Anzahl getippter Zeichen, Anzahl gesperrter Einfügeversuche | `24 min, 11, 640, 0` |
| Zeitpunkte: erste Meldung, letzter Fortschritt, letztes Lebenszeichen | |

**Nicht** gespeichert werden: echte Namen, E-Mail-Adressen, IP-Adressen, Programmcode, Fehlermeldungen, Gerätedaten.
Es gibt kein Konto und kein Passwort für Schülerinnen und Schüler.
Es wird nicht aufgezeichnet, **welche** Tasten gedrückt oder welche Texte eingefügt werden, nur die Anzahl.

Das Projektheft enthält freie Texte. Die Seite weist darauf hin, keine echten Namen und nichts Privates hineinzuschreiben.

Aus den reparierten Modulen berechnet die Lehrerseite den **Spielstand-Code** (z. B. `SA-33D0-U9WT`), damit die Lehrkraft
einen verlorenen Code nachschauen kann. Der Code enthält nur die reparierten Module, keine weiteren Daten.

## Decknamen (Pseudonymisierung)

Jede Schülerin und jeder Schüler arbeitet mit einem **Decknamen**, z. B. von der Lehrkraft verteilt oder im Dialog
gewürfelt („Falke 27“). Der Dialog weist ausdrücklich darauf hin, keinen echten Namen, kein Geburtsdatum und keinen
Social-Media-Namen zu verwenden. Die Zuordnung Deckname → echter Name kennt nur die Lehrkraft. Auf der Lehrerseite kann
sie optional eingetragen werden. Diese Liste wird **nur lokal im Browser der Lehrkraft** gespeichert.

Hinweis: Weil die Lehrkraft die Decknamen zuordnen kann, sind die Daten pseudonym, nicht anonym.

## Wo liegen die Daten?

- Dienst: Cloudflare Workers mit D1-Datenbank, **Speicherort EU** (`--jurisdiction eu`).
- Cloudflare bietet einen Auftragsverarbeitungsvertrag (Data Processing Addendum) an. Ob dieser genügt, bitte prüfen.
- Technisch sieht Cloudflare beim Abruf die IP-Adresse des Geräts. Der Server speichert sie nicht.
  Die Aufrufprotokollierung des Workers ist ausgeschaltet (`observability = false`).
- Der Spielautomat selbst liegt weiter auf GitHub Pages.

## Zugriff

- Schülerinnen und Schüler können nur ihren eigenen Stand melden. Sie sehen keine Daten anderer.
- Die Übersicht ist nur mit dem **Lehrerschlüssel** abrufbar, den die Lehrkraft selbst festlegt
  (auf dem Server als Geheimnis hinterlegt, nicht im Quelltext).
- Nur Seiten unter `https://benedictkonrad-arch.github.io` dürfen den Server benutzen.

## Löschung

- Einzelne Einträge und ganze Klassen kann die Lehrkraft jederzeit auf der Lehrerseite löschen, jeweils samt Projektheft und Arbeitsprotokoll.
- Automatisch: Einträge ohne Lebenszeichen werden nach **120 Tagen** gelöscht (täglicher Lauf).
- Der Fortschritt auf den Geräten liegt nur lokal im Browser und ist davon unabhängig.

## Information an die Klasse (Vorschlag)

> Im Spielautomaten könnt ihr einen Klassencode eingeben. Dann sehe ich in einer Übersicht, in welchem Modul ihr seid
> und wo ihr gerade hängt, damit ich gezielt helfen kann. Ihr arbeitet mit einem Decknamen, nicht mit eurem echten Namen.
> Gespeichert werden nur Deckname, Modul, Schritt, geschaffte Schritte, reparierte Module und die Uhrzeit, nicht euer Programmcode.
> Beim Abschlussprojekt lese ich zusätzlich euer Projektheft und ein Arbeitsprotokoll mit: wie lange ihr an einem Schritt gearbeitet, wie oft ihr gestartet,
> wie viele Zeichen ihr getippt und wie oft ihr versucht habt, Text von außen einzufügen. Ihr seht diese Zahlen selbst im Projektheft.
> Wer seinen Spielstand-Code verloren hat, kann ihn bei mir erfragen.
> In den Modulen 1 bis 8 fließt das nicht in die Note ein. Beim Abschlussprojekt (Modul 9) zählen die geschafften Schritte und das Projektheft für die Bewertung.
> Wer nicht mitmachen möchte, klickt auf „Ohne Klasse weiter“ und zeigt mir das Projekt direkt am Gerät. Am Schuljahresende lösche ich alles.
