# ==============================================
#  DER SPIELAUTOMAT - Modul 1: SYSTEMSTART
#  Fehlerprotokoll: Das Startprogramm ist kaputt.
#  Finde und repariere die FUENF Fehler!
# ==============================================
from gamegrid import *

# Die Spielfigur
class Pac:
    def __init__(self):
        Actor.__init__(self, True, "sprites/pacman.gif")

    def act(self):
        # Pac soll in seiner Zeile hin und her laufen
        if self.getX() == 10:
            self.turn(180)
        if self.getX() == 0:
            self.turn(180)

# Die Geister stehen nur herum
class Geist(Actor):
    def __init__(self):
        Actor.__init__(self, "sprites/ghost.png")

# Spielfenster: 10 Kaestchen breit, 6 Kaestchen hoch, 60 Pixel
makeGameGrid(6, 10, 60, Color.white, False)
setBgColor(20, 20, 60)
setTitle("Spielautomat - Systemstart")

addActor(Pac(), Location(0, 2), 0)

# Drei Geister in Zeile 4, in den Spalten 2, 5 und 8
# (Tipp: for-Schleife)


show()
doRun()


# ====== PRUEFMODUL - NICHT VERAENDERN ======
def _pruefmodul():
    hinweis = ""
    for _ in range(60):
        delay(500)
        if isDisposed():
            return
        pacs = [a for a in getActors() if a.__class__.__name__ == "Pac"]
        geister = [a for a in getActors() if a.__class__.__name__ == "Geist"]
        groesse_ok = isInGrid(Location(9, 5)) and not isInGrid(Location(10, 5)) and not isInGrid(Location(9, 6))
        zeile4 = [g for g in geister if g.getY() == 4]
        if not groesse_ok:
            neu = "Spielfenster hat die falsche Groesse."
        elif len(pacs) != 1:
            neu = "Pac fehlt im Spielfenster."
        elif len(zeile4) != 3:
            neu = "In Zeile 4 stehen nicht genau drei Geister."
        elif pacs[0].getX() == 0 and pacs[0].getDirection() == 0 and pacs[0].getNbCycles() > 4:
            neu = "Pac bewegt sich nicht."
        elif not pacs[0].isInGrid():
            neu = "Pac ist aus dem Spielfenster gelaufen."
        elif pacs[0].getX() == 9 or pacs[0].getDirection() == 180:
            key = "10x6|" + str(len(zeile4))
            code = [127, 117, 45, 101, 40, 114, 99, 100]
            wort = ""
            for i in range(len(code)):
                wort = wort + chr(code[i] ^ ord(key[i % len(key)]))
            print("*** SYSTEMSTART ERFOLGREICH ***")
            print("CODEWORT:", wort)
            setTitle("CODEWORT: " + wort)
            return
        else:
            neu = "Pac hat den rechten Rand noch nicht erreicht ..."
        if neu != hinweis:
            hinweis = neu
            print("Pruefmodul:", hinweis)

_pruefmodul()
