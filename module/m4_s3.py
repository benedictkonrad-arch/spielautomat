# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 3: ALIEN-PATROUILLE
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
        # >>> HIER: Weitergehen, das naechste Bild zeigen
        #           und am Rand umdrehen - diesmal mit
        #           isNearBorder().
        pass

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")

pac = Pac()
addActor(pac, Location(0, 2), 0)

# >>> HIER: Setze zwei Aliens ins Fenster:
#           Spalte 3, Zeile 1 mit Richtung 0 und
#           Spalte 6, Zeile 4 mit Richtung 180.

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
    aliens = _figuren("Alien")
    if len(aliens) != 2:
        return "Es sind " + str(len(aliens)) + " Aliens im Fenster. Es sollen genau 2 sein."
    zeilen = []
    for a in aliens:
        zeilen.append(a.getY())
    zeilen.sort()
    if zeilen != [1, 4]:
        return "Die Aliens sollen in Zeile 1 und Zeile 4 fliegen."
    fertig = 0
    blinkt = 0
    for a in aliens:
        if not a.isInGrid():
            return "Ein Alien ist aus dem Fenster geflogen. Es muss am Rand umdrehen. Starte neu."
        d = _st.setdefault(a.getY(), {"r": False, "l": False, "b": []})
        if a.getX() == 9:
            d["r"] = True
        if a.getX() == 0:
            d["l"] = True
        if a.getIdVisible() not in d["b"]:
            d["b"].append(a.getIdVisible())
        if d["r"] and d["l"]:
            fertig = fertig + 1
        if len(d["b"]) >= 2:
            blinkt = blinkt + 1
    if fertig == 2 and blinkt == 2:
        return ""
    if fertig == 2:
        return "Die Aliens drehen richtig um, aber sie blinken nicht. Fehlt self.showNextSprite()?"
    if _st["t"] > 16 and fertig == 0:
        return "Die Aliens bewegen sich nicht richtig. Stehen move() und die Rand-Abfrage in act()?"
    return "Beobachte: Beide Aliens muessen am linken UND am rechten Rand umdrehen ..."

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
            print("SCHRITTCODE:", _wort([52, 34, 44, 43, 54, 49, 58, 39, 59, 40, 47]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
