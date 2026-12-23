# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 10: FEHLERSUCHE: KISTE
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Die Kiste fuer die Ernte
class Kiste(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/redtarget.gif")

# Wird beim Druecken, Ziehen und Loslassen aufgerufen
def beruehrt(actor, mouse, spot):
    # >>> HIER: FEHLERSUCHE! In diesem gelben Feld stecken
    #           3 Fehler.
    event = mouse.getEvent()
    if event == GGMouse.lDrag:
        actor.setPixelLocation(Point(mouse.getX(), mouse.getY()))
    if event == GGMouse.lRelease:
        actor.setLocationOffset(Point(0, 0))
        if getOneActorAt(actor.getLocation, Kiste) == None:
            removeActor(actor)
            punkte = punkte + 1
            setTitle("Punkte: " + str(punkte))

punkte = 0

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")

addActor(Kiste(), Location(8, 4))
for x in [1, 3, 5, 7]:
    beere = Erdbeere()
    addActor(beere, Location(x, 1))
    beere.addMouseTouchListener(beruehrt, GGMouse.lPress | GGMouse.lDrag | GGMouse.lRelease)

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
    w = _weg("Erdbeere")
    ruhig = _sys.modules["gamegrid"]._gegriffen[0] is None
    if not ruhig:
        return _st.get("text", "Ziehe die Erdbeeren in die Kiste.")
    if punkte != w:
        return "Es sind " + str(w) + " Erdbeeren weg, aber du hast " + str(punkte) + " Punkte. Einen Punkt gibt es nur fuer eine Erdbeere in der Kiste."
    for a in _figuren("Erdbeere"):
        if (a.getX(), a.getY()) == (8, 4):
            return "In der Kiste liegt eine Erdbeere, aber sie wird nicht eingepackt. Pruefe getOneActorAt(actor.getLocation(), Kiste)."
    if w == 4:
        return ""
    _st["text"] = "Ziehe die Erdbeeren in die Kiste (noch " + str(4 - w) + ")."
    return _st["text"]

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
            print("*** MODUL 6 REPARIERT! ***")
            print("CODEWORT:", _wort([33, 63, 43, 42, 56, 36, 39, 53, 61, 32]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
