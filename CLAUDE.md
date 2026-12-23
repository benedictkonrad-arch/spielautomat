# Der Spielautomat – Projektbeschreibung für Claude Code

Lernumgebung für **IMP Klasse 10** (Baden-Württemberg) zur TigerJython-Spielebibliothek **GameGrid**
(Grundlage: EMS-Skript von Dr. Kraus). Rahmenhandlung: Ein kaputter Spielautomat wird Modul für Modul
in Python repariert. Python läuft **direkt im Browser mit eigener Laufzeit** (Skulpt + eigener gamegrid-Nachbau in `python/`),
ohne WebTigerPython, auch **offline**. (Bis Dez. 2026: WebTigerPython der ETH Zürich als iframe – nur noch in `alt/`.)

- Live: https://benedictkonrad-arch.github.io/spielautomat/ (GitHub Pages, Branch `main`, Root) – Seite mit **gesperrtem Editor**
- Alte Version (WTP mit eigenem Editor) als Rückfall: https://benedictkonrad-arch.github.io/spielautomat/alt/
- Lehrerseite der Live-Übersicht: https://benedictkonrad-arch.github.io/spielautomat/lehrer.html
- Schwesterprojekte mit gleichem Muster: `serverausfall` (Klasse 8), `fall012` (Klasse 9)
- Sprache aller Inhalte: **Deutsch**. Zielgruppe: Schüler ohne Skript, die selbstständig lernen.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Gesamte Seite: Startseite (Modulraster), Werkbank (Handbuch links, eigener Editor + Spielfenster/Konsole rechts), Codewort-Eingabe, Fortschritt, Lehrkraft-Ansicht |
| `module.js` | Moduldaten: pro Modul `schritte[]` mit `titel`, `neu` (HTML: Erklärung + Beispiel), `aufgabe[]`, `tipps[]`, `datei`, `hash`; dazu `story`, `bonus[]`. `art: "fehler"` markiert Fehlersuche-Schritte. Alle 9 Module fertig (je 10 Schritte); Modul 9 hat `projekt: true` |
| `projekt.js` | `PROJEKT`: Bauauftrag aus einer Nummer (`nummer`, `auftrag`), Änderungen, Felder des Projekthefts, Kriterien (40 Punkte), Gesprächsfragen, 12 Spielideen. Von `index.html` **und** `lehrer.html` genutzt |
| `python/figuren.js` | Figurenlager: 53 Pixelfiguren (`FIGUREN`) und 12 Hintergründe (`HINTERGRUENDE`, 200 × 120 gezeichnet, hart vergrößert) |
| `module/mX_sY.json` | Startcode **ohne** Prüfmodul (`code`), Lage der Lücken (`luecken`: Zeilen von–bis, 1-basiert) und Prüfmodul (`pruef`) – **generiert** |
| `module/fix.py` | Reparatur der WTP-Fehleranzeige (für den freien Modus); in der eigenen Laufzeit wirkungslos (try/except) – **generiert** |
| `python/` | Eigene Python-Laufzeit: `skulpt.min.js` + `skulpt-stdlib.js` (Skulpt 1.2.0, MIT, `SKULPT-LICENSE.txt`), `gamegrid.py` (Nachbau der benötigten GameGrid-Befehle), `gamegrid_src.js` (**generiert** aus `gamegrid.py`: `window.GAMEGRID_PY`), `gg.js` (JS-Modul `_gg`: Zeichnen, Takt, `delay`, Tastatur/Maus; Figuren werden **selbst gezeichnet**, keine TigerJython-Sprites – so gewollt) |
| `module/mX_sY.py` | Startprogramme **mit** Prüfmodul, nur noch für `alt/` – **generiert** |
| `loesungen.js` | Musterlösungen, XOR-verschleiert (Schlüssel `spielautomat-lehrkraft`) – **generiert** |
| `loesungen_luecken.js` | Musterlösungen pro Lücke, ebenso verschleiert (`const LKL`) – **generiert** |
| `cm6.js` | CodeMirror 6, mit esbuild gebündelt (IIFE, global `CM`) aus `cm6-einstieg.js`. Liegt im Repo, damit die Seite nicht von einem CDN abhängt |
| `lehrer.html` | **Live-Übersicht** für die Lehrkraft (Klassen, Modul-Raster, Detail je Modul, Liste). Lehrerschlüssel nötig |
| `live-config.js` | `LIVE_URL` = Adresse des Cloudflare Workers. **Leer = aus** (kein Dialog, nichts wird gesendet). Nie eine localhost-Adresse committen |
| `alt/index.html` | Alte Version (WTP-Editor, Startcode mit Prüfmodul aus `module/*.py`). Teilt Fortschritt und alten Code (`sa_code_N_S`) mit der neuen Seite |
| `server/` | Cloudflare Worker + D1 (EU) für die Live-Übersicht: `worker.js`, `schema.sql`, `wrangler.toml`, `README.md`, `DATENSCHUTZ.md` |
| `coi-serviceworker.js` | COOP/COEP-Header für WebTigerPython – nur noch von `alt/` genutzt |

**Nicht im Repo (bewusst):** `build.py` (Generator) mit `module6bis8.py` und `module9.py` und die `*_loesung.py` liegen beim Lehrer im Ordner
`OneDrive …\IMP\Klasse 10\Spielautomat (Lehrkraft)\werkzeug\`. Das Repo ist öffentlich – **Lösungen und
Codewörter im Klartext niemals committen.** (Eine automatische Sicherheitsprüfung hat das auch schon abgelehnt.)

## Generator `build.py`

`python build.py <repo>/module <ordner_loesungen>` erzeugt alle Schritte in `module/` (`.py` und `.json`) und
`loesungen_luecken.js` im Ordner darüber; `loesungen.js` landet im Lösungsordner und wird ins Repo kopiert. Vorlagen-Syntax:
- `@@ zeile` → nur in der Lösung · `@! zeile` → nur im Startcode (z. B. `pass`) · `# >>> HIER: …` → Arbeitsauftrag im Startcode
- Jeder Schritt hängt das **Prüfmodul** (Testgerät) an: 30 Leerzeilen, Kopf `TESTGERAET DES AUTOMATEN`, Marker
  `# ========= PRUEFMODUL`. Es pollt mit `delay(250)`, ruft `_pruefe()` (liefert `""` = geschafft oder Hinweistext)
  und gibt am Ende `SCHRITTCODE: WORT` bzw. beim letzten Schritt `CODEWORT: WORT` aus (XOR-Schlüssel `spielautomat`).
- `hashwort()` (FNV-1a, Base36) muss mit `hashWort()` in `index.html` übereinstimmen; Hashes stehen in `module.js`.
- Der Startcode von Schritt n enthält die Lösung von Schritt n−1.
- Das Prüfmodul besteht aus `PRUEF_KOPF` (Leerzeilen + Kasten, nur alte Seite), `FIX` (Reparatur der Fehleranzeige) und `CHECK`.
- Für den gesperrten Editor: `starter_neu()` macht aus jeder `>>> HIER`-Stelle eine **Lücke** = die `@!`-Zeilen bzw. (ohne `@!`) eine leere
  Zeile mit dem Einzug der Lösung. Kommentarzeilen direkt unter `>>> HIER` gehören zum Arbeitsauftrag (gesperrt).
  `pruefe_neu()` testet beim Bauen: Startcode mit eingesetzten Lösungen = Musterlösung (sonst Abbruch).
- Dateien werden mit LF geschrieben; unveränderte Vorlagen ergeben inhaltlich gleiche Dateien (nach dem Bauen `git diff` prüfen).

## Seite (`index.html`, gesperrter Editor)

- Navigation per Hash `#modulN`. Werkbank: Schrittleiste 1–5 + BONUS, Handbuch („Neu gelernt“, „Deine Aufgabe“, Tipps, Hilfe zu Fehlermeldungen).
- Lesbarkeit: Handbuch-Schrift mit A−/A+ in 5 Stufen (`sa2_schrift`, CSS-Variable `--hb`), Großansicht der Erklärung als Overlay (`#lesen`, Esc schließt) über den gelben Knopf „⤢ ERKLÄRUNG GROSS ANZEIGEN“ unter der Schrittleiste oder ⤢ oben.
  Die Breite des Handbuchs bleibt fest (340 px), damit Editor und Spielfenster ihre Größe behalten.
- Eigener Editor (CodeMirror 6): im Schritt nur die **gelben Lücken** bearbeitbar (`lueckenFeld` + `changeFilter`), Rest grau;
  `>>> HIER`-Zeilen gelb hervorgehoben. **Bonus = freier Modus** (alles bearbeitbar). Strg + Enter = Start.
- Rechts: Titelzeile, Canvas `#pySpiel` (per CSS verkleinert), Statusleiste, Konsole `#pyKonsole`.
- ▶ START: `GG.starte(Schülercode + "\n" + Prüfmodul)` (Bonus: + `fix.py`); ein laufendes Programm wird vorher gestoppt. ■ STOPP = `GG.stoppe()`.
  Ereignisse (`code_run`, `output`, `error`, `program_finished`) gehen über `melde()` an Codewort-Prüfung und Fehler-Doktor und als
  `CustomEvent("python")` an `window` (für automatische Tests).
- Ausgabe wird auf `SCHRITTCODE:`/`CODEWORT:` geprüft → Schritt automatisch geschafft, Jubel-Overlay, nächster Schritt.
- Das Prüfmodul hängt **hinter** dem Schülercode → Zeilennummern bleiben gleich. **Fehler-Doktor** (`erklaereFehler`) ignoriert Zeilen
  ≥ Schülercode-Länge, markiert die Fehlerzeile rot im Editor und versteht auch die Vorprüfung von WTP (`FEHLER! line N …`).
  Skulpt meldet Syntaxfehler nur als `bad input on line N` → `syntaxAnalyse()` sucht selbst: offene/zu viele Klammern, Anführungszeichen,
  `=` statt `==`, Doppelpunkt, Einrückung, fehlendes Komma.
- localStorage: `spielautomat_v1` (reparierte Module), `sa_schritte_N` (geschaffte Schritte) – gemeinsam mit `alt/`.
  Code: `sa2_luecken_N_S` (Liste der Lückeninhalte), `sa2_frei_N` (Bonus). Alter Code `sa_code_N_S` (aus `alt/` bzw. der früheren Seite)
  wird nur per „Meinen alten Code anzeigen“ (nur lesen) gezeigt – im Bonus als Startpunkt übernommen, falls es noch keinen `sa2_frei_N` gibt.
- **Lehrkraft-Ansicht (Pflicht in allen Projekten!):** Strg + Alt + L, alternativ 5× Klick auf den Titel oder `#lehrer`.
  Zeigt Schrittcodes, Lösung anzeigen, „Lösung laden“ (schreibt `LKL` in die Lücken), Springen, alles freischalten, Fortschritt löschen,
  Link zur Live-Übersicht.
- **Spielstand-Code** `SA-XXXX-XXXX`: 4 Zeichen verwürfelter Modulstand + 4 Zeichen Prüfsumme (`standCode`/`ladeCode`).

## Live-Übersicht (wie Serverausfall/Fall 012)

- Server läuft seit 14.12.2026: https://spielautomat.konbe.workers.dev (D1 `spielautomat`, EU), Lehrerschlüssel gesetzt,
  `LIVE_URL` in `live-config.js` eingetragen. Lehrerseite: https://benedictkonrad-arch.github.io/spielautomat/lehrer.html

- Schüler: Startseite → **🏫 Klasse** (beim ersten Besuch automatisch): Klassencode + Deckname, oder „Ohne Klasse weiter“.
  Gespeichert in `sa2_live` = `{k, kn, n}` bzw. `{ohne: 1}` (bleibt beim Zurücksetzen des Fortschritts erhalten).
- Gesendet (`text/plain`, 1,5 s verzögert, plus Lebenszeichen höchstens alle 2 min) wird nur `liveSnap()`:
  `{k, n, m: Modul (0 = Übersicht), s: Schritt (Bonus = Anzahl + 1), a: Titel, d: ["1-1", …], r: [1, 2] (reparierte Module)}`. **Nie Code oder Fehlermeldungen.**
- Nur Modul 9 zusätzlich (Entscheidung des Lehrers, 23.12.2026): `heftSenden()` → `POST /api/projekt` mit Projektheft und Arbeitsprotokoll
  (je Schritt `[Sekunden, Starts, getippte Zeichen, gesperrte Einfügeversuche]`), höchstens alle 20 s. Tabelle `projekt` (`migration-2-projekt.sql`).
  Der Server lässt nur bekannte Felder zu (`HEFTFELD` in worker.js; bei neuen Heftfeldern anpassen).
- Der Server vereinigt `d` und `r` mit dem schon Gemeldeten → ein neues Gerät überschreibt keinen Fortschritt.
- Lehrerseite: 🔑 neben jedem Decknamen zeigt den Spielstand-Code. `spielCode()` in lehrer.html muss genau wie
  `standCode()` in index.html rechnen (bei Änderungen beide anpassen). Spalte `repariert` kam mit `migration-1-repariert.sql`.
- **Auch vor jeder Migration der echten Datenbank fragen.** Reihenfolge: Migration, dann Deploy.
- Lokal (localhost) spricht die Seite nie mit dem echten Server. Test: `server/README.md`.
- **Vor jedem `wrangler deploy` und vor jedem Push nach `main` Herrn Konrad fragen. Den Lehrerschlüssel setzt nur er
  (`wrangler secret put`), nie danach fragen.**

## Eigene Python-Laufzeit (`python/`, seit Dez. 2026)

- Skulpt (Python 3) mit `yieldLimit`; `delay()` = Suspension (Promise), `doRun()` startet einen JS-Takt, der `act()` aller Figuren aufruft.
  Prüfmodul (Schleife mit `delay(250)`) und Spieltakt laufen so nebeneinander.
- Nachgebaut ist nur, was die Module brauchen (seit Modul 6–9 auch GGMouse/addMouseTouchListener, GGButton, addActorCollisionListener, setCollisionCircle, setPixelLocation, `setBgImagePath`; Actor, Location, makeGameGrid mit keyPressed/mousePressed/mouseDragged/mouseReleased,
  Statusleiste, TextActor, Pixelfenster mit `move()` = 5 Pixel wie in WTP, `g.javaMouseListeners` für das Prüfmodul von Modul 5).
  **Neue Module: fehlende Befehle in `gamegrid.py` ergänzen**, dann `gamegrid_src.js` neu erzeugen
  (`python -c "import json;…"`, siehe Kopfzeile der Datei) und Cache-Buster `?v=` in `index.html` erhöhen.
- Fehlertexte von Skulpt: `NameError: name 'x' is not defined on line N`, `TypeError: cannot concatenate 'str' and 'int' objects`,
  `TypeError: turn() missing 1 required argument: w`. Ohne `makeGameGrid` → `WindowNotInitialized`.
- Grenze: Die Seite lädt Startcode/Prüfmodul per `fetch` aus `module/` → braucht http(s) oder einen lokalen Server; per Doppelklick
  (file://) geht das noch nicht (für ein Offline-Paket die Daten einbetten).

## Abschlussprojekt (Modul 9, `projekt.js`)

- Ein gemeinsames Programm für alle 10 Schritte (freier Editor, `sa3_projekt`). Pflichtnamen: `punkte`, `leben`, `spielVorbei`.
- Auftragsnummer 0–9999 aus Klassencode + Deckname (`PROJEKT.nummer`), ohne Klasse zufällig (`sa3_auftrag`). **`hash`/`nummer`/`auftrag` nicht ändern,
  solange Klassen arbeiten**, sonst bekommen alle einen anderen Auftrag. Die Nummer steht im gesendeten Schritttitel (`· Nr. 0417`).
- Schritt 8 (Aufbau) prüft JS, Schritt 9 (Abnahme) alle Teile mit demselben Programm, in Schritt 10 suchen sich
  die Schüler eine von vier Änderungen selbst aus (`zeigeAenderungen`, `sa3_bauplan.ae`). Kein Freigabe-Code (Wunsch des Lehrers).
- **Führung (Vorgabe des Lehrers):** Die Seite fragt per Klick (Hintergrund, Held …), das Einbauen ins Programm machen die Schüler **immer selbst**.
  Gefragt wird erst in dem Schritt, der das Teil braucht (`WAHL`, `wahlHtml`), gespeichert in `sa3_bauplan`. Nie Code automatisch einsetzen.
- **Projektheft** (wie im Serverausfall): Spielplan vor Schritt 1, Tagebuch nach jedem Schritt, drei Tests vor Schritt 10 (`heftOffen`). Liegt in `sa3_heft`
  und in der gespeicherten Spieldatei. Mit Klasse liest die Lehrkraft es auf der Lehrerseite mit (Ansicht „Projekt“, Auftragsnummer anklicken), ohne Klasse bleibt es auf dem Gerät.
  Arbeitsprotokoll: `sa3_protokoll`, für die Schüler im Heft sichtbar. Nach „Lösung laden“ sind Auswahl und Heft keine Bedingung (`lehrerProbe`, bis zum Neuladen).
- Einfügen von außen ist ab 40 Zeichen gesperrt; Speichern/Öffnen als `.py` mit Siegelzeile. Das ist eine Hürde, kein echter Schutz (alles läuft im Browser).
- Lehrerseite → Ansicht „Projekt“: 22 von 40 Punkten folgen aus `d` (Schritte 9-x), 18 Punkte trägt die Lehrkraft ein. Eingaben nur lokal
  (`…-pr-<Klasse>`), nie auf dem Server. Automatische Punkte dürfen nur aus echten Schritten kommen, nicht aus `repariert`.
- Figuren und Hintergründe sind für das eigene Spiel gedacht; **Module 1–8 bleiben in der Pac-Man-Welt** (Vorgabe des Lehrers).
- In `alt/` sind Module ab 6 gesperrt.

## Eigenheiten von WebTigerPython (getestet Dez. 2026, betrifft nur noch `alt/`)

- **Fehlt:** `GGButton`, `GGButtonListener`, `inputString`, `msgDlg` (Ersatz: `input()`, eigene Buttons per MouseTouchListener).
- **Kaputt:** `isPaused()`, `isRunning()` („'bool' object is not callable“) → eigene Variablen verwenden (z. B. `spielVorbei`).
- **Fehleranzeige-Bug:** Fehler in `act()`/Event-Handlern führen zu `NameError: name 'asyncifier' is not defined` (async_parser.py Z. 235).
  Workaround steht am Anfang des Prüfmoduls (setzt `asyncifier`, umhüllt `serialize_traceback` per `exec`). **Kein `lambda`** in Code, der durch den
  Asyncifier läuft (wird zu `await` umgebaut); Generator-Ausdrücke in `"".join(...)` ebenfalls vermeiden → normale Schleifen.
- Code wird intern umgebaut: `globals()`/`locals()` und `sys._getframe` liefern nicht zuverlässig den Namensraum des Schülercodes →
  Prüfmodul deshalb im selben Programm, nicht als importiertes Modul (Import + `delay` in Modulfunktion blockiert das Spiel).
- Tastatur reagiert erst nach Klick ins Spielfeld. Kollision besser direkt in `onKeyPressed` prüfen (sonst „überspringt“ Pac Felder zwischen zwei `act`-Takten).
- Eingebaute Sprites unter `sprites/…` (z. B. `pacman.gif`, `ghost.png`, `strawberry.gif` mit 2 Bildern, `token_0.png`, `redtarget.gif`).
- `TextActor` erzeugt eine harmlose Schriftart-Warnung in der Konsole.
- Beim ersten Start fragt WTP nach Nutzungsdaten → Schüler sollen „Nein“ wählen.
- URL-Parameter (aus dem WTP-Quellcode, Version 12-03-2026): `lang`, `fs`, `code`, `layout` (JSON; Einträge `"Editor"|"Canvas"|"Console"`,
  Listen = Unterteilung, Objekte `{type, size}` mit Größe in %), `hide_topbar`, `dark_mode`, `error_messages`, `load_python` u. a.
  postMessage zusätzlich: `settings` (wie URL-Parameter), empfangen `error` (Fehlertext), `program_finished`, `ready`.
- **Zeilennummern bei Fehlern in `act()`/Event-Funktionen**: WTP meldet sie in `…/main.py/__wtp_runfile__.py` aus **umgebautem** Code –
  Nummer verschoben (mal +1, mal +7) und Zeile umgeschrieben (`(await is_async(pac.mvoe))`). Die Seite sucht deshalb die
  Schülerzeile mit denselben Namen (`findeZeile`). Fehler im Hauptprogramm (`File "main.py"`) haben die richtige Nummer.
- Der eingebaute Browser von Claude Desktop kann keine Service Worker und keine Cross-Origin-Isolation → WTP läuft dort nicht.
  Automatisch testen mit Edge (headless, `--remote-debugging-port`) + `puppeteer-core` und einem lokalen Server, der COOP/COEP sendet.

## Didaktische Vorgaben des Lehrers

- **Kleinschrittig:** pro Kapitel ein Modul mit **10 Schritten: 1–7 programmieren, 8–10 Fehlersuche** (fertiger Code mit je 3 Fehlern in den gelben Feldern: `@!` = fehlerhafte Zeilen, `@@` = korrigierte). Das Modul-Codewort kommt nach Schritt 10. Aufgaben eindeutig, nichts raten lassen.
- Codewörter dürfen nicht in Titeln, Kommentaren oder Texten vorkommen (vor dem Push danach suchen).
- Bonus-Ideen haben Lösungsvorschläge (`BONUS` in build.py) → nur verschleiert in `loesungen.js` (Schlüssel `m_b1` …), sichtbar in der Lehrkraft-Ansicht.
- Seit Dez. 2026 (Umstellung 5 → 10 Schritte): `index.html` rechnet alten Fortschritt einmalig um (`sa3_umgestellt`), Lücken-Speicher heißt `sa3_luecken_M_S`.
- WebTigerPython (und Nachbau): `move()` ohne Zahl geht im Pixelfenster (Zellgröße 1) 5 Pixel weit, nicht 1.
- Modul 5 (Maus): Das Prüfmodul hört Klicks über einen eigenen Listener mit (`sys.modules["gamegrid"].g.javaMouseListeners`,
  dazu `isMouseEnabled = True`). Globale Funktionen wie `toLocationInGrid` lassen sich in WTP **nicht** ersetzen (Monkeypatch
  wirkt nicht), Klassenmethoden schon. Ein falsch geschriebenes `mousepressed=` wird still ignoriert.
- Jeder Schritt: Erklärung + **Beispiel mit anderen Namen** (Rakete, Stein …), nummerierte Aufgabe mit Verweis auf `>>> HIER`, 2 Tipps (Tipp 2 ≈ Lösung).
- Prüfmodul soll Schüler nicht irritieren; Fehlermeldungen müssen verständlich sein.
- Pac-Man-Welt beibehalten; Inhalte am EMS-Skript (Kraus) orientieren.

## Offene Aufgaben

1. **Alte Version `alt/` entfernen**, sobald die neue Seite im Unterricht läuft (dann auch `module/*.py` und `PRUEF_KOPF` in `build.py`).

## Testen

- Nach `git push` ist GitHub Pages nach ~40–60 s aktuell.
- Jede Musterlösung auf der Seite ausführen und prüfen, dass der richtige Code erscheint (Tastatur-Schritte brauchen Tastendrücke im Spielfeld).
- Seite: Lehrkraft-Ansicht → „Lösung laden“ → ▶ START. Für Modul 3 (Zufallspositionen) braucht ein automatischer Test die Positionen
  der Figuren, um einen Weg zu planen (Geistern ausweichen).
