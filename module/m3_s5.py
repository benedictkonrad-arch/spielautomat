# ======================================================
#  DER SPIELAUTOMAT  -  Modul 3, Schritt 5: MISSION MAMPF
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Die Geister
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

# Tastencodes der Pfeiltasten
LINKS = 37
OBEN = 38
RECHTS = 39
UNTEN = 40

punkte = 0
spielVorbei = False

def onKeyPressed(e):
    global punkte, spielVorbei
    # >>> HIER: Wenn das Spiel vorbei ist, soll die Funktion sofort enden.
    keyCode = e.getKeyCode()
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

    beere = getOneActorAt(pac.getLocation(), Erdbeere)
    if beere != None:
        beere.removeSelf()
        punkte = punkte + 1
        setStatusText("Punkte: " + str(punkte))

    geist = getOneActorAt(pac.getLocation(), Geist)
    if geist != None:
        addActor(TextActor("GAME OVER"), Location(3, 3))
        doPause()
        # >>> HIER: Merke dir, dass das Spiel jetzt vorbei ist.

makeGameGrid(10, 8, 60, Color.white, False, keyPressed = onKeyPressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Mampfmodus")
addStatusBar(30)
setStatusText("Punkte: 0")

pac = Pac()
addActor(pac, Location(0, 0))
for i in range(10):
    addActor(Erdbeere(), getRandomEmptyLocation())
for i in range(3):
    addActor(Geist(), getRandomEmptyLocation())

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
    if len(_figuren("TextActor")) > 0:
        if not spielVorbei:
            return "GAME OVER ist zu sehen, aber spielVorbei ist noch False. Setze es auf True."
        return "GAME OVER! Starte neu und weiche den Geistern aus."
    n = len(_figuren("Erdbeere"))
    if n == 0 and punkte == 10:
        return ""
    return "Mission: Friss alle 10 Erdbeeren, ohne einen Geist zu beruehren. Noch da: " + str(n)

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
            print("*** MODUL 3 REPARIERT! ***")
            print("CODEWORT:", _wort([62, 49, 36, 53, 42, 44, 58, 48, 58, 62]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
