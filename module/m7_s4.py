# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 4: ANZEIGETAFEL
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Eine Anzeigetafel: gelbe Schrift auf Schwarz
class Anzeige(TextActor):
    def __init__(self, text):
        # >>> HIER: Rufe TextActor.__init__ auf: Schrift gelb,
        #           Hintergrund schwarz, fett, Groesse 30.
        TextActor.__init__(self, text)

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Bedienfeld")
addStatusBar(30)

# >>> HIER: Setze eine Anzeige mit dem Text  AUTOMAT BEREIT
#           auf das Feld (1, 2).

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
    h = _tafel("AUTOMAT BEREIT")
    if h != "":
        return h
    t = _figuren("Anzeige")[0]
    if (t.getX(), t.getY()) != (1, 2):
        return "Die Anzeige soll auf dem Feld (1, 2) stehen."
    if t._stil is None:
        return "Der Text ist da. Jetzt fehlen noch Farben und Schrift bei TextActor.__init__."
    if t._stil[0] != [255, 255, 0] or t._stil[1] != [0, 0, 0]:
        return "Pruefe die Farben: erst die Schrift (gelb), dann der Hintergrund (schwarz)."
    if t._stil[2] != 30 or not t._stil[3]:
        return "Pruefe die Schrift: fett (Font.BOLD) und Groesse 30."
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
            print("*** SCHRITT 4 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([63, 53, 60, 38, 36, 53, 39, 49, 36, 33, 32, 57, 54]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
