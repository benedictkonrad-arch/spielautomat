# ======================================================
#  DER SPIELAUTOMAT  -  Modul 2, Schritt 3: ALLE RICHTUNGEN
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
    # >>> HIER: Ergaenze mit elif die Richtungen
    #           LINKS (180), OBEN (270) und UNTEN (90).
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

def _richtungen():
    x = pac.getX()
    y = pac.getY()
    if "x" in _st:
        if x > _st["x"]:
            _st["rechts"] = True
        if x < _st["x"]:
            _st["links"] = True
        if y < _st["y"]:
            _st["oben"] = True
        if y > _st["y"]:
            _st["unten"] = True
    _st["x"] = x
    _st["y"] = y
    fehlt = []
    for r in ["rechts", "links", "oben", "unten"]:
        if not _st.get(r):
            fehlt.append(r)
    if len(fehlt) == 0:
        return ""
    return "Steuere Pac in jede Richtung. Es fehlt noch: " + ", ".join(fehlt)

def _pruefe():
    return _richtungen()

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
            print("*** SCHRITT 3 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([33, 57, 42, 45, 56, 52, 59, 51]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
