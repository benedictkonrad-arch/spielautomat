# ======================================================
#  DER SPIELAUTOMAT  -  Modul 5, Schritt 3: PLATZ FREI?
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Erdbeeren
class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

# Wird bei jedem Mausklick aufgerufen
def onMousePressed(e):
    pos = toLocationInGrid(e.getX(), e.getY())
    # >>> HIER: Setze nur dann eine Erdbeere, wenn auf dem
    #           Feld noch nichts liegt.
    addActor(Erdbeere(), pos)

# Das Spielfenster - jetzt mit Maus
makeGameGrid(10, 6, 60, Color.white, False, mousePressed = onMousePressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Mausklick")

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

def _pruefe():
    k = _klicks()
    h = _doppelt()
    if h != "":
        return h
    b = _felder("Erdbeere")
    if len(b) < 3:
        return "Setze mit Klicks Erdbeeren auf mindestens 3 Felder (bisher: " + str(len(b)) + ")."
    for f in b:
        if k.count(f) >= 2:
            return ""
    return "Klicke jetzt noch einmal auf ein Feld, auf dem schon eine Erdbeere liegt."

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
            print("SCHRITTCODE:", _wort([35, 60, 40, 49, 54, 54, 52, 38, 59]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
