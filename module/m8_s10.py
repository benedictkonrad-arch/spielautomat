# ======================================================
#  DER SPIELAUTOMAT  -  Modul 8, Schritt 10: FEHLERSUCHE: PILLENJAGD
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *
from random import randint

# Pac laeuft immer weiter und bleibt im Fenster
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif", 2)

    def act(self):
        self.move(6)
        if self.getX() < 25 or self.getX() > 575 or self.getY() < 25 or self.getY() > 335:
            self.turn(180)
            self.move(6)

# Die Kugeln
class Kugel(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/token_0.png")

# Pfeiltasten: Richtung aendern
def onKeyPressed(e):
    keyCode = e.getKeyCode()
    if keyCode == 39:
        pac.setDirection(0)
    elif keyCode == 40:
        pac.setDirection(90)
    elif keyCode == 37:
        pac.setDirection(180)
    elif keyCode == 38:
        pac.setDirection(270)

# Gefressen: Punkt zaehlen, Pille taucht woanders wieder auf
class Sammeln(GGActorCollisionListener):
    def collide(self, actor1, actor2):
        # >>> HIER: FEHLERSUCHE! In den beiden gelben Feldern
        #           stecken zusammen 3 Fehler.
        punkte = punkte + 1
        setStatusText("Punkte: " + str(punkte))
        actor2.setLocation(randint(50, 550), randint(50, 310))
        return 5

punkte = 0

# Das Pixelfenster: 600 x 360 Pixel
makeGameGrid(600, 360, 1, None, False, keyPressed = onKeyPressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Pillenjagd")
addStatusBar(30)
setStatusText("Punkte: 0")
setSimulationPeriod(50)

pac = Pac()
addActor(pac, Location(300, 180), 0)
pac.addActorCollisionListener(Sammeln())

for i in range(6):
    # >>> HIER: (Power-Pillen)
    kugel = Kugel()
    addActor(kugel, Location(randint(50, 550), randint(50, 310)))
pac.addCollisionActor(kugel)

show()
doRun()

































# ######################################################
#  TESTGERAET DES AUTOMATEN  (Pruefmodul)
#  Ab hier bitte NICHTS aendern - du musst es nicht verstehen.
#  Es prueft dein Programm und meldet sich unten in der Konsole.
# ######################################################
# ========= PRUEFMODUL - BITTE NICHT VERAENDERN =========
import sys as _sys
try:
    _ap = _sys.modules["runner.async_parser"]
    if not hasattr(_ap, "asyncifier"):
        _ap.asyncifier = None
        _dr = _sys.modules["runner.runner"].defaultrunner
        _ns = {"_alt": _dr.serialize_traceback}
        exec("def _w(e, *r):\n    return _alt(e)", _ns)
        _dr.serialize_traceback = _ns["_w"]
except Exception:
    pass
_st = {}
def _figuren(name):
    liste = []
    for a in getActors():
        if a.__class__.__name__ == name and not a.isRemoved():
            liste.append(a)
    return liste

def _wort(z):
    w = ""
    k = "spielautomat"
    for i in range(len(z)):
        w = w + chr(z[i] ^ ord(k[i % len(k)]))
    return w

def _pruefe():
    k = _figuren("Kugel")
    if len(k) != 6:
        return "Es sollen immer 6 Power-Pillen im Fenster sein (jetzt: " + str(len(k)) + ")."
    for a in k:
        if a.getX() < 0 or a.getX() > 600 or a.getY() < 0 or a.getY() > 360:
            return "Eine Power-Pille liegt ausserhalb des Fensters. Pruefe randint."
    if punkte >= 1:
        t = _sys.modules["gamegrid"]._g.statustext
        if str(punkte) not in t:
            return "Zeige die Punkte in der Statusleiste an: setStatusText(...)."
    if punkte < 5:
        if _st["t"] > 80 and punkte == 0:
            return "Noch kein Punkt? Laufe genau ueber eine Power-Pille. Sind alle Pillen als Partner angemeldet?"
        return "Friss 5 Power-Pillen mit den Pfeiltasten (bisher: " + str(punkte) + ")."
    return ""

def _pruefmodul():
    gesagt = ""
    for t in range(4800):
        delay(250)
        if isDisposed():
            return
        _st["t"] = t
        try:
            hinweis = _pruefe()
        except Exception as fehler:
            hinweis = "Da fehlt noch etwas (" + str(fehler) + ")."
        if hinweis == "":
            print("")
            print("*** MODUL 8 REPARIERT! ***")
            print("CODEWORT:", _wort([41, 57, 44, 41, 42, 36, 39, 58, 61, 34, 41, 38]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
