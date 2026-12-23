# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 9: FEHLERSUCHE: PUNKTETAFEL
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Eine Anzeigetafel: gelbe Schrift auf Schwarz
class Anzeige(TextActor):
    def __init__(self, text):
        TextActor.__init__(self, text, Color.yellow, Color.black, Font("SansSerif", Font.BOLD, 30))

# Ein Knopf, der sich selbst zuhoert
class Knopf(GGButton, GGButtonListener):
    def __init__(self, bild):
        GGButton.__init__(self, bild)
        self.addButtonListener(self)

    # Wird aufgerufen, wenn ein Knopf gedrueckt wird
    def buttonPressed(self, button):
        # >>> HIER: FEHLERSUCHE! In den beiden gelben Feldern
        #           stecken zusammen 3 Fehler.
        punkte = punkte + 1
        zeigePunkte()

# Zeigt die aktuellen Punkte auf dem Feld (1, 1) an
def zeigePunkte():
    # >>> HIER: (Anzeige)
    addActor(Anzeige("Punkte: " + punkte), Location(1, 1))
    removeActorsAt(Location(1, 1))

punkte = 0

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Bedienfeld")
addStatusBar(30)

knopf_plus = Knopf("sprites/button_plus.gif")
addActor(knopf_plus, Location(4, 4))
zeigePunkte()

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

def _tafel(soll):
    t = _figuren("Anzeige")
    if len(t) == 0:
        return "Es ist keine Anzeige zu sehen."
    if len(t) > 1:
        return "Es liegen " + str(len(t)) + " Anzeigen uebereinander. Entferne zuerst die alte (removeActorsAt)."
    if t[0].getText() != soll:
        return "Auf der Anzeige steht '" + t[0].getText() + "', richtig waere '" + soll + "'."
    return ""

def _pruefe():
    if len(_figuren("Anzeige")) == 0:
        return "Die Anzeige ist gleich wieder weg. In welcher Reihenfolge muss entfernt und gesetzt werden?"
    h = _tafel("Punkte: " + str(punkte))
    if h != "":
        return h
    if punkte < 3:
        return "Druecke den Knopf 3-mal (bisher: " + str(punkte) + ")."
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
            print("SCHRITTCODE:", _wort([63, 63, 44, 49, 39, 46, 57, 54, 42, 35]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
