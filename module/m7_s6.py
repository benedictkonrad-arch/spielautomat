# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 6: START UND STOPP
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Geister wandern im Kreis nach rechts
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

    def act(self):
        self.setX((self.getX() + 1) % 10)

# Ein Knopf, der sich selbst zuhoert
class Knopf(GGButton, GGButtonListener):
    def __init__(self, bild):
        GGButton.__init__(self, bild)
        self.addButtonListener(self)

    # Wird aufgerufen, wenn ein Knopf gedrueckt wird
    def buttonPressed(self, button):
        # >>> HIER: Der gruene Knopf startet das Spiel (doRun),
        #           der rote haelt es an (doPause).
        pass

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Bedienfeld")
addStatusBar(30)

for x in [1, 4, 7]:
    addActor(Geist(), Location(x, 1))
knopf_start = Knopf("sprites/button_gruen_start.gif")
knopf_stopp = Knopf("sprites/button_rot_stopp.gif")
addActor(knopf_start, Location(3, 4))
addActor(knopf_stopp, Location(6, 4))

show()

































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
    laeuft = _sys.modules["gamegrid"]._g.laeuft
    if laeuft:
        _st["lief"] = _st.get("lief", 0) + 1
    if _st.get("lief", 0) < 3:
        return "Druecke den gruenen Knopf: Die Geister sollen loslaufen."
    if laeuft:
        return "Die Geister laufen. Halte sie jetzt mit dem roten Knopf an."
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
            print("*** SCHRITT 6 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([61, 63, 61, 36, 57, 50]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
