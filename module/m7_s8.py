# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 8: FEHLERSUCHE: LAMPE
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
    # >>> HIER: FEHLERSUCHE! In diesem gelben Feld stecken
    #           3 Fehler.
    def buttonpressed(self, button):
        if button = knopf_an:
            lampe.show(1)
        if button == knopf_aus:
            lampe.show(1)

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

def _tipps():
    # Mithoerer: merkt sich jeden Klick
    if "tipps" not in _st:
        _st["tipps"] = []
        class _Lauscher:
            def mousePressed(self, e):
                _st["tipps"].append((e.getX() // 60, e.getY() // 60))
        _sys.modules["gamegrid"].g.javaMouseListeners.append(_Lauscher())
    return len(_st["tipps"])

def _start(name):
    # merkt sich alle Figuren einer Klasse mit Startplatz
    k = "start" + name
    if k not in _st:
        _st[k] = []
        for a in _figuren(name):
            _st[k].append((a, a.getX(), a.getY()))
    return _st[k]

def _weg(name):
    n = 0
    for (a, x, y) in _start(name):
        if a.isRemoved():
            n = n + 1
    return n

def _pruefe():
    n = _tipps()
    an = lampe.getIdVisible() == 1
    if an:
        _st["an"] = True
        rot = 0
        for f in _st["tipps"]:
            if f == (6, 4):
                rot = rot + 1
        if rot >= 2:
            return "Der rote Knopf schaltet die Lampe nicht aus. Welches Bild gehoert zu 'aus'?"
        return "Die Lampe ist an. Schalte sie jetzt mit dem roten Knopf aus."
    if "an" in _st:
        return ""
    if n >= 2:
        return "Der Knopf bewegt sich, aber die Lampe bleibt aus. Heisst die Funktion ganz genau buttonPressed?"
    return "Schalte die Lampe mit dem gruenen Knopf an."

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
            print("SCHRITTCODE:", _wort([58, 35, 38, 41, 37, 36, 39, 54, 46, 35, 37]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
