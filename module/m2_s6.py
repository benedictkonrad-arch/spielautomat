# ======================================================
#  DER SPIELAUTOMAT  -  Modul 2, Schritt 6: HEIMWEG
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Spuren, die Pac mit der Leertaste legt
class Spur(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/peg_0.png")

# Tastencodes der Pfeiltasten
LINKS = 37
OBEN = 38
RECHTS = 39
UNTEN = 40

def onKeyPressed(e):
    keyCode = e.getKeyCode()
    if keyCode == 32:
        addActor(Spur(), pac.getLocation())
        return
    # >>> HIER: Bei der Taste H (Code 72) springt Pac
    #           zurueck nach Hause: Location(4, 3).
    if keyCode == RECHTS:
        pac.setDirection(0)
    elif keyCode == LINKS:
        pac.setDirection(180)
    elif keyCode == OBEN:
        pac.setDirection(270)
    elif keyCode == UNTEN:
        pac.setDirection(90)
    if isInGrid(pac.getNextMoveLocation()):
        pac.move()

# Das Spielfenster hoert auf die Tastatur
makeGameGrid(10, 8, 60, Color.white, False, keyPressed = onKeyPressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Steuerkreuz")

pac = Pac()
addActor(pac, Location(4, 3))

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
    x = pac.getX()
    y = pac.getY()
    if "x" in _st:
        weit = abs(_st["x"] - 4) + abs(_st["y"] - 3)
        if x == 4 and y == 3 and weit >= 3:
            return ""
    _st["x"] = x
    _st["y"] = y
    return "Laufe mindestens 3 Kaestchen weg und druecke dann H."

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
            print("*** SCHRITT 6 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([49, 53, 40, 40, 41, 47]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
