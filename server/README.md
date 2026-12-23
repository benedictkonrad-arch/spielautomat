# Server für die Live-Übersicht

Ein kleiner Cloudflare Worker mit D1-Datenbank (Daten in der EU), aufgebaut wie bei „Serverausfall“, aber ein
**eigener** Server mit eigener Datenbank. Er nimmt den Fortschritt aus dem Spielautomaten entgegen und liefert ihn an die
Lehrerseite `lehrer.html`. Der Spielautomat selbst bleibt auf GitHub Pages.

- `worker.js` – der Server (Schnittstellen stehen oben in der Datei)
- `schema.sql` – Tabellen
- `wrangler.toml` – Einstellungen (erlaubte Seiten, Aufbewahrungsdauer, Datenbank)
- `DATENSCHUTZ.md` – Beschreibung für Schulleitung und Datenschutzbeauftragte

Auf diesem PC: `wrangler` = `node --use-system-ca %USERPROFILE%\Tools\wrangler\node_modules\wrangler\bin\wrangler.js`

## Einmalig einrichten

Alle Befehle im Ordner `server/`:

```
wrangler d1 create spielautomat --jurisdiction eu     # gibt eine database_id aus -> in wrangler.toml eintragen
wrangler d1 execute spielautomat --remote --file schema.sql
wrangler deploy                                       # Adresse: https://spielautomat.konbe.workers.dev
wrangler secret put LEHRER_SCHLUESSEL                 # eigenen Lehrerschlüssel eintippen (mind. 12 Zeichen)
```

Danach die Adresse in `live-config.js` bei `LIVE_URL` eintragen und veröffentlichen.
Erst ab dann fragt der Spielautomat nach Klassencode und Deckname. Leer = aus (nichts wird gesendet).

## Benutzen

1. `https://benedictkonrad-arch.github.io/spielautomat/lehrer.html` öffnen (oder in der Lehrkraft-Ansicht,
   Strg + Alt + L → „Live-Übersicht der Klasse“), mit dem Lehrerschlüssel anmelden.
2. **Neue Klasse** anlegen. Den Klassencode an die Tafel schreiben oder mit „Code groß zeigen“ projizieren.
3. Die SuS geben auf der Startseite unter **🏫 Klasse** den Klassencode und einen **Decknamen** ein.
   Beim ersten Besuch erscheint der Dialog von selbst. „Ohne Klasse weiter“ ist immer möglich.
4. Optional unter „Zuordnung“ eintragen, wer welcher Deckname ist (`Falke 27 = Kim Muster`).
   Diese Liste bleibt nur im eigenen Browser und wird nie zum Server geschickt.
5. **Spielstand-Code verloren?** Neben jedem Decknamen (Liste und Modul-Raster) steht ein 🔑. Er zeigt den
   Spielstand-Code (gleiches Verfahren wie im Spiel), mit „Kopieren“. Der Code stellt nur die reparierten Module wieder her.
6. Am Schuljahresende: **Klasse löschen**.

Was gemeldet wird: Modul, Schritt (bzw. Bonus oder Modulübersicht), Name des Schritts, geschaffte Schritte, reparierte Module.
Im Abschlussprojekt (Modul 9) außerdem das Projektheft und das Arbeitsprotokoll (nur Zahlen je Schritt), nie der Programmcode.
Der Server **vereinigt** die geschafften Schritte mit dem schon Gemeldeten. Wer an einem neuen Gerät mit dem gleichen
Decknamen weitermacht, löscht also nichts in der Übersicht (auch ohne Spielstand-Code).

## Ändern und lokal testen

- Server ändern: `worker.js` bearbeiten, dann `wrangler deploy`.
- Neue Spalten: `schema.sql` ändern UND eine `migration-N-….sql` für die bestehende Datenbank anlegen.
  Reihenfolge: **zuerst** die Migration (`wrangler d1 execute spielautomat --remote --file migration-N-….sql`), **dann** `wrangler deploy`.
  Bisher: `migration-1-repariert.sql` (Spalte `repariert` für den Spielstand-Code auf der Lehrerseite),
  `migration-2-projekt.sql` (Tabelle `projekt`: Projektheft und Arbeitsprotokoll aus Modul 9).
- Lokal testen: `.dev.vars` mit `LEHRER_SCHLUESSEL=...` und `ERLAUBT=http://127.0.0.1:8765` anlegen (wird nie eingecheckt),
  `wrangler d1 execute spielautomat --local --persist-to %USERPROFILE%\Tools\wrangler\state-spa --file schema.sql`, dann
  `wrangler dev --local --port 8787 --persist-to %USERPROFILE%\Tools\wrangler\state-spa`.
  In `live-config.js` vorübergehend `http://127.0.0.1:8787` eintragen (**nicht committen**). Eine Seite auf localhost
  spricht nie mit dem echten Server, nur mit einem lokalen.
- Lehrerschlüssel ändern: `wrangler secret put LEHRER_SCHLUESSEL` erneut ausführen.
- Alles abschalten: `LIVE_URL` leeren und veröffentlichen, dann `wrangler delete` und `wrangler d1 delete spielautomat`.

## Grenzen des Gratis-Tarifs

100 000 Anfragen und 100 000 Datenbank-Schreibvorgänge pro Tag. Gemeldet wird bei Schrittwechsel und höchstens alle
2 Minuten ein Lebenszeichen, solange jemand aktiv ist. 30 SuS in einer Doppelstunde ergeben grob 2 000 Anfragen.
