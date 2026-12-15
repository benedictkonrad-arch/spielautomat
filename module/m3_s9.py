# ======================================================
#  DER SPIELAUTOMAT  -  Modul 3, Schritt 9: FEHLERSUCHE: ZAEHLEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Die Erdbeeren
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
    # >>> HIER: FEHLERSUCHE! In den drei gelben Feldern
    #           steckt je 1 Fehler.
    global spielVorbei
    if spielVorbei:
        return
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
        # >>> HIER: (Gewonnen)
        if punkte = 10:
            addActor(TextActor("GEWONNEN"), Location(3, 3))
            doPause()
            spielVorbei = True

    geist = getOneActorAt(pac.getLocation(), Geist)
    if geist != None:
        addActor(TextActor("GAME OVER"), Location(3, 3))
        doPause()
        spielVorbei = True

makeGameGrid(10, 8, 60, Color.white, False, keyPressed = onKeyPressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Mampfmodus")
addStatusBar(30)
setStatusText("Punkte: 0")

pac = Pac()
addActor(pac, Location(0, 0))
# >>> HIER: (Erdbeeren)
for i in range(11):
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

def _fressen(mind):
    if len(_figuren("Pac")) == 0:
        return "Pac ist verschwunden! Wer wird bei removeSelf() eigentlich geloescht?"
    n = len(_figuren("Erdbeere"))
    _st["max"] = max(_st.get("max", 0), n)
    if _st["max"] > 10:
        return "Am Anfang liegen " + str(_st["max"]) + " Erdbeeren im Fenster. Es sollen genau 10 sein."
    gefressen = 10 - n
    if gefressen < mind:
        return "Friss mindestens " + str(mind) + " Erdbeeren und beobachte die Statusleiste."
    if punkte != gefressen:
        return "Die Variable punkte ist " + str(punkte) + ", gefressen hast du aber " + str(gefressen) + " Erdbeeren."
    return ""

def _pruefe():
    return _fressen(3)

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
            print("SCHRITTCODE:", _wort([35, 57, 39, 63, 41, 53, 33, 49]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
