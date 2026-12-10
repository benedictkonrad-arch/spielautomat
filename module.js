// =====================================================
//  DER SPIELAUTOMAT - Moduldaten
//  Jedes Modul besteht aus Schritten. Jeder Schritt hat:
//   titel, neu (Erklaerung + Beispiel), aufgabe (Liste), tipps (Liste),
//   datei (Startprogramm im Ordner module/), hash (Pruefsumme des Schrittcodes)
//  Neue Module freischalten: "offen: true" setzen und Schritte ergaenzen.
// =====================================================
const MODULE = [
  {
    nr: 1, name: "SYSTEMSTART", offen: true, hash: "18idzrd",
    kapitel: "Wiederholung: Spielfenster, Figuren, bewegte Figuren",
    story: "Ihr drückt den Startknopf. Der Bildschirm bleibt schwarz: <b>FEHLER IM STARTPROGRAMM</b>. Baut das Startprogramm Schritt für Schritt neu auf – vom leeren Fenster bis zum laufenden Pac.",
    schritte: [
      {
        titel: "Spielfenster",
        datei: "m1_s1.py", hash: "1prhnk2",
        neu: `<p>Jedes Spiel braucht ein <b>Spielfenster</b>. Es besteht aus Kästchen. Du erzeugst es mit <code>makeGameGrid</code>:</p>
<pre>makeGameGrid(8, 5, 40, Color.white, False)
#            │  │   │       │          └ False = ohne Buttons unten
#            │  │   │       └ Farbe des Gitters
#            │  │   └ Größe eines Kästchens in Pixeln
#            │  └ Anzahl Kästchen nach unten (Höhe)
#            └ Anzahl Kästchen nach rechts (Breite)
setBgColor(255, 200, 0)    # Hintergrundfarbe (Rot, Grün, Blau)
setTitle("Mein Spiel")     # Text oben im Fenster</pre>
<p>Ganz unten im Programm stehen immer <code>show()</code> (Fenster zeigen) und <code>doRun()</code> (Spiel starten).</p>`,
        aufgabe: [
          "Schreibe unter <b>&gt;&gt;&gt; HIER</b> die Zeile mit <code>makeGameGrid</code>: <b>10</b> Kästchen breit, <b>6</b> Kästchen hoch, <b>60</b> Pixel pro Kästchen, weißes Gitter, ohne Buttons.",
          "Setze die Hintergrundfarbe auf dunkelblau: <code>20, 20, 60</code>.",
          "Setze den Titel <code>\"Spielautomat\"</code>.",
          "Starte mit ▶. Das Prüfmodul meldet sich in der Konsole unten rechts."
        ],
        tipps: [
          "Schau dir das Beispiel oben genau an. Du musst nur die Zahlen ändern.",
          "Die Zeile beginnt so: <code>makeGameGrid(10, 6, ...</code>"
        ]
      },
      {
        titel: "Pac erscheint",
        datei: "m1_s2.py", hash: "1711t7p",
        neu: `<p>Figuren heißen in Python <b>Actor</b>. Für jede Art von Figur schreibst du eine <b>Klasse</b>. Darin legst du das Bild fest:</p>
<pre>class Rakete(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/spaceship.gif")</pre>
<p>Soll sich die Figur in Laufrichtung drehen, schreibst du zusätzlich <code>True</code>:</p>
<pre>        Actor.__init__(self, True, "sprites/spaceship.gif")</pre>
<p>Mit <code>addActor</code> setzt du eine Figur ins Fenster:</p>
<pre>addActor(Rakete(), Location(3, 1), 90)
#                   Spalte┘  └Zeile  └ Blickrichtung</pre>
<p>Richtungen: <b>0</b> = rechts, <b>90</b> = unten, <b>180</b> = links, <b>270</b> = oben. Spalten und Zeilen zählen ab <b>0</b>.</p>`,
        aufgabe: [
          "In der Klasse <code>Pac</code> fehlt das Bild. Ersetze <code>pass</code> durch die Zeile mit <code>Actor.__init__</code>. Bild: <code>\"sprites/pacman.gif\"</code>, Pac soll sich mitdrehen.",
          "Setze Pac mit <code>addActor</code> in <b>Spalte 0, Zeile 2</b>. Blickrichtung: nach rechts.",
          "Starte das Programm."
        ],
        tipps: [
          "Achte auf die Einrückung: Die Zeile mit <code>Actor.__init__</code> steht genau dort, wo jetzt <code>pass</code> steht.",
          "<code>addActor(Pac(), Location(0, 2), 0)</code>"
        ]
      },
      {
        titel: "Geisterstunde",
        datei: "m1_s3.py", hash: "1k4e25o",
        neu: `<p>Mehrere gleiche Figuren setzt du am besten mit einer <b>for-Schleife</b>. Die Variable <code>x</code> nimmt nacheinander jeden Wert der Liste an:</p>
<pre>for x in [1, 3, 7]:
    addActor(Rakete(), Location(x, 0))</pre>
<p>Das setzt drei Raketen in Zeile 0: in Spalte 1, 3 und 7. Die Klasse <code>Geist</code> ist schon fertig.</p>`,
        aufgabe: [
          "Setze mit <b>einer</b> for-Schleife drei Geister in <b>Zeile 4</b>, und zwar in die <b>Spalten 2, 5 und 8</b>.",
          "Starte das Programm."
        ],
        tipps: [
          "Vergiss den Doppelpunkt nach der for-Zeile nicht. Die addActor-Zeile wird eingerückt.",
          "<code>for x in [2, 5, 8]:</code> und darunter eingerückt <code>addActor(Geist(), Location(x, 4))</code>"
        ]
      },
      {
        titel: "Pac läuft",
        datei: "m1_s4.py", hash: "y8q5xz",
        neu: `<p>Eine Figur bewegt sich, wenn ihre Klasse eine Methode <code>act</code> hat. <code>act</code> wird vom Spiel <b>in jedem Takt automatisch</b> aufgerufen (etwa 5-mal pro Sekunde).</p>
<pre>class Rakete(Actor):
    ...
    def act(self):
        self.move()      # ein Kästchen weiter in Blickrichtung</pre>`,
        aufgabe: [
          "In der Klasse <code>Pac</code> gibt es schon <code>def act(self):</code>. Ersetze <code>pass</code> so, dass Pac in jedem Takt ein Kästchen weitergeht.",
          "Starte das Programm. Pac läuft jetzt aus dem Fenster – das reparierst du im nächsten Schritt."
        ],
        tipps: [
          "Innerhalb der Klasse spricht sich die Figur selbst mit <code>self</code> an.",
          "<code>self.move()</code>"
        ]
      },
      {
        titel: "Umkehren",
        datei: "m1_s5.py", hash: "18idzrd",
        neu: `<p>Mit <code>self.getX()</code> fragst du ab, in welcher <b>Spalte</b> die Figur steht (<code>self.getY()</code> liefert die Zeile). Mit einer <b>if-Abfrage</b> reagierst du darauf:</p>
<pre>    def act(self):
        self.move()
        if self.getY() == 4:     # unten angekommen?
            self.turn(180)       # umdrehen</pre>
<p>Achtung: Bei 10 Spalten hat die <b>letzte Spalte die Nummer 9</b>, weil ab 0 gezählt wird.</p>`,
        aufgabe: [
          "Ergänze in <code>act</code>: Wenn Pac in <b>Spalte 9</b> steht, dreht er um.",
          "Ergänze: Wenn Pac in <b>Spalte 0</b> steht, dreht er ebenfalls um.",
          "Starte. Pac soll endlos hin und her laufen. Dann erscheint das <b>Codewort</b> für Modul 1."
        ],
        tipps: [
          "Zwei if-Abfragen untereinander, beide genauso eingerückt wie <code>self.move()</code>.",
          "<code>if self.getX() == 9:</code> und darunter eingerückt <code>self.turn(180)</code> – das Gleiche noch einmal mit 0."
        ]
      }
    ],
    bonus: [
      "Pac steht auf dem Rückweg auf dem Kopf. Schreibe beim Umdrehen zusätzlich <code>self.setVertMirror(True)</code> bzw. <code>False</code>.",
      "Mach das Spiel schneller: <code>setSimulationPeriod(100)</code> nach <code>makeGameGrid</code> (Millisekunden pro Takt).",
      "Gib den Geistern eine eigene <code>act</code>-Methode, damit sie in Zeile 4 hin und her laufen."
    ]
  },
  {
    nr: 2, name: "STEUERKREUZ", offen: true, hash: "1oc5grz",
    kapitel: "Tastatursteuerung",
    story: "Der Automat läuft wieder – aber das Steuerkreuz ist tot. Pac lässt sich nicht bewegen. Ihr lernt Schritt für Schritt, wie ein Programm auf Tasten reagiert.",
    schritte: [
      {
        titel: "Tasten belauschen",
        datei: "m2_s1.py", hash: "3s8y0r",
        neu: `<p>Wenn du eine Taste drückst, entsteht ein <b>Ereignis</b> (englisch: Event). Damit dein Spiel darauf reagiert, brauchst du zwei Dinge:</p>
<p><b>1. Eine Funktion</b>, die bei jedem Tastendruck aufgerufen wird. Mit <code>e.getKeyCode()</code> erfährst du, <b>welche</b> Taste gedrückt wurde. Jede Taste hat eine Nummer, den <b>Tastencode</b>.</p>
<pre>def onKeyPressed(e):
    print(e.getKeyCode())     # Tastencode in der Konsole ausgeben</pre>
<p><b>2. Die Anmeldung</b> beim Spielfenster – sonst weiß das Fenster nichts von deiner Funktion:</p>
<pre>makeGameGrid(10, 8, 60, Color.white, False, keyPressed = onKeyPressed)</pre>`,
        aufgabe: [
          "Ersetze in <code>onKeyPressed</code> das <code>pass</code> durch eine Zeile, die den Tastencode mit <code>print</code> ausgibt.",
          "Melde die Funktion in der Zeile mit <code>makeGameGrid</code> an.",
          "Starte, <b>klicke ins Spielfenster</b> und drücke nacheinander ← ↑ → ↓. Lies die Codes in der Konsole ab.",
          "Trage die vier Codes unten bei <code>LINKS</code>, <code>OBEN</code>, <code>RECHTS</code>, <code>UNTEN</code> ein und starte neu."
        ],
        tipps: [
          "Es passiert nichts beim Tastendruck? Dann hast du vergessen, ins Spielfenster zu klicken – oder die Anmeldung mit <code>keyPressed = onKeyPressed</code> fehlt.",
          "Die vier Codes liegen direkt nebeneinander und beginnen mit 37."
        ]
      },
      {
        titel: "Ein Schritt nach rechts",
        datei: "m2_s2.py", hash: "clkewy",
        neu: `<p>Jetzt soll Pac auf eine bestimmte Taste reagieren. Dafür vergleichst du den Tastencode mit <code>if</code>:</p>
<pre>def onKeyPressed(e):
    keyCode = e.getKeyCode()
    if keyCode == OBEN:       # == bedeutet "ist gleich?"
        rakete.move()</pre>
<p>Die Tastencodes stehen jetzt oben im Programm in den Variablen <code>LINKS</code>, <code>OBEN</code>, <code>RECHTS</code>, <code>UNTEN</code>.</p>
<p><b>Achtung, Groß/klein:</b> <code>Pac</code> (groß) ist die <b>Klasse</b> – der Bauplan. Die Figur im Spiel heißt <code>pac</code> (klein), siehe Zeile <code>pac = Pac()</code>. Bewegen kann sich nur die Figur: <code>pac.move()</code>.</p>`,
        aufgabe: [
          "Ersetze in <code>onKeyPressed</code> das <code>pass</code>: Wenn <code>keyCode</code> gleich <code>RECHTS</code> ist, soll Pac einen Schritt gehen.",
          "Starte, klicke ins Fenster und lass Pac mit → bis <b>Spalte 7</b> laufen."
        ],
        tipps: [
          "Zwei Zeilen: eine if-Zeile mit Doppelpunkt und darunter eingerückt der Schritt.",
          "<code>if keyCode == RECHTS:</code> und darunter <code>pac.move()</code> – mit <b>kleinem p</b>! <code>Pac</code> (groß) ist der Bauplan (Klasse), <code>pac</code> (klein) ist die Figur im Spiel."
        ]
      },
      {
        titel: "Alle Richtungen",
        datei: "m2_s3.py", hash: "hano97",
        neu: `<p>Damit Pac in alle Richtungen laufen kann, drehst du ihn zuerst mit <code>setDirection</code> und lässt ihn <b>danach</b> einen Schritt gehen.</p>
<p>Mehrere Fälle prüfst du mit <code>if … elif … elif …</code> (elif = „sonst, wenn“):</p>
<pre>    if keyCode == RECHTS:
        pac.setDirection(0)
    elif keyCode == UNTEN:
        pac.setDirection(90)
    ...
    pac.move()      # steht NICHT eingerückt unter einem elif</pre>
<p>Richtungen: <b>0</b> = rechts, <b>90</b> = unten, <b>180</b> = links, <b>270</b> = oben.</p>`,
        aufgabe: [
          "Rechts ist schon fertig. Ergänze darunter mit <code>elif</code> die Fälle <b>LINKS</b> (180), <b>OBEN</b> (270) und <b>UNTEN</b> (90).",
          "Starte und steuere Pac in <b>alle vier Richtungen</b>."
        ],
        tipps: [
          "Jeder elif-Fall besteht aus zwei Zeilen – genau wie der Fall für RECHTS.",
          "<code>elif keyCode == LINKS:</code> und darunter <code>pac.setDirection(180)</code>"
        ]
      },
      {
        titel: "Randschutz",
        datei: "m2_s4.py", hash: "13mow2l",
        neu: `<p>Probier es aus: Pac kann aus dem Fenster laufen! Das verhinderst du, indem du <b>vor</b> dem Schritt prüfst, ob das nächste Kästchen noch im Fenster liegt:</p>
<pre>    if isInGrid(rakete.getNextMoveLocation()):
        rakete.move()</pre>
<p><code>getNextMoveLocation()</code> liefert das Kästchen, in das die Figur als Nächstes gehen würde. <code>isInGrid(...)</code> prüft, ob es im Fenster liegt.</p>`,
        aufgabe: [
          "Ersetze die letzte Zeile <code>pac.move()</code> durch die Prüfung mit <code>isInGrid</code> – Pac geht nur, wenn das nächste Kästchen im Fenster liegt.",
          "Starte, laufe gegen eine Wand und drücke weiter in diese Richtung. Pac muss stehen bleiben."
        ],
        tipps: [
          "Aus einer Zeile werden zwei: zuerst die if-Zeile, dann eingerückt <code>pac.move()</code>.",
          "<code>if isInGrid(pac.getNextMoveLocation()):</code>"
        ]
      },
      {
        titel: "Mission Chip",
        datei: "m2_s5.py", hash: "1oc5grz",
        neu: `<p>Die Steuerung funktioniert! Jetzt kommt die Mission. Die Klassen <code>Chip</code> und <code>Ausgang</code> sind schon fertig – du musst die Figuren nur noch ins Fenster setzen.</p>
<p>Unten rechts ist bei 10 × 8 Kästchen das Kästchen <code>(9, 7)</code>, oben links ist <code>(0, 0)</code>.</p>`,
        aufgabe: [
          "Setze den <b>Chip</b> unten rechts und den <b>Ausgang</b> oben links ins Fenster.",
          "Starte und steuere Pac: erst zum Chip, dann zum Ausgang. Dann erscheint das <b>Codewort</b> für Modul 2."
        ],
        tipps: [
          "Genauso wie Pac: <code>addActor(Chip(), Location(..., ...))</code>",
          "<code>addActor(Chip(), Location(9, 7))</code> und <code>addActor(Ausgang(), Location(0, 0))</code>"
        ]
      }
    ],
    bonus: [
      "Pac soll auch mit <b>W A S D</b> steuerbar sein. Finde die Tastencodes mit <code>print</code> heraus und erweitere die if-Abfragen mit <code>or</code>.",
      "Zähle die Schritte und zeige sie im Titel an: <code>setTitle(\"Schritte: \" + str(schritte))</code> (Tipp: <code>global schritte</code>).",
      "Lege ein paar Mauern (z. B. <code>sprites/box.gif</code>) ins Fenster, durch die Pac nicht hindurch darf."
    ]
  },
  {
    nr: 3, name: "MAMPFMODUS", offen: true, hash: "nknhuo",
    kapitel: "Kollision im Gitter",
    story: "Pac ist steuerbar – aber hungrig. Ihr bringt dem Automaten bei, zu erkennen, wann zwei Figuren im selben Kästchen stehen. So entsteht ein echtes kleines Spiel.",
    schritte: [
      {
        titel: "Erdbeeren säen",
        datei: "m3_s1.py", hash: "j8tb8x",
        neu: `<p>Figuren an <b>zufällige</b> Stellen setzen geht mit <code>getRandomEmptyLocation()</code>. Es liefert ein zufälliges Kästchen, in dem noch keine Figur steht.</p>
<p>Mit <code>range(5)</code> läuft eine for-Schleife genau 5-mal:</p>
<pre>for i in range(5):
    addActor(Rakete(), getRandomEmptyLocation())</pre>`,
        aufgabe: [
          "Lege mit einer for-Schleife <b>10 Erdbeeren</b> in zufällige leere Kästchen. Die Klasse <code>Erdbeere</code> ist schon fertig.",
          "Starte mehrmals. Die Erdbeeren liegen jedes Mal woanders."
        ],
        tipps: [
          "Ändere im Beispiel die Zahl und den Klassennamen.",
          "<code>for i in range(10):</code> und darunter eingerückt <code>addActor(Erdbeere(), getRandomEmptyLocation())</code>"
        ]
      },
      {
        titel: "Mampf!",
        datei: "m3_s2.py", hash: "1mdi9zr",
        neu: `<p>Eine <b>Kollision</b> heißt hier: Zwei Figuren stehen im selben Kästchen. Das prüfst du mit <code>getOneActorAt</code>:</p>
<pre>stein = getOneActorAt(rakete.getLocation(), Stein)</pre>
<p>Das bedeutet: „Gib mir eine Figur der Klasse <code>Stein</code>, die im Kästchen der Rakete steht.“</p>
<ul><li>Steht dort ein Stein, ist <code>stein</code> genau diese Figur.</li>
<li>Steht dort keiner, ist <code>stein</code> gleich <code>None</code> (= nichts).</li></ul>
<pre>if stein != None:          # != bedeutet "ungleich"
    stein.removeSelf()     # diese Figur löschen</pre>`,
        aufgabe: [
          "Ergänze am Ende von <code>onKeyPressed</code> (eingerückt!): Hole die Erdbeere im Kästchen von Pac mit <code>getOneActorAt</code>.",
          "Wenn dort eine Erdbeere liegt (<code>!= None</code>), lösche sie mit <code>removeSelf()</code>.",
          "Starte und friss mindestens 3 Erdbeeren."
        ],
        tipps: [
          "Drei Zeilen: <code>beere = getOneActorAt(pac.getLocation(), Erdbeere)</code>, dann die if-Abfrage, dann eingerückt das Löschen.",
          "Pac verschwindet? Dann löschst du die falsche Figur: Es muss <code>beere.removeSelf()</code> heißen, nicht <code>pac.removeSelf()</code>."
        ]
      },
      {
        titel: "Punkte zählen",
        datei: "m3_s3.py", hash: "1t5v3m6",
        neu: `<p>Für den Punktestand gibt es oben die Variable <code>punkte = 0</code>. Weil sie <b>außerhalb</b> der Funktion steht, musst du der Funktion mit <code>global</code> sagen, dass sie diese Variable verändern darf:</p>
<pre>def onKeyPressed(e):
    global punkte
    ...
        punkte = punkte + 1</pre>
<p>Anzeigen kannst du Text in einer <b>Statusleiste</b> unter dem Spielfenster:</p>
<pre>addStatusBar(30)                         # einmal nach makeGameGrid
setStatusText("Punkte: " + str(punkte))  # str() macht aus der Zahl einen Text</pre>`,
        aufgabe: [
          "Schreibe als erste Zeile in <code>onKeyPressed</code>: <code>global punkte</code>.",
          "Wenn eine Erdbeere gefressen wird: <code>punkte</code> um 1 erhöhen und mit <code>setStatusText</code> anzeigen.",
          "Schalte unter <code>makeGameGrid</code> die Statusleiste ein und zeige am Anfang <code>\"Punkte: 0\"</code> an.",
          "Starte und friss mindestens 2 Erdbeeren."
        ],
        tipps: [
          "Fehlermeldung <i>UnboundLocalError</i>? Dann fehlt <code>global punkte</code>.",
          "Im if-Block nach <code>beere.removeSelf()</code>: <code>punkte = punkte + 1</code> und <code>setStatusText(\"Punkte: \" + str(punkte))</code>"
        ]
      },
      {
        titel: "Game Over",
        datei: "m3_s4.py", hash: "fiuidq",
        neu: `<p>Jetzt wird es gefährlich: <b>Geister</b>! Die Kollision mit einem Geist prüfst du genauso wie bei den Erdbeeren – nur mit der Klasse <code>Geist</code>.</p>
<p>Einen Text zeigst du mit einem <code>TextActor</code> an. Das Spiel hält mit <code>doPause()</code> an:</p>
<pre>addActor(TextActor("GEWONNEN"), Location(3, 3))
doPause()</pre>`,
        aufgabe: [
          "Lege unten mit einer for-Schleife <b>3 Geister</b> in zufällige leere Kästchen.",
          "Ergänze am Ende von <code>onKeyPressed</code>: Steht Pac auf einem Geist, erscheint <code>\"GAME OVER\"</code> und das Spiel hält an (<code>doPause()</code>).",
          "Teste: Laufe <b>absichtlich</b> in einen Geist."
        ],
        tipps: [
          "Schau dir an, wie du in Schritt 2 die Erdbeere gefunden hast. Hier ist es fast gleich: <code>geist = getOneActorAt(pac.getLocation(), Geist)</code>",
          "Im if-Block: <code>addActor(TextActor(\"GAME OVER\"), Location(3, 3))</code> und <code>doPause()</code>"
        ]
      },
      {
        titel: "Mission Mampf",
        datei: "m3_s5.py", hash: "nknhuo",
        neu: `<p>Fast fertig! Ein Fehler ist noch drin: Nach GAME OVER lässt sich Pac immer noch steuern. Deshalb merkt sich das Spiel in einer Variablen, ob es vorbei ist. Sie kann nur zwei Werte haben: <code>True</code> (wahr) oder <code>False</code> (falsch).</p>
<pre>spielVorbei = False       # am Anfang: Spiel läuft

# bei GAME OVER:
spielVorbei = True</pre>
<p>Mit <code>return</code> verlässt du eine Funktion sofort – der Rest wird dann nicht mehr ausgeführt:</p>
<pre>def onKeyPressed(e):
    global punkte, spielVorbei
    if spielVorbei:
        return           # nichts mehr tun</pre>`,
        aufgabe: [
          "Unten im GAME-OVER-Block: Setze <code>spielVorbei</code> auf <code>True</code>.",
          "Am Anfang von <code>onKeyPressed</code> (nach der global-Zeile): Wenn <code>spielVorbei</code> wahr ist, soll die Funktion sofort enden.",
          "Teste: Nach GAME OVER darf sich Pac nicht mehr bewegen.",
          "Mission: Friss <b>alle 10 Erdbeeren</b>, ohne einen Geist zu berühren. Dann erscheint das <b>Codewort</b> für Modul 3."
        ],
        tipps: [
          "Bei <code>if spielVorbei:</code> brauchst du kein <code>== True</code> – die Variable ist ja schon wahr oder falsch.",
          "Die Geister liegen bei jedem Start woanders. Erwischt? Einfach neu starten mit ▶."
        ]
      }
    ],
    bonus: [
      "<b>Gewonnen:</b> Wenn alle Erdbeeren gefressen sind, erscheint <code>TextActor(\"GEWONNEN\")</code>. (Tipp: <code>punkte == 10</code>)",
      "Lass die Geister herumlaufen: eigene <code>act</code>-Methode, die mit <code>from random import *</code> und <code>randint</code> eine zufällige Richtung wählt.",
      "Füge Superbeeren hinzu, die 5 Punkte bringen."
    ]
  },
  { nr: 4, name: "TRICKFILM",  kapitel: "Figuren animieren", offen: false },
  { nr: 5, name: "MAUSKLICK",  kapitel: "Maus-Events", offen: false },
  { nr: 6, name: "GREIFARM",   kapitel: "Maus-Events mit MouseTouchListener", offen: false },
  { nr: 7, name: "BEDIENFELD", kapitel: "GUI-Elemente: Buttons und Texte", offen: false },
  { nr: 8, name: "PRÄZISION",  kapitel: "Pixelkollision", offen: false },
  { nr: 9, name: "DEIN SPIEL", kapitel: "Projekt: Dein eigenes Spiel für den Automaten", offen: false }
];
