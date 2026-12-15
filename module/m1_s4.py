# ======================================================
#  DER SPIELAUTOMAT  -  Modul 1, Schritt 4: ERDBEERREIHE
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Die Geister
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat")

addActor(Pac(), Location(0, 2), 0)
for x in [2, 5, 8]:
    addActor(Geist(), Location(x, 4))

# >>> HIER: Lege mit for und range in JEDE Spalte von
#           Zeile 0 eine Erdbeere (Spalten 0 bis 9).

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

def _reihe():
    beeren = _figuren("Erdbeere")
    if len(beeren) != 10:
        return "Es liegen " + str(len(beeren)) + " Erdbeeren im Fenster. Es sollen genau 10 sein."
    xs = []
    for b in beeren:
        if b.getY() != 0:
            return "Alle Erdbeeren sollen in Zeile 0 liegen."
        xs.append(b.getX())
    xs.sort()
    if xs != list(range(10)):
        return "In jeder Spalte von 0 bis 9 soll genau eine Erdbeere liegen."
    return ""

def _pruefe():
    return _reihe()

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
            print("SCHRITTCODE:", _wort([60, 50, 58, 49, 39, 46, 39, 54]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
