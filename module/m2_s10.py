# ======================================================
#  DER SPIELAUTOMAT  -  Modul 2, Schritt 10: FEHLERSUCHE: ANMELDUNG
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Spuren, die Pac mit der Leertaste legt
class Spur(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/peg_0.png")

class Chip(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/token_0.png")

class Ausgang(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/redtarget.gif")

# Tastencodes der Pfeiltasten
LINKS = 37
OBEN = 38
RECHTS = 39
UNTEN = 40

# >>> HIER: FEHLERSUCHE! In den drei gelben Feldern
#           steckt je 1 Fehler.
def onKeyPressed(e)
    keyCode = e.getKeyCode()
    if keyCode == 32:
        addActor(Spur(), pac.getLocation())
        return
    if keyCode == 72:
        pac.setLocation(Location(4, 3))
        return
    if keyCode == RECHTS:
        pac.setDirection(0)
    elif keyCode == LINKS:
        pac.setDirection(180)
    elif keyCode == OBEN:
        pac.setDirection(270)
    elif keyCode == UNTEN:
        pac.setDirection(90)
    if isInGrid(pac.getNextMoveLocation()):
        pac.move()

# Das Spielfenster hoert auf die Tastatur
# >>> HIER: (Spielfenster)
makeGameGrid(10, 8, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Steuerkreuz")
# >>> HIER: (Chip und Ausgang)
addActor(Chip(), Location(7, 9))
addActor(Ausgang(), Location(0, 0))

pac = Pac()
addActor(pac, Location(4, 3))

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

def _mission():
    ausgaenge = _figuren("Ausgang")
    chips = _figuren("Chip")
    if len(ausgaenge) == 0:
        return "Der Ausgang fehlt noch im Spielfenster."
    a = ausgaenge[0]
    if a.getX() != 0 or a.getY() != 0:
        return "Der Ausgang soll oben links liegen: Location(0, 0)."
    if not _st.get("chip"):
        if len(chips) == 0:
            return "Der Chip fehlt noch im Spielfenster."
        c = chips[0]
        if c.getX() != 9 or c.getY() != 7:
            return "Der Chip soll unten rechts liegen: Location(9, 7)."
        if pac.getX() == 9 and pac.getY() == 7:
            c.hide()
            _st["chip"] = True
            print("Pruefmodul: Chip eingesammelt! Jetzt schnell zum Ausgang oben links.")
        else:
            return "Mission: Hol den Chip unten rechts!"
    if pac.getX() == 0 and pac.getY() == 0:
        return ""
    return "Jetzt zum Ausgang oben links!"

def _pruefe():
    return _mission()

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
            print("*** MODUL 2 REPARIERT! ***")
            print("CODEWORT:", _wort([57, 63, 48, 54, 56, 40, 54, 63]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
