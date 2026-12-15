# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 6: ZEITLUPE
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/pacman.gif", 2)

    def act(self):
        # >>> HIER: Pac soll pro Takt 6 Pixel weit gehen.
        self.move()
        self.showNextSprite()

# Kugeln als Markierungen
class Kugel(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/peg_1.png")

# Das Spielfenster: 600 x 360 Kaestchen, je 1 Pixel gross
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")
# >>> HIER: Der Film ruckelt. Stelle den Takt auf
#           50 Millisekunden.

for x in range(50, 600, 100):
    addActor(Kugel(), Location(x, 60))

pac = Pac()
addActor(pac, Location(30, 180), 0)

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
    import time
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    x = p.getX()
    if (x - 30) % 6 != 0:
        _st["schritt"] = x
    if "schritt" in _st:
        return "Pac geht nicht 6 Pixel pro Takt (er stand auf x = " + str(_st["schritt"]) + "). Pruefe move(6) und starte neu."
    jetzt = time.time()
    if "start" not in _st:
        _st["start"] = jetzt
        _st["x0"] = x
    dauer = jetzt - _st["start"]
    if dauer > 3:
        v = (x - _st["x0"]) / dauer
        if v < 45:
            return "Pac ist zu langsam (nur " + str(int(v)) + " Pixel pro Sekunde). Pruefe setSimulationPeriod(50)."
        if x >= 300:
            return ""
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
            print("*** SCHRITT 6 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([41, 53, 32, 49, 62, 32, 51, 50, 42, 63]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
