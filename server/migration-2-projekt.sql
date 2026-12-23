-- Migration 2: Projektheft und Arbeitsprotokoll des Abschlussprojekts (Mitlesen auf der Lehrerseite).
-- Einmalig auf der bestehenden Datenbank ausführen, VOR dem Deploy des neuen worker.js:
--   wrangler d1 execute spielautomat --remote --file migration-2-projekt.sql
-- Legt nur eine neue Tabelle an, vorhandene Daten bleiben unverändert.
CREATE TABLE IF NOT EXISTS projekt (
  klasse      TEXT NOT NULL,          -- Klassencode
  nkey        TEXT NOT NULL,          -- Deckname (Schlüssel wie in stand)
  nr          INTEGER NOT NULL,       -- Nummer des Bauauftrags 0-9999
  heft        TEXT NOT NULL,          -- Projektheft als JSON {Feld: Text}: Spielplan, Tagebuch, Testprotokoll
  protokoll   TEXT NOT NULL,          -- Arbeitsprotokoll als JSON {Schritt: [Sekunden, Starts, getippte Zeichen, gesperrte Einfügeversuche]}
  erste       INTEGER NOT NULL,       -- erste Meldung (ms)
  geaendert   INTEGER NOT NULL,       -- letzte Änderung (ms)
  PRIMARY KEY (klasse, nkey)
);
