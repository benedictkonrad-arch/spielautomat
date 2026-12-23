# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 5: EINRASTEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Wird beim Druecken, Ziehen und Loslassen aufgerufen
def beruehrt(actor, mouse, spot):
    event = mouse.getEvent()
    if event == GGMouse.lDrag:
        actor.setPixelLocation(Point(mouse.getX(), mouse.getY()))
    # >>> HIER: Beim Loslassen rastet die Erdbeere in der
    #           Mitte des Kaestchens ein.

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")

for x in [1, 3, 5]:
    beere = Erdbeere()
    addActor(beere, Location(x, 1))
    # >>> HIER: Der Fuehler soll auch das Loslassen melden.
    beere.addMouseTouchListener(beruehrt, GGMouse.lPress | GGMouse.lDrag)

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
    _tipps()
    ruhig = _sys.modules["gamegrid"]._gegriffen[0] is None
    bewegt = 0
    schief = False
    for (a, x, y) in _start("Erdbeere"):
        if (a.getX(), a.getY()) != (x, y):
            bewegt = bewegt + 1
        if a._versatz != [0, 0]:
            schief = True
    if ruhig and schief:
        return "Die Erdbeere liegt nach dem Loslassen schief. Pruefe lRelease in der Funktion UND beim Fuehler."
    if ruhig and bewegt >= 2:
        return ""
    return "Ziehe 2 Erdbeeren auf andere Felder und lass sie dort los (bisher: " + str(bewegt) + ")."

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
            print("SCHRITTCODE:", _wort([55, 34, 60, 38, 39, 42, 59, 59, 63, 43]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
