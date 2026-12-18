-- Migration 1: reparierte Module speichern (für den Spielstand-Code auf der Lehrerseite).
-- Einmalig auf der bestehenden Datenbank ausführen, VOR dem Deploy des neuen worker.js:
--   wrangler d1 execute spielautomat --remote --file migration-1-repariert.sql
ALTER TABLE stand ADD COLUMN repariert TEXT NOT NULL DEFAULT '';
