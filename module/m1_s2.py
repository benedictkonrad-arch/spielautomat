# ======================================================
#  DER SPIELAUTOMAT  -  Modul 1, Schritt 2: PAC ERSCHEINT
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        # >>> HIER: Bild "sprites/pacman.gif" festlegen.
        #           Pac soll sich mitdrehen (True).
        pass

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat")

# >>> HIER: Setze Pac in Spalte 0, Zeile 2.
#           Blickrichtung: nach rechts (0).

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
    if len(pacs) == 0:
        return "Pac ist noch nicht im Spielfenster. Hast du ihn mit addActor hinzugefuegt?"
    if len(pacs) > 1:
        return "Es gibt mehr als einen Pac."
    p = pacs[0]
    if p.getX() != 0 or p.getY() != 2:
        return "Pac steht in Spalte " + str(p.getX()) + ", Zeile " + str(p.getY()) + ". Er soll in Spalte 0, Zeile 2 stehen."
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
            print("*** SCHRITT 2 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([35, 49, 42, 40, 45, 47]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
