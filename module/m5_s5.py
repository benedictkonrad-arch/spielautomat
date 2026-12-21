# ======================================================
#  DER SPIELAUTOMAT  -  Modul 5, Schritt 5: UMZUG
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

# Bei Mausklick: die Figur auf dem Feld merken
def onMousePressed(e):
    global figur
    pos = toLocationInGrid(e.getX(), e.getY())
    figur = getOneActorAt(pos)

# Bei gedrueckter Maustaste und Bewegung
def onMouseDragged(e):
    # >>> HIER: Ist keine Figur gemerkt (None), passiert
    #           nichts (return). Sonst kommt die Figur auf
    #           das Kaestchen unter der Maus.
    pass

figur = None

# Das Spielfenster - Maus klicken und ziehen
# >>> HIER: Schliesse auch das Ziehen an:
#           mouseDragged = onMouseDragged
makeGameGrid(10, 6, 60, Color.white, False, mousePressed = onMousePressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Mausklick")

addActor(Pac(), Location(0, 2), 0)
for x in [2, 4, 6, 8]:
    addActor(Erdbeere(), Location(x, 2))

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

def _umzug():
    if "start" not in _st:
        _st["start"] = []
        for a in getActors():
            _st["start"].append((a, a.getX(), a.getY()))
    for (a, x, y) in _st["start"]:
        if not a.isRemoved() and not a.isInGrid():
            return "Eine Figur wurde aus dem Fenster gezogen. Ziehe nur innerhalb des Fensters und starte neu."
    for (a, x, y) in _st["start"]:
        if not a.isRemoved() and abs(a.getX() - x) + abs(a.getY() - y) >= 2:
            return ""
    return "Ziehe eine Figur mit gedrueckter Maustaste mindestens 2 Felder weit."

def _pruefe():
    return _umzug()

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
            print("*** SCHRITT 5 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([32, 51, 33, 44, 41, 35, 48, 38]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
