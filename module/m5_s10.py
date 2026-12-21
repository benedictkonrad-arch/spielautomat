# ======================================================
#  DER SPIELAUTOMAT  -  Modul 5, Schritt 10: FEHLERSUCHE: GEISTERJAGD
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *
from random import randint

# Die Geister spuken zufaellig herum
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

    def act(self):
        if randint(0, 2) == 0:
            self.setDirection(90 * randint(0, 3))
        if self.isMoveValid():
            self.move()

# Wird bei jedem Mausklick aufgerufen
def onMousePressed(e):
    # >>> HIER: FEHLERSUCHE! In diesem gelben Feld stecken
    #           3 Fehler.
    pos = toLocationInGrid(e.getX(), e.getY())
    geist = getOneActorAt(pos, Geist)
    if geist != None:
        removeActor(geist)
    punkte = punkte + 1
    setTitle("Punkte: " + punkte)

punkte = 0

# Das Spielfenster - jetzt mit Maus
makeGameGrid(10, 6, 60, Color.white, False, mousePressed = onMousePressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Mausklick")

setSimulationPeriod(500)
for i in range(10):
    addActor(Geist(), Location(randint(0, 9), randint(0, 5)))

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

def _klicks():
    # Mithoerer: merkt sich jedes angeklickte Kaestchen
    if "klicks" not in _st:
        _st["klicks"] = []
        # Klicks vor dem Einschalten des Mithoerers: schon gesetzte Erdbeeren gelten als angeklickt
        for a in _figuren("Erdbeere"):
            _st["klicks"].append((a.getX(), a.getY()))
        import sys
        class _Lauscher:
            def mousePressed(self, e):
                _st["klicks"].append((e.getX() // 60, e.getY() // 60))
        _g = sys.modules["gamegrid"].g
        _g.javaMouseListeners.append(_Lauscher())
        _g.isMouseEnabled = True     # damit der Mithoerer auch ohne angeschlossene Maus Klicks bekommt
    return _st["klicks"]

def _felder(name):
    zahl = {}
    for a in _figuren(name):
        k = (a.getX(), a.getY())
        zahl[k] = zahl.get(k, 0) + 1
    return zahl

def _taub(k):
    if len(k) >= 2:
        return "Du klickst, aber im Spiel passiert nichts. Ist die Maus angeschlossen? In makeGameGrid muss mousePressed = onMousePressed stehen."
    return ""

def _doppelt():
    b = _felder("Erdbeere")
    for f in b:
        if b[f] > 1:
            return "Auf Feld " + str(f) + " liegen " + str(b[f]) + " Erdbeeren uebereinander. Setze nur dann eine, wenn das Feld frei ist (getOneActorAt(pos) == None)."
    return ""

def _falscher_ort(k):
    for f in _felder("Erdbeere"):
        if f not in k:
            return "Die Erdbeere auf Feld " + str(f) + " liegt nicht dort, wo du geklickt hast. Pruefe toLocationInGrid(e.getX(), e.getY())."
    return ""

def _ernte(k):
    if "alle" not in _st:
        _st["alle"] = {}
    for a in _figuren("Erdbeere"):
        _st["alle"][id(a)] = a
    weg = 0
    for a in _st["alle"].values():
        if a.isRemoved():
            weg = weg + 1
    if len(_st["alle"]) == 0:
        h = _taub(k)
        if h != "":
            return h
    h = _doppelt()
    if h != "":
        return h
    h = _falscher_ort(k)
    if h != "":
        return h
    if len(_st["alle"]) < 3:
        return "Setze mit Klicks mindestens 3 Erdbeeren (bisher: " + str(len(_st["alle"])) + ")."
    if weg < 2:
        return "Klicke jetzt auf 2 Erdbeeren, um sie zu ernten (geerntet: " + str(weg) + ")."
    return ""
def _jagd():
    _klicks()
    geister = len(_figuren("Geist"))
    gefangen = 10 - geister
    if punkte != gefangen:
        return "Du hast " + str(punkte) + " Punkte, aber " + str(gefangen) + " Geister gefangen. Einen Punkt gibt es nur fuer einen getroffenen Geist."
    if gefangen == 0 and len(_st["klicks"]) >= 3:
        return "Du klickst, aber kein Geist verschwindet. Triffst du die Geister? Pruefe getOneActorAt(pos, Geist)."
    if geister > 0:
        return "Fange alle Geister mit der Maus (noch " + str(geister) + ")."
    return ""

def _pruefe():
    return _jagd()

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
            print("*** MODUL 5 REPARIERT! ***")
            print("CODEWORT:", _wort([55, 63, 57, 53, 41, 45, 62, 56, 38, 46, 42]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
