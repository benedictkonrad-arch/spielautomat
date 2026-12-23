# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 1: ANTIPPEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Wird aufgerufen, wenn jemand die Erdbeere antippt
def beruehrt(actor, mouse, spot):
    actor.showNextSprite()

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")

beere = Erdbeere()
addActor(beere, Location(4, 2))

# >>> HIER: Gib der Erdbeere einen Maus-Fuehler. Er ruft
#           beruehrt auf, sobald die linke Taste gedrueckt wird.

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
    b = _figuren("Erdbeere")[0]
    if b.getIdVisible() != _st.get("bild", 0):
        _st["bild"] = b.getIdVisible()
        _st["wechsel"] = _st.get("wechsel", 0) + 1
    if _st.get("wechsel", 0) >= 2:
        return ""
    if n >= 2 and _st.get("wechsel", 0) == 0:
        return "Du klickst, aber die Erdbeere reagiert nicht. Hat sie schon einen Maus-Fuehler (addMouseTouchListener)?"
    return "Klicke die Erdbeere 2-mal an. Bei jedem Klick wechselt sie ihr Bild."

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
            print("*** SCHRITT 1 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([53, 57, 39, 34, 41, 51, 38, 36, 38, 57, 59, 49]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
