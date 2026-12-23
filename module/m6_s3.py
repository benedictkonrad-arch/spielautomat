# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 3: ZWEI TASTEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Links: Erdbeere reift. Rechts: Erdbeere wird geerntet.
def beruehrt(actor, mouse, spot):
    event = mouse.getEvent()
    if event == GGMouse.lPress:
        actor.showNextSprite()
    # >>> HIER: Bei der rechten Taste (GGMouse.rPress) wird
    #           die Erdbeere entfernt.

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")

for x in [2, 4, 6, 8]:
    beere = Erdbeere()
    addActor(beere, Location(x, 2))
    # >>> HIER: Der Fuehler soll auf BEIDE Tasten hoeren.
    beere.addMouseTouchListener(beruehrt, GGMouse.lPress)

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
    w = _weg("Erdbeere")
    for a in _figuren("Erdbeere"):
        if a.getIdVisible() == 1:
            _st["reif"] = True
    if "reif" not in _st:
        return "Klicke eine Erdbeere mit der linken Taste an: Sie reift."
    if w < 2:
        if n >= 5 and w == 0:
            return "Mit der rechten Taste passiert nichts. Pruefe die Abfrage auf GGMouse.rPress und den Fuehler (lPress | rPress)."
        return "Ernte jetzt 2 Erdbeeren mit der rechten Taste (geerntet: " + str(w) + ")."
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
            print("*** SCHRITT 3 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([49, 53, 32, 33, 36, 32, 48, 58, 43, 40, 51]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
