-- Datenbank für die Live-Übersicht des Spielautomaten (Cloudflare D1, SQLite).
-- Gespeichert werden Decknamen, Fortschritt und im Abschlussprojekt das Projektheft: keine IP-Adressen, kein Programmcode, keine Fehlermeldungen.

CREATE TABLE IF NOT EXISTS klassen (
  code     TEXT PRIMARY KEY,          -- Klassencode ohne Bindestrich, z. B. K7Q2MX
  name     TEXT NOT NULL,             -- Bezeichnung der Lehrkraft, z. B. "10a IMP"
  angelegt INTEGER NOT NULL           -- Zeitpunkt in ms
);

CREATE TABLE IF NOT EXISTS stand (
  klasse      TEXT NOT NULL,          -- Klassencode
  nkey        TEXT NOT NULL,          -- Deckname klein und ohne Sonderzeichen (Schlüssel)
  name        TEXT NOT NULL,          -- Deckname wie eingegeben
  modul       INTEGER NOT NULL,       -- 0 = Modulübersicht, sonst Modul 1–9
  schritt     INTEGER NOT NULL,       -- Schritt im Modul ab 1, Bonus = Anzahl Schritte + 1, 0 in der Übersicht
  aufgabe     TEXT NOT NULL,          -- Name des Schritts, z. B. "Pac läuft"
  erledigt    TEXT NOT NULL,          -- geschaffte Schritte "Modul-Schritt", z. B. "1-1,1-2"
  repariert   TEXT NOT NULL DEFAULT '', -- reparierte Module, z. B. "1,2" (für den Spielstand-Code; migration-1)
  erste       INTEGER NOT NULL,       -- erste Meldung (ms)
  fortschritt INTEGER NOT NULL,       -- letzte Änderung am Fortschritt (ms)
  aktiv       INTEGER NOT NULL,       -- letztes Lebenszeichen (ms)
  PRIMARY KEY (klasse, nkey)
);

CREATE INDEX IF NOT EXISTS stand_aktiv ON stand (aktiv);

-- Abschlussprojekt (Modul 9): Projektheft und Arbeitsprotokoll (migration-2)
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
