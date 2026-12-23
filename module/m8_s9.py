# ======================================================
#  DER SPIELAUTOMAT  -  Modul 8, Schritt 9: FEHLERSUCHE: ABPRALLEN
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Zwei Kugeln prallen an den Raendern ab
class Kugel(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/token_0.png")

    def act(self):
        self.move(8)
        # >>> HIER: FEHLERSUCHE! In diesem gelben Feld stecken
        #           3 Fehler.
        if self.getX() < 30 or self.getX() > 570:
            self.setDirection(180 - self.getDirection)
        if self.getY() < 30 and self.getY() > 330:
            self.setDirection(360 + self.getDirection())

# Das Pixelfenster: 600 x 360 Pixel
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Praezision")
addStatusBar(30)
setSimulationPeriod(50)

addActor(Kugel(), Location(150, 180), 60)
addActor(Kugel(), Location(400, 200), 220)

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
    k = _figuren("Kugel")
    if len(k) != 2:
        return "Es sollen genau 2 Kugeln unterwegs sein."
    for a in k:
        if a.getX() < 0 or a.getX() > 600 or a.getY() < 0 or a.getY() > 360:
            _st["raus"] = "links oder rechts" if a.getX() < 0 or a.getX() > 600 else "oben oder unten"
    if "raus" in _st:
        return "Eine Kugel ist " + _st["raus"] + " aus dem Fenster gerollt. Pruefe die Bedingung und die neue Richtung. Starte dann neu."
    if _st["t"] < 28:
        return "Die Kugeln rollen. Bleiben sie im Fenster?"
    weg = 0
    for a in k:
        weg = weg + abs(a.getX() - _st.get("x" + str(id(a)), -99))
    if "ort" not in _st:
        _st["ort"] = [(a.getX(), a.getY()) for a in k]
        return "Die Kugeln rollen. Bleiben sie im Fenster?"
    if [(a.getX(), a.getY()) for a in k] == _st["ort"]:
        return "Die Kugeln stehen still."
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
            print("*** SCHRITT 9 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([52, 37, 36, 40, 37, 54, 52, 58, 43]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
