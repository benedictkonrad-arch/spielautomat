# Eigenes gamegrid (Teilmenge von TigerJython/WebTigerPython) fuer Skulpt.
# Zeichnen, Warten und Ereignisse erledigt das JavaScript-Modul _gg.
import _gg
import random as _random


class Color:
    def __init__(self, r, g, b):
        self.r = r
        self.g = g
        self.b = b

Color.white = Color(255, 255, 255)
Color.black = Color(0, 0, 0)
Color.red = Color(255, 0, 0)
Color.green = Color(0, 200, 0)
Color.blue = Color(0, 0, 255)
Color.yellow = Color(255, 255, 0)
Color.gray = Color(128, 128, 128)
Color.lightGray = Color(200, 200, 200)
Color.orange = Color(255, 165, 0)


def _farbe(c):
    if c is None or c is False:
        return None
    if isinstance(c, Color):
        return [c.r, c.g, c.b]
    return None


class Location:
    def __init__(self, x, y):
        self.x = int(x)
        self.y = int(y)

    def getX(self):
        return self.x

    def getY(self):
        return self.y

    def __eq__(self, o):
        return isinstance(o, Location) and self.x == o.x and self.y == o.y

    def __ne__(self, o):
        return not self.__eq__(o)

    def __hash__(self):
        return self.x * 10007 + self.y

    def __str__(self):
        return "(" + str(self.x) + ", " + str(self.y) + ")"

    def __repr__(self):
        return self.__str__()

    def getNeighbourLocation(self, richtung):
        d = int(round(richtung / 45.0)) % 8
        dx = [1, 1, 0, -1, -1, -1, 0, 1][d]
        dy = [0, 1, 1, 1, 0, -1, -1, -1][d]
        return Location(self.x + dx, self.y + dy)

    getAdjacentLocation = getNeighbourLocation


class WindowNotInitialized(Exception):
    pass


def _fenster():
    if not _g.da:
        raise WindowNotInitialized("Es gibt noch kein Spielfenster (makeGameGrid fehlt)")


class _Spiel:
    def __init__(self):
        self.da = False
        self.breite = 10
        self.hoehe = 10
        self.zelle = 60
        self.gitter = None
        self.hg = [255, 255, 255]
        self.akteure = []
        self.periode = 200
        self.laeuft = False
        self.titel = ""
        self.tasten = None
        self.maus = {}

_g = _Spiel()


class Actor(object):
    def __init__(self, *args):
        a = list(args)
        self._drehbar = False
        if len(a) > 0 and (a[0] is True or a[0] is False):
            self._drehbar = a.pop(0)
        self._bild = a[0] if len(a) > 0 else None
        self._anzahl = a[1] if len(a) > 1 else 1
        self._id = 0
        self._richtung = 0
        self._ort = None
        self._weg = False
        self._hspiegel = False
        self._vspiegel = False
        self._versteckt = False

    def act(self):
        pass

    # Ort
    def getX(self):
        return self._ort.x

    def getY(self):
        return self._ort.y

    def getLocation(self):
        return Location(self._ort.x, self._ort.y)

    def setLocation(self, ort):
        self._ort = Location(ort.x, ort.y)

    def setX(self, x):
        self._ort = Location(x, self._ort.y)

    def setY(self, y):
        self._ort = Location(self._ort.x, y)

    def isInGrid(self):
        return isInGrid(self._ort)

    def isNearBorder(self):
        o = self._ort
        return o.x == 0 or o.y == 0 or o.x == _g.breite - 1 or o.y == _g.hoehe - 1

    # Richtung und Bewegung
    def getDirection(self):
        return self._richtung

    def setDirection(self, r):
        self._richtung = r % 360

    def turn(self, w):
        self._richtung = (self._richtung + w) % 360

    def getNextMoveLocation(self):
        return self._ort.getNeighbourLocation(self._richtung)

    def isMoveValid(self):
        return isInGrid(self.getNextMoveLocation())

    def move(self, schritte=None):
        if schritte is None and _g.zelle == 1:
            schritte = 5
        if schritte is not None and schritte != 1 or _g.zelle == 1:
            import math
            w = math.radians(self._richtung)
            self._ort = Location(int(round(self._ort.x + schritte * math.cos(w))), int(round(self._ort.y + schritte * math.sin(w))))
        else:
            self._ort = self.getNextMoveLocation()

    # Bilder
    def showNextSprite(self):
        self._id = (self._id + 1) % self._anzahl

    def show(self, i=0):
        self._id = i % self._anzahl
        self._versteckt = False

    def hide(self):
        self._versteckt = True

    def isVisible(self):
        return not self._versteckt

    def getNbSprites(self):
        return self._anzahl

    def getIdVisible(self):
        return self._id

    def setHorzMirror(self, b):
        self._hspiegel = b

    def isHorzMirror(self):
        return self._hspiegel

    def setVertMirror(self, b):
        self._vspiegel = b

    # Entfernen
    def removeSelf(self):
        removeActor(self)

    def isRemoved(self):
        return self._weg


class TextActor(Actor):
    def __init__(self, text, *rest):
        Actor.__init__(self, "TEXT:" + str(text))
        self._text = str(text)

    def getText(self):
        return self._text


class _Mithoerer:
    def __init__(self):
        self.javaMouseListeners = []
        self.isMouseEnabled = False

g = _Mithoerer()


def addStatusBar(hoehe=30):
    _gg.status(True, "")


def setStatusText(text, *rest):
    _gg.status(True, str(text))


def makeGameGrid(breite, hoehe, zelle=60, gitter=None, *rest, **ereignisse):
    _g.breite = breite
    _g.hoehe = hoehe
    _g.zelle = zelle
    _g.gitter = _farbe(gitter)
    _g.akteure = []
    g.javaMouseListeners = []
    _g.tasten = ereignisse.get("keyPressed")
    _g.maus = {}
    for k in ["mousePressed", "mouseReleased", "mouseDragged"]:
        if ereignisse.get(k) is not None:
            _g.maus[k] = ereignisse.get(k)
    _g.da = True
    _gg.setup(breite, hoehe, zelle, _g.gitter)
    _gg.ereignisse(_verteile)
    _zeichne()


def setBgColor(*f):
    _fenster()
    if len(f) == 1:
        _g.hg = _farbe(f[0])
    else:
        _g.hg = [f[0], f[1], f[2]]
    _zeichne()


def setTitle(t):
    _g.titel = str(t)
    _gg.titel(_g.titel)


def setSimulationPeriod(ms):
    _g.periode = ms
    _gg.periode(ms)


def getCellSize():
    return _g.zelle


def getNbHorzCells():
    return _g.breite


def getNbVertCells():
    return _g.hoehe


def isInGrid(ort):
    return 0 <= ort.x < _g.breite and 0 <= ort.y < _g.hoehe


def addActor(akteur, ort, richtung=None):
    _fenster()
    akteur._ort = Location(ort.x, ort.y)
    if richtung is not None:
        akteur._richtung = richtung % 360
    akteur._weg = False
    _g.akteure.append(akteur)
    _zeichne()


def removeActor(akteur):
    if akteur is None or akteur._weg:
        return
    akteur._weg = True
    if akteur in _g.akteure:
        _g.akteure.remove(akteur)
    _zeichne()


def removeAllActors():
    for a in list(_g.akteure):
        removeActor(a)


def getActors(klasse=None):
    if klasse is None:
        return list(_g.akteure)
    return [a for a in _g.akteure if isinstance(a, klasse)]


def getActorsAt(ort, klasse=None):
    return [a for a in getActors(klasse) if a._ort.x == ort.x and a._ort.y == ort.y]


def getOneActorAt(ort, klasse=None):
    l = getActorsAt(ort, klasse)
    if len(l) == 0:
        return None
    return l[-1]


def getRandomEmptyLocation():
    frei = []
    for x in range(_g.breite):
        for y in range(_g.hoehe):
            if len(getActorsAt(Location(x, y))) == 0:
                frei.append(Location(x, y))
    if len(frei) == 0:
        return None
    return _random.choice(frei)


def toLocationInGrid(x, y):
    return Location(x // _g.zelle, y // _g.zelle)


class _Ereignis:
    def __init__(self, a, b, c):
        self._a = a
        self._b = b
        self._c = c

    def getKeyCode(self):
        return self._a

    def getX(self):
        return self._a

    def getY(self):
        return self._b

    def getButton(self):
        return self._c


def _verteile(art, a, b, c):
    if art == "keyPressed":
        f = _g.tasten
    else:
        f = _g.maus.get(art)
    if art == "mousePressed":
        for l in list(g.javaMouseListeners):
            l.mousePressed(_Ereignis(a, b, c))
    if f is not None:
        f(_Ereignis(a, b, c))
        _zeichne()


def _tick():
    for a in list(_g.akteure):
        if not a._weg:
            a.act()
    _zeichne()


def _zeichne():
    if not _g.da:
        return
    daten = []
    for a in _g.akteure:
        if a._versteckt:
            continue
        daten.append([a._bild, a._ort.x, a._ort.y, a._richtung, a._drehbar, a._id, a._hspiegel, a._vspiegel])
    _gg.zeichne(_g.hg, daten)


def show():
    _zeichne()


def doRun():
    _fenster()
    _g.laeuft = True
    _gg.starteTakt(_tick, _g.periode)


def doPause():
    _g.laeuft = False
    _gg.stoppeTakt()


def isRunningGame():
    return _g.laeuft


def delay(ms):
    _gg.schlafe(ms)


def isDisposed():
    return _gg.beendet()


def refresh():
    _zeichne()
