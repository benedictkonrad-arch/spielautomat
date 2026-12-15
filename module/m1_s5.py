# ======================================================
#  DER SPIELAUTOMAT  -  Modul 1, Schritt 5: PAC LAEUFT
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    # act() wird in jedem Takt automatisch aufgerufen
    def act(self):
        # >>> HIER: Pac soll in jedem Takt ein Kaestchen
        #           weitergehen.
        pass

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
for x in range(10):
    addActor(Erdbeere(), Location(x, 0))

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
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    if p.getX() >= 3 or not p.isInGrid():
        return ""
    if _st["t"] > 12:
        return "Pac bewegt sich noch nicht. Steht self.move() in der Methode act()?"
    return "Beobachte Pac ..."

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
            print("*** SCHRITT 5 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([49, 53, 62, 32, 43, 52, 59, 51]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
