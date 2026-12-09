# ==============================================
#  DER SPIELAUTOMAT - Modul 2: STEUERKREUZ
#  Fehlerprotokoll: Das Steuerkreuz ist kaputt.
#  Pac reagiert nicht richtig auf die Pfeiltasten.
# ==============================================
from gamegrid import *

class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

class Chip(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/token_0.png")

class Ausgang(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/redtarget.gif")

# Tastatur-Events
def onKeyPressed(e):
    keyCode = e.getKeyCode()
    if keyCode == 39:      # nach rechts
        pac.setDirection(0)
    elif keyCode == 40:    # nach unten
        pac.setDirection(270)
    # links und oben fehlen noch ...
    pac.move()

makeGameGrid(10, 8, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Steuerkreuz")

pac = Pac()
addActor(pac, Location(4, 3))
addActor(Chip(), Location(9, 7))
addActor(Ausgang(), Location(0, 0))

show()
doRun()


# ====== PRUEFMODUL - NICHT VERAENDERN ======
def _pruefmodul():
    chip_da = True
    gesagt = []
    start = (pac.getX(), pac.getY())
    for t in range(2400):
        delay(250)
        if isDisposed():
            return
        if not pac.isInGrid():
            if "rand" not in gesagt:
                gesagt.append("rand")
                print("Pruefmodul: Pac ist aus dem Spielfenster gelaufen! Starte neu.")
            continue
        if t == 60 and (pac.getX(), pac.getY()) == start:
            print("Pruefmodul: Pac reagiert nicht. Klicke ins Spielfenster und druecke Pfeiltasten.")
            print("            Hoert das Spielfenster ueberhaupt auf die Tastatur?")
        x, y = pac.getX(), pac.getY()
        if chip_da and x == 9 and y == 7:
            chip_da = False
            for a in getActors():
                if a.__class__.__name__ == "Chip":
                    a.hide()
            print("Pruefmodul: Chip eingesammelt! Jetzt zum Ausgang oben links.")
        if not chip_da and x == 0 and y == 0:
            key = "9-7-0-0"
            code = [115, 98, 110, 126, 100, 100, 115, 114]
            wort = ""
            for i in range(len(code)):
                wort = wort + chr(code[i] ^ ord(key[i % len(key)]))
            print("*** STEUERKREUZ REPARIERT ***")
            print("CODEWORT:", wort)
            setTitle("CODEWORT: " + wort)
            return

_pruefmodul()
