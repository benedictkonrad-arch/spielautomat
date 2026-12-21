# ======================================================
#  DER SPIELAUTOMAT  -  Modul 5, Schritt 9: FEHLERSUCHE: UMZUG
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    def act(self):
        # >>> HIER: FEHLERSUCHE! In den gelben Feldern stecken
        #           zusammen 3 Fehler.
        beere = getOneActorAt(self.getLocation(), erdbeere)
        if beere != None:
            removeActor(beere)

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Bei Mausklick: die Figur auf dem Feld merken
def onMousePressed(e):
    # >>> HIER: (Klick)
    pos = toLocationInGrid(e.getX(), e.getY())
    figur = getOneActorAt(pos, Pac)

# Bei gedrueckter Maustaste und Bewegung
def onMouseDragged(e):
    # >>> HIER: (Ziehen)
    if figur == None:
        pass
    figur.setLocation(toLocationInGrid(e.getX(), e.getY()))

figur = None

# Das Spielfenster - Maus klicken und ziehen
makeGameGrid(10, 6, 60, Color.white, False, mousePressed = onMousePressed,
             mouseDragged = onMouseDragged)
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

def _futter():
    if "start" not in _st:
        _st["start"] = []
        for a in getActors():
            _st["start"].append((a, a.getX(), a.getY()))
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    for (a, x, y) in _st["start"]:
        if not a.isRemoved() and not a.isInGrid():
            return "Eine Figur wurde aus dem Fenster gezogen. Ziehe nur innerhalb des Fensters und starte neu."
        if a.__class__.__name__ == "Erdbeere" and not a.isRemoved() and (a.getX(), a.getY()) != (x, y):
            return "Eine Erdbeere wurde verschoben. Nur Pac darf gezogen werden: getOneActorAt(pos, Pac)."
    beeren = _figuren("Erdbeere")
    if len(beeren) == 0:
        return ""
    for b in beeren:
        if (b.getX(), b.getY()) == (p.getX(), p.getY()):
            _st["satt"] = _st.get("satt", 0) + 1
            if _st["satt"] >= 3:
                return "Pac steht auf einer Erdbeere, frisst sie aber nicht. Pruefe act() von Pac."
            return "Pac steht auf einer Erdbeere ..."
    _st["satt"] = 0
    return "Ziehe Pac mit der Maus ueber alle Erdbeeren (noch " + str(len(beeren)) + ")."

def _pruefe():
    return _futter()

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
            print("SCHRITTCODE:", _wort([32, 51, 33, 48, 46, 42, 52, 38, 61, 40]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
