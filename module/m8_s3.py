# ======================================================
#  DER SPIELAUTOMAT  -  Modul 8, Schritt 3: PARTNERLISTE
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Pac faehrt hin und her
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    def act(self):
        self.move(6)
        if self.getX() >= 570 or self.getX() <= 30:
            self.turn(180)

# Die Kugeln
class Kugel(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/token_0.png")

# Wird aufgerufen, wenn sich zwei Figuren beruehren
class Fressen(GGActorCollisionListener):
    def collide(self, actor1, actor2):
        actor2.removeSelf()
        return 0

# Das Pixelfenster: 600 x 360 Pixel
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Praezision")
addStatusBar(30)
setSimulationPeriod(50)

kugeln = []
for x in range(100, 600, 100):
    kugel = Kugel()
    addActor(kugel, Location(x, 180))
    # >>> HIER: Haenge die Kugel an die Liste kugeln an.

pac = Pac()
addActor(pac, Location(30, 180), 0)
fressen = Fressen()
pac.addActorCollisionListener(fressen)
# >>> HIER: Gehe mit einer for-Schleife durch die Liste und
#           mache jede Kugel zum Kollisionspartner von Pac.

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
    n = len(_start("Kugel"))
    w = _weg("Kugel")
    if len(_figuren("Pac")) == 0:
        return "Pac ist verschwunden! actor1 ist Pac selbst, actor2 ist der Partner."
    if n == 0:
        return "Es sind keine Kugeln zu sehen."
    if w == n:
        return ""
    if w == 0 and _st["t"] > 22:
        return "Pac faehrt durch die Kugeln hindurch. Es wird keine Beruehrung gemeldet oder nichts entfernt."
    return "Pac ist unterwegs (gefressen: " + str(w) + " von " + str(n) + ")."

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
            print("SCHRITTCODE:", _wort([56, 37, 46, 32, 32, 45, 52, 51, 42, 63]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
