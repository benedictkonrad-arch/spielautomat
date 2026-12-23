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
  {
    nr: 6, name: "GREIFARM", kapitel: "Maus-Events mit MouseTouchListener", offen: true, hash: "7kbe72",
    story: "Der Greifarm hängt schlaff herunter. Er merkt zwar, dass jemand die Maus drückt, aber nicht, <b>welche Figur</b> gemeint ist. Gib den Figuren Fühler, damit man sie antippen, greifen und in die Kiste legen kann.",
    schritte: [
      {
        titel: "Antippen", datei: "m6_s1.py", hash: "1qbukhb",
        neu: `<p>Mit <code>mousePressed</code> erfährst du nur, <b>wo</b> geklickt wurde. Mit einem <b>Maus-Fühler</b> merkt eine Figur selbst, dass sie berührt wird:</p>
<pre>rakete.addMouseTouchListener(gestartet, GGMouse.lPress)</pre>
<p>In den Klammern stehen zwei Dinge: die <b>Funktion</b>, die aufgerufen wird (ohne Klammern!), und das <b>Ereignis</b>. <code>GGMouse.lPress</code> heißt: linke Taste wird gedrückt.</p>
<p>Die Funktion bekommt drei Werte. Der wichtigste ist <code>actor</code>: die Figur, die berührt wurde.</p>
<pre>def gestartet(actor, mouse, spot):
    actor.move()</pre>`,
        aufgabe: [
          "Lies die fertige Funktion <code>beruehrt</code>: Was passiert mit der angetippten Figur?",
          "Gib der Figur <code>beere</code> einen Maus-Fühler. Er ruft <code>beruehrt</code> auf, wenn die linke Taste gedrückt wird.",
          "Starte und klicke die Erdbeere 2-mal an."
        ],
        tipps: [
          "Der Befehl gehört zur Figur: <code>beere.…</code> Der Funktionsname steht ohne Klammern dahinter.",
          "<code>beere.addMouseTouchListener(beruehrt, GGMouse.lPress)</code>"
        ]
      },
      {
        titel: "Fünf Fühler", datei: "m6_s2.py", hash: "106a1zk",
        neu: `<p>Viele Figuren können <b>dieselbe Funktion</b> benutzen. In <code>actor</code> steht immer genau die Figur, die angetippt wurde. Du brauchst also keine fünf Funktionen.</p>
<pre>def geplatzt(actor, mouse, spot):
    removeActor(actor)

for x in range(4):
    blase = Blase()
    addActor(blase, Location(x, 0))
    blase.addMouseTouchListener(geplatzt, GGMouse.lPress)</pre>
<p>Damit du jeder Figur einen Fühler geben kannst, speicherst du sie erst in einer Variablen (<code>blase = Blase()</code>).</p>`,
        aufgabe: [
          "Ersetze in <code>verscheucht</code> das <code>pass</code>: Entferne die angetippte Figur.",
          "Gib in der Schleife jedem Geist einen Fühler für <code>verscheucht</code> (linke Taste).",
          "Starte und verscheuche alle 5 Geister."
        ],
        tipps: [
          "Der Fühler muss <b>in</b> der Schleife stehen (eingerückt), sonst bekommt ihn nur der letzte Geist.",
          "<code>removeActor(actor)</code> und <code>geist.addMouseTouchListener(verscheucht, GGMouse.lPress)</code>"
        ]
      },
      {
        titel: "Zwei Tasten", datei: "m6_s3.py", hash: "xt1ep8",
        neu: `<p>Ein Fühler kann auf mehrere Ereignisse hören. Du verbindest sie mit einem senkrechten Strich <code>|</code> (Taste <b>AltGr + &lt;</b>):</p>
<pre>hase.addMouseTouchListener(gestreichelt, GGMouse.lPress | GGMouse.rPress)</pre>
<p>In der Funktion fragst du mit <code>mouse.getEvent()</code> nach, was passiert ist:</p>
<pre>event = mouse.getEvent()
if event == GGMouse.rPress:
    actor.turn(90)</pre>
<table><tr><td><code>lPress</code></td><td>linke Taste gedrückt</td></tr><tr><td><code>rPress</code></td><td>rechte Taste gedrückt</td></tr></table>`,
        aufgabe: [
          "Ergänze in <code>beruehrt</code>: Bei der rechten Taste wird die Erdbeere entfernt.",
          "Ändere den Fühler so, dass er auf die linke <b>und</b> die rechte Taste hört.",
          "Starte: Lass eine Erdbeere reifen (links) und ernte 2 Erdbeeren (rechts)."
        ],
        tipps: [
          "Die neue Abfrage sieht genauso aus wie die darüber, nur mit <code>rPress</code>.",
          "<code>if event == GGMouse.rPress:</code> und darunter eingerückt <code>removeActor(actor)</code>. Beim Fühler: <code>GGMouse.lPress | GGMouse.rPress</code>"
        ]
      },
      {
        titel: "Greifen", datei: "m6_s4.py", hash: "1dteaz1",
        neu: `<p>Beim Ziehen mit gedrückter Maustaste kommt immer wieder das Ereignis <code>GGMouse.lDrag</code>. Damit die Figur an der Maus klebt, setzt du sie auf deren <b>Pixel-Position</b>:</p>
<pre>actor.setPixelLocation(Point(mouse.getX(), mouse.getY()))</pre>
<p>Ein <code>Point</code> ist eine Stelle in <b>Pixeln</b>, eine <code>Location</code> ein <b>Kästchen</b>. Deshalb gleitet die Figur jetzt weich und springt nicht von Feld zu Feld.</p>`,
        aufgabe: [
          "Ersetze das <code>pass</code>: Setze die Figur auf die Pixel-Position der Maus.",
          "Starte und ziehe eine Erdbeere mindestens 2 Felder weit."
        ],
        tipps: [
          "Du brauchst zwei Klammerpaare ineinander: <code>setPixelLocation(Point(… , …))</code>.",
          "<code>actor.setPixelLocation(Point(mouse.getX(), mouse.getY()))</code>"
        ]
      },
      {
        titel: "Einrasten", datei: "m6_s5.py", hash: "1uw5a4k",
        neu: `<p>Nach dem Ziehen liegt die Figur irgendwo im Kästchen, meistens schief. Der Abstand zur Mitte heißt <b>Offset</b>. Setzt du ihn auf 0, rastet die Figur ein:</p>
<pre>if event == GGMouse.lRelease:
    actor.setLocationOffset(Point(0, 0))</pre>
<p><code>lRelease</code> ist das <b>Loslassen</b> der linken Taste. Der Fühler meldet es nur, wenn es auch bei ihm angemeldet ist:</p>
<pre>GGMouse.lPress | GGMouse.lDrag | GGMouse.lRelease</pre>`,
        aufgabe: [
          "Ergänze in <code>beruehrt</code>: Beim Loslassen rastet die Erdbeere ein.",
          "Melde beim Fühler zusätzlich <code>GGMouse.lRelease</code> an.",
          "Starte und lege 2 Erdbeeren auf andere Felder."
        ],
        tipps: [
          "Beide Stellen gehören zusammen: abfragen <b>und</b> anmelden.",
          "<code>if event == GGMouse.lRelease:</code> und darunter eingerückt <code>actor.setLocationOffset(Point(0, 0))</code>"
        ]
      },
      {
        titel: "Ab in die Kiste", datei: "m6_s6.py", hash: "o74a9t",
        neu: `<p>Nach dem Einrasten kannst du prüfen, <b>worauf</b> die Figur liegt. Das kennst du aus Modul 5:</p>
<pre>if getOneActorAt(actor.getLocation(), Korb) != None:
    print("im Korb gelandet")</pre>
<p><code>!= None</code> bedeutet: Dort ist wirklich eine Figur der Klasse <code>Korb</code>.</p>
<p>Willst du in der Funktion eine Variable von außen verändern, brauchst du <code>global</code>. Das steht hier schon da.</p>`,
        aufgabe: [
          "Prüfe nach dem Einrasten, ob auf dem Feld der Erdbeere eine <code>Kiste</code> ist.",
          "Wenn ja: Entferne die Erdbeere, erhöhe <code>punkte</code> um 1 und zeige <code>\"Punkte: \"</code> mit der Zahl im Titel an.",
          "Starte und ziehe alle 4 Erdbeeren in die Kiste (rot-weiße Scheibe)."
        ],
        tipps: [
          "Die neue Abfrage gehört zum Loslassen, also 8 Leerzeichen eingerückt. Ihr Inhalt steht 12 weit.",
          "<code>if getOneActorAt(actor.getLocation(), Kiste) != None:</code>, dann <code>removeActor(actor)</code>, <code>punkte = punkte + 1</code>, <code>setTitle(\"Punkte: \" + str(punkte))</code>"
        ]
      },
      {
        titel: "Mission: Fließband", datei: "m6_s7.py", hash: "1er60mc",
        neu: `<p>Jetzt bewegen sich die Figuren. Der Fühler wandert mit, du musst nur schnell genug sein.</p>
<p>Verschiedene Figuren dürfen <b>verschiedene Funktionen</b> haben:</p>
<pre>muenze.addMouseTouchListener(gesammelt, GGMouse.lPress)
bombe.addMouseTouchListener(explodiert, GGMouse.lPress)</pre>
<p>Das <code>%</code> in <code>act</code> ist der Rest beim Teilen: Nach Spalte 9 geht es bei 0 weiter.</p>`,
        aufgabe: [
          "<code>gepflueckt</code>: Entferne die Erdbeere, ein Punkt mehr, Punkte im Titel anzeigen.",
          "<code>erschreckt</code>: Der Geist bleibt, ein Punkt weniger, Punkte im Titel anzeigen.",
          "Schließe in der Schleife beide Fühler an (linke Taste).",
          "Starte, pflücke alle 5 Erdbeeren und teste danach einen Geist."
        ],
        tipps: [
          "Die Anzeige ist in beiden Funktionen gleich: <code>setTitle(\"Punkte: \" + str(punkte))</code>.",
          "<code>beere.addMouseTouchListener(gepflueckt, GGMouse.lPress)</code> und <code>geist.addMouseTouchListener(erschreckt, GGMouse.lPress)</code>"
        ]
      },
      {
        titel: "Fehlersuche: Fühler", datei: "m6_s8.py", hash: "1c0m34t", art: "fehler",
        neu: `<p>Drei Fehler stecken in den gelben Feldern. Gehe so vor:</p>
<ol><li>Starten und die Meldung des Fehler-Doktors lesen.</li><li>Einen Fehler beheben, wieder starten.</li><li>Keine Meldung mehr? Dann testen, ob sich das Programm <b>richtig verhält</b>.</li></ol>
<p>Zur Erinnerung: <code>actor</code> ist die Figur, die angetippt wurde.</p>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte und verscheuche alle 5 Geister."],
        tipps: [
          "Zwei Fehler sind falsch geschriebene Wörter beim Fühler. Achte auf Groß und Klein.",
          "<code>addMouseTouchListener</code> (großes L), <code>GGMouse.lPress</code> (großes P), <code>removeActor(actor)</code> statt <code>geist</code>."
        ]
      },
      {
        titel: "Fehlersuche: Greifarm", datei: "m6_s9.py", hash: "4l8ozs", art: "fehler",
        neu: `<p>Vergleiche Zeile für Zeile mit dem, was du in Schritt 5 geschrieben hast:</p>
<ul><li>Wird verglichen oder gespeichert?</li><li>Hat jeder Befehl seine Klammern?</li><li>Ist jedes Ereignis auch angemeldet?</li></ul>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte und lege 2 Erdbeeren auf andere Felder. Sie müssen einrasten."],
        tipps: [
          "Zwei Fehler stehen in den ersten beiden gelben Zeilen, einer beim Fühler.",
          "<code>==</code> statt <code>=</code>, <code>mouse.getX()</code> mit Klammern, beim Fühler fehlt <code>| GGMouse.lRelease</code>."
        ]
      },
      {
        titel: "Fehlersuche: Kiste", datei: "m6_s10.py", hash: "7kbe72", art: "fehler",
        neu: `<p>Die letzte Prüfung für den Greifarm. Diesmal fehlt auch eine ganze Zeile.</p>
<ul><li>Darf die Funktion die Variable von außen verändern?</li><li>Hat jeder Befehl seine Klammern?</li><li>Passt die Bedingung? <code>== None</code> heißt: Dort ist <b>nichts</b>.</li></ul>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte und ziehe alle 4 Erdbeeren in die Kiste."],
        tipps: [
          "Die fehlende Zeile gehört ganz an den Anfang der Funktion.",
          "<code>global punkte</code> ergänzen, <code>actor.getLocation()</code> mit Klammern, <code>!= None</code> statt <code>== None</code>."
        ]
      }
    ],
    bonus: [
      "Die Erdbeere zeigt ihr zweites Bild, solange du sie festhältst (Schritt 6, <code>show(1)</code> und <code>show(0)</code>).",
      "Das Fließband wird mit jeder gepflückten Erdbeere schneller (Schritt 7, <code>setSimulationPeriod</code>).",
      "Stelle eine zweite Kiste auf. In der einen gibt es 1 Punkt, in der anderen 3."
    ]
  },
  {
    nr: 7, name: "BEDIENFELD", kapitel: "GUI-Elemente: Buttons und Texte", offen: true, hash: "11u3us9",
    story: "Das Bedienfeld des Automaten ist tot: Die Knöpfe klemmen, die Anzeigen sind dunkel. Verkabele die Knöpfe neu und bring die Leuchtschrift zurück.",
    schritte: [
      {
        titel: "Der erste Knopf", datei: "m7_s1.py", hash: "6aygh3",
        neu: `<p>Ein <code>GGButton</code> ist eine Figur, die sich drücken lässt. Ein <code>GGButtonListener</code> ist ein <b>Zuhörer</b>, der auf Knöpfe achtet. Unsere Klasse ist beides zugleich: ein Knopf, der sich selbst zuhört.</p>
<pre>class Schalter(GGButton, GGButtonListener):
    def __init__(self, bild):
        GGButton.__init__(self, bild)
        self.addButtonListener(self)

    def buttonPressed(self, button):
        setTitle("Klick!")</pre>
<p>Der Name <code>buttonPressed</code> ist fest vorgegeben. Python ruft die Funktion auf, sobald der Knopf gedrückt wird.</p>`,
        aufgabe: [
          "Ersetze in <code>buttonPressed</code> das <code>pass</code>: Schreibe mit <code>setStatusText</code> eine Meldung in die Statusleiste.",
          "Starte und drücke den roten Knopf."
        ],
        tipps: [
          "Text steht in Anführungszeichen. Den Text darfst du selbst wählen.",
          "<code>setStatusText(\"Knopf gedrueckt!\")</code>"
        ]
      },
      {
        titel: "Zwei Knöpfe", datei: "m7_s2.py", hash: "1q7zqix",
        neu: `<p>Mehrere Knöpfe können dieselbe Klasse benutzen. In <code>button</code> steht, <b>welcher</b> Knopf gedrückt wurde:</p>
<pre>def buttonPressed(self, button):
    if button == knopf_tor:
        tor.show(1)</pre>
<p><code>show(0)</code> zeigt das erste Bild einer Figur, <code>show(1)</code> das zweite.</p>`,
        aufgabe: [
          "Bei <code>knopf_an</code> zeigt die <code>lampe</code> Bild 1 (an).",
          "Bei <code>knopf_aus</code> zeigt die <code>lampe</code> Bild 0 (aus).",
          "Starte, schalte die Lampe an und wieder aus."
        ],
        tipps: [
          "Du brauchst zwei Abfragen untereinander, jede mit <code>==</code> und Doppelpunkt.",
          "<code>if button == knopf_an:</code> → <code>lampe.show(1)</code>, <code>if button == knopf_aus:</code> → <code>lampe.show(0)</code>"
        ]
      },
      {
        titel: "Steuerpult", datei: "m7_s3.py", hash: "1n4mtgg",
        neu: `<p>Wird <code>buttonPressed</code> lang, verlierst du den Überblick. Besser: Jeder Knopf ruft eine <b>eigene Funktion</b> auf.</p>
<pre>if button == knopf_hupe:
    hupen()

def hupen():
    setTitle("TUUUT")</pre>
<p><code>isMoveValid()</code> fragt: Würde der nächste Schritt noch im Fenster enden?</p>`,
        aufgabe: [
          "Ergänze in <code>buttonPressed</code>: Der Knopf <code>knopf_rechts</code> ruft <code>nachRechts()</code> auf.",
          "Schreibe die Funktion <code>nachRechts</code>. Schau dir dafür <code>nachLinks</code> an. Rechts ist die Richtung 0.",
          "Starte. Fahre erst nach links, dann bis Spalte 7."
        ],
        tipps: [
          "Kopiere im Kopf die Funktion <code>nachLinks</code> und ändere den Namen und die Zahl.",
          "<code>def nachRechts():</code>, darunter <code>pac.setDirection(0)</code>, <code>if pac.isMoveValid():</code> und darin <code>pac.move()</code>"
        ]
      },
      {
        titel: "Anzeigetafel", datei: "m7_s4.py", hash: "1oicrxl",
        neu: `<p>Ein <code>TextActor</code> ist eine Figur aus Text. Du kannst Farben und Schrift bestimmen:</p>
<pre>TextActor.__init__(self, text, Color.white, Color.blue,
                   Font("SansSerif", Font.PLAIN, 48))</pre>
<p>Reihenfolge: Text, <b>Schriftfarbe</b>, <b>Hintergrundfarbe</b>, Schrift. Bei <code>Font</code> stehen Schriftart, Stil (<code>Font.PLAIN</code> normal, <code>Font.BOLD</code> fett) und Größe.</p>
<p>Das Feld in <code>Location</code> ist der <b>Anfang</b> des Textes, der Rest läuft nach rechts weiter.</p>`,
        aufgabe: [
          "Ergänze in der Klasse: gelbe Schrift, schwarzer Hintergrund, <code>\"SansSerif\"</code>, fett, Größe 30.",
          "Setze eine Anzeige mit dem Text <code>AUTOMAT BEREIT</code> auf das Feld (1, 2)."
        ],
        tipps: [
          "Farben: <code>Color.yellow</code> und <code>Color.black</code>. Eine Anzeige erzeugst du mit <code>Anzeige(\"…\")</code>.",
          "<code>TextActor.__init__(self, text, Color.yellow, Color.black, Font(\"SansSerif\", Font.BOLD, 30))</code> und <code>addActor(Anzeige(\"AUTOMAT BEREIT\"), Location(1, 2))</code>"
        ]
      },
      {
        titel: "Punktetafel", datei: "m7_s5.py", hash: "1dcdy9g",
        neu: `<p>Der Text eines <code>TextActor</code> lässt sich nicht ändern. Du nimmst die alte Tafel weg und hängst eine neue auf:</p>
<pre>removeActorsAt(Location(5, 0))
addActor(Schild("Runde " + str(runde)), Location(5, 0))</pre>
<p><code>removeActorsAt</code> entfernt alle Figuren auf diesem Feld. Vergisst du das, liegen die Tafeln übereinander.</p>`,
        aufgabe: [
          "Entferne in <code>zeigePunkte</code> die alte Anzeige auf dem Feld (1, 1).",
          "Setze dort eine neue <code>Anzeige</code> mit <code>\"Punkte: \"</code> und der Zahl.",
          "Starte und drücke 3-mal auf den Knopf."
        ],
        tipps: [
          "Erst entfernen, dann setzen. Die Zahl wird mit <code>str(punkte)</code> zu Text.",
          "<code>removeActorsAt(Location(1, 1))</code> und <code>addActor(Anzeige(\"Punkte: \" + str(punkte)), Location(1, 1))</code>"
        ]
      },
      {
        titel: "Start und Stopp", datei: "m7_s6.py", hash: "sfove5",
        neu: `<p>Bisher stand <code>doRun()</code> immer am Ende des Programms. Du kannst es auch später aufrufen:</p>
<table><tr><td><code>doRun()</code></td><td>Das Spiel läuft: alle <code>act</code> werden aufgerufen.</td></tr><tr><td><code>doPause()</code></td><td>Das Spiel hält an.</td></tr></table>
<p>Knöpfe funktionieren auch in der Pause. Schau ans Ende des Programms: Dort steht diesmal nur <code>show()</code>.</p>`,
        aufgabe: [
          "Der grüne <code>knopf_start</code> startet das Spiel.",
          "Der rote <code>knopf_stopp</code> hält es an.",
          "Starte das Programm, lass die Geister laufen und halte sie an."
        ],
        tipps: [
          "Zwei Abfragen wie bei der Lampe, nur mit anderen Befehlen.",
          "<code>if button == knopf_start:</code> → <code>doRun()</code>, <code>if button == knopf_stopp:</code> → <code>doPause()</code>"
        ]
      },
      {
        titel: "Mission: Temporegler", datei: "m7_s7.py", hash: "uw2mf",
        neu: `<p>Ein guter Regler hat <b>Grenzen</b>. Mit <code>and</code> verbindest du zwei Bedingungen, beide müssen stimmen:</p>
<pre>if button == knopf_lauter and laut < 10:
    laut = laut + 1</pre>
<p><code>setSimulationPeriod</code> stellt die <b>Wartezeit</b> zwischen zwei Takten ein. Kleine Wartezeit = schnelles Spiel. Deshalb wird gerechnet: <code>700 - tempo * 120</code>.</p>`,
        aufgabe: [
          "Plus erhöht <code>tempo</code> um 1, aber höchstens bis 5. Minus senkt es um 1, aber höchstens bis 1. Danach wird <code>zeigeTempo()</code> aufgerufen.",
          "<code>zeigeTempo</code>: Wartezeit einstellen, alte Anzeige auf (1, 0) entfernen, neue mit <code>\"Tempo: \"</code> und der Zahl setzen.",
          "Starte. Drehe auf 5 und drücke noch einmal Plus. Drehe auf 1 und drücke noch einmal Minus."
        ],
        tipps: [
          "Erhöhen darfst du, solange <code>tempo < 5</code> ist, senken, solange <code>tempo > 1</code> ist.",
          "<code>if button == knopf_plus and tempo < 5:</code> → <code>tempo = tempo + 1</code>. In zeigeTempo: <code>setSimulationPeriod(700 - tempo * 120)</code>, dann wie bei der Punktetafel mit <code>Location(1, 0)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Lampe", datei: "m7_s8.py", hash: "jflu85", art: "fehler",
        neu: `<p>Nicht jeder Fehler gibt eine Meldung. Heißt eine vorgegebene Funktion falsch, ruft Python sie <b>nie</b> auf, und niemand beschwert sich.</p>
<p>Prüfe deshalb Namen besonders genau, wenn „einfach nichts passiert“.</p>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte, schalte die Lampe an und wieder aus."],
        tipps: [
          "Ein Fehler steht im Funktionsnamen, einer beim Vergleichen, einer beim Ausschalten.",
          "<code>buttonPressed</code> (großes P), <code>==</code> statt <code>=</code>, zum Ausschalten <code>lampe.show(0)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Punktetafel", datei: "m7_s9.py", hash: "fok6da", art: "fehler",
        neu: `<p>Hier stimmt auch die <b>Reihenfolge</b> nicht. Python arbeitet die Zeilen von oben nach unten ab. Überlege bei jeder Zeile, was danach auf dem Feld liegt.</p>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte und drücke 3-mal auf den Knopf."],
        tipps: [
          "Im ersten Feld fehlt eine Zeile. Im zweiten sind zwei Zeilen vertauscht, und Text wird mit einer Zahl verbunden.",
          "<code>global punkte</code> ergänzen, erst <code>removeActorsAt</code>, dann <code>addActor</code>, und <code>str(punkte)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Temporegler", datei: "m7_s10.py", hash: "11u3us9", art: "fehler",
        neu: `<p>Dieses Programm läuft ohne eine einzige Fehlermeldung, und trotzdem ist es falsch. Solche <b>Denkfehler</b> findest du nur durch Ausprobieren:</p>
<ul><li>Geht das Tempo wirklich nur bis 5?</li><li>Macht jeder Knopf das Richtige?</li><li>Wird es bei hohem Tempo auch schneller?</li></ul>`,
        aufgabe: ["Finde und behebe die 3 Denkfehler.", "Starte. Teste den Regler ganz oben und ganz unten, wie in Schritt 7."],
        tipps: [
          "Je ein Fehler steckt in den beiden Bedingungen und einer in der Rechnung.",
          "<code>tempo < 5</code> statt <code>&lt;= 5</code>, in der zweiten Abfrage <code>knopf_minus</code>, und <code>700 - tempo * 120</code>."
        ]
      }
    ],
    bonus: [
      "Baue bei der Punktetafel einen roten Knopf ein, der die Punkte auf 0 setzt.",
      "Gib dem Steuerpult einen blauen Knopf, der Pac zurück auf sein Startfeld bringt.",
      "Bei 10 Punkten ist die Kasse voll: Der Knopf lässt sich nicht mehr drücken (<code>setEnabled(False)</code>)."
    ]
  },
  {
    nr: 8, name: "PRÄZISION", kapitel: "Pixelkollision", offen: true, hash: "1a7fdrx",
    story: "Im Pixelfenster treffen sich Figuren fast nie auf genau demselben Pixel. Deshalb fliegt alles durcheinander hindurch. Baue die Kollisionssensoren ein, damit der Automat Berührungen erkennt.",
    schritte: [
      {
        titel: "Zusammenstoß", datei: "m8_s1.py", hash: "nmlc4y",
        neu: `<p><code>getOneActorAt</code> hilft im Pixelfenster kaum: Zwei Figuren müssten auf demselben Pixel stehen. Besser ist ein <b>Kollisions-Horcher</b>:</p>
<pre>class Crash(GGActorCollisionListener):
    def collide(self, actor1, actor2):
        actor1.turn(180)
        return 0</pre>
<p><code>collide</code> wird aufgerufen, sobald sich zwei Figuren <b>berühren</b>. <code>actor1</code> ist die Figur, die den Horcher trägt, <code>actor2</code> ihr Partner.</p>`,
        aufgabe: [
          "Entferne in <code>collide</code> die Kugel. Pac ist <code>actor1</code>, die Kugel ist <code>actor2</code>.",
          "Starte und sieh zu, wie Pac alle Kugeln frisst."
        ],
        tipps: [
          "Eine Figur entfernt sich mit <code>removeSelf()</code>.",
          "<code>actor2.removeSelf()</code>"
        ]
      },
      {
        titel: "Kollision anmelden", datei: "m8_s2.py", hash: "1o68peg",
        neu: `<p>Damit eine Berührung gemeldet wird, sind zwei Dinge nötig:</p>
<ol><li>Eine Figur bekommt den <b>Horcher</b>.</li><li>Sie erfährt, mit <b>wem</b> sie zusammenstoßen kann.</li></ol>
<pre>crash = Crash()
auto.addActorCollisionListener(crash)
auto.addCollisionActor(baum)</pre>`,
        aufgabe: [
          "Gib Pac den Horcher <code>fressen</code>.",
          "Melde die <code>kugel</code> als Kollisionspartner von Pac an.",
          "Starte."
        ],
        tipps: [
          "Beide Befehle beginnen mit <code>pac.</code>",
          "<code>pac.addActorCollisionListener(fressen)</code> und <code>pac.addCollisionActor(kugel)</code>"
        ]
      },
      {
        titel: "Partnerliste", datei: "m8_s3.py", hash: "n6s05y",
        neu: `<p>Viele Figuren merkst du dir in einer <b>Liste</b>. Mit <code>append</code> hängst du etwas an:</p>
<pre>baeume = []
baeume.append(baum)</pre>
<p>Später gehst du mit <code>for</code> durch die ganze Liste:</p>
<pre>for baum in baeume:
    auto.addCollisionActor(baum)</pre>`,
        aufgabe: [
          "Hänge in der Schleife jede Kugel an die Liste <code>kugeln</code> an.",
          "Gehe unten durch die Liste und melde jede Kugel als Partner von Pac an.",
          "Starte."
        ],
        tipps: [
          "Die erste Zeile steht noch in der Schleife (4 Leerzeichen).",
          "<code>kugeln.append(kugel)</code>, dann <code>for kugel in kugeln:</code> mit <code>pac.addCollisionActor(kugel)</code>"
        ]
      },
      {
        titel: "Verschnaufpause", datei: "m8_s4.py", hash: "1xtmbbc",
        neu: `<p>Zwei Figuren berühren sich viele Takte lang. Ohne Pause wird <code>collide</code> in <b>jedem</b> Takt aufgerufen, und alle Leben sind sofort weg.</p>
<p>Die Zahl hinter <code>return</code> ist die Pause: So viele Takte lang meldet die Figur keine Kollision mehr.</p>
<pre>return 50    # 50 Takte Ruhe</pre>`,
        aufgabe: [
          "Starte zuerst einmal und beobachte, wie schnell die Leben verschwinden.",
          "Ändere die Pause auf 30 Takte.",
          "Starte und beobachte zwei Begegnungen."
        ],
        tipps: ["Du musst nur eine Zahl ändern.", "<code>return 30</code>"]
      },
      {
        titel: "Abprallen", datei: "m8_s5.py", hash: "fzgnpo",
        neu: `<p>Prallt eine Kugel schräg an eine Wand, dreht sie nicht einfach um. Der Winkel ändert sich so:</p>
<table><tr><td>Wand links oder rechts</td><td>neue Richtung = 180 − alte Richtung</td></tr><tr><td>Wand oben oder unten</td><td>neue Richtung = 360 − alte Richtung</td></tr></table>
<p>Beispiel: Ein Ball fliegt mit 60° nach rechts unten und trifft den Boden. Danach fliegt er mit 360 − 60 = 300° nach rechts oben.</p>`,
        aufgabe: [
          "Schau dir die fertige Abfrage für links und rechts an.",
          "Ergänze die Abfrage für oben (<code>getY()</code> kleiner als 30) und unten (größer als 330).",
          "Starte. Die Kugeln müssen im Fenster bleiben."
        ],
        tipps: [
          "Übernimm die Abfrage darüber und ersetze X durch Y, 570 durch 330 und 180 durch 360.",
          "<code>if self.getY() < 30 or self.getY() > 330:</code> und darunter <code>self.setDirection(360 - self.getDirection())</code>"
        ]
      },
      {
        titel: "Fairer Treffer", datei: "m8_s6.py", hash: "8leld5",
        neu: `<p>Um jede Figur liegt ein unsichtbarer <b>Kollisionskreis</b>. Berühren sich zwei Kreise, gilt das als Treffer. Die Größe kannst du einstellen:</p>
<pre>stein.setCollisionCircle(Point(0, 0), 15)</pre>
<p><code>Point(0, 0)</code> ist die Mitte der Figur, die zweite Zahl ist der <b>Radius</b> in Pixeln. Ein zu großer Kreis ist unfair, ein zu kleiner auch.</p>`,
        aufgabe: [
          "Starte einmal: Pac wird getroffen, obwohl er weit vorbeifährt.",
          "Stelle den Radius auf 20 Pixel und starte neu."
        ],
        tipps: ["Du musst nur eine Zahl ändern.", "<code>geist.setCollisionCircle(Point(0, 0), 20)</code>"]
      },
      {
        titel: "Mission: Pillenjagd", datei: "m8_s7.py", hash: "xt4sfh",
        neu: `<p>Eine Figur muss nach dem Einsammeln nicht verschwinden. Setze sie einfach woanders hin, dann geht das Spiel endlos weiter:</p>
<pre>actor2.setLocation(Location(randint(0, 100), randint(0, 100)))</pre>
<p><code>randint(50, 550)</code> liefert eine Zufallszahl von 50 bis 550.</p>`,
        aufgabe: [
          "<code>collide</code>: ein Punkt mehr, <code>\"Punkte: \"</code> mit der Zahl in die Statusleiste, die Pille (<code>actor2</code>) an eine Zufallsstelle (x 50 bis 550, y 50 bis 310).",
          "In der Schleife: Erzeuge eine Kugel, setze sie an eine Zufallsstelle und melde sie als Partner von Pac an.",
          "Starte, klicke ins Spielfeld und friss mit den Pfeiltasten 5 Power-Pillen."
        ],
        tipps: [
          "Die Zufallsstelle sieht beide Male gleich aus: <code>Location(randint(50, 550), randint(50, 310))</code>.",
          "Oben: <code>punkte = punkte + 1</code>, <code>setStatusText(\"Punkte: \" + str(punkte))</code>, <code>actor2.setLocation(…)</code>. Unten: <code>kugel = Kugel()</code>, <code>addActor(kugel, …)</code>, <code>pac.addCollisionActor(kugel)</code>."
        ]
      },
      {
        titel: "Fehlersuche: Zusammenstoß", datei: "m8_s8.py", hash: "1nbg1zs", art: "fehler",
        neu: `<p>Hier gibt es keine Fehlermeldung, aber Pac fährt durch die Kugeln hindurch. Prüfe:</p>
<ul><li>Stimmt der vorgegebene Name der Funktion?</li><li>Wer ist <code>actor1</code>, wer <code>actor2</code>?</li><li>Ist wirklich die Kugel angemeldet, die im Fenster liegt? <code>Kugel()</code> erzeugt jedes Mal eine <b>neue</b>.</li></ul>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte. Pac muss alle Kugeln fressen."],
        tipps: [
          "Zwei Fehler stehen in der Klasse, einer in der Schleife.",
          "<code>collide</code> mit zwei l, <code>actor2.removeSelf()</code>, <code>pac.addCollisionActor(kugel)</code> mit kleinem k und ohne Klammern."
        ]
      },
      {
        titel: "Fehlersuche: Abprallen", datei: "m8_s9.py", hash: "1l0bxvw", art: "fehler",
        neu: `<p>Unterscheide <code>and</code> und <code>or</code>: Kann eine Kugel gleichzeitig ganz oben <b>und</b> ganz unten sein?</p>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte. Beide Kugeln müssen im Fenster bleiben."],
        tipps: [
          "Ein Fehler steht in der Abfrage für links und rechts, zwei stehen in der für oben und unten.",
          "<code>self.getDirection()</code> mit Klammern, <code>or</code> statt <code>and</code>, <code>360 - …</code> statt <code>360 + …</code>."
        ]
      },
      {
        titel: "Fehlersuche: Pillenjagd", datei: "m8_s10.py", hash: "1a7fdrx", art: "fehler",
        neu: `<p>Die letzte Reparatur vor deinem eigenen Spiel. Achte auf:</p>
<ul><li><code>global</code></li><li>Braucht <code>setLocation</code> zwei Zahlen oder eine <code>Location</code>?</li><li>Was steht <b>in</b> der Schleife, was danach?</li></ul>`,
        aufgabe: ["Finde und behebe die 3 Fehler.", "Starte und friss 5 Power-Pillen mit den Pfeiltasten."],
        tipps: [
          "Zwei Fehler stehen in <code>collide</code>. Der dritte ist eine Einrückung.",
          "<code>global punkte</code> ergänzen, <code>setLocation(Location(…, …))</code>, <code>pac.addCollisionActor(kugel)</code> einrücken."
        ]
      }
    ],
    bonus: [
      "Pac schnappt bei jeder Pille zu (<code>showNextSprite</code>).",
      "Billard: Die beiden Kugeln aus Schritt 5 drehen um, wenn sie sich berühren.",
      "Stelle Pac einen Geist in den Weg. Eine Berührung kostet 2 Punkte."
    ]
  },
  {
    nr: 9, name: "DEIN SPIEL", kapitel: "Projekt: Dein eigenes Spiel für den Automaten", offen: true, hash: "1iakb2m", projekt: true,
    story: "Alle Module sind repariert, nur der Bildschirm ist noch leer. Jetzt bist du dran: Der Automat bekommt <b>dein eigenes Spiel</b>. Wovon es handelt, bestimmst du. Was es können muss, steht in deinem persönlichen <b>Bauauftrag</b>.",
    schritte: [
      {
        titel: "Bauplan", datei: "m9_s1.py", hash: "7lj729",
        neu: `<p>Ab jetzt schreibst du <b>ein einziges Programm</b>, das von Schritt zu Schritt wächst. Der ganze Editor ist frei. Das Testgerät prüft in jedem Schritt ein Bauteil.</p>
<p><b>So läuft jeder Schritt:</b> aussuchen → <b>selbst programmieren</b> → testen → im <b>Projektheft</b> dokumentieren.</p>
<p>Die Angaben bei <code>makeGameGrid</code> sind der Reihe nach: Breite, Höhe, Zellgröße, Gitterfarbe und <code>False</code> (keine Navigationsleiste). Ein <b>Hintergrundbild</b> kommt als Text dazwischen, direkt vor <code>False</code>.</p>
<ul><li>Die Namen <code>punkte</code>, <code>leben</code> und <code>spielVorbei</code> müssen so bleiben. Alle anderen Namen wählst du selbst.</li>
<li>Du darfst in den Modulen 1 bis 8 nachschauen. Dort steht alles, was du brauchst.</li>
<li><b>Einfügen von außen ist gesperrt.</b> Innerhalb deines Programms darfst du kopieren.</li></ul>`,
        aufgabe: [
          "Lies deinen <b>Bauauftrag</b> oben genau durch.",
          "Suche oben deinen <b>Hintergrund</b> aus. Ändere dann <code>makeGameGrid</code> so, dass <code>\"sprites/{hg}.png\"</code> erscheint. <b>Starte</b> und schau nach.",
          "Gib deinem Spiel mit <code>setTitle</code> einen eigenen Namen. <b>Starte</b> wieder.",
          "Suche oben deinen <b>Helden</b> aus.",
          "Schreibe eine Klasse für deinen Helden (<code>\"sprites/{held}.png\"</code>) und setze <b>eine</b> Figur davon ins Fenster."
        ],
        tipps: [
          "Hintergrund: <code>makeGameGrid(600, 360, 1, None, \"sprites/bild.png\", False)</code>. Statt <code>bild</code> steht dort der Name deines Hintergrunds.",
          "Eine Klasse für eine Figur hast du in Modul 1 Schritt 2 geschrieben. Das Fenster ist 600 Pixel breit und 360 hoch.",
          "Speichere die Figur in einer Variablen, zum Beispiel <code>held</code>. Du brauchst sie später für Steuerung und Kollision."
        ]
      },
      {
        titel: "Steuerung", datei: "m9_s2.py", hash: "1g3rzs8",
        neu: `<p>{STEUER}</p><p><b>Hier nachschauen:</b> {STEUERHILFE}</p>`,
        aufgabe: ["Baue die Steuerung aus deinem Auftrag ein.", "Sorge dafür, dass der Held im Fenster bleibt.", "Starte und bewege den Helden nach links und nach rechts."],
        tipps: ["Bei Tasten: Funktion schreiben <b>und</b> bei <code>makeGameGrid</code> mit <code>keyPressed = …</code> anmelden.", "Mit <code>held.setX(held.getX() + 15)</code> rückt eine Figur 15 Pixel nach rechts. Frag vorher ab, ob dort noch Platz ist."]
      },
      {
        titel: "Ziel und Punkte", datei: "m9_s3.py", hash: "fvwow0",
        neu: `<p>Dein Held sammelt <code>{ziel}</code> ein. Jedes Teil bringt genau <b>{PP} Punkte</b>.</p><p><b>Hier nachschauen:</b> Modul 8 Schritt 1 bis 3 (Kollision) und Schritt 7 (Teil taucht woanders wieder auf).</p>`,
        aufgabe: ["Suche oben aus, was dein Held <b>einsammelt</b>.", "Schreibe eine Klasse für <code>\"sprites/{ziel}.png\"</code> und stelle mindestens 3 davon auf.", "Bei einer Berührung gibt es {PP} Punkte. Das Teil verschwindet oder taucht woanders auf.", "Zeige die Punkte in der Statusleiste an.", "Starte und sammle 3 Teile."],
        tipps: ["Du brauchst eine Klasse mit <code>GGActorCollisionListener</code>. Vergiss <code>global punkte</code> nicht.", "Sollen später mehrere Horcher zusammenarbeiten, gib den Horcher den <b>Teilen</b> und melde den Helden als ihren Partner an. Dann ist <code>actor1</code> das Teil."]
      },
      {
        titel: "Gegner", datei: "m9_s4.py", hash: "1dc6bog",
        neu: `<p>{GEGNERART}</p><p><b>Hier nachschauen:</b> {GEGNERHILFE}</p>`,
        aufgabe: ["Suche oben deinen <b>Gegner</b> aus.", "Schreibe eine Klasse für <code>\"sprites/{gegner}.png\"</code> mit einer passenden <code>act</code>-Funktion.", "Stelle mindestens {ANZAHL} Gegner auf.", "Starte und warte. Das Testgerät beobachtet die Bewegung."],
        tipps: ["Lass zuerst nur einen einzigen Gegner laufen. Klappt das, kommen die anderen dazu.", "Verschiedene Startplätze machen das Spiel spannender. Eine Schleife spart dir Schreibarbeit."]
      },
      {
        titel: "Leben", datei: "m9_s5.py", hash: "1qbex27",
        neu: `<p>Dein Held startet mit <b>{LEBEN} Leben</b>. Jede Begegnung mit einem Gegner kostet genau eins.</p><p><b>Hier nachschauen:</b> Modul 8 Schritt 4 (Verschnaufpause).</p>`,
        aufgabe: ["Setze <code>leben</code> am Anfang auf {LEBEN}.", "Ein Treffer kostet genau ein Leben, auch wenn die Berührung länger dauert.", "Zeige die Leben zusammen mit den Punkten an.", "Starte und lass dich 2-mal treffen."],
        tipps: ["Für die Gegner brauchst du einen zweiten Kollisions-Horcher. Die Zahl hinter <code>return</code> ist die Schonzeit.", "Eine eigene Funktion für die Anzeige lohnt sich: Du rufst sie nach jedem Punkt und nach jedem Treffer auf."]
      },
      {
        titel: "Spielende", datei: "m9_s6.py", hash: "1yfxtx8",
        neu: `<p>Ab <b>{SIEG} Punkten</b> ist das Spiel gewonnen, bei <b>0 Leben</b> verloren. Danach darf sich nichts mehr ändern.</p><p><b>Hier nachschauen:</b> Modul 3 Schritt 4 bis 6, Modul 7 Schritt 4 (Texte).</p>`,
        aufgabe: ["Gewonnen: Zeige groß <b>GEWONNEN</b>, setze <code>spielVorbei</code> auf <code>True</code> und halte das Spiel an.", "Verloren: dasselbe mit <b>VERLOREN</b> oder <b>GAME OVER</b>.", "Spiele zweimal: einmal gewinnen, einmal verlieren."],
        tipps: ["Prüfe nach <b>jeder</b> Änderung von Punkten oder Leben, ob das Spiel vorbei ist.", "Beide Enden machen fast dasselbe. Eine Funktion mit einem Parameter für den Text genügt."]
      },
      {
        titel: "Sonderregel", datei: "m9_s7.py", hash: "19nblvx",
        neu: `<p>{SONDER}</p><p><b>Hier nachschauen:</b> {SONDERHILFE}</p>`,
        aufgabe: ["Baue die Sonderregel aus deinem Auftrag ein.", "Teste sie. Funktioniert alles andere noch?"],
        tipps: ["Überlege zuerst: Welche Funktion wird genau in dem Moment aufgerufen, in dem die Regel wirken soll?", "Für die Bonusfigur (<code>\"sprites/{bonus}.png\"</code>) gehst du vor wie bei den Teilen, nur mit anderer Punktzahl."]
      },
      {
        titel: "Aufräumen", datei: "m9_s8.py", hash: "5hlx5f",
        neu: `<p>Gute Programme kann man auch nach Wochen noch lesen. Das Testgerät schaut sich deinen <b>Code</b> an:</p>
<ul><li>mindestens 3 Klassen</li><li>mindestens 2 eigene Funktionen außerhalb der Klassen</li><li>mindestens eine Schleife</li><li>mindestens 5 eigene Kommentare, die erklären, <b>wozu</b> etwas da ist</li><li>keine Zeile mehr als 3-mal gleich</li></ul>
<p>Jetzt ist auch die beste Zeit für <b>deine eigene Idee</b> und die Gestaltung: Trickfilm, Texte, ein zweites Level, neue Regeln.</p>`,
        aufgabe: ["Räume dein Programm auf, bis die Liste erfüllt ist.", "Baue mindestens eine eigene Idee ein, die nicht im Auftrag steht.", "Starte."],
        tipps: ["Steht dieselbe Zeile oft da? Dann gehört sie in eine Funktion oder eine Schleife.", "Mit <code>setBgImagePath(\"sprites/lavahoehle.png\")</code> wechselt der Hintergrund mitten im Spiel, zum Beispiel ab der Hälfte der Punkte."]
      },
      {
        titel: "Abnahme", datei: "m9_s9.py", hash: "11dy0l4",
        neu: `<p>Der große Test: <b>Alle Bauteile</b> müssen im selben Programm funktionieren. Du darfst mehrmals starten. Änderst du dazwischen den Code, beginnt die Prüfung von vorn.</p>`,
        aufgabe: ["Starte und spiele dein Spiel durch: steuern, sammeln, Sonderregel nutzen, <b>gewinnen</b>.", "Starte noch einmal und <b>verliere</b>.", "Speichere dein Spiel danach mit <b>SPEICHERN</b> als Datei."],
        tipps: ["In der Konsole steht, welche Bauteile schon bestätigt sind und was noch offen ist.", "Klappt etwas nicht mehr, geh zurück zu dem Schritt, in dem du es gebaut hast. Dort prüft das Testgerät nur dieses eine Bauteil."]
      },
      {
        titel: "Änderungsauftrag", datei: "m9_s10.py", hash: "1iakb2m",
        neu: `<p>Ein echter Kundenwunsch kommt immer zum Schluss. Zeig, dass du dein Programm kennst: Baue <b>eine Änderung</b> ein, die du vorher nicht kennst.</p>
<p>Diesen Schritt machst du <b>im Unterricht</b>. Deine Lehrkraft gibt dir dafür einen Freigabe-Code.</p>`,
        aufgabe: ["Lass dir den Freigabe-Code geben und gib ihn oben ein.", "Baue die Änderung ein.", "Starte und zeige, dass sie funktioniert. Erkläre danach deinen Code."],
        tipps: ["Such zuerst die Stelle, an der das Ereignis passiert: Treffer, Einsammeln, Taste oder Anzeige.", "Teste nach jeder kleinen Änderung. Mit <b>Strg + Z</b> machst du Schritte rückgängig."]
      }
    ],
    bonus: [
      "Speichere den höchsten Punktestand dieses Durchgangs und zeige ihn am Ende an.",
      "Baue ein zweites Level: Ab der Hälfte der Punkte wechselt der Hintergrund (<code>setBgImagePath</code>) und es kommen neue Gegner.",
      "Lass jemand anderen dein Spiel testen und verbessere, was nicht klar war."
    ]
  }
];
