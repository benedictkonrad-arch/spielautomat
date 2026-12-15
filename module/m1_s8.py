# ======================================================
#  DER SPIELAUTOMAT  -  Modul 1, Schritt 8: FEHLERSUCHE: STARTBILD
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    def act(self):
        self.move()
        if self.getX() == 9:
            self.turn(180)
        if self.getX() == 0:
            self.turn(180)

# Die Geister
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

    def act(self):
        self.move()
        if self.getX() == 9 or self.getX() == 0:
            self.turn(180)

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Das Spielfenster
# >>> HIER: FEHLERSUCHE! Hier stecken 3 Fehler.
makeGameGrid(10, 6, 60, Color.white, False
setBgcolor(20, 20, 60)
setTitle("Spielautomat")
addActor(Pac(), Location(2, 0), 0)
for x in [2, 5, 8]:
    addActor(Geist(), Location(x, 4))
for x in range(10):
    addActor(Erdbeere(), Location(x, 0))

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

def _pendel():
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    if not p.isInGrid():
        return "Pac ist aus dem Fenster gelaufen. Er muss am Rand umdrehen. Starte neu."
    if p.getY() != 2:
        return "Pac soll in Zeile 2 hin und her laufen. Er ist aber in Zeile " + str(p.getY()) + "."
    if "px" in _st and p.getX() == _st["px"]:
        _st["steht"] = _st.get("steht", 0) + 1
        if _st["steht"] > 12:
            return "Pac bewegt sich nicht. Steht self.move() richtig in act()?"
    else:
        _st["steht"] = 0
    _st["px"] = p.getX()
    if p.getX() == 9:
        _st["rechts"] = True
    if _st.get("rechts") and p.getX() == 0:
        _st["links"] = True
    if _st.get("links") and p.getX() >= 2:
        return ""
    return "Beobachte: Pac muss am rechten UND am linken Rand umdrehen ..."

def _pruefe():
    if getCellSize() != 60:
        return "Die Kaestchen sollen 60 Pixel gross sein."
    return _pendel()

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
            print("*** SCHRITT 8 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([63, 37, 57, 32]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
