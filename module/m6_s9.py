# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 9: FEHLERSUCHE: GREIFARM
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
    # >>> HIER: FEHLERSUCHE! In den beiden gelben Feldern
    #           stecken zusammen 3 Fehler.
    if event = GGMouse.lDrag:
        actor.setPixelLocation(Point(mouse.getX, mouse.getY()))
    if event == GGMouse.lRelease:
        actor.setLocationOffset(Point(0, 0))

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")

for x in [1, 3, 5]:
    beere = Erdbeere()
    addActor(beere, Location(x, 1))
    # >>> HIER: (Fuehler)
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
    for (a, x, y) in _start("Erdbeere"):
        if (a.getX(), a.getY()) != (x, y):
            bewegt = bewegt + 1
        if ruhig and a._versatz != [0, 0]:
            return "Die Erdbeere rastet nicht ein. Meldet der Fuehler auch das Loslassen?"
    if ruhig and bewegt >= 2:
        return ""
    return "Ziehe 2 Erdbeeren auf andere Felder (bisher: " + str(bewegt) + ")."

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
            print("*** SCHRITT 9 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([32, 51, 33, 40, 37, 36, 39, 59, 42, 33]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
