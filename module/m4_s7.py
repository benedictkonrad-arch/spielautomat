# ======================================================
#  DER SPIELAUTOMAT  -  Modul 4, Schritt 7: MISSION TRICKFILM
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Spielfigur Pac
class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/pacman.gif", 2)

    def act(self):
        self.move(6)
        self.showNextSprite()
        # >>> HIER: Umdrehen, wenn Pac 30 Pixel oder weniger
        #           vom rechten Rand weg ist ...
        if self.getX() == 9:
            self.turn(180)
            self.setHorzMirror(True)
        # >>> HIER: ... und 30 Pixel oder weniger vom
        #           linken Rand.
        if self.getX() == 0:
            self.turn(180)
            self.setHorzMirror(False)

# Kugeln als Markierungen
class Kugel(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/peg_1.png")

# Das Spielfenster: 600 x 360 Kaestchen, je 1 Pixel gross
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Trickfilm")
setSimulationPeriod(50)

for x in range(50, 600, 100):
    addActor(Kugel(), Location(x, 60))

pac = Pac()
addActor(pac, Location(30, 180), 0)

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

def _film(spiegel):
    import time
    pacs = _figuren("Pac")
    if len(pacs) != 1:
        return "Pac fehlt."
    p = pacs[0]
    if "wende" not in _st:
        # jede Wende von Pac genau mitschreiben (x-Position)
        _st["wende"] = []
        def _wende(self, w):
            _st["wende"].append(self.getX())
            Actor.turn(self, w)
        Pac.turn = _wende
    if getCellSize() != 1:
        return "Die Kaestchen sollen 1 Pixel gross sein."
    if not p.isInGrid():
        return "Pac ist aus dem Fenster gelaufen. Er soll 30 Pixel vor dem Rand umdrehen. Starte neu."
    if spiegel:
        if p.getDirection() == 180 and not p.isHorzMirror():
            return "Pac laeuft nach links, schaut aber nach rechts - er laeuft rueckwaerts!"
        if p.getDirection() == 0 and p.isHorzMirror():
            return "Pac laeuft nach rechts, ist aber noch gespiegelt."
    x = p.getX()
    if (x - 30) % 6 != 0:
        _st["schritt"] = x
    if "schritt" in _st:
        return "Pac geht nicht 6 Pixel pro Takt (er stand auf x = " + str(_st["schritt"]) + "). Pruefe move(6) und starte neu."
    jetzt = time.time()
    if "start" not in _st:
        _st["start"] = jetzt
        _st["x0"] = x
    w = _st["wende"]
    if len(w) >= 1 and w[0] != 570:
        if w[0] > 570:
            return "Pac dreht rechts zu spaet um (bei x = " + str(w[0]) + "). Er soll umdrehen, sobald er 30 Pixel oder weniger vom Rand (600) weg ist. Starte neu."
        return "Pac dreht rechts zu frueh um (bei x = " + str(w[0]) + "). Er soll erst 30 Pixel vor dem Rand (600) umdrehen. Starte neu."
    if len(w) >= 2 and w[1] != 30:
        if w[1] < 30:
            return "Pac dreht links zu spaet um (bei x = " + str(w[1]) + "). Er soll umdrehen, sobald er 30 Pixel oder weniger vom Rand (0) weg ist. Starte neu."
        return "Pac dreht links zu frueh um (bei x = " + str(w[1]) + "). Er soll erst 30 Pixel vor dem Rand (0) umdrehen. Starte neu."
    if len(w) == 0:
        dauer = jetzt - _st["start"]
        if dauer > 3:
            v = (x - _st["x0"]) / dauer
            if v < 45:
                return "Pac ist zu langsam (nur " + str(int(v)) + " Pixel pro Sekunde). Pruefe setSimulationPeriod(50)."
        return "Beobachte: Pac muss am rechten Rand umdrehen ..."
    if "t1" not in _st:
        _st["t1"] = jetzt
        if jetzt - _st["start"] > 14:
            _st["langsam"] = True
    if _st.get("langsam"):
        return "Pac war zu langsam. Pruefe setSimulationPeriod(50) und starte neu."
    if len(w) == 1:
        return "Beobachte: ... und jetzt am linken Rand ..."
    if p.getDirection() == 0 and x >= 100:
        return ""
    return "Fast geschafft ..."

def _pruefe():
    return _film(False)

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
            print("*** SCHRITT 7 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([32, 36, 60, 43, 56, 44, 52, 58]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
