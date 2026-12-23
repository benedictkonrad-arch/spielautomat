# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 3: STEUERPULT
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

# Ein Knopf, der sich selbst zuhoert
class Knopf(GGButton, GGButtonListener):
    def __init__(self, bild):
        GGButton.__init__(self, bild)
        self.addButtonListener(self)

    # Wird aufgerufen, wenn ein Knopf gedrueckt wird
    def buttonPressed(self, button):
        if button == knopf_links:
            nachLinks()
        # >>> HIER: Der rechte Knopf ruft nachRechts() auf.

def nachLinks():
    pac.setDirection(180)
    if pac.isMoveValid():
        pac.move()

# >>> HIER: Schreibe die Funktion nachRechts(). Sie dreht Pac
#           nach rechts (0 Grad) und bewegt ihn, wenn er darf.

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Bedienfeld")
addStatusBar(30)

pac = Pac()
addActor(pac, Location(4, 1), 0)
knopf_links = Knopf("sprites/button_links.gif")
knopf_rechts = Knopf("sprites/button_rechts.gif")
addActor(knopf_links, Location(3, 4))
addActor(knopf_rechts, Location(6, 4))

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
    x = pac.getX()
    if not pac.isInGrid():
        return "Pac ist aus dem Fenster gefahren. Pruefe isMoveValid()."
    if x <= 3:
        _st["links"] = True
    if x >= 7 and pac.getDirection() == 0:
        _st["rechts"] = True
    if "links" not in _st:
        return "Fahre Pac mit dem linken Knopf mindestens 1 Feld nach links."
    if "rechts" not in _st:
        return "Fahre Pac mit dem rechten Knopf bis Spalte 7."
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
            print("*** SCHRITT 3 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([53, 49, 33, 55, 63, 53, 32, 60, 35]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
