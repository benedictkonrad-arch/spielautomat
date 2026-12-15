# ======================================================
#  DER SPIELAUTOMAT  -  Modul 2, Schritt 1: TASTEN BELAUSCHEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Diese Funktion wird bei JEDEM Tastendruck aufgerufen.
def onKeyPressed(e):
    # >>> HIER: Hole den Tastencode mit e.getKeyCode()
    #           und gib ihn mit print aus.
    pass

# >>> HIER: Melde die Funktion beim Spielfenster an:
#           keyPressed = onKeyPressed
makeGameGrid(10, 8, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Steuerkreuz")

pac = Pac()
addActor(pac, Location(4, 3))

# >>> HIER: Trage die Tastencodes ein, die du
#           herausgefunden hast.
LINKS = 0
OBEN = 0
RECHTS = 0
UNTEN = 0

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
    werte = [LINKS, OBEN, RECHTS, UNTEN]
    if werte == [0, 0, 0, 0]:
        return "Klicke ins Spielfenster, druecke die Pfeiltasten und lies die Codes in der Konsole ab. Trage sie bei LINKS, OBEN, RECHTS, UNTEN ein und starte neu."
    if werte != [37, 38, 39, 40]:
        return "Mindestens ein Tastencode stimmt noch nicht. Pruefe deine Werte."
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
            print("*** SCHRITT 1 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([39, 49, 58, 49, 45, 53, 32, 38]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
