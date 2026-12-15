# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 2: SPIEGELBILD
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac - mit 2 Bildern
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/pacman.gif", 2)

    def act(self):
        self.move()
        self.showNextSprite()
        # >>> HIER: Am rechten Rand (Spalte 9): umdrehen
        #           und das Bild spiegeln.
        # >>> HIER: Am linken Rand (Spalte 0): umdrehen
        #           und wieder normal anzeigen.

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")

pac = Pac()
addActor(pac, Location(0, 2), 0)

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

def _spiegel():
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    if not p.isInGrid():
        return "Pac ist aus dem Fenster gelaufen. Er muss am Rand umdrehen. Starte neu."
    if p.getDirection() == 180 and not p.isHorzMirror():
        return "Pac laeuft nach links, schaut aber nach rechts - er laeuft rueckwaerts! Spiegle ihn mit setHorzMirror(True)."
    if p.getDirection() == 0 and p.isHorzMirror():
        return "Pac laeuft nach rechts, ist aber noch gespiegelt. Am linken Rand: setHorzMirror(False)."
    if p.getX() == 9:
        _st["rechts"] = True
    if _st.get("rechts") and p.getX() == 0:
        _st["links"] = True
    if _st.get("links") and p.getX() >= 2:
        return ""
    return "Beobachte: Pac muss am rechten UND am linken Rand umdrehen ..."

def _pruefe():
    return _spiegel()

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
            print("SCHRITTCODE:", _wort([56, 53, 33, 55, 56, 54, 48, 58, 43, 40]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
