# ======================================================
#  DER SPIELAUTOMAT  -  Modul 1, Schritt 9: FEHLERSUCHE: SCHLEIFEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    def act(self):
        self.move()
        if self.getX() == 9:
            self.turn(180)
        if self.getX() == 0:
            self.turn(180)

# Die Geister
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

    def act(self):
        self.move()
        if self.getX() == 9 or self.getX() == 0:
            self.turn(180)

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat")

addActor(Pac(), Location(0, 2), 0)
# >>> HIER: FEHLERSUCHE! Hier stecken 3 Fehler.
for x in [2, 5, 8]
    addActor(Geist(), Location(x, 4))
for x in range(9):
addActor(Erdbeere(), Location(x, 0))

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

def _reihe():
    beeren = _figuren("Erdbeere")
    if len(beeren) != 10:
        return "Es liegen " + str(len(beeren)) + " Erdbeeren im Fenster. Es sollen genau 10 sein."
    xs = []
    for b in beeren:
        if b.getY() != 0:
            return "Alle Erdbeeren sollen in Zeile 0 liegen."
        xs.append(b.getX())
    xs.sort()
    if xs != list(range(10)):
        return "In jeder Spalte von 0 bis 9 soll genau eine Erdbeere liegen."
    return ""
def _tanz():
    geister = _figuren("Geist")
    if len(geister) != 3:
        return "Es sollen genau 3 Geister im Fenster sein."
    fertig = 0
    for g in geister:
        if not g.isInGrid():
            return "Ein Geist ist aus dem Fenster gelaufen. Er muss am Rand umdrehen. Starte neu."
        if g.getY() != 4:
            return "Die Geister sollen in Zeile 4 bleiben."
        d = _st.setdefault(id(g), {})
        if g.getX() == 9:
            d["r"] = True
        if g.getX() == 0:
            d["l"] = True
        if d.get("r") and d.get("l"):
            fertig = fertig + 1
    if fertig == 3:
        return ""
    if _st["t"] > 16 and fertig == 0:
        return "Die Geister bewegen sich noch nicht richtig. Steht self.move() in act()?"
    return "Beobachte: Jeder Geist muss rechts UND links umdrehen ..."

def _pruefe():
    h = _reihe()
    if h != "":
        return h
    return _tanz()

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
            print("SCHRITTCODE:", _wort([56, 49, 44, 35, 41, 51, 63, 53, 40, 41]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
