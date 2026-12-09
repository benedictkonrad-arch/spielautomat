// =====================================================
//  DER SPIELAUTOMAT - Moduldaten
//  Neue Module: Eintrag ergaenzen und "offen: true" setzen.
//  code: Name der Python-Datei im Ordner "module/"
//  hash: Pruefsumme des Codeworts (siehe hashWort in index.html)
// =====================================================
const MODULE = [
  {
    nr: 1,
    name: "SYSTEMSTART",
    kapitel: "Wiederholung: Spielfenster, Figuren, bewegte Figuren",
    offen: true,
    code: "m1_kaputt.py",
    hash: "18idzrd",
    story: "Ihr drückt den Startknopf. Der Bildschirm flackert, dann: <b>FEHLER IM STARTPROGRAMM</b>. Das Spielfenster ist verdreht, Pac steht wie angewurzelt da und die Geister fehlen ganz. Bevor irgendein Spiel läuft, muss das Startprogramm repariert werden.",
    anleitung: [
      ["makeGameGrid(8, 5, 60, Color.white, False)", "Spielfenster: 8 Kästchen breit, 5 hoch, je 60 Pixel, weißes Gitter, ohne Buttons"],
      ["setBgColor(20, 20, 60)", "Hintergrundfarbe (Rot, Grün, Blau)"],
      ["class Pac(Actor):", "eigene Figuren-Klasse, abgeleitet von <code>Actor</code>"],
      ["Actor.__init__(self, \"sprites/pacman.gif\")", "Bild der Figur festlegen"],
      ["Actor.__init__(self, True, \"sprites/pacman.gif\")", "… die Figur dreht sich zusätzlich in Bewegungsrichtung"],
      ["addActor(Pac(), Location(3, 1), 0)", "Figur in Spalte 3, Zeile 1 setzen, Blick nach rechts (0)"],
      ["def act(self):", "wird in jedem Simulationszyklus aufgerufen"],
      ["self.move()", "ein Kästchen weiter in Blickrichtung"],
      ["self.getX() / self.getY()", "aktuelle Spalte / Zeile – Achtung: Zählung beginnt bei 0! Bei 8 Spalten ist die letzte Spalte also 7."],
      ["self.turn(180)", "umdrehen"],
      ["for x in [1, 4, 6]:", "Schleife über eine Liste von Werten"],
      ["show() und doRun()", "Fenster anzeigen und Simulation starten"]
    ],
    auftrag: [
      "Öffne den Automaten. Lies das <b>Fehlerprotokoll</b> oben im Code: Es sind <b>fünf Fehler</b> versteckt.",
      "Starte das Programm. Lies die Fehlermeldung genau: <b>In welcher Zeile</b> ist der Fehler?",
      "Repariere die Fehler einen nach dem anderen und starte jedes Mal neu.",
      "Ziel: Pac läuft in Zeile 2 endlos hin und her, in Zeile 4 stehen drei Geister.",
      "Das <b>Prüfmodul</b> unten im Code gibt dir Hinweise in der Konsole und verrät das Codewort, wenn alles läuft."
    ],
    bonus: [
      "Pac steht beim Rückweg auf dem Kopf. Sorge mit <code>self.setVertMirror(True)</code> / <code>False</code> dafür, dass er richtig herum läuft.",
      "Mach Pac schneller oder langsamer: <code>setSimulationPeriod(100)</code> (Millisekunden pro Zyklus).",
      "Gib den Geistern eine eigene <code>act()</code>-Methode, damit sie in Zeile 4 hin und her laufen."
    ]
  },
  {
    nr: 2,
    name: "STEUERKREUZ",
    kapitel: "Tastatursteuerung",
    offen: true,
    code: "m2_kaputt.py",
    hash: "1oc5grz",
    story: "Der Automat läuft wieder! Doch als ihr am Joystick zieht, passiert … fast nichts. Pac läuft nur nach rechts, und beim Drücken nach unten fliegt er nach oben. Das Steuerkreuz muss neu verkabelt werden.",
    anleitung: [
      ["def onKeyPressed(e):", "wird bei jedem Tastendruck aufgerufen (Ereignis)"],
      ["keyCode = e.getKeyCode()", "welche Taste wurde gedrückt?"],
      ["37 / 38 / 39 / 40", "Pfeiltaste links / oben / rechts / unten"],
      ["pac.setDirection(0)", "Richtung: 0 = rechts, 90 = unten, 180 = links, 270 = oben"],
      ["pac.move()", "ein Kästchen in Blickrichtung"],
      ["makeGameGrid(10, 8, 60, Color.white, False, keyPressed = onKeyPressed)", "Spielfenster hört auf die Tastatur: Funktion beim Parameter <code>keyPressed</code> anmelden"],
      ["if … elif … elif …", "mehrere Fälle nacheinander prüfen"]
    ],
    auftrag: [
      "Öffne den Automaten und starte. Klicke ins Spielfenster und drücke die Pfeiltasten. Was passiert?",
      "Melde die Tastatur-Funktion beim Spielfenster an.",
      "Korrigiere die Richtung nach unten und ergänze <b>links</b> und <b>oben</b>.",
      "Steuere Pac zum <b>Chip</b> unten rechts und danach zum <b>Ausgang</b> oben links.",
      "Wichtig: Vor dem Steuern immer einmal <b>ins Spielfenster klicken</b>."
    ],
    bonus: [
      "Pac soll auch mit <b>W A S D</b> steuerbar sein (W = 87, A = 65, S = 83, D = 68).",
      "Pac darf nicht aus dem Spielfenster laufen: <code>if isInGrid(pac.getNextMoveLocation()):</code> vor <code>pac.move()</code>.",
      "Zähle die Schritte und zeige sie im Titel an: <code>setTitle(\"Schritte: \" + str(schritte))</code>."
    ]
  },
  {
    nr: 3,
    name: "MAMPFMODUS",
    kapitel: "Kollision im Gitter",
    offen: true,
    code: "m3_kaputt.py",
    hash: "nknhuo",
    story: "Pac lässt sich steuern, aber er ist hungrig. Acht Erdbeeren liegen herum, doch Pac läuft einfach darüber. Und wenn er doch mal etwas frisst, verschwindet er selbst. Die Kollisions-Erkennung ist beschädigt.",
    anleitung: [
      ["getOneActorAt(self.getLocation(), Erdbeere)", "liefert eine Figur der Klasse <code>Erdbeere</code> im selben Kästchen – oder <code>None</code>"],
      ["if beere != None:", "nur wenn wirklich eine Erdbeere da ist …"],
      ["beere.removeSelf()", "… diese Figur aus dem Spiel löschen"],
      ["self.fressen()", "eigene Methode aufrufen (z. B. in <code>act</code>)"],
      ["global punkte", "eine Variable außerhalb der Methode verändern"],
      ["addStatusBar(30)", "Statusleiste (30 Pixel hoch) unter dem Spielfenster"],
      ["setStatusText(\"Punkte: \" + str(punkte))", "Text in der Statusleiste anzeigen"]
    ],
    auftrag: [
      "Öffne den Automaten und spiele. Was passiert, wenn Pac auf eine Erdbeere läuft?",
      "Finde die <b>drei Fehler</b> in der Klasse <code>Pac</code>.",
      "Zähle die gefressenen Erdbeeren und zeige den Punktestand in einer <b>Statusleiste</b> an.",
      "Friss alle acht Erdbeeren – dann verrät das Prüfmodul das Codewort."
    ],
    bonus: [
      "<b>Game Over:</b> Läuft Pac auf einen Geist, erscheint <code>TextActor(\"GAME OVER\")</code> und das Spiel stoppt mit <code>doPause()</code>.",
      "Lass die Geister zufällig herumlaufen (eigene <code>act()</code>-Methode, <code>from random import *</code>, <code>randint</code>).",
      "Wenn alle Erdbeeren weg sind, erscheint ein Gewinn-Text."
    ]
  },
  { nr: 4, name: "TRICKFILM",     kapitel: "Figuren animieren",            offen: false },
  { nr: 5, name: "MAUSKLICK",     kapitel: "Maus-Events",                  offen: false },
  { nr: 6, name: "GREIFARM",      kapitel: "Maus-Events mit MouseTouchListener", offen: false },
  { nr: 7, name: "BEDIENFELD",    kapitel: "GUI-Elemente: Buttons und Texte", offen: false },
  { nr: 8, name: "PRÄZISION",     kapitel: "Pixelkollision",               offen: false },
  { nr: 9, name: "DEIN SPIEL",    kapitel: "Projekt: Dein eigenes Spiel für den Automaten", offen: false }
];
