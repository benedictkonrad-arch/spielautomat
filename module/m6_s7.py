# ======================================================
#  DER SPIELAUTOMAT  -  Modul 6, Schritt 7: MISSION FLIESSBAND
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Alles auf dem Fliessband faehrt nach rechts und kommt links wieder
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

    def act(self):
        self.setX((self.getX() + 1) % 10)

class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

    def act(self):
        self.setX((self.getX() + 1) % 10)

# Eine Erdbeere wurde angetippt
def gepflueckt(actor, mouse, spot):
    global punkte
    # >>> HIER: Entferne die Erdbeere, zaehle einen Punkt dazu
    #           und zeige die Punkte im Titel an.
    pass

# Ein Geist wurde angetippt
def erschreckt(actor, mouse, spot):
    global punkte
    # >>> HIER: Der Geist bleibt, aber ein Punkt wird
    #           abgezogen. Zeige die Punkte an.
    pass

punkte = 0

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Greifarm")
setSimulationPeriod(800)

for x in [0, 2, 4, 6, 8]:
    beere = Erdbeere()
    addActor(beere, Location(x, 2))
    geist = Geist()
    addActor(geist, Location(x + 1, 2))
    # >>> HIER: Schliesse beide Fuehler an (linke Taste).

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
    if _weg("Geist") > 0:
        return "Ein Geist wurde entfernt. Geister sollen auf dem Band bleiben."
    if punkte > w:
        return "Du hast mehr Punkte als gepflueckte Erdbeeren. Pruefe das Zaehlen."
    if punkte < _st.get("letzte", 0):
        _st["minus"] = True
    _st["letzte"] = punkte
    if n >= 4 and w == 0 and punkte == 0:
        return "Du klickst, aber nichts passiert. Sind die Fuehler angeschlossen?"
    if w < 5:
        return "Pfluecke alle Erdbeeren vom Band (noch " + str(5 - w) + ")."
    if "minus" not in _st:
        return "Jetzt noch der Geister-Test: Klicke einen Geist an. Das kostet einen Punkt."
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
            print("*** SCHRITT 7 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([53, 60, 32, 43, 39, 39, 60, 58, 40, 40, 51]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
