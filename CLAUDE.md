# Der Spielautomat – Projektbeschreibung für Claude Code

Lernumgebung für **IMP Klasse 10** (Baden-Württemberg) zur TigerJython-Spielebibliothek **GameGrid**
(Grundlage: EMS-Skript von Dr. Kraus). Rahmenhandlung: Ein kaputter Spielautomat wird Modul für Modul
in Python repariert. Programmiert wird im Browser mit **WebTigerPython** (ETH Zürich), eingebettet als iframe.

- Live: https://benedictkonrad-arch.github.io/spielautomat/ (GitHub Pages, Branch `main`, Root)
- Testseite mit gesperrtem Editor: https://benedictkonrad-arch.github.io/spielautomat/neu/ (Ordner `neu/`, erst nach Freigabe ersetzt sie die Live-Seite)
- Schwesterprojekte mit gleichem Muster: `serverausfall` (Klasse 8), `fall012` (Klasse 9)
- Sprache aller Inhalte: **Deutsch**. Zielgruppe: Schüler ohne Skript, die selbstständig lernen.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Gesamte Seite: Startseite (Modulraster), Werkbank (Handbuch links, Automat mit WTP-iframe rechts), Codewort-Eingabe, Fortschritt, Lehrkraft-Ansicht |
| `module.js` | Moduldaten: pro Modul `schritte[]` mit `titel`, `neu` (HTML: Erklärung + Beispiel), `aufgabe[]`, `tipps[]`, `datei`, `hash`; dazu `story`, `bonus[]`. Module 4–9 sind Platzhalter (`offen: false`) |
| `module/mX_sY.py` | Startprogramme der Schritte – **generiert** von `build.py`, nicht von Hand ändern |
| `loesungen.js` | Musterlösungen, XOR-verschleiert (Schlüssel `spielautomat-lehrkraft`) – **generiert** |
| `neu/index.html` | **Testseite** mit gesperrtem Editor (CodeMirror 6). Nutzt `../module.js`, `../loesungen.js` und `../coi-serviceworker.js` der Live-Seite mit |
| `neu/module/mX_sY.json` | Startcode **ohne** Prüfmodul (`code`), Lage der Lücken (`luecken`: Zeilen von–bis, 1-basiert) und Prüfmodul (`pruef`) – **generiert** |
| `neu/module/fix.py` | Nur die Reparatur der WTP-Fehleranzeige (für den freien Modus) – **generiert** |
| `neu/loesungen_luecken.js` | Musterlösungen pro Lücke, XOR-verschleiert wie `loesungen.js` (`const LKL`) – **generiert** |
| `neu/cm6.js` | CodeMirror 6, mit esbuild gebündelt (IIFE, global `CM`) aus `neu/cm6-einstieg.js`. Liegt im Repo, damit die Seite nicht von einem CDN abhängt |
| `neu/lehrer.html` | **Live-Übersicht** für die Lehrkraft (Klassen, Modul-Raster, Detail je Modul, Liste). Lehrerschlüssel nötig |
| `neu/live-config.js` | `LIVE_URL` = Adresse des Cloudflare Workers. **Leer = aus** (kein Dialog, nichts wird gesendet). Nie eine localhost-Adresse committen |
| `server/` | Cloudflare Worker + D1 (EU) für die Live-Übersicht: `worker.js`, `schema.sql`, `wrangler.toml`, `README.md`, `DATENSCHUTZ.md` |
| `coi-serviceworker.js` | Setzt COOP/COEP-Header (GitHub Pages kann das nicht), damit WebTigerPython eingebettet laufen kann. Holt eigene Dateien mit `cache: no-cache` |

**Nicht im Repo (bewusst):** `build.py` (Generator) und die `*_loesung.py` liegen beim Lehrer im Ordner
`OneDrive …\IMP\Klasse 10\Spielautomat (Lehrkraft)\werkzeug\`. Das Repo ist öffentlich – **Lösungen und
Codewörter im Klartext niemals committen.** (Eine automatische Sicherheitsprüfung hat das auch schon abgelehnt.)

## Generator `build.py`

`python build.py <ordner_startcode> <ordner_loesungen> [<ordner_testseite>]` erzeugt alle Schritte
(Testseiten-Ordner standardmäßig `neu/` neben `module/`). Vorlagen-Syntax:
- `@@ zeile` → nur in der Lösung · `@! zeile` → nur im Startcode (z. B. `pass`) · `# >>> HIER: …` → Arbeitsauftrag im Startcode
- Jeder Schritt hängt das **Prüfmodul** (Testgerät) an: 30 Leerzeilen, Kopf `TESTGERAET DES AUTOMATEN`, Marker
  `# ========= PRUEFMODUL`. Es pollt mit `delay(250)`, ruft `_pruefe()` (liefert `""` = geschafft oder Hinweistext)
  und gibt am Ende `SCHRITTCODE: WORT` bzw. beim letzten Schritt `CODEWORT: WORT` aus (XOR-Schlüssel `spielautomat`).
- `hashwort()` (FNV-1a, Base36) muss mit `hashWort()` in `index.html` übereinstimmen; Hashes stehen in `module.js`.
- Der Startcode von Schritt n enthält die Lösung von Schritt n−1.
- Das Prüfmodul besteht aus `PRUEF_KOPF` (Leerzeilen + Kasten, nur alte Seite), `FIX` (Reparatur der Fehleranzeige) und `CHECK`.
- Für die Testseite: `starter_neu()` macht aus jeder `>>> HIER`-Stelle eine **Lücke** = die `@!`-Zeilen bzw. (ohne `@!`) eine leere
  Zeile mit dem Einzug der Lösung. Kommentarzeilen direkt unter `>>> HIER` gehören zum Arbeitsauftrag (gesperrt).
  `pruefe_neu()` testet beim Bauen: Startcode mit eingesetzten Lösungen = Musterlösung (sonst Abbruch).
- Dateien werden mit LF geschrieben; `module/*.py` und `loesungen.js` bleiben dadurch inhaltlich gleich (nach dem Bauen `git diff` prüfen).

## Seite (`index.html`)

- Navigation per Hash `#modulN`. Werkbank: Schrittleiste 1–5 + BONUS, Handbuch („Neu gelernt“, „Deine Aufgabe“, Tipps, Hilfe zu Fehlermeldungen).
- WTP wird per `fs=`-Link (LZString `compressToEncodedURIComponent`, Funktion `lzc`) geladen; Schrittwechsel per `postMessage({type:"files"})`.
- WTP-iframe-API: senden `files`, `run_code`, `stop_execution`, `get_files`; empfangen `pythonReady`, `code_run`, `code`, `output`, `full_output`, `files`.
- Ausgabe wird auf `SCHRITTCODE:`/`CODEWORT:` geprüft → Schritt automatisch geschafft, Jubel-Overlay, nächster Schritt.
- localStorage: `spielautomat_v1` (reparierte Module), `sa_schritte_N` (geschaffte Schritte), `sa_code_N_S` (Schülercode je Schritt).
  `aktualisierePruefmodul()` ersetzt in gespeichertem Code das alte Prüfmodul durch das aktuelle.
- **Lehrkraft-Ansicht (Pflicht in allen Projekten!):** Strg + Alt + L (außerhalb des iframes), alternativ 5× Klick auf den Titel oder `#lehrer`.
  Zeigt Schrittcodes, Lösung anzeigen/laden, Springen, alles freischalten, Fortschritt löschen.
- Fallback ohne Cross-Origin-Isolation: Editor in neuem Tab.
- **Fehler-Doktor** (live): übersetzt Python-Fehler in deutsche Erklärungen mit Zeilennummer (`erklaereFehler`).
- **Spielstand-Code** `SA-XXXX-XXXX`: 4 Zeichen verwürfelter Modulstand + 4 Zeichen Prüfsumme (`standCode`/`ladeCode`).

## Testseite (`neu/index.html`, gesperrter Editor)

- Eigener Editor (CodeMirror 6): im Schritt nur die **gelben Lücken** bearbeitbar (`lueckenFeld` + `changeFilter`), Rest grau;
  `>>> HIER`-Zeilen gelb hervorgehoben. **Bonus = freier Modus** (alles bearbeitbar). Strg + Enter = Start.
- WTP zeigt nur Spielfenster + Konsole: `#?lang=de&hide_topbar=true&layout=[[{"type":"Canvas","size":72},{"type":"Console","size":28}]]`.
  Das iframe wird per CSS `scale()` verkleinert, wenn weniger Platz als 640 × 760 px da ist (GameGrid skaliert nicht selbst).
- ▶ START: Seite schickt `files` (Schülercode + `"\n"` + Prüfmodul bzw. im Bonus nur `fix.py`), dann `run_code`. Läuft noch ein
  Programm, erst `stop_execution` und auf `full_output` warten. ■ STOPP = `stop_execution`.
- Das Prüfmodul hängt **hinter** dem Schülercode → Zeilennummern bleiben gleich. Fehler-Doktor ignoriert Zeilen ≥ Schülercode-Länge,
  markiert die Fehlerzeile rot im Editor und versteht auch die Vorprüfung von WTP (`FEHLER! line N … Doppelpunkt ':' fehlt.`).
- localStorage: Fortschritt wie Live-Seite (`spielautomat_v1`, `sa_schritte_N`). Code: `sa2_luecken_N_S` (Liste der Lückeninhalte),
  `sa2_frei_N` (Bonus). Alter Code `sa_code_N_S` wird nicht übernommen, nur per „Meinen alten Code anzeigen“ (nur lesen) gezeigt –
  im Bonus wird er als Startpunkt übernommen (ohne Prüfmodul), falls es noch keinen `sa2_frei_N` gibt.
- Lehrkraft „Lösung laden“ schreibt die Musterlösung in die Lücken (`LKL`).

## Live-Übersicht (wie Serverausfall/Fall 012, Stand: Voransicht, noch nicht deployt)

- Schüler: Startseite → **🏫 Klasse** (beim ersten Besuch automatisch): Klassencode + Deckname, oder „Ohne Klasse weiter“.
  Gespeichert in `sa2_live` = `{k, kn, n}` bzw. `{ohne: 1}` (bleibt beim Zurücksetzen des Fortschritts erhalten).
- Gesendet (`text/plain`, 1,5 s verzögert, plus Lebenszeichen höchstens alle 2 min) wird nur `liveSnap()`:
  `{k, n, m: Modul (0 = Übersicht), s: Schritt (Bonus = Anzahl + 1), a: Titel, d: ["1-1", …]}`. **Nie Code oder Fehlermeldungen.**
- Der Server vereinigt `d` mit dem schon Gemeldeten → ein neues Gerät überschreibt keinen Fortschritt.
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
  Nummer verschoben (mal +1, mal +7) und Zeile umgeschrieben (`(await is_async(pac.mvoe))`). Die Testseite sucht deshalb die
  Schülerzeile mit denselben Namen (`findeZeile`). Fehler im Hauptprogramm (`File "main.py"`) haben die richtige Nummer.
- Der eingebaute Browser von Claude Desktop kann keine Service Worker und keine Cross-Origin-Isolation → WTP läuft dort nicht.
  Automatisch testen mit Edge (headless, `--remote-debugging-port`) + `puppeteer-core` und einem lokalen Server, der COOP/COEP sendet.

## Didaktische Vorgaben des Lehrers

- **Kleinschrittig:** pro Kapitel (≈ 1 Doppelstunde) ein Modul mit ~5 Schritten; Aufgaben eindeutig, nichts raten lassen.
- Jeder Schritt: Erklärung + **Beispiel mit anderen Namen** (Rakete, Stein …), nummerierte Aufgabe mit Verweis auf `>>> HIER`, 2 Tipps (Tipp 2 ≈ Lösung).
- Prüfmodul soll Schüler nicht irritieren; Fehlermeldungen müssen verständlich sein.
- Pac-Man-Welt beibehalten; Inhalte am EMS-Skript (Kraus) orientieren.

## Offene Aufgaben

1. **Gesperrter Editor freigeben:** Testseite `neu/` prüfen lassen; nach Freigabe `neu/index.html` zur Live-Seite machen
   (Pfade `../` anpassen) und den alten Startcode-Weg (`module/*.py` mit Prüfmodul) erst danach entfernen.
2. **Live-Seite, Fehler-Doktor:** Fehler in `act()`/Event-Funktionen zeigen dort eine falsche Zeilennummer (Nummer aus `__wtp_runfile__`).
   Lösung wie `findeZeile` in `neu/index.html` – wird mit der Freigabe der Testseite erledigt.
3. **Live-Übersicht online schalten:** D1-Datenbank anlegen (EU), `database_id` eintragen, `wrangler deploy`,
   Lehrerschlüssel setzen (macht Herr Konrad), Adresse in `neu/live-config.js` eintragen. Vorher Datenschutz klären.
4. **Module 4–9:** Figuren animieren, Maus-Events, MouseTouchListener, GUI-Elemente (ohne GGButton!), Pixelkollision, eigenes Spiel.

## Testen

- Nach `git push` ist GitHub Pages nach ~40–60 s aktuell.
- Jede Musterlösung in WebTigerPython ausführen und prüfen, dass der richtige Code erscheint (Tastatur-Schritte brauchen Tastendrücke im Spielfeld).
- Testseite: Lehrkraft-Ansicht → „Lösung laden“ → ▶ START. Für Modul 3 (Zufallspositionen) braucht ein automatischer Test die Positionen
  der Figuren, um einen Weg zu planen (Geistern ausweichen).
