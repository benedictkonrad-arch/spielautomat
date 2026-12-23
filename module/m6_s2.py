# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 2: FUENF FUEHLER
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Geister
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

# Wird aufgerufen, wenn jemand einen Geist antippt
def verscheucht(actor, mouse, spot):
    # >>> HIER: Entferne den Geist, der angetippt wurde.
    pass

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")

for x in [1, 3, 5, 7, 9]:
    geist = Geist()
    addActor(geist, Location(x, 2))
    # >>> HIER: Jeder Geist bekommt einen Maus-Fuehler
    #           (verscheucht, linke Taste druecken).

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

def _tipps():
    # Mithoerer: merkt sich jeden Klick
    if "tipps" not in _st:
        _st["tipps"] = []
        class _Lauscher:
            def mousePressed(self, e):
                _st["tipps"].append((e.getX() // 60, e.getY() // 60))
        _sys.modules["gamegrid"].g.javaMouseListeners.append(_Lauscher())
    return len(_st["tipps"])

def _start(name):
    # merkt sich alle Figuren einer Klasse mit Startplatz
    k = "start" + name
    if k not in _st:
        _st[k] = []
        for a in _figuren(name):
            _st[k].append((a, a.getX(), a.getY()))
    return _st[k]

def _weg(name):
    n = 0
    for (a, x, y) in _start(name):
        if a.isRemoved():
            n = n + 1
    return n

def _pruefe():
    n = _tipps()
    w = _weg("Geist")
    if w == 5:
        return ""
    if n >= 3 and w == 0:
        return "Du klickst, aber kein Geist verschwindet. Hat jeder Geist einen Fuehler, und entfernt verscheucht() den actor?"
    return "Klicke alle Geister an (noch " + str(5 - w) + ")."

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
            print("SCHRITTCODE:", _wort([32, 32, 60, 46, 42, 51, 48, 61]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
