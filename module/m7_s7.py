# ======================================================
#  DER SPIELAUTOMAT  -  Modul 7, Schritt 7: MISSION TEMPOREGLER
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Die Geister wandern im Kreis nach rechts
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

    def act(self):
        self.setX((self.getX() + 1) % 10)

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
        global tempo
        # >>> HIER: Plus erhoeht das Tempo um 1, aber nur bis 5.
        #           Minus senkt es um 1, aber nur bis 1.
        #           Rufe danach zeigeTempo() auf.
        pass

# Stellt das Tempo ein und zeigt es auf dem Feld (1, 0) an
def zeigeTempo():
    # >>> HIER: Stelle die Wartezeit auf 700 - tempo * 120.
    #           Zeige "Tempo: " und die Zahl auf dem Feld (1, 0).
    pass

tempo = 3

# Das Spielfenster
makeGameGrid(10, 6, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Bedienfeld")
addStatusBar(30)

for x in [1, 4, 7]:
    addActor(Geist(), Location(x, 2))
knopf_minus = Knopf("sprites/button_blau_minus.gif")
knopf_plus = Knopf("sprites/button_gruen_plus.gif")
addActor(knopf_minus, Location(3, 4))
addActor(knopf_plus, Location(6, 4))
zeigeTempo()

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
    if "horch" not in _st:
        _st["horch"] = True
        class _Lauscher:
            def mousePressed(self, e):
                f = (e.getX() // 60, e.getY() // 60)
                if f == (6, 4) and tempo == 5:
                    _st["oben"] = True
                if f == (3, 4) and tempo == 1:
                    _st["unten"] = True
        _sys.modules["gamegrid"].g.javaMouseListeners.append(_Lauscher())
    if tempo > 5 or tempo < 1:
        return "Das Tempo ist jetzt " + str(tempo) + ". Erlaubt ist nur 1 bis 5. Starte neu und pruefe die Bedingungen."
    h = _tafel("Tempo: " + str(tempo))
    if h != "":
        return h
    if _sys.modules["gamegrid"]._g.periode != 700 - tempo * 120:
        return "Die Geister laufen nicht mit dem richtigen Tempo. Die Wartezeit soll 700 - tempo * 120 sein."
    if tempo == 5:
        _st["voll"] = True
    if "voll" not in _st:
        return "Drehe das Tempo mit dem Plus-Knopf auf 5 (jetzt: " + str(tempo) + ")."
    if "oben" not in _st:
        return "Druecke noch einmal auf Plus: Das Tempo muss bei 5 bleiben."
    if tempo != 1:
        return "Drehe das Tempo mit dem Minus-Knopf auf 1 (jetzt: " + str(tempo) + ")."
    if "unten" not in _st:
        return "Druecke noch einmal auf Minus: Das Tempo muss bei 1 bleiben."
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
            print("*** SCHRITT 7 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([55, 34, 44, 45, 62, 36, 50, 56, 42, 63]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
