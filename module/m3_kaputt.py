# ==============================================
#  DER SPIELAUTOMAT - Modul 3: MAMPFMODUS
#  Fehlerprotokoll: Pac soll alle Erdbeeren fressen.
#  Aber die Kollisions-Erkennung spinnt ...
# ==============================================
from gamegrid import *

class Pac(Actor):
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    def act(self):
        pass

    # Kollision mit einer Erdbeere
    def fressen(self):
        beere = getOneActorAt(self.getLocation(), Geist)
        if beere != None:
            self.removeSelf()
            # Punkte zaehlen und anzeigen ...

class Erdbeere(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/strawberry.gif", 2)

class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

# Tastatur-Events (aus Modul 2 - funktioniert)
def onKeyPressed(e):
    keyCode = e.getKeyCode()
    if keyCode == 39:
        pac.setDirection(0)
    elif keyCode == 40:
        pac.setDirection(90)
    elif keyCode == 37:
        pac.setDirection(180)
    elif keyCode == 38:
        pac.setDirection(270)
    if isInGrid(pac.getNextMoveLocation()):
        pac.move()

makeGameGrid(10, 8, 60, Color.white, False, keyPressed = onKeyPressed)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Mampfmodus")
setSimulationPeriod(50)   # schneller Takt: act() wird alle 50 ms aufgerufen

pac = Pac()
addActor(pac, Location(0, 0))
for i in range(8):
    addActor(Erdbeere(), getRandomEmptyLocation())
for i in range(3):
    addActor(Geist(), getRandomEmptyLocation())

show()
doRun()


# ====== PRUEFMODUL - NICHT VERAENDERN ======
def _pruefmodul():
    gesagt = []
    for t in range(2400):
        delay(250)
        if isDisposed():
            return
        alle = getActors()
        pacs = [a for a in alle if a.__class__.__name__ == "Pac" and not a.isRemoved()]
        beeren = [a for a in alle if a.__class__.__name__ == "Erdbeere" and not a.isRemoved() and a.isVisible()]
        if len(pacs) == 0:
            if "weg" not in gesagt:
                gesagt.append("weg")
                print("Pruefmodul: Pac ist verschwunden! Wer wird da eigentlich geloescht?")
            continue
        if t == 80 and len(beeren) == 8:
            print("Pruefmodul: Noch keine Erdbeere gefressen. Wird fressen() ueberhaupt aufgerufen?")
        if len(beeren) == 0:
            key = "8-0"
            code = [117, 108, 125, 104, 107, 125, 119, 105, 101, 107]
            wort = ""
            for i in range(len(code)):
                wort = wort + chr(code[i] ^ ord(key[i % len(key)]))
            print("*** MAMPFMODUS REPARIERT ***")
            print("CODEWORT:", wort)
            setTitle("CODEWORT: " + wort)
            return

_pruefmodul()
