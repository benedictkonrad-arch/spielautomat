# ======================================================
#  DER SPIELAUTOMAT  -  Modul 8, Schritt 4: VERSCHNAUFPAUSE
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

# Die Geister
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

# Jeder Treffer kostet ein Leben
class Treffer(GGActorCollisionListener):
    def collide(self, actor1, actor2):
        global leben
        leben = leben - 1
        setStatusText("Leben: " + str(leben))
        # >>> HIER: Nach einem Treffer sollen 30 Takte lang
        #           keine Kollisionen gemeldet werden.
        return 0

leben = 9

# Das Pixelfenster: 600 x 360 Pixel
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Praezision")
addStatusBar(30)
setSimulationPeriod(50)
setStatusText("Leben: " + str(leben))

geist = Geist()
addActor(geist, Location(300, 180))
pac = Pac()
addActor(pac, Location(50, 180), 0)
pac.addActorCollisionListener(Treffer())
pac.addCollisionActor(geist)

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
    alt = _st.get("leben", 9)
    if leben != alt:
        if alt - leben > 1 or _st["t"] - _st.get("zuletzt", -99) < 6:
            _st["dauer"] = True
        _st["zuletzt"] = _st["t"]
        _st["leben"] = leben
    if "dauer" in _st:
        return "Eine einzige Begegnung kostet mehrere Leben! Gib mit return eine laengere Pause zurueck und starte neu."
    if leben > 7:
        return "Beobachte die Leben: Pac begegnet dem Geist (Treffer: " + str(9 - leben) + " von 2)."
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
            print("*** SCHRITT 4 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([50, 36, 44, 40, 60, 32, 32, 39, 42]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
