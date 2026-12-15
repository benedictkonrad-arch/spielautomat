# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 4: NACHSCHUB
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac - mit 2 Bildern
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/pacman.gif", 2)

    def act(self):
        self.move()
        self.showNextSprite()
        if self.getX() == 9:
            self.turn(180)
            self.setHorzMirror(True)
        if self.getX() == 0:
            self.turn(180)
            self.setHorzMirror(False)

# Die Aliens - auch mit 2 Bildern
class Alien(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/alien.gif", 2)

    def act(self):
        self.move()
        self.showNextSprite()
        if self.isNearBorder():
            self.turn(180)

# Erdbeeren auf dem Fliessband (unterste Zeile)
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

    def act(self):
        self.move()
        self.showNextSprite()
        # >>> HIER: Ist die Erdbeere aus dem Fenster gerollt?
        #           Dann soll sie verschwinden und eine neue
        #           in Spalte 0, Zeile 5 erscheinen.

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")

pac = Pac()
addActor(pac, Location(0, 2), 0)
addActor(Alien(), Location(3, 1), 0)
addActor(Alien(), Location(6, 4), 180)
addActor(Erdbeere(), Location(0, 5), 0)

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
    beeren = _figuren("Erdbeere")
    if len(beeren) == 0:
        return "Die Erdbeere ist weg und es kommt keine neue. Fehlt addActor(Erdbeere(), Location(0, 5), 0)?"
    if len(beeren) > 1:
        return "Es sind " + str(len(beeren)) + " Erdbeeren im Fenster. Es soll immer genau eine sein."
    b = beeren[0]
    if not b.isInGrid():
        _st["draussen"] = _st.get("draussen", 0) + 1
        if _st["draussen"] >= 3:
            return "Die Erdbeere ist aus dem Fenster gerollt und kommt nicht wieder."
        return "Beobachte das Fliessband ..."
    _st["draussen"] = 0
    if b.getY() != 5:
        return "Die neue Erdbeere soll in Zeile 5 erscheinen."
    ids = _st.setdefault("ids", [])
    if id(b) not in ids:
        ids.append(id(b))
    if len(ids) >= 3:
        return ""
    return "Beobachte das Fliessband: Es muessen immer neue Erdbeeren nachkommen ..."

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
            print("SCHRITTCODE:", _wort([54, 62, 45, 41, 35, 50, 55, 53, 33, 41]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
