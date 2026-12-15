# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 5: PIXELRAUM
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac (steht still und kaut)
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/pacman.gif", 2)

    def act(self):
        self.showNextSprite()

# Kugeln als Markierungen
class Kugel(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/peg_1.png")

# Das Spielfenster: 600 x 360 Kaestchen, je 1 Pixel gross
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")

# >>> HIER: Setze mit for und range 6 Kugeln in die Hoehe
#           y = 60, und zwar bei x = 50, 150, 250, ..., 550.

# >>> HIER: Setze Pac genau in die MITTE des Fensters.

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

def _kugeln():
    kugeln = _figuren("Kugel")
    if len(kugeln) != 6:
        return "Es sind " + str(len(kugeln)) + " Kugeln im Fenster. Es sollen genau 6 sein."
    pos = []
    for k in kugeln:
        pos.append((k.getX(), k.getY()))
    pos.sort()
    if pos != [(50, 60), (150, 60), (250, 60), (350, 60), (450, 60), (550, 60)]:
        return "Die Kugeln liegen auf " + str(pos) + ". Sie sollen bei y = 60 und x = 50, 150, ..., 550 liegen."
    return ""

def _pruefe():
    h = _kugeln()
    if h != "":
        return h
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt noch."
    p = pacs[0]
    if p.getX() != 300 or p.getY() != 180:
        return "Pac steht auf (" + str(p.getX()) + ", " + str(p.getY()) + "). Die Mitte von 600 x 360 ist aber woanders."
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
            print("*** SCHRITT 5 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([56, 63, 38, 55, 40, 40, 59, 53, 59, 40]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
