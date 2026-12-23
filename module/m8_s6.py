# ======================================================
#  DER SPIELAUTOMAT  -  Modul 8, Schritt 6: FAIRER TREFFER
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

# Zaehlt die Treffer
class Treffer(GGActorCollisionListener):
    def collide(self, actor1, actor2):
        global treffer
        treffer = treffer + 1
        setStatusText("Treffer: " + str(treffer))
        return 30

treffer = 0

# Das Pixelfenster: 600 x 360 Pixel
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Praezision")
addStatusBar(30)
setSimulationPeriod(50)

pac = Pac()
addActor(pac, Location(50, 180), 0)
pac.addActorCollisionListener(Treffer())

for x in [200, 400]:
    geist = Geist()
    addActor(geist, Location(x, 245))
    pac.addCollisionActor(geist)
    # >>> HIER: Der Kreis um den Geist ist viel zu gross. Stelle
    #           den Radius auf 20 Pixel.
    geist.setCollisionCircle(Point(0, 0), 60)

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
    for g in _figuren("Geist"):
        if g._radius is None or g._radius < 10:
            return "Der Kollisionskreis soll einen Radius von 20 Pixel haben. Ein winziger Kreis waere auch unfair."
    if treffer > 0:
        return "Pac wird getroffen, obwohl er weit am Geist vorbeifaehrt. Verkleinere den Kollisionskreis und starte neu."
    if pac.getX() >= 500:
        return ""
    return "Pac faehrt an den Geistern vorbei. Wird er getroffen?"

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
            print("SCHRITTCODE:", _wort([53, 49, 32, 55, 60, 45, 52, 45]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
