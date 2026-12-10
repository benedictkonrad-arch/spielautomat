# ======================================================
#  DER SPIELAUTOMAT  -  Modul 1, Schritt 1: SPIELFENSTER
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *

# Das Spielfenster
# >>> HIER: Erzeuge ein Spielfenster: 10 Kaestchen breit, 6 Kaestchen hoch,
#           60 Pixel pro Kaestchen, weisses Gitter, ohne Buttons.

# >>> HIER: Hintergrundfarbe dunkelblau (20, 20, 60) und Titel "Spielautomat"

show()
doRun()

































# ######################################################
#  TESTGERAET DES AUTOMATEN  (Pruefmodul)
#  Ab hier bitte NICHTS aendern - du musst es nicht verstehen.
#  Es prueft dein Programm und meldet sich unten in der Konsole.
# ######################################################
# ========= PRUEFMODUL - BITTE NICHT VERAENDERN =========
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
    if not isInGrid(Location(9, 5)) or isInGrid(Location(10, 5)) or isInGrid(Location(9, 6)):
        return "Das Spielfenster soll 10 Kaestchen breit und 6 Kaestchen hoch sein."
    if getCellSize() != 60:
        return "Die Kaestchen sollen 60 Pixel gross sein."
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
            print("*** SCHRITT 1 GESCHAFFT! ***")
            print("SCHRITTCODE:", _wort([53, 53, 39, 54, 56, 36, 39]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
