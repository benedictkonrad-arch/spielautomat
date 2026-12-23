# ======================================================
#  DER SPIELAUTOMAT  -  Modul 9, Schritt 9: ABNAHME
#  Was zu tun ist, steht links im HANDBUCH.
#  Aendere nur die Stellen mit  >>> HIER
# ======================================================
from gamegrid import *
from random import randint

# ---- Spielstand (Namen so lassen) ----
punkte = 0
leben = 0
spielVorbei = False

# ---- Deine Klassen ----


# ---- Deine Funktionen ----


# ---- Spielfenster ----
makeGameGrid(600, 360, 1, None, False)
setBgColor(20, 20, 60)
setTitle("Mein Spiel")
addStatusBar(30)
setSimulationPeriod(50)

# ---- Figuren aufstellen ----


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

_gg9 = _sys.modules["gamegrid"]
_fertig = []
for _n in _A["teile"]:
    _fertig.append(_n)
_st["tasten"] = []
_st["hoch"] = 0

def _teil(name):
    if name not in _fertig:
        _fertig.append(name)
        print("BAUTEIL OK: " + name)

def _bildname(a):
    return str(a._bild).lower().split("/")[-1].split(".")[0]

def _fig(name):
    liste = []
    for a in getActors():
        if _bildname(a) == name and not a._weg and not a._versteckt:
            liste.append(a)
    return liste

def _anzeige():
    # alles, was gerade zu lesen ist
    t = _gg9._g.statustext
    for a in getActors():
        if isinstance(a, TextActor):
            t = t + " | " + a.getText()
    return t

def _auswerten(h):
    w = _st.get("warte")
    if w is None:
        return
    dx = h.getX() - w[2]
    if abs(dx) < 5:
        return
    seite = "links" if dx < 0 else "rechts"
    if w[0] == "taste":
        codes = {"pfeile": {37: "links", 39: "rechts"}, "wasd": {65: "links", 68: "rechts"}}[_A["steuer"]]
        if codes.get(w[1]) == seite:
            _st[seite] = True
        elif w[1] not in codes and w[1] not in [38, 40, 87, 83]:
            _st["andere"] = True
    else:
        _st[seite] = True
    _st["warte"] = None

def _horch(wann, art, a, b, c):
    h = _fig(_A["held"])
    if art == "keyPressed" and wann == "vor":
        _st["vorher"] = [leben, _gg9._g.laeuft]
    if art == "keyPressed" and wann == "nach":
        _st["tasten"].append([a, _st["vorher"][0], leben, _st["vorher"][1], _gg9._g.laeuft])
    if len(h) == 0:
        return
    h = h[0]
    if wann == "nach":
        if art == "mouseDragged" and _A["steuer"] == "maus" and "zug" in _st:
            z = _st["zug"]
            if abs(h.getX() - a) < 45 and abs(h.getY() - b) < 45 and abs(h.getX() - z[0]) + abs(h.getY() - z[1]) >= 100:
                _st["gezogen"] = True
        return
    _auswerten(h)
    if art == "keyPressed" and _A["steuer"] in ["pfeile", "wasd"]:
        _st["warte"] = ["taste", a, h.getX()]
    if art == "mousePressed":
        _st["zug"] = [h.getX(), h.getY()]
        if _A["steuer"] == "knoepfe" and isinstance(_gg9._figur_unter(a, b, True), GGButton):
            _st["warte"] = ["knopf", 0, h.getX()]
_gg9._g.horch.append(_horch)

def _beobachte():
    if "p" not in _st:
        _st["p"] = punkte
        _st["l"] = leben
        _st["pstart"] = punkte
        _st["lstart"] = leben
        _st["periode"] = _gg9._g.periode
        _st["treffer"] = []
        _st["ziele"] = len(_fig(_A["ziel"]))
        _st["gstart"] = len(_fig(_A["gegner"]))
        _st["spur"] = {}
    _st["dp"] = punkte - _st["p"]
    _st["dl"] = leben - _st["l"]
    _st["palt"] = _st["p"]
    _st["p"] = punkte
    _st["l"] = leben
    if _st["dl"] < 0:
        _st["treffer"].append([_st["t"], _st["dl"]])
    h = _fig(_A["held"])
    if len(h) > 0:
        _auswerten(h[0])
        ort = (h[0].getX(), h[0].getY())
        if "platz" not in _st:
            _st["platz"] = ort
        _st["ortalt"] = _st.get("ort", ort)
        _st["ort"] = ort

def _c_fenster():
    da = str(_gg9._g.hgname).lower().split("/")[-1].split(".")[0]
    if da != _A["hg"]:
        return "Fenster: Dein Hintergrund (sprites/" + _A["hg"] + ".png) ist noch nicht zu sehen. Passe makeGameGrid an."
    if _gg9._g.titel == "Mein Spiel":
        return "Fenster: Gib deinem Spiel noch einen eigenen Namen (setTitle)."
    _teil("fenster")
    return ""

def _c_held():
    h = _fig(_A["held"])
    if len(h) == 0:
        return "Dein Held (sprites/" + _A["held"] + ".png) ist nicht zu sehen."
    if len(h) > 1:
        return "Dein Held ist " + str(len(h)) + "-mal da. Es soll nur einen geben."
    if h[0].getX() < 0 or h[0].getX() > 600 or h[0].getY() < 0 or h[0].getY() > 360:
        return "Dein Held steht ausserhalb des Fensters."
    _teil("held")
    return ""

def _c_steuerung():
    if len(_fig(_A["held"])) == 0:
        return "Dein Held (sprites/" + _A["held"] + ".png) ist nicht zu sehen."
    if _A["steuer"] == "maus":
        if "gezogen" in _st:
            _teil("steuerung")
            return ""
        return "Steuerung: Ziehe deinen Helden mit gedrueckter Maustaste weit durchs Fenster."
    if "links" in _st and "rechts" in _st:
        _teil("steuerung")
        return ""
    if _A["steuer"] == "knoepfe":
        n = 0
        for a in getActors():
            if isinstance(a, GGButton):
                n = n + 1
        if n < 2:
            return "Steuerung: Es fehlen Knoepfe im Spielfeld (mindestens links und rechts)."
        wie = "den Knoepfen"
    elif _A["steuer"] == "wasd":
        wie = "A und D"
    else:
        wie = "den Pfeiltasten"
    if "andere" in _st:
        return "Steuerung: Dein Held reagiert auf andere Tasten. Im Auftrag stehen " + ("W A S D." if _A["steuer"] == "wasd" else "die Pfeiltasten.")
    fehlt = "rechts" if "links" in _st else "links"
    return "Steuerung: Bewege deinen Helden mit " + wie + " nach " + fehlt + "."

def _c_ziel():
    if "ziel" in _fertig:
        return ""
    if _st["ziele"] < 3:
        return "Ziel: Stelle mindestens 3 Figuren sprites/" + _A["ziel"] + ".png auf."
    if _st["dp"] > 0:
        if _st["dp"] % _A["pp"] != 0:
            _st["falsch"] = _st["dp"]
        else:
            _st["hoch"] = _st["hoch"] + 1
    if "falsch" in _st:
        return "Ziel: Es gab " + str(_st["falsch"]) + " Punkte auf einmal. Im Auftrag stehen " + str(_A["pp"]) + " pro Teil. Starte neu."
    if _st["hoch"] < 3:
        return "Ziel: Sammle 3 Teile ein (bisher: " + str(_st["hoch"]) + ")."
    if str(punkte) not in _anzeige():
        return "Ziel: Zeige die Punkte an, zum Beispiel mit setStatusText."
    _teil("ziel")
    return ""

def _c_gegner():
    if "gegner" in _fertig:
        return ""
    liste = _fig(_A["gegner"])
    if len(liste) < _A["anzahl"]:
        return "Gegner: Es sollen mindestens " + str(_A["anzahl"]) + " Gegner (sprites/" + _A["gegner"] + ".png) da sein."
    for g in liste:
        k = id(g)
        s = _st["spur"].get(k)
        if s is None:
            s = {"x": g.getX(), "y": g.getY(), "l": 0, "r": 0, "h": 0, "u": 0, "sl": 0, "sr": 0, "sh": 0, "xs": 0, "ys": 0}
            _st["spur"][k] = s
            if _st["t"] > 4 and g.getY() < 130:
                _st["nachschub"] = True
            continue
        dx = g.getX() - s["x"]
        dy = g.getY() - s["y"]
        s["x"] = g.getX()
        s["y"] = g.getY()
        if abs(dx) >= 250:
            s["sl" if dx < 0 else "sr"] = 1
        elif dx > 0:
            s["r"] = s["r"] + 1
            s["xs"] = s["xs"] + dx
        elif dx < 0:
            s["l"] = s["l"] + 1
            s["xs"] = s["xs"] - dx
        if dy <= -140:
            s["sh"] = 1
        elif dy > 0:
            s["u"] = s["u"] + 1
            s["ys"] = s["ys"] + dy
        elif dy < 0:
            s["h"] = s["h"] + 1
            s["ys"] = s["ys"] - dy
        art = _A["gegnerart"]
        ok = False
        if art == "pendelt":
            ok = s["l"] >= 3 and s["r"] >= 3 and s["ys"] <= 12 and s["xs"] >= 150
        elif art == "faellt":
            ok = s["u"] >= 4 and s["h"] <= 1 and s["xs"] <= 40 and (s["sh"] == 1 or "nachschub" in _st)
        elif art == "prallt":
            ok = s["l"] >= 2 and s["r"] >= 2 and s["u"] >= 2 and s["h"] >= 2 and s["xs"] >= 100 and s["ys"] >= 100
        elif art == "durch":
            ok = s["ys"] <= 12 and ((s["r"] >= 4 and s["l"] <= 1 and s["sl"] == 1) or (s["l"] >= 4 and s["r"] <= 1 and s["sr"] == 1))
        if ok:
            _teil("gegner")
            return ""
    soll = {"pendelt": "waagerecht pendeln und am Rand umdrehen", "faellt": "von oben nach unten fallen und oben neu starten",
            "prallt": "schraeg fliegen und an allen vier Raendern abprallen", "durch": "waagerecht durchziehen und auf der anderen Seite wieder auftauchen"}[_A["gegnerart"]]
    if _st["t"] < 60:
        return "Gegner: Ich beobachte. Sie sollen " + soll + "."
    return "Gegner: Die Bewegung passt noch nicht zum Auftrag. Sie sollen " + soll + "."

def _c_leben():
    if "leben" in _fertig:
        return ""
    if _st["lstart"] != _A["leben"]:
        return "Leben: Das Spiel soll mit " + str(_A["leben"]) + " Leben beginnen (Variable leben, jetzt " + str(_st["lstart"]) + ")."
    kurz = 0
    for (t, d) in _st["treffer"]:
        if d < -1:
            _st["viele"] = True
        if _st["t"] - t < 4:
            kurz = kurz + 1
    if kurz >= 3:
        _st["viele"] = True
    if "viele" in _st:
        return "Leben: Ein Treffer kostet mehrere Leben auf einmal. Gib in collide eine laengere Pause zurueck (Modul 8 Schritt 4). Starte neu."
    if len(_st["treffer"]) < 2:
        return "Leben: Lass dich 2-mal von einem Gegner treffen (bisher: " + str(len(_st["treffer"])) + ")."
    if str(leben) not in _anzeige():
        return "Leben: Zeige die Leben an, zum Beispiel mit setStatusText."
    _teil("leben")
    return ""

def _c_ende(welches):
    if welches in _fertig:
        return ""
    erreicht = punkte >= _A["sieg"] if welches == "gewonnen" else leben <= 0
    ziel = str(_A["sieg"]) + " Punkte sammeln" if welches == "gewonnen" else "alle Leben verlieren"
    if not erreicht:
        if spielVorbei and "gewonnen" not in _fertig and "verloren" not in _fertig:
            return "Spielende: spielVorbei ist schon True, obwohl noch nichts entschieden ist."
        return "Spielende: Teste '" + welches + "': " + ziel + "."
    k = "seit" + welches
    if k not in _st:
        _st[k] = [_st["t"], punkte, leben]
    if _st["t"] - _st[k][0] < 5:
        return "Spielende: Ich pruefe, ob das Spiel wirklich zu Ende ist."
    if not spielVorbei:
        return "Spielende: Setze am Ende spielVorbei = True (denke an global)."
    worte = ["GEWONNEN", "SIEG"] if welches == "gewonnen" else ["VERLOREN", "GAME OVER"]
    gross = _anzeige().upper()
    if worte[0] not in gross and worte[1] not in gross:
        return "Spielende: Zeige gross '" + worte[0] + "' oder '" + worte[1] + "' an (TextActor)."
    if punkte > _st[k][1] + 0 or leben < _st[k][2]:
        return "Spielende: Nach dem Ende aendern sich noch Punkte oder Leben. Halte das Spiel an (doPause)."
    _teil(welches)
    return ""

def _c_sonder():
    if "sonder" in _fertig:
        return ""
    art = _A["sonder"]
    if art == "bonus":
        if len(_fig(_A["bonus"])) > 0:
            _st["bonusda"] = True
        if "bonusda" not in _st:
            return "Sonderregel: Die Bonusfigur (sprites/" + _A["bonus"] + ".png) war noch nicht zu sehen."
        if _st["dp"] >= 3 * _A["pp"]:
            _teil("sonder")
            return ""
        return "Sonderregel: Sammle die Bonusfigur ein. Sie bringt " + str(3 * _A["pp"]) + " Punkte auf einmal."
    if art == "start":
        if _st["dl"] < 0:
            p = _st["platz"]
            weit = abs(_st["ortalt"][0] - p[0]) + abs(_st["ortalt"][1] - p[1])
            jetzt = abs(_st["ort"][0] - p[0]) + abs(_st["ort"][1] - p[1])
            if weit >= 90 and jetzt <= 70:
                _teil("sonder")
                return ""
            if jetzt > 70:
                _st["bleibt"] = True
        if "bleibt" in _st:
            return "Sonderregel: Nach dem Treffer ist der Held nicht zum Startplatz zurueckgesprungen."
        return "Sonderregel: Entferne dich weit vom Startplatz und lass dich treffen. Der Held soll zurueckspringen."
    if art == "tempo":
        if _gg9._g.periode < 10:
            return "Sonderregel: Die Wartezeit ist unter 10. Das ist zu schnell, setze eine Grenze."
        if punkte >= _st["pstart"] + 3 * _A["pp"] and _gg9._g.periode < _st["periode"]:
            _teil("sonder")
            return ""
        if punkte >= _st["pstart"] + 3 * _A["pp"]:
            return "Sonderregel: Du hast schon Punkte, aber das Spiel ist nicht schneller geworden (setSimulationPeriod)."
        return "Sonderregel: Sammle 3 Teile. Das Spiel soll dabei schneller werden."
    halt = False
    for (taste, l1, l2, lief, laeuft) in _st["tasten"]:
        if taste == 80 and lief and not laeuft:
            halt = True
        if taste == 80 and halt and not lief and laeuft:
            _teil("sonder")
            return ""
    if halt:
        return "Sonderregel: Pause klappt. Druecke noch einmal P, dann soll es weitergehen."
    return "Sonderregel: Druecke P. Das Spiel soll anhalten."

def _c_aenderung():
    if "aenderung" in _fertig:
        return ""
    art = _A["aenderung"]
    if art == "abzug":
        if _st["dl"] < 0 and _st["palt"] >= _A["pp"]:
            if _st["dp"] == -_A["pp"]:
                _teil("aenderung")
                return ""
            if _st["dp"] >= 0:
                _st["ohne"] = True
        if punkte < 0:
            return "Aenderung: Die Punkte sind unter 0. Das soll nicht passieren."
        if "ohne" in _st:
            return "Aenderung: Beim Treffer wurden keine " + str(_A["pp"]) + " Punkte abgezogen."
        return "Aenderung: Sammle ein paar Punkte und lass dich dann treffen."
    if art == "mehr":
        n = len(_fig(_A["gegner"]))
        if n >= _st["gstart"] + 2 and punkte > _st["pstart"]:
            _teil("aenderung")
            return ""
        return "Aenderung: Sammle Teile. Jedes Mal soll ein Gegner dazukommen (jetzt: " + str(n) + ")."
    if art == "extra":
        n = 0
        for (taste, l1, l2, lief, laeuft) in _st["tasten"]:
            if taste == 72:
                n = n + 1
                if n == 1 and l2 != l1 + 1:
                    return "Aenderung: Das erste H soll genau ein Leben bringen. Starte neu."
                if n >= 2 and l2 != l1:
                    return "Aenderung: Auch das zweite H hat ein Leben gebracht. Es darf nur einmal klappen. Starte neu."
        if n >= 2:
            _teil("aenderung")
            return ""
        return "Aenderung: Druecke H, dann noch einmal H."
    if "LETZTE CHANCE" in _gg9._g.statustext.upper():
        if leben > 1:
            return "Aenderung: LETZTE CHANCE steht da, obwohl du noch " + str(leben) + " Leben hast."
        if leben == 1:
            _teil("aenderung")
            return ""
    if leben == 1:
        return "Aenderung: Du hast nur noch 1 Leben. In der Statusleiste fehlt LETZTE CHANCE."
    return "Aenderung: Lass dich treffen, bis du nur noch 1 Leben hast."

_WAHL = {"fenster": ["hg", "deinen Hintergrund"], "held": ["held", "deinen Helden"], "ziel": ["ziel", "die Figur zum Einsammeln"],
         "gegner": ["gegner", "deinen Gegner"], "sonder": ["bonus", "deine Bonusfigur"]}
_C = {"fenster": _c_fenster, "held": _c_held, "steuerung": _c_steuerung, "ziel": _c_ziel, "gegner": _c_gegner, "leben": _c_leben,
      "sonder": _c_sonder, "aenderung": _c_aenderung}

def _brauche(namen):
    _beobachte()
    erster = ""
    laufend = ""
    if _A["heft"] != "":
        return _A["heft"]
    for n in namen:
        if n in _WAHL and _WAHL[n][0] in _A["wahl"]:
            h = "Waehle zuerst oben im Bauauftrag " + _WAHL[n][1] + " aus. Starte danach neu."
        elif n in ["gewonnen", "verloren"]:
            h = _c_ende(n)
            if h != "" and "seit" + n in _st:
                laufend = h          # dieses Ende ist gerade erreicht: zuerst klaeren
        else:
            h = _C[n]()
        if h != "" and erster == "":
            erster = h
    if laufend != "":
        return laufend
    if erster != "" and spielVorbei and (punkte >= _A["sieg"] or leben <= 0):
        return "Dieser Durchgang ist vorbei. Druecke wieder START. " + erster
    return erster

def _pruefe():
    return _brauche(['steuerung', 'ziel', 'gegner', 'leben', 'sonder', 'gewonnen', 'verloren'])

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
            print("SCHRITTCODE:", _wort([35, 34, 60, 32, 42, 50, 60, 49, 40, 40, 45]))
            return
        if hinweis != gesagt:
            gesagt = hinweis
            print("Pruefmodul:", hinweis)

_pruefmodul()
