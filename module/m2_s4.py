# ======================================================
#  DER SPIELAUTOMAT  -  Modul 2, Schritt 4: RANDSCHUTZ
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Tastencodes der Pfeiltasten
LINKS = 37
OBEN = 38
RECHTS = 39
UNTEN = 40

def onKeyPressed(e):
    keyCode = e.getKeyCode()
    if keyCode == RECHTS:
        pac.setDirection(0)
    elif keyCode == LINKS:
        pac.setDirection(180)
    elif keyCode == OBEN:
        pac.setDirection(270)
    elif keyCode == UNTEN:
        pac.setDirection(90)
    # >>> HIER: Pac darf nur gehen, wenn das naechste
    #           Kaestchen im Spielfenster liegt.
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

def _mauer():
    if not pac.isInGrid():
        _st["raus"] = True
    if _st.get("raus"):
        return "Pac ist aus dem Spielfenster gelaufen! Der Randschutz fehlt oder stimmt nicht. Starte neu."
    if _st.get("mauer"):
        return ""
    d = pac.getDirection()
    x = pac.getX()
    y = pac.getY()
    aussen = (x == 9 and d == 0) or (x == 0 and d == 180) or (y == 0 and d == 270) or (y == 7 and d == 90)
    if aussen:
        _st["n"] = _st.get("n", 0) + 1
    else:
        _st["n"] = 0
    if _st["n"] >= 8:
        _st["mauer"] = True
        return ""
    return "Laufe gegen eine Wand und druecke weiter in diese Richtung. Pac muss am Rand stehen bleiben."

def _pruefe():
    return _mauer()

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
            print("*** SCHRITT 4 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([62, 49, 60, 32, 62]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
