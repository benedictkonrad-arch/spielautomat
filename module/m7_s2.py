# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 2: ZWEI KNOEPFE
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Ein Knopf, der sich selbst zuhoert
class Knopf(GGButton, GGButtonListener):
    def __init__(self, bild):
        GGButton.__init__(self, bild)
        self.addButtonListener(self)

    # Wird aufgerufen, wenn ein Knopf gedrueckt wird
    def buttonPressed(self, button):
        # >>> HIER: Der gruene Knopf schaltet die Lampe an
        #           (Bild 1), der rote schaltet sie aus (Bild 0).
        pass

# Die Lampe: Bild 0 = aus, Bild 1 = an
class Lampe(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/peg.png", 2)

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Bedienfeld")
addStatusBar(30)

lampe = Lampe()
addActor(lampe, Location(4, 1))
knopf_an = Knopf("sprites/button_gruen.gif")
knopf_aus = Knopf("sprites/button_rot.gif")
addActor(knopf_an, Location(2, 4))
addActor(knopf_aus, Location(6, 4))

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
    an = lampe.getIdVisible() == 1
    if an:
        _st["an"] = True
    if "an" not in _st:
        return "Schalte die Lampe mit dem gruenen Knopf an."
    if an:
        return "Die Lampe ist an. Schalte sie jetzt mit dem roten Knopf aus."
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
            print("*** SCHRITT 2 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([63, 57, 42, 45, 56, 50, 54, 60, 46, 33, 53, 49, 33]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
