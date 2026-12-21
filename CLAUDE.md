# Der Spielautomat – Projektbeschreibung für Claude Code

Lernumgebung für **IMP Klasse 10** (Baden-Württemberg) zur TigerJython-Spielebibliothek **GameGrid**
(Grundlage: EMS-Skript von Dr. Kraus). Rahmenhandlung: Ein kaputter Spielautomat wird Modul für Modul
in Python repariert. Programmiert wird im Browser mit **WebTigerPython** (ETH Zürich), eingebettet als iframe.

- Live: https://benedictkonrad-arch.github.io/spielautomat/ (GitHub Pages, Branch `main`, Root) – Seite mit **gesperrtem Editor**
- Alte Version (WTP mit eigenem Editor) als Rückfall: https://benedictkonrad-arch.github.io/spielautomat/alt/
- Lehrerseite der Live-Übersicht: https://benedictkonrad-arch.github.io/spielautomat/lehrer.html
- Schwesterprojekte mit gleichem Muster: `serverausfall` (Klasse 8), `fall012` (Klasse 9)
- Sprache aller Inhalte: **Deutsch**. Zielgruppe: Schüler ohne Skript, die selbstständig lernen.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Gesamte Seite: Startseite (Modulraster), Werkbank (Handbuch links, eigener Editor + WTP-iframe rechts), Codewort-Eingabe, Fortschritt, Lehrkraft-Ansicht |
| `module.js` | Moduldaten: pro Modul `schritte[]` mit `titel`, `neu` (HTML: Erklärung + Beispiel), `aufgabe[]`, `tipps[]`, `datei`, `hash`; dazu `story`, `bonus[]`. `art: "fehler"` markiert Fehlersuche-Schritte. Module 1–5 fertig (je 10 Schritte), 6–9 Platzhalter (`offen: false`) |
| `module/mX_sY.json` | Startcode **ohne** Prüfmodul (`code`), Lage der Lücken (`luecken`: Zeilen von–bis, 1-basiert) und Prüfmodul (`pruef`) – **generiert** |
| `module/fix.py` | Nur die Reparatur der WTP-Fehleranzeige (für den freien Modus) – **generiert** |
| `module/mX_sY.py` | Startprogramme **mit** Prüfmodul, nur noch für `alt/` – **generiert** |
| `loesungen.js` | Musterlösungen, XOR-verschleiert (Schlüssel `spielautomat-lehrkraft`) – **generiert** |
| `loesungen_luecken.js` | Musterlösungen pro Lücke, ebenso verschleiert (`const LKL`) – **generiert** |
| `cm6.js` | CodeMirror 6, mit esbuild gebündelt (IIFE, global `CM`) aus `cm6-einstieg.js`. Liegt im Repo, damit die Seite nicht von einem CDN abhängt |
| `lehrer.html` | **Live-Übersicht** für die Lehrkraft (Klassen, Modul-Raster, Detail je Modul, Liste). Lehrerschlüssel nötig |
| `live-config.js` | `LIVE_URL` = Adresse des Cloudflare Workers. **Leer = aus** (kein Dialog, nichts wird gesendet). Nie eine localhost-Adresse committen |
| `alt/index.html` | Alte Version (WTP-Editor, Startcode mit Prüfmodul aus `module/*.py`). Teilt Fortschritt und alten Code (`sa_code_N_S`) mit der neuen Seite |
| `server/` | Cloudflare Worker + D1 (EU) für die Live-Übersicht: `worker.js`, `schema.sql`, `wrangler.toml`, `README.md`, `DATENSCHUTZ.md` |
| `coi-serviceworker.js` | Setzt COOP/COEP-Header (GitHub Pages kann das nicht), damit WebTigerPython eingebettet laufen kann. Holt eigene Dateien mit `cache: no-cache` |

**Nicht im Repo (bewusst):** `build.py` (Generator) und die `*_loesung.py` liegen beim Lehrer im Ordner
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
- WTP zeigt nur Spielfenster + Konsole: `#?lang=de&hide_topbar=true&layout=[[{"type":"Canvas","size":72},{"type":"Console","size":28}]]`.
  Das iframe wird per CSS `scale()` verkleinert, wenn weniger Platz als 640 × 760 px da ist (GameGrid skaliert nicht selbst).
- ▶ START: Seite schickt `files` (Schülercode + `"\n"` + Prüfmodul bzw. im Bonus nur `fix.py`), dann `run_code`. Läuft noch ein
  Programm, erst `stop_execution` und auf `full_output` warten. ■ STOPP = `stop_execution`.
- Ausgabe wird auf `SCHRITTCODE:`/`CODEWORT:` geprüft → Schritt automatisch geschafft, Jubel-Overlay, nächster Schritt.
- Das Prüfmodul hängt **hinter** dem Schülercode → Zeilennummern bleiben gleich. **Fehler-Doktor** (`erklaereFehler`) ignoriert Zeilen
  ≥ Schülercode-Länge, markiert die Fehlerzeile rot im Editor und versteht auch die Vorprüfung von WTP (`FEHLER! line N …`).
- localStorage: `spielautomat_v1` (reparierte Module), `sa_schritte_N` (geschaffte Schritte) – gemeinsam mit `alt/`.
  Code: `sa2_luecken_N_S` (Liste der Lückeninhalte), `sa2_frei_N` (Bonus). Alter Code `sa_code_N_S` (aus `alt/` bzw. der früheren Seite)
  wird nur per „Meinen alten Code anzeigen“ (nur lesen) gezeigt – im Bonus als Startpunkt übernommen, falls es noch keinen `sa2_frei_N` gibt.
- **Lehrkraft-Ansicht (Pflicht in allen Projekten!):** Strg + Alt + L (außerhalb des iframes), alternativ 5× Klick auf den Titel oder `#lehrer`.
  Zeigt Schrittcodes, Lösung anzeigen, „Lösung laden“ (schreibt `LKL` in die Lücken), Springen, alles freischalten, Fortschritt löschen,
  Link zur Live-Übersicht.
- Fallback ohne Cross-Origin-Isolation: WTP-Editor in neuem Tab.
- **Spielstand-Code** `SA-XXXX-XXXX`: 4 Zeichen verwürfelter Modulstand + 4 Zeichen Prüfsumme (`standCode`/`ladeCode`).

## Live-Übersicht (wie Serverausfall/Fall 012)

- Server läuft seit 14.12.2026: https://spielautomat.informatik9.workers.dev (D1 `spielautomat`, EU), Lehrerschlüssel gesetzt,
  `LIVE_URL` in `live-config.js` eingetragen. Lehrerseite: https://benedictkonrad-arch.github.io/spielautomat/lehrer.html

- Schüler: Startseite → **🏫 Klasse** (beim ersten Besuch automatisch): Klassencode + Deckname, oder „Ohne Klasse weiter“.
  Gespeichert in `sa2_live` = `{k, kn, n}` bzw. `{ohne: 1}` (bleibt beim Zurücksetzen des Fortschritts erhalten).
- Gesendet (`text/plain`, 1,5 s verzögert, plus Lebenszeichen höchstens alle 2 min) wird nur `liveSnap()`:
  `{k, n, m: Modul (0 = Übersicht), s: Schritt (Bonus = Anzahl + 1), a: Titel, d: ["1-1", …], r: [1, 2] (reparierte Module)}`. **Nie Code oder Fehlermeldungen.**
- Der Server vereinigt `d` und `r` mit dem schon Gemeldeten → ein neues Gerät überschreibt keinen Fortschritt.
- Lehrerseite: 🔑 neben jedem Decknamen zeigt den Spielstand-Code. `spielCode()` in lehrer.html muss genau wie
  `standCode()` in index.html rechnen (bei Änderungen beide anpassen). Spalte `repariert` kam mit `migration-1-repariert.sql`.
- **Auch vor jeder Migration der echten Datenbank fragen.** Reihenfolge: Migration, dann Deploy.
- Lokal (localhost) spricht die Seite nie mit dem echten Server. Test: `server/README.md`.
- **Vor jedem `wrangler deploy` und vor jedem Push nach `main` Herrn Konrad fragen. Den Lehrerschlüssel setzt nur er
  (`wrangler secret put`), nie danach fragen.**

## Eigenheiten von WebTigerPython (getestet Dez. 2026)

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
- WebTigerPython: `move()` ohne Zahl geht im Pixelfenster (Zellgröße 1) 5 Pixel weit, nicht 1.
- Modul 5 (Maus): Das Prüfmodul hört Klicks über einen eigenen Listener mit (`sys.modules["gamegrid"].g.javaMouseListeners`,
  dazu `isMouseEnabled = True`). Globale Funktionen wie `toLocationInGrid` lassen sich in WTP **nicht** ersetzen (Monkeypatch
  wirkt nicht), Klassenmethoden schon. Ein falsch geschriebenes `mousepressed=` wird still ignoriert.
- Jeder Schritt: Erklärung + **Beispiel mit anderen Namen** (Rakete, Stein …), nummerierte Aufgabe mit Verweis auf `>>> HIER`, 2 Tipps (Tipp 2 ≈ Lösung).
- Prüfmodul soll Schüler nicht irritieren; Fehlermeldungen müssen verständlich sein.
- Pac-Man-Welt beibehalten; Inhalte am EMS-Skript (Kraus) orientieren.

## Offene Aufgaben

1. **Alte Version `alt/` entfernen**, sobald die neue Seite im Unterricht läuft (dann auch `module/*.py` und `PRUEF_KOPF` in `build.py`).
2. **Module 6–9:** MouseTouchListener, GUI-Elemente (ohne GGButton!), Pixelkollision, eigenes Spiel – im 10-Schritte-Format.

## Testen

- Nach `git push` ist GitHub Pages nach ~40–60 s aktuell.
- Jede Musterlösung in WebTigerPython ausführen und prüfen, dass der richtige Code erscheint (Tastatur-Schritte brauchen Tastendrücke im Spielfeld).
- Seite: Lehrkraft-Ansicht → „Lösung laden“ → ▶ START. Für Modul 3 (Zufallspositionen) braucht ein automatischer Test die Positionen
  der Figuren, um einen Weg zu planen (Geistern ausweichen).
