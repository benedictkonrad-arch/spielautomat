# Der Spielautomat – Projektbeschreibung für Claude Code

Lernumgebung für **IMP Klasse 10** (Baden-Württemberg) zur TigerJython-Spielebibliothek **GameGrid**
(Grundlage: EMS-Skript von Dr. Kraus). Rahmenhandlung: Ein kaputter Spielautomat wird Modul für Modul
in Python repariert. Programmiert wird im Browser mit **WebTigerPython** (ETH Zürich), eingebettet als iframe.

- Live: https://benedictkonrad-arch.github.io/spielautomat/ (GitHub Pages, Branch `main`, Root)
- Schwesterprojekte mit gleichem Muster: `serverausfall` (Klasse 8), `fall012` (Klasse 9)
- Sprache aller Inhalte: **Deutsch**. Zielgruppe: Schüler ohne Skript, die selbstständig lernen.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Gesamte Seite: Startseite (Modulraster), Werkbank (Handbuch links, Automat mit WTP-iframe rechts), Codewort-Eingabe, Fortschritt, Lehrkraft-Ansicht |
| `module.js` | Moduldaten: pro Modul `schritte[]` mit `titel`, `neu` (HTML: Erklärung + Beispiel), `aufgabe[]`, `tipps[]`, `datei`, `hash`; dazu `story`, `bonus[]`. Module 4–9 sind Platzhalter (`offen: false`) |
| `module/mX_sY.py` | Startprogramme der Schritte – **generiert** von `build.py`, nicht von Hand ändern |
| `loesungen.js` | Musterlösungen, XOR-verschleiert (Schlüssel `spielautomat-lehrkraft`) – **generiert** |
| `coi-serviceworker.js` | Setzt COOP/COEP-Header (GitHub Pages kann das nicht), damit WebTigerPython eingebettet laufen kann. Holt eigene Dateien mit `cache: no-cache` |

**Nicht im Repo (bewusst):** `build.py` (Generator) und die `*_loesung.py` liegen beim Lehrer im Ordner
`OneDrive …\IMP\Klasse 10\Spielautomat (Lehrkraft)\werkzeug\`. Das Repo ist öffentlich – **Lösungen und
Codewörter im Klartext niemals committen.** (Eine automatische Sicherheitsprüfung hat das auch schon abgelehnt.)

## Generator `build.py`

`python build.py <ordner_startcode> <ordner_loesungen>` erzeugt alle Schritte. Vorlagen-Syntax:
- `@@ zeile` → nur in der Lösung · `@! zeile` → nur im Startcode (z. B. `pass`) · `# >>> HIER: …` → Arbeitsauftrag im Startcode
- Jeder Schritt hängt das **Prüfmodul** (Testgerät) an: 30 Leerzeilen, Kopf `TESTGERAET DES AUTOMATEN`, Marker
  `# ========= PRUEFMODUL`. Es pollt mit `delay(250)`, ruft `_pruefe()` (liefert `""` = geschafft oder Hinweistext)
  und gibt am Ende `SCHRITTCODE: WORT` bzw. beim letzten Schritt `CODEWORT: WORT` aus (XOR-Schlüssel `spielautomat`).
- `hashwort()` (FNV-1a, Base36) muss mit `hashWort()` in `index.html` übereinstimmen; Hashes stehen in `module.js`.
- Der Startcode von Schritt n enthält die Lösung von Schritt n−1.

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

## Didaktische Vorgaben des Lehrers

- **Kleinschrittig:** pro Kapitel (≈ 1 Doppelstunde) ein Modul mit ~5 Schritten; Aufgaben eindeutig, nichts raten lassen.
- Jeder Schritt: Erklärung + **Beispiel mit anderen Namen** (Rakete, Stein …), nummerierte Aufgabe mit Verweis auf `>>> HIER`, 2 Tipps (Tipp 2 ≈ Lösung).
- Prüfmodul soll Schüler nicht irritieren; Fehlermeldungen müssen verständlich sein.
- Pac-Man-Welt beibehalten; Inhalte am EMS-Skript (Kraus) orientieren.

## Offene Aufgaben

1. **Fehler-Doktor** (Branch `fehler-doktor`): übersetzt Python-Fehler in deutsche Erklärungen mit Zeilennummer. Nach Prüfung in `main` mergen.
2. **Gesperrter Editor** (auf Testseite, z. B. `neu/index.html`, erst nach Freigabe live):
   eigener Editor (z. B. CodeMirror 6, per CDN mit `crossorigin="anonymous"` wegen COEP `require-corp`), nur `>>> HIER`-Lücken editierbar;
   WTP nur noch Spielfenster + Konsole (`layout`), Prüfmodul unsichtbar beim Ausführen angehängt; „freier Modus“ für Bonus/Projekt;
   Fortschritt (`sa_schritte_*`, `spielautomat_v1`) übernehmen, Code nicht (außer Bonus im freien Modus), Knopf „alten Code anzeigen“.
3. **Module 4–9:** Figuren animieren, Maus-Events, MouseTouchListener, GUI-Elemente (ohne GGButton!), Pixelkollision, eigenes Spiel.

## Testen

- Nach `git push` ist GitHub Pages nach ~40–60 s aktuell.
- Jede Musterlösung in WebTigerPython ausführen und prüfen, dass der richtige Code erscheint (Tastatur-Schritte brauchen Tastendrücke im Spielfeld).
