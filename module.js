// =====================================================
//  DER SPIELAUTOMAT - Moduldaten
//  Jedes Modul besteht aus Schritten. Jeder Schritt hat:
//   titel, neu (Erklaerung + Beispiel), aufgabe (Liste), tipps (Liste),
//   datei (Startprogramm im Ordner module/), hash (Pruefsumme des Schrittcodes),
//   art: "fehler" = Fehlersuche-Schritt (Schritte 8-10)
//  Neue Module freischalten: "offen: true" setzen und Schritte ergaenzen.
// =====================================================
const MODULE = [
  {
    nr: 1, name: "SYSTEMSTART", offen: true, hash: "18idzrd",
    kapitel: "Wiederholung: Spielfenster, Figuren, bewegte Figuren",
    story: "Ihr drückt den Startknopf. Der Bildschirm bleibt schwarz: <b>FEHLER IM STARTPROGRAMM</b>. Baut das Startprogramm Schritt für Schritt neu auf – vom leeren Fenster bis zum laufenden Pac. Am Ende spürt ihr als Fehlerdetektive versteckte Fehler auf.",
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
        titel: "Erdbeerreihe",
        datei: "m1_s4.py", hash: "1glyolh",
        neu: `<p>Für eine lange Reihe ist eine Liste wie <code>[0, 1, 2, 3, ...]</code> mühsam. <code>range</code> erzeugt die Zahlen für dich:</p>
<pre>for y in range(4):                 # y = 0, 1, 2, 3
    addActor(Stein(), Location(7, y))</pre>
<p><code>range(4)</code> beginnt bei <b>0</b> und hört <b>vor</b> der 4 auf. Das Beispiel setzt also 4 Steine untereinander in Spalte 7.</p>`,
        aufgabe: [
          "Lege mit <code>for</code> und <code>range</code> in <b>jede Spalte</b> von <b>Zeile 0</b> eine Erdbeere – von Spalte 0 bis Spalte 9.",
          "Starte. Oben liegt eine lückenlose Reihe aus 10 Erdbeeren."
        ],
        tipps: [
          "Es gibt 10 Spalten (0 bis 9). Welche Zahl gehört also in <code>range(...)</code>?",
          "<code>for x in range(10):</code> und darunter eingerückt <code>addActor(Erdbeere(), Location(x, 0))</code>"
        ]
      },
      {
        titel: "Pac läuft",
        datei: "m1_s5.py", hash: "y8q5xz",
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
        datei: "m1_s6.py", hash: "12dbjbp",
        neu: `<p>Mit <code>self.getX()</code> fragst du ab, in welcher <b>Spalte</b> die Figur steht (<code>self.getY()</code> liefert die Zeile). Mit einer <b>if-Abfrage</b> reagierst du darauf:</p>
<pre>    def act(self):
        self.move()
        if self.getY() == 4:     # unten angekommen?
            self.turn(180)       # umdrehen</pre>
<p>Achtung: Bei 10 Spalten hat die <b>letzte Spalte die Nummer 9</b>, weil ab 0 gezählt wird.</p>`,
        aufgabe: [
          "Ergänze in <code>act</code>: Wenn Pac in <b>Spalte 9</b> steht, dreht er um.",
          "Ergänze: Wenn Pac in <b>Spalte 0</b> steht, dreht er ebenfalls um.",
          "Starte. Pac soll endlos hin und her laufen."
        ],
        tipps: [
          "Zwei if-Abfragen untereinander, beide genauso eingerückt wie <code>self.move()</code>.",
          "<code>if self.getX() == 9:</code> und darunter eingerückt <code>self.turn(180)</code> – das Gleiche noch einmal mit 0."
        ]
      },
      {
        titel: "Geistertanz",
        datei: "m1_s7.py", hash: "smcb64",
        neu: `<p>Auch die Geister bekommen jetzt eine <code>act</code>-Methode. Statt zwei if-Abfragen kannst du beide Bedingungen mit <code>or</code> (oder) verbinden:</p>
<pre>        if self.getY() == 0 or self.getY() == 5:
            self.turn(180)</pre>
<p>Die if-Abfrage ist wahr, wenn <b>mindestens eine</b> der beiden Bedingungen stimmt.</p>`,
        aufgabe: [
          "Ersetze in <code>act</code> der Geister das <code>pass</code>: Die Geister gehen in jedem Takt weiter.",
          "Sie drehen um, wenn sie in Spalte 9 <b>oder</b> in Spalte 0 stehen. Benutze <b>eine</b> if-Abfrage mit <code>or</code>.",
          "Starte. Alle drei Geister tanzen in Zeile 4 hin und her."
        ],
        tipps: [
          "Vergleiche mit der act-Methode von Pac. Hier sind es drei Zeilen.",
          "<code>self.move()</code>, dann <code>if self.getX() == 9 or self.getX() == 0:</code> und eingerückt <code>self.turn(180)</code>"
        ]
      },
      {
        titel: "Fehlersuche: Startbild",
        datei: "m1_s8.py", hash: "idnhk1", art: "fehler",
        neu: `<p><b>Jetzt bist du Fehlerdetektiv!</b> Im gelben Feld steckt ein fertiges Programmstück – aber mit <b>3 Fehlern</b>. Programmierer nennen das <b>Debugging</b> (Käfer jagen).</p>
<p>So gehst du vor:</p>
<ul><li>Starte das Programm und lies die Meldung im <b>Fehler-Doktor</b>. Die Zeile wird rot markiert.</li>
<li>Repariere den Fehler und starte erneut – bis keine Fehlermeldung mehr kommt.</li>
<li>Manche Fehler melden sich nicht: Das Programm läuft, macht aber das Falsche. Vergleiche dann mit dem Handbuch und den Hinweisen des Prüfmoduls.</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b> im gelben Feld.",
          "Am Ende soll alles wie in Schritt 7 laufen: Pac läuft in Zeile 2 hin und her."
        ],
        tipps: [
          "Ein Fehler ist eine fehlende Klammer, einer ein falsch geschriebener Befehl (Groß/Klein!).",
          "Der dritte Fehler meldet sich nicht: Wo soll Pac starten – Spalte 0, Zeile 2? Schau genau auf <code>Location(...)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Schleifen",
        datei: "m1_s9.py", hash: "16zkuwb", art: "fehler",
        neu: `<p>Schleifen haben ihre ganz eigenen Fehler. Prüfe bei jeder for-Schleife:</p>
<ul><li>Steht am Ende der for-Zeile ein <b>Doppelpunkt</b>?</li>
<li>Ist alles, was wiederholt werden soll, <b>eingerückt</b>?</li>
<li>Läuft die Schleife <b>genauso oft</b> wie nötig? <code>range(5)</code> liefert 0, 1, 2, 3, 4 – also 5 Zahlen.</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b> im gelben Feld.",
          "Am Ende: 3 Geister tanzen in Zeile 4, oben liegt eine vollständige Reihe aus 10 Erdbeeren."
        ],
        tipps: [
          "Zwei Fehler meldet Python selbst. Lies den Fehler-Doktor genau.",
          "Zähle die Erdbeeren oben! Fehlt eine, stimmt die Zahl in <code>range(...)</code> nicht."
        ]
      },
      {
        titel: "Fehlersuche: Laufweg",
        datei: "m1_s10.py", hash: "18idzrd", art: "fehler",
        neu: `<p>Der letzte Fall: Pac bewegt sich falsch. Typische Fehler bei Bewegungen:</p>
<ul><li><code>=</code> heißt „wird zu“ (Zuweisung), <code>==</code> heißt „ist gleich?“ (Vergleich).</li>
<li>Ein Befehl braucht immer Klammern: <code>self.move()</code> – ohne <code>()</code> passiert gar nichts.</li>
<li>Umdrehen heißt <code>turn(180)</code>. Mit <code>turn(90)</code> biegt die Figur nur ab.</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b> im gelben Feld.",
          "Pac soll wieder in Zeile 2 hin und her laufen. Dann erscheint das <b>Codewort</b> für Modul 1."
        ],
        tipps: [
          "Nur ein Fehler wird von Python gemeldet. Die anderen zwei siehst du, wenn du Pac beobachtest.",
          "Pac steht still? Dann fehlt etwas an <code>self.move</code>. Pac läuft nach unten weg? Dann stimmt eine Zahl bei <code>turn</code> nicht."
        ]
      }
    ],
    bonus: [
      "Pac steht auf dem Rückweg auf dem Kopf. Schreibe beim Umdrehen zusätzlich <code>self.setVertMirror(True)</code> bzw. <code>False</code>.",
      "Mach das Spiel schneller: <code>setSimulationPeriod(100)</code> nach <code>makeGameGrid</code> (Millisekunden pro Takt).",
      "Lege mit <b>zwei</b> for-Schleifen ineinander ein ganzes Feld voller Erdbeeren (alle Kästchen der Zeilen 0 und 1)."
    ]
  },
  {
    nr: 2, name: "STEUERKREUZ", offen: true, hash: "1oc5grz",
    kapitel: "Tastatursteuerung",
    story: "Der Automat läuft wieder – aber das Steuerkreuz ist tot. Pac lässt sich nicht bewegen. Ihr lernt Schritt für Schritt, wie ein Programm auf Tasten reagiert – und wie man Fehler in der Steuerung findet.",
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
        titel: "Spurenleger",
        datei: "m2_s5.py", hash: "1pq5tjk",
        neu: `<p>Pac soll mit der <b>Leertaste</b> (Tastencode <b>32</b>) eine Spur hinterlassen. Eine neue Figur kommt genau in Pacs Kästchen:</p>
<pre>    if keyCode == 10:                     # Eingabetaste
        addActor(Stein(), rakete.getLocation())
        return</pre>
<p><code>getLocation()</code> liefert das Kästchen, in dem eine Figur gerade steht.</p>
<p><code>return</code> beendet die Funktion <b>sofort</b>. Der Rest von <code>onKeyPressed</code> wird dann nicht mehr ausgeführt – Pac läuft also nicht zusätzlich los.</p>`,
        aufgabe: [
          "Ergänze am Anfang von <code>onKeyPressed</code>: Bei der Leertaste wird eine <code>Spur</code> in Pacs Kästchen gelegt.",
          "Danach soll die Funktion mit <code>return</code> sofort enden.",
          "Starte und lege mindestens 3 Spuren."
        ],
        tipps: [
          "Drei Zeilen: if-Abfrage mit 32, darunter eingerückt <code>addActor(...)</code> und <code>return</code>.",
          "<code>addActor(Spur(), pac.getLocation())</code>"
        ]
      },
      {
        titel: "Heimweg",
        datei: "m2_s6.py", hash: "1m2xbrt",
        neu: `<p>Mit <code>setLocation</code> versetzt du eine Figur sofort in ein anderes Kästchen – wie beim Beamen:</p>
<pre>rakete.setLocation(Location(0, 7))</pre>
<p>Die Taste <b>H</b> hat den Tastencode <b>72</b>.</p>`,
        aufgabe: [
          "Ergänze in <code>onKeyPressed</code>: Bei der Taste <b>H</b> springt Pac zurück nach Hause – in das Kästchen <b>(4, 3)</b>.",
          "Auch hier endet die Funktion danach mit <code>return</code>.",
          "Starte, laufe mindestens 3 Kästchen weg und drücke H."
        ],
        tipps: [
          "Schau dir an, wie die Leertaste darüber gemacht ist. Es ist fast gleich.",
          "<code>if keyCode == 72:</code>, darunter <code>pac.setLocation(Location(4, 3))</code> und <code>return</code>"
        ]
      },
      {
        titel: "Mission Chip",
        datei: "m2_s7.py", hash: "5iblt6",
        neu: `<p>Die Steuerung funktioniert! Jetzt kommt die Mission. Die Klassen <code>Chip</code> und <code>Ausgang</code> sind schon fertig – du musst die Figuren nur noch ins Fenster setzen.</p>
<p>Unten rechts ist bei 10 × 8 Kästchen das Kästchen <code>(9, 7)</code>, oben links ist <code>(0, 0)</code>.</p>`,
        aufgabe: [
          "Setze den <b>Chip</b> unten rechts und den <b>Ausgang</b> oben links ins Fenster.",
          "Starte und steuere Pac: erst zum Chip, dann zum Ausgang."
        ],
        tipps: [
          "Genauso wie Pac: <code>addActor(Chip(), Location(..., ...))</code>",
          "<code>addActor(Chip(), Location(9, 7))</code> und <code>addActor(Ausgang(), Location(0, 0))</code>"
        ]
      },
      {
        titel: "Fehlersuche: Richtungen",
        datei: "m2_s8.py", hash: "1m0pin8", art: "fehler",
        neu: `<p><b>Fehlerdetektiv-Einsatz!</b> In der Richtungssteuerung stecken <b>3 Fehler</b>.</p>
<ul><li>Starte und lies den <b>Fehler-Doktor</b>. Repariere, starte erneut.</li>
<li>Läuft das Programm, teste <b>jede</b> Pfeiltaste einzeln. Läuft Pac in die richtige Richtung?</li></ul>
<p>Zur Erinnerung: <b>0</b> = rechts, <b>90</b> = unten, <b>180</b> = links, <b>270</b> = oben.</p>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b> im gelben Feld.",
          "Teste: Pac muss in alle vier Richtungen richtig laufen."
        ],
        tipps: [
          "Zwei Fehler meldet Python: Achte auf Doppelpunkte und auf <code>=</code> statt <code>==</code>.",
          "Drück ↓. Läuft Pac nach oben? Dann stimmt bei UNTEN die Richtung nicht."
        ]
      },
      {
        titel: "Fehlersuche: Spur und Rand",
        datei: "m2_s9.py", hash: "1yu68hm", art: "fehler",
        neu: `<p>Manche Fehler zeigen sich erst, wenn man eine <b>bestimmte Taste</b> drückt. Teste deshalb alles:</p>
<ul><li>Leertaste: Erscheint eine Spur?</li>
<li>Laufe gegen jede Wand: Bleibt Pac stehen?</li></ul>
<p>Ein Tipp für Tastencodes: Lass dir mit <code>print(keyCode)</code> anzeigen, was wirklich ankommt.</p>`,
        aufgabe: [
          "In den beiden gelben Feldern stecken zusammen <b>3 Fehler</b>. Finde und repariere sie.",
          "Lege mindestens 2 Spuren und laufe gegen eine Wand."
        ],
        tipps: [
          "Die Leertaste hat den Code 32. Und Groß/Klein bei Befehlen: <code>getLocation</code>.",
          "Pac läuft trotzdem aus dem Fenster? Für den Randschutz brauchst du das <b>nächste</b> Kästchen: <code>getNextMoveLocation()</code>."
        ]
      },
      {
        titel: "Fehlersuche: Anmeldung",
        datei: "m2_s10.py", hash: "1oc5grz", art: "fehler",
        neu: `<p>Der schwierigste Fall: Das Programm startet, aber <b>keine Taste wirkt</b>. Dann ist meistens die Funktion nicht beim Spielfenster angemeldet.</p>
<p>Prüfe außerdem, ob alle Figuren dort liegen, wo sie hingehören. Bei 10 × 8 Kästchen gibt es Spalten 0 bis 9 und Zeilen 0 bis 7.</p>`,
        aufgabe: [
          "In den drei gelben Feldern steckt je <b>1 Fehler</b>. Finde und repariere sie.",
          "Erfülle die Mission: Chip unten rechts holen, dann zum Ausgang oben links. Dann erscheint das <b>Codewort</b> für Modul 2."
        ],
        tipps: [
          "Nach <code>def ...(...)</code> steht immer ein Doppelpunkt.",
          "Vergleiche die Zeile mit <code>makeGameGrid</code> mit Schritt 1. Und wo genau liegt der Chip?"
        ]
      }
    ],
    bonus: [
      "Pac soll auch mit <b>W A S D</b> steuerbar sein. Finde die Tastencodes mit <code>print</code> heraus und erweitere die if-Abfragen mit <code>or</code>.",
      "Zähle die Schritte und zeige sie im Titel an: <code>setTitle(\"Schritte: \" + str(schritte))</code> (Tipp: <code>global schritte</code>).",
      "Lege ein paar Mauern (z. B. <code>sprites/stone_0.gif</code>) ins Fenster, durch die Pac nicht hindurch darf."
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
        titel: "Gewonnen!",
        datei: "m3_s4.py", hash: "1k9ihis",
        neu: `<p>Einen Text im Spielfenster zeigst du mit einem <code>TextActor</code> an. Das Spiel hält mit <code>doPause()</code> an:</p>
<pre>if zeit == 0:
    addActor(TextActor("ZEIT UM"), Location(3, 3))
    doPause()</pre>`,
        aufgabe: [
          "Ergänze direkt nach dem Hochzählen der Punkte (gleich weit eingerückt): Hat Pac <b>10 Punkte</b>, erscheint <code>\"GEWONNEN\"</code> in Kästchen (3, 3) und das Spiel hält an.",
          "Starte und friss alle 10 Erdbeeren."
        ],
        tipps: [
          "Die if-Abfrage steht unter <code>setStatusText(...)</code> und ist genauso weit eingerückt.",
          "<code>if punkte == 10:</code>, darunter eingerückt <code>addActor(TextActor(\"GEWONNEN\"), Location(3, 3))</code> und <code>doPause()</code>"
        ]
      },
      {
        titel: "Game Over",
        datei: "m3_s5.py", hash: "fiuidq",
        neu: `<p>Jetzt wird es gefährlich: <b>Geister</b>! Die Kollision mit einem Geist prüfst du genauso wie bei den Erdbeeren – nur mit der Klasse <code>Geist</code>.</p>
<p>Zur Erinnerung:</p>
<pre>addActor(TextActor("VERLOREN"), Location(3, 3))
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
        titel: "Spielende",
        datei: "m3_s6.py", hash: "q06999",
        neu: `<p>Ein Fehler ist noch drin: Nach GAME OVER lässt sich Pac immer noch steuern. Deshalb merkt sich das Spiel in einer Variablen, ob es vorbei ist. Sie kann nur zwei Werte haben: <code>True</code> (wahr) oder <code>False</code> (falsch).</p>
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
          "Teste: Laufe in einen Geist und drücke danach noch ein paar Pfeiltasten. Pac darf sich nicht mehr bewegen."
        ],
        tipps: [
          "Bei <code>if spielVorbei:</code> brauchst du kein <code>== True</code> – die Variable ist ja schon wahr oder falsch.",
          "Zwei Zeilen oben: <code>if spielVorbei:</code> und eingerückt <code>return</code>. Unten: <code>spielVorbei = True</code>"
        ]
      },
      {
        titel: "Mission Mampf",
        datei: "m3_s7.py", hash: "7hotia",
        neu: `<p>Auch nach <b>GEWONNEN</b> ist das Spiel vorbei – Pac soll dann ebenfalls stehen bleiben.</p>
<p>Dann gilt es: Alle Erdbeeren fressen, ohne einen Geist zu berühren!</p>`,
        aufgabe: [
          "Setze im GEWONNEN-Block ebenfalls <code>spielVorbei</code> auf <code>True</code>.",
          "Mission: Friss <b>alle 10 Erdbeeren</b>, ohne einen Geist zu berühren."
        ],
        tipps: [
          "Die Zeile steht unter <code>doPause()</code> im GEWONNEN-Block, genauso weit eingerückt.",
          "Die Geister liegen bei jedem Start woanders. Erwischt? Einfach neu starten mit ▶."
        ]
      },
      {
        titel: "Fehlersuche: Mampf",
        datei: "m3_s8.py", hash: "4ynhxn", art: "fehler",
        neu: `<p><b>Fehlerdetektiv-Einsatz!</b> Beim Fressen läuft einiges schief – im gelben Feld stecken <b>3 Fehler</b>.</p>
<ul><li><code>==</code> heißt „ist gleich“, <code>!=</code> heißt „ist ungleich“. Ein Zeichen kann alles umdrehen!</li>
<li>Wer wird gelöscht? <code>beere.removeSelf()</code> und <code>pac.removeSelf()</code> sind ein großer Unterschied.</li>
<li>Text und Zahl kann man nicht einfach mit <code>+</code> verbinden.</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b> im gelben Feld.",
          "Friss mindestens 3 Erdbeeren. Die Punkte müssen stimmen."
        ],
        tipps: [
          "Pac verschwindet beim ersten Schritt? Lies den if-Block langsam laut vor.",
          "Fehler-Doktor meldet „Text und Zahl“: Dann fehlt <code>str(...)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Zählen",
        datei: "m3_s9.py", hash: "1sm01so", art: "fehler",
        neu: `<p>Diesmal sind die Fehler verstreut: In <b>drei</b> gelben Feldern steckt je <b>1 Fehler</b>.</p>
<ul><li>Eine Funktion darf eine Variable von außen nur verändern, wenn sie mit <code>global</code> angemeldet ist.</li>
<li>Vergleichen mit <code>==</code>, zuweisen mit <code>=</code>.</li>
<li>Zähle nach: Wie viele Erdbeeren liegen im Fenster?</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Friss mindestens 3 Erdbeeren. Die Punkte müssen stimmen."
        ],
        tipps: [
          "<i>UnboundLocalError</i> bedeutet fast immer: <code>global</code> fehlt für diese Variable.",
          "Es sollen genau 10 Erdbeeren sein. Prüfe <code>range(...)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Spuk",
        datei: "m3_s10.py", hash: "nknhuo", art: "fehler",
        neu: `<p>Der letzte Fall von Modul 3. In drei gelben Feldern steckt je <b>1 Fehler</b>. Einer verhindert, dass Pac sich überhaupt bewegt!</p>
<p>Denk daran: <code>if spielVorbei:</code> ist wahr, wenn das Spiel <b>vorbei</b> ist. Nur dann soll die Funktion mit <code>return</code> enden.</p>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Mission: Friss alle 10 Erdbeeren, ohne einen Geist zu berühren. Dann erscheint das <b>Codewort</b> für Modul 3."
        ],
        tipps: [
          "Pac bewegt sich gar nicht? Dann endet <code>onKeyPressed</code> zu früh.",
          "Wie heißt die Klasse der Geister genau? Und bei wie vielen Punkten ist man fertig?"
        ]
      }
    ],
    bonus: [
      "Lass die Geister herumlaufen: eigene <code>act</code>-Methode, die mit <code>from random import randint</code> eine zufällige Richtung wählt.",
      "Füge eine <b>Superbeere</b> hinzu (z. B. <code>sprites/token_1.png</code>), die 5 Punkte bringt.",
      "Gib Pac <b>3 Leben</b>: Bei einem Geist verliert er ein Leben und startet wieder bei (0, 0). Erst bei 0 Leben: GAME OVER."
    ]
  },
  {
    nr: 4, name: "TRICKFILM", offen: true, hash: "16miftl",
    kapitel: "Figuren animieren",
    story: "Bisher gleiten die Figuren wie Pappfiguren über den Bildschirm. Jetzt lernt der Automat Trickfilm: Figuren wechseln ihre Bilder, schauen in Laufrichtung, patrouillieren am Rand – und am Ende läuft alles flüssig Pixel für Pixel.",
    schritte: [
      {
        titel: "Daumenkino",
        datei: "m4_s1.py", hash: "mv9bcr",
        neu: `<p>Ein Trickfilm ist wie ein <b>Daumenkino</b>: Mehrere Bilder werden schnell nacheinander gezeigt.</p>
<p>Eine Figur kann mehrere Bilder haben. Die Dateien heißen dann z. B. <code>rakete_0.png</code>, <code>rakete_1.png</code>, <code>rakete_2.png</code>. Beim Erzeugen gibst du den Namen <b>ohne</b> Nummer an und dahinter die Anzahl der Bilder:</p>
<pre>Actor.__init__(self, "bilder/rakete.png", 3)</pre>
<p>Mit <code>showNextSprite()</code> zeigt die Figur ihr nächstes Bild. Nach dem letzten Bild kommt wieder das erste:</p>
<pre>def act(self):
    self.showNextSprite()</pre>`,
        aufgabe: [
          "Pac bekommt <b>2 Bilder</b>: Ergänze in <code>Actor.__init__</code> hinter dem Bildnamen die Anzahl <code>2</code>.",
          "Ersetze in <code>act</code> das <code>pass</code>: Pac soll in jedem Takt sein nächstes Bild zeigen.",
          "Starte. Pac steht still, aber er kaut."
        ],
        tipps: [
          "Die Bilder heißen <code>sprites/pacman_0.gif</code> und <code>sprites/pacman_1.gif</code>. Im Code steht trotzdem nur <code>\"sprites/pacman.gif\"</code>.",
          "<code>Actor.__init__(self, \"sprites/pacman.gif\", 2)</code> und in act: <code>self.showNextSprite()</code>"
        ]
      },
      {
        titel: "Spiegelbild",
        datei: "m4_s2.py", hash: "10ye86",
        neu: `<p>Pac läuft jetzt hin und her. Diesmal ist er <b>nicht drehbar</b> (kein <code>True</code> beim Erzeugen). Sonst stünde er auf dem Rückweg auf dem Kopf.</p>
<p><code>turn(180)</code> ändert dann nur die <b>Laufrichtung</b>, das Bild bleibt gleich. Die Figur liefe also rückwärts. Deshalb wird das Bild <b>gespiegelt</b>:</p>
<pre>self.setHorzMirror(True)    # Bild links-rechts gespiegelt
self.setHorzMirror(False)   # Bild wieder normal</pre>
<p>Beispiel: Ein Auto, das an Spalte 7 umkehrt:</p>
<pre>if self.getX() == 7:
    self.turn(180)
    self.setHorzMirror(True)</pre>`,
        aufgabe: [
          "Am <b>rechten Rand</b> (Spalte 9): Pac dreht um (<code>turn(180)</code>) und wird gespiegelt.",
          "Am <b>linken Rand</b> (Spalte 0): Pac dreht um und wird wieder normal angezeigt.",
          "Starte. Pac muss immer in Laufrichtung schauen."
        ],
        tipps: [
          "Pac läuft rückwärts? Dann passt <code>True</code>/<code>False</code> bei <code>setHorzMirror</code> nicht zur Seite.",
          "Rechts: <code>if self.getX() == 9:</code>, darunter eingerückt <code>self.turn(180)</code> und <code>self.setHorzMirror(True)</code>. Links genauso mit <code>0</code> und <code>False</code>."
        ]
      },
      {
        titel: "Alien-Patrouille",
        datei: "m4_s3.py", hash: "1xus6h2",
        neu: `<p>Statt jede Randspalte einzeln abzufragen, gibt es eine Abkürzung:</p>
<pre>if self.isNearBorder():
    self.turn(180)</pre>
<p><code>isNearBorder()</code> ist <code>True</code>, wenn die Figur in einem <b>Randkästchen</b> steht: ganz links, ganz rechts, ganz oben oder ganz unten.</p>
<p>Beim Hinzufügen kannst du die Startrichtung angeben (0 = rechts, 180 = links):</p>
<pre>addActor(Ufo(), Location(2, 3), 180)</pre>`,
        aufgabe: [
          "Ergänze <code>act</code> der Aliens: weitergehen, nächstes Bild zeigen und mit <code>isNearBorder()</code> am Rand umdrehen.",
          "Setze unten zwei Aliens ins Fenster: eins auf Spalte 3, Zeile 1 mit Richtung <code>0</code>, eins auf Spalte 6, Zeile 4 mit Richtung <code>180</code>.",
          "Starte. Beide Aliens blinken und fliegen zwischen den Rändern hin und her."
        ],
        tipps: [
          "Schau dir die act-Methode von Pac an. Bei den Aliens sind es nur drei Befehle plus die if-Abfrage.",
          "<code>self.move()</code>, <code>self.showNextSprite()</code>, <code>if self.isNearBorder():</code> und eingerückt <code>self.turn(180)</code>. Unten: <code>addActor(Alien(), Location(3, 1), 0)</code> usw."
        ]
      },
      {
        titel: "Nachschub",
        datei: "m4_s4.py", hash: "8ymniz",
        neu: `<p>Unten läuft ein <b>Fließband</b> mit Erdbeeren. Rollt eine Erdbeere aus dem Fenster, soll sie gelöscht werden und eine neue am Anfang erscheinen.</p>
<p><code>self.isInGrid()</code> ist <code>True</code>, solange die Figur <b>im</b> Fenster ist. Mit <code>not</code> kehrst du das um:</p>
<pre>if not self.isInGrid():           # Figur ist draußen
    self.removeSelf()             # sich selbst löschen
    addActor(Stein(), Location(0, 3), 0)   # neuen Stein erzeugen</pre>`,
        aufgabe: [
          "Ergänze in <code>act</code> der Erdbeere: Ist sie <b>nicht</b> mehr im Fenster, löscht sie sich selbst.",
          "Gleich danach erscheint eine <b>neue</b> Erdbeere in Spalte 0, Zeile 5 mit Richtung 0.",
          "Starte. Es soll immer genau eine Erdbeere auf dem Fließband sein."
        ],
        tipps: [
          "Die Erdbeere verschwindet und nichts kommt nach? Dann fehlt <code>addActor(...)</code> im if-Block.",
          "<code>if not self.isInGrid():</code>, darunter eingerückt <code>self.removeSelf()</code> und <code>addActor(Erdbeere(), Location(0, 5), 0)</code>"
        ]
      },
      {
        titel: "Pixelraum",
        datei: "m4_s5.py", hash: "16z0gc3",
        neu: `<p>Kästchen von 60 Pixeln machen Bewegungen ruckelig. Für einen flüssigen Film wird jedes Kästchen nur <b>1 Pixel</b> groß:</p>
<pre>makeGameGrid(600, 360, 1, None, False)
#            │    │    └ 1 Pixel pro Kästchen
#            │    └ 360 Pixel hoch
#            └ 600 Pixel breit</pre>
<p>Jetzt ist jede <code>Location</code> eine <b>Pixel-Koordinate</b>: <code>Location(0, 0)</code> ist oben links, <code>Location(599, 359)</code> unten rechts.</p>
<p>Mit <code>range(start, ende, schritt)</code> zählst du in Sprüngen:</p>
<pre>for y in range(40, 360, 80):      # y = 40, 120, 200, 280
    addActor(Stein(), Location(20, y))</pre>`,
        aufgabe: [
          "Setze mit <code>for</code> und <code>range</code> 6 Kugeln in die Höhe <b>y = 60</b>, und zwar bei <b>x = 50, 150, 250, 350, 450, 550</b>.",
          "Setze Pac genau in die <b>Mitte</b> des Fensters.",
          "Starte und schau dir an, wo die Kugeln liegen."
        ],
        tipps: [
          "Bei <code>range(50, 600, 100)</code> beginnst du bei 50 und springst immer um 100 weiter.",
          "Die Mitte von 600 ist 300, die Mitte von 360 ist 180: <code>addActor(Pac(), Location(300, 180))</code>"
        ]
      },
      {
        titel: "Zeitlupe",
        datei: "m4_s6.py", hash: "tl00u7",
        neu: `<p>Wie weit eine Figur pro Takt geht, gibst du jetzt in Pixeln an:</p>
<pre>self.move(4)     # 4 Pixel weiter</pre>
<p>Wie schnell der Takt ist, stellst du in Millisekunden ein:</p>
<pre>setSimulationPeriod(80)   # alle 80 ms ein Takt</pre>
<p>Je kleiner die Zahl, desto mehr Takte pro Sekunde – der Film läuft flüssiger.</p>`,
        aufgabe: [
          "Pac soll pro Takt <b>6 Pixel</b> weit gehen.",
          "Stelle unten den Takt auf <b>50 Millisekunden</b>.",
          "Starte. Pac läuft jetzt flüssig nach rechts (und noch aus dem Fenster – das reparierst du gleich)."
        ],
        tipps: [
          "Die Zahl kommt in die Klammern von <code>move</code>.",
          "<code>self.move(6)</code> und <code>setSimulationPeriod(50)</code>"
        ]
      },
      {
        titel: "Mission Trickfilm",
        datei: "m4_s7.py", hash: "ncw5qp",
        neu: `<p>Am Rand umdrehen – aber wie? <code>isNearBorder()</code> hilft hier nicht mehr, denn das Randkästchen ist nur 1 Pixel breit. Darum fragst du die Position selbst ab, z. B.:</p>
<pre>if self.getX() >= 450:
    ...</pre>
<p><code>&gt;=</code> heißt „größer oder gleich“, <code>&lt;=</code> heißt „kleiner oder gleich“.</p>`,
        aufgabe: [
          "Ändere die beiden Rand-Abfragen: Pac dreht um, wenn er <b>30 Pixel oder weniger</b> vom rechten Rand (600) bzw. vom linken Rand (0) entfernt ist.",
          "Mission: Pac läuft flüssig einmal nach rechts und zurück."
        ],
        tipps: [
          "Rechts: 600 − 30 = 570.",
          "<code>if self.getX() &gt;= 570:</code> und <code>if self.getX() &lt;= 30:</code>"
        ]
      },
      {
        titel: "Fehlersuche: Bilder",
        datei: "m4_s8.py", hash: "hh9osc", art: "fehler",
        neu: `<p><b>Fehlerdetektiv-Einsatz im Filmstudio!</b> In den beiden gelben Feldern stecken zusammen <b>3 Fehler</b>.</p>
<ul><li>Zwischen den Werten in Klammern steht immer ein <b>Komma</b>.</li>
<li>Groß/Klein: <code>showNextSprite</code> – jedes neue Wort beginnt groß.</li>
<li>Schaut Pac immer in Laufrichtung? Sonst stimmt die Spiegelung nicht.</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Pac muss flüssig hin und her laufen und dabei immer nach vorn schauen."
        ],
        tipps: [
          "Zwei Fehler meldet der Fehler-Doktor.",
          "Am linken Rand muss Pac wieder <b>normal</b> angezeigt werden: <code>setHorzMirror(False)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Kugeln",
        datei: "m4_s9.py", hash: "18jggo3", art: "fehler",
        neu: `<p>Die Kugelreihe ist kaputt. In den beiden gelben Feldern stecken zusammen <b>3 Fehler</b>.</p>
<ul><li>Klassen wie <code>Actor</code> beginnen mit einem <b>Großbuchstaben</b>.</li>
<li>Jede geöffnete Klammer muss wieder geschlossen werden.</li>
<li>Zähle die Kugeln: Sind es wirklich 6?</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Am Ende liegen genau 6 Kugeln bei y = 60."
        ],
        tipps: [
          "Zähle bei <code>addActor(Kugel(), Location(x, 60)</code> die Klammern.",
          "Viel zu viele Kugeln? Dann ist der Sprung in <code>range(50, 600, ...)</code> zu klein."
        ]
      },
      {
        titel: "Fehlersuche: Pixelfilm",
        datei: "m4_s10.py", hash: "16miftl", art: "fehler",
        neu: `<p>Die Premiere steht kurz bevor – aber der Film läuft nicht richtig. In den gelben Feldern stecken zusammen <b>3 Fehler</b>.</p>
<p>Ein Fehler zeigt sich erst, wenn Pac am linken Rand ankommt. Beobachte also bis zum Schluss!</p>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Pac läuft flüssig mit 6 Pixeln pro Takt einmal nach rechts und zurück. Dann erscheint das <b>Codewort</b> für Modul 4."
        ],
        tipps: [
          "Das Prüfmodul sagt dir, ob Pac zu langsam ist oder die falsche Schrittweite hat.",
          "Groß/Klein bei <code>getX</code>! Und wie viele Millisekunden soll ein Takt dauern?"
        ]
      }
    ],
    bonus: [
      "<b>Wütender Pac:</b> Es gibt sogar 3 Pac-Bilder. Was passiert mit <code>Actor.__init__(self, \"sprites/pacman.gif\", 3)</code>?",
      "<b>Disco:</b> <code>sprites/peg.png</code> hat 6 Bilder in verschiedenen Farben. Lass eine Kugel über den Bildschirm hüpfen und dabei die Farbe wechseln.",
      "Setze ins Pixel-Fenster eine Figur, die mit <code>isNearBorder()</code> umkehren soll. Was fällt dir auf? Warum?",
      "Lass auch die Aliens im Pixel-Fenster fliegen – schneller als Pac: <code>self.move(10)</code>."
    ]
  },
  {
    nr: 5, name: "MAUSKLICK", offen: true, hash: "1admocf",
    kapitel: "Maus-Events",
    story: "Die Joysticks funktionieren wieder – aber der Automat hat auch einen Touch-Bildschirm, und der reagiert auf nichts. In diesem Modul schließt du die Maus an: Klicks setzen und ernten Erdbeeren, Figuren lassen sich mit der Maus herumziehen, und am Ende jagst du Geister per Mausklick.",
    schritte: [
      {
        titel: "Maus anschließen",
        datei: "m5_s1.py", hash: "z34mn5",
        neu: `<p>Bei der Tastatur hast du eine Funktion geschrieben, die bei jedem Tastendruck aufgerufen wird. Bei der Maus geht es genauso: Die Funktion <code>onMousePressed(e)</code> wird bei jedem <b>Mausklick</b> aufgerufen.</p>
<p>Damit der Automat das weiß, wird die Funktion beim Erzeugen des Fensters <b>angeschlossen</b>:</p>
<pre>makeGameGrid(8, 5, 60, Color.white, False, mousePressed = onMousePressed)</pre>
<p>Im Parameter <code>e</code> steckt, <b>wo</b> geklickt wurde: <code>e.getX()</code> und <code>e.getY()</code> liefern die Position in <b>Pixeln</b>, gemessen von der linken oberen Ecke des Fensters.</p>`,
        aufgabe: [
          "Ergänze in <code>makeGameGrid</code> hinter <code>False</code> ein Komma und <code>mousePressed = onMousePressed</code>.",
          "Starte und klicke 3-mal ins Spielfeld. In der Konsole erscheinen die Pixel-Positionen deiner Klicks.",
          "Klicke einmal ganz links oben und einmal ganz rechts unten. Welche Zahlen erscheinen?"
        ],
        tipps: [
          "Groß/Klein ist wichtig: <code>mousePressed</code> mit großem P.",
          "<code>makeGameGrid(10, 6, 60, Color.white, False, mousePressed = onMousePressed)</code>"
        ]
      },
      {
        titel: "Erdbeersaat",
        datei: "m5_s2.py", hash: "1yfct5s",
        neu: `<p>Die Maus liefert <b>Pixel</b>, die Figuren stehen aber in <b>Kästchen</b>. Bei 60 Pixel großen Kästchen liegt der Pixel x = 130 im Kästchen 2 (denn 130 : 60 = 2 Rest 10).</p>
<p>Das Umrechnen erledigt <code>toLocationInGrid</code>. Es liefert gleich eine fertige Location:</p>
<pre>pos = toLocationInGrid(e.getX(), e.getY())
addActor(Apfel(), pos)</pre>`,
        aufgabe: [
          "Ersetze in <code>onMousePressed</code> das <code>pass</code>: Rechne den Klick in ein Kästchen <code>pos</code> um.",
          "Setze auf dieses Kästchen eine neue Erdbeere.",
          "Starte und klicke auf 3 verschiedene Felder."
        ],
        tipps: [
          "Die beiden Zeilen müssen eingerückt im Funktionskörper von <code>onMousePressed</code> stehen.",
          "<code>pos = toLocationInGrid(e.getX(), e.getY())</code> und <code>addActor(Erdbeere(), pos)</code>"
        ]
      },
      {
        titel: "Platz frei?",
        datei: "m5_s3.py", hash: "1e2dsrg",
        neu: `<p>Klickst du zweimal auf dasselbe Feld, liegen dort zwei Erdbeeren übereinander. Das soll nicht sein.</p>
<p><code>getOneActorAt(pos)</code> liefert die Figur, die auf dem Kästchen <code>pos</code> steht. Steht dort keine, ist das Ergebnis <code>None</code> („nichts“):</p>
<pre>if getOneActorAt(pos) == None:
    print("Das Feld ist frei")</pre>`,
        aufgabe: [
          "Ändere <code>onMousePressed</code>: Eine Erdbeere wird nur gesetzt, wenn auf dem Feld noch nichts liegt.",
          "Setze Erdbeeren auf 3 Felder. Klicke dann noch einmal auf ein Feld mit Erdbeere: Es darf keine zweite dazukommen."
        ],
        tipps: [
          "Die <code>addActor</code>-Zeile rutscht eine Stufe weiter nach rechts unter das <code>if</code>.",
          "<code>if getOneActorAt(pos) == None:</code> und darunter eingerückt <code>addActor(Erdbeere(), pos)</code>"
        ]
      },
      {
        titel: "Erntezeit",
        datei: "m5_s4.py", hash: "1dvalwl",
        neu: `<p>Die Figur, die <code>getOneActorAt</code> findet, kannst du dir in einer Variablen merken und dann weiterbenutzen, z. B. wieder entfernen:</p>
<pre>apfel = getOneActorAt(pos)
if apfel == None:
    print("leer")
else:
    removeActor(apfel)</pre>
<p><code>else</code> heißt „sonst“: Dieser Teil läuft nur, wenn die Bedingung beim <code>if</code> <b>nicht</b> erfüllt ist.</p>`,
        aufgabe: [
          "Leeres Feld angeklickt: Es wird eine Erdbeere gesetzt (wie bisher).",
          "Feld mit Erdbeere angeklickt: Die Erdbeere wird geerntet, also entfernt.",
          "Setze mindestens 3 Erdbeeren und ernte 2 davon wieder."
        ],
        tipps: [
          "Merke dir zuerst die Figur: <code>beere = getOneActorAt(pos)</code>. Danach kommt <code>if beere == None:</code> … <code>else:</code> …",
          "Im <code>else</code>-Teil: <code>removeActor(beere)</code>"
        ]
      },
      {
        titel: "Umzug",
        datei: "m5_s5.py", hash: "1p559x0",
        neu: `<p>Zum <b>Ziehen</b> braucht man zwei Ereignisse:</p>
<ul><li><code>mousePressed</code>: Die Taste wird gedrückt. Hier merkt sich das Programm die Figur unter der Maus in der globalen Variablen <code>figur</code>.</li>
<li><code>mouseDragged</code>: Die Maus wird mit gedrückter Taste bewegt. Hier wandert die gemerkte Figur mit.</li></ul>
<p>Wurde auf ein leeres Feld geklickt, ist <code>figur</code> gleich <code>None</code>. Dann soll beim Ziehen nichts passieren: <code>return</code> beendet die Funktion sofort.</p>
<p>Ein Befehl darf über zwei Zeilen gehen, solange die Klammer noch offen ist:</p>
<pre>makeGameGrid(8, 5, 60, Color.white, False, mousePressed = onMousePressed,
             mouseDragged = onMouseDragged)</pre>`,
        aufgabe: [
          "Ersetze in <code>onMouseDragged</code> das <code>pass</code>: Ist <code>figur</code> gleich <code>None</code>, passiert nichts (<code>return</code>).",
          "Sonst wird die Figur mit <code>setLocation</code> auf das Kästchen unter der Maus gesetzt.",
          "Schließe in <code>makeGameGrid</code> zusätzlich <code>mouseDragged = onMouseDragged</code> an.",
          "Starte und ziehe eine Figur mit gedrückter Maustaste mindestens 2 Felder weit."
        ],
        tipps: [
          "Das Kästchen unter der Maus bekommst du wie beim Klicken mit <code>toLocationInGrid(e.getX(), e.getY())</code>.",
          "<code>figur.setLocation(toLocationInGrid(e.getX(), e.getY()))</code>"
        ]
      },
      {
        titel: "Pac futtert",
        datei: "m5_s6.py", hash: "p4qktj",
        neu: `<p><code>getOneActorAt</code> kann gezielt nach einer bestimmten <b>Klasse</b> suchen. Dann findet es nur Figuren dieser Art:</p>
<pre>hase = getOneActorAt(pos, Hase)        # nur Hasen, keine Möhren</pre>
<p>Eine Figur kann auch in ihrem eigenen Kästchen nachschauen. Ihre Position bekommt sie mit <code>self.getLocation()</code>:</p>
<pre>def act(self):
    moehre = getOneActorAt(self.getLocation(), Moehre)</pre>`,
        aufgabe: [
          "In <code>act</code> von Pac: Liegt auf Pacs Kästchen eine Erdbeere, wird sie entfernt.",
          "In <code>onMousePressed</code>: Nur Pac darf gezogen werden, die Erdbeeren bleiben liegen.",
          "Starte und ziehe Pac über alle 4 Erdbeeren."
        ],
        tipps: [
          "In act: <code>beere = getOneActorAt(self.getLocation(), Erdbeere)</code>, dann <code>if beere != None:</code> und <code>removeActor(beere)</code>.",
          "In onMousePressed: <code>figur = getOneActorAt(pos, Pac)</code>"
        ]
      },
      {
        titel: "Mission Geisterjagd",
        datei: "m5_s7.py", hash: "mbc2vs",
        neu: `<p>Jetzt kommt alles zusammen: 10 Geister spuken zufällig durchs Fenster. Wer einen anklickt, fängt ihn und bekommt einen Punkt.</p>
<p>Die Punkte stehen in der globalen Variablen <code>punkte</code>. Im Titel des Fensters kannst du sie anzeigen. Weil der Titel ein Text ist, muss die Zahl mit <code>str()</code> umgewandelt werden:</p>
<pre>setTitle("Treffer: " + str(treffer))</pre>`,
        aufgabe: [
          "Steht auf dem angeklickten Kästchen ein Geist, wird er entfernt.",
          "Für jeden gefangenen Geist gibt es einen Punkt. Zeige die Punkte im Titel an.",
          "Mission: Fange alle 10 Geister. Ein Klick daneben bringt keinen Punkt."
        ],
        tipps: [
          "Suche nur nach Geistern: <code>geist = getOneActorAt(pos, Geist)</code>",
          "Unter <code>if geist != None:</code> stehen drei Zeilen: <code>removeActor(geist)</code>, <code>punkte = punkte + 1</code> und <code>setTitle(\"Punkte: \" + str(punkte))</code>."
        ]
      },
      {
        titel: "Fehlersuche: Ernte",
        datei: "m5_s8.py", hash: "1b736fl", art: "fehler",
        neu: `<p><b>Fehlerdetektiv-Einsatz im Erdbeerfeld!</b> In den beiden gelben Feldern stecken zusammen <b>3 Fehler</b>.</p>
<ul><li><code>=</code> setzt einen Wert, <code>==</code> vergleicht.</li>
<li>Groß/Klein: Auch bei <code>mousePressed</code> zählt jeder Buchstabe. Ein falsch geschriebener Name wird hier <b>ohne Fehlermeldung</b> übergangen.</li>
<li>Landen die Erdbeeren dort, wo du klickst?</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Setze mindestens 3 Erdbeeren und ernte 2 davon wieder."
        ],
        tipps: [
          "Nur ein Fehler wird vom Fehler-Doktor gemeldet. Bei den anderen beiden musst du beobachten.",
          "Für die Zeile brauchst du <code>e.getY()</code>, nicht zweimal <code>e.getX()</code>."
        ]
      },
      {
        titel: "Fehlersuche: Umzug",
        datei: "m5_s9.py", hash: "1w7zny5", art: "fehler",
        neu: `<p>Pac lässt sich nicht mehr ziehen. In den gelben Feldern stecken zusammen <b>3 Fehler</b>.</p>
<ul><li>Klassen beginnen mit einem Großbuchstaben.</li>
<li>Soll eine Funktion eine Variable von außerhalb <b>ändern</b>, braucht sie <code>global</code>.</li>
<li>Wenn nichts zu tun ist, soll die Funktion <b>aufhören</b>. <code>pass</code> macht einfach weiter.</li></ul>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Ziehe Pac über alle 4 Erdbeeren."
        ],
        tipps: [
          "Ohne <code>global figur</code> merkt sich <code>onMousePressed</code> die Figur nur für sich selbst. Beim Ziehen ist <code>figur</code> dann immer noch <code>None</code>.",
          "In <code>onMouseDragged</code>: <code>if figur == None:</code> und darunter <code>return</code>."
        ]
      },
      {
        titel: "Fehlersuche: Geisterjagd",
        datei: "m5_s10.py", hash: "1admocf", art: "fehler",
        neu: `<p>Das letzte Bauteil: die Geisterjagd. Im gelben Feld stecken <b>3 Fehler</b>.</p>
<p>Ein Fehler zeigt sich erst, wenn du <b>daneben</b> klickst. Teste also auch Fehlklicks!</p>`,
        aufgabe: [
          "Finde und repariere die <b>3 Fehler</b>.",
          "Fange alle 10 Geister. Dann erscheint das <b>Codewort</b> für Modul 5."
        ],
        tipps: [
          "Text und Zahl kann man nicht einfach mit <code>+</code> verbinden. Die Zahl muss mit <code>str()</code> umgewandelt werden.",
          "Welche Zeilen dürfen nur laufen, wenn wirklich ein Geist getroffen wurde? Die müssen unter dem <code>if</code> eingerückt sein."
        ]
      }
    ],
    bonus: [
      "<b>Rechtsklick:</b> <code>e.getButton()</code> ist <code>1</code> für die linke und <code>3</code> für die rechte Maustaste. Lass die linke Taste pflanzen und die rechte ernten.",
      "<b>Reifezeit:</b> Eine Erdbeere hat 2 Bilder. Beim ersten Klick reift sie (<code>beere.show(1)</code>), erst beim zweiten Klick wird sie geerntet. Welches Bild gerade zu sehen ist, liefert <code>beere.getIdVisible()</code>.",
      "<b>Turbo-Jagd:</b> Mit jedem gefangenen Geist wird das Spiel schneller: <code>setSimulationPeriod(500 - punkte * 40)</code>. Sind alle gefangen, zeigt der Titel „Alle Geister gefangen!“."
    ]
  },
  { nr: 6, name: "GREIFARM",   kapitel: "Maus-Events mit MouseTouchListener", offen: false },
  { nr: 7, name: "BEDIENFELD", kapitel: "GUI-Elemente: Buttons und Texte", offen: false },
  { nr: 8, name: "PRÄZISION",  kapitel: "Pixelkollision", offen: false },
  { nr: 9, name: "DEIN SPIEL", kapitel: "Projekt: Dein eigenes Spiel für den Automaten", offen: false }
];
