# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 1: DAUMENKINO
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac - diesmal mit mehreren Bildern
class Pac(Actor):
    def __init__(self):
        # >>> HIER: Pac soll 2 Bilder bekommen (die Dateien
        #           pacman_0.gif und pacman_1.gif).
        Actor.__init__(self, "sprites/pacman.gif")

    def act(self):
        # >>> HIER: In jedem Takt das naechste Bild zeigen.
        pass

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")

pac = Pac()
addActor(pac, Location(4, 2))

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
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    if p.getNbSprites() < 2:
        return "Pac hat erst 1 Bild. Gib beim Erzeugen an, wie viele Bilder er hat: ..., 2)"
    bilder = _st.setdefault("bilder", [])
    if p.getIdVisible() not in bilder:
        bilder.append(p.getIdVisible())
    if len(bilder) >= 2 and _st["t"] >= 6:
        return ""
    if _st["t"] > 12:
        return "Pac zeigt immer dasselbe Bild. Steht self.showNextSprite() in der Methode act()?"
    return "Beobachte Pac ..."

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
            print("SCHRITTCODE:", _wort([53, 60, 32, 40, 33, 36, 39, 58]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
