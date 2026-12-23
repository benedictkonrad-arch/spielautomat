// Abschlussprojekt (Modul 9): Bauauftrag, Spielideen, Kriterien. Wird von index.html UND lehrer.html benutzt.
// Aus Klassencode + Deckname folgt eine Auftragsnummer, aus der Nummer der ganze Auftrag. Deshalb kann die
// Lehrerseite alles selbst ausrechnen und es muss nichts Zusaetzliches uebertragen werden.
const PROJEKT = (() => {
  const hash = w => { let h = 2166136261; for (const c of String(w)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0; };
  const nameKey = v => String(v || "").normalize("NFC").toLocaleLowerCase("de").replace(/[^\p{L}\p{N}]/gu, "");
  const STEUER = {
    pfeile: { kurz: "Pfeiltasten", text: "Der Held wird mit den <b>Pfeiltasten</b> gesteuert (mindestens links und rechts).", hilfe: "Modul 2 (Tastencodes 37 und 39), Modul 8 Schritt 7" },
    wasd: { kurz: "Tasten W A S D", text: "Der Held wird mit <b>W A S D</b> gesteuert (mindestens A = links und D = rechts).", hilfe: "Modul 2. Die Codes sind W = 87, A = 65, S = 83, D = 68" },
    knoepfe: { kurz: "Knöpfe im Spielfeld", text: "Der Held wird mit <b>Knöpfen</b> (<code>GGButton</code>) im Spielfeld gesteuert, mindestens einer für links und einer für rechts.", hilfe: "Modul 7 Schritt 3. Knöpfe: <code>\"sprites/button_links.gif\"</code>, <code>button_rechts</code>, <code>button_hoch</code>, <code>button_runter</code>" },
    maus: { kurz: "Ziehen mit der Maus", text: "Der Held wird mit gedrückter linker <b>Maustaste gezogen</b>.", hilfe: "Modul 6 Schritt 4 (Maus-Fühler mit <code>lPress</code> und <code>lDrag</code>)" }
  };
  const GEGNER = {
    pendelt: { kurz: "pendeln", text: "Die Gegner <b>pendeln</b> waagerecht hin und her und drehen am Rand um.", hilfe: "Modul 4 Schritt 7" },
    faellt: { kurz: "fallen", text: "Die Gegner <b>fallen von oben nach unten</b> und starten danach oben neu.", hilfe: "<code>setY</code> oder Richtung 90 in <code>act</code>. Unten angekommen: <code>setLocation</code> mit kleinem y und zufälligem x" },
    prallt: { kurz: "prallen ab", text: "Die Gegner fliegen schräg und <b>prallen an allen vier Rändern ab</b>.", hilfe: "Modul 8 Schritt 5" },
    durch: { kurz: "ziehen durch", text: "Die Gegner <b>durchqueren</b> das Fenster waagerecht und tauchen auf der anderen Seite wieder auf.", hilfe: "Modul 4 Schritt 4, Modul 6 Schritt 7. Am Rand hilft <code>setX</code>" }
  };
  const SONDER = {
    bonus: { kurz: "Bonusfigur", text: "Es gibt eine <b>Bonusfigur</b>. Sie bringt auf einmal <b>{BP} Punkte</b>.", hilfe: "Eigene Klasse und eigener Kollisions-Horcher, sonst wie beim Sammeln" },
    start: { kurz: "zurück zum Start", text: "Nach jedem Treffer springt der Held <b>zurück an seinen Startplatz</b>.", hilfe: "<code>setLocation</code> in <code>collide</code>, Modul 2 Schritt 6" },
    tempo: { kurz: "immer schneller", text: "Das Spiel wird <b>mit jedem eingesammelten Teil schneller</b>.", hilfe: "<code>setSimulationPeriod</code> mit einer Rechnung, Modul 7 Schritt 7. Nicht unter 10 gehen!" },
    pause: { kurz: "Pause mit P", text: "Taste <b>P</b> (Code 80) hält das Spiel an, noch einmal P lässt es weiterlaufen.", hilfe: "<code>doPause</code> und <code>doRun</code>, Modul 7 Schritt 6. Eine Variable merkt sich, ob gerade Pause ist" }
  };
  const AENDERUNG = {
    abzug: { kurz: "Punktabzug bei Treffer", text: "Bei jedem Treffer verliert der Spieler zusätzlich zum Leben noch <b>{PP} Punkte</b>. Hat er weniger, bleibt der Punktestand bei 0." },
    mehr: { kurz: "Gegner werden mehr", text: "Bei jedem eingesammelten Teil kommt <b>ein weiterer Gegner</b> ins Spiel. Auch die neuen Gegner müssen gefährlich sein." },
    extra: { kurz: "Extraleben mit H", text: "Taste <b>H</b> (Code 72) schenkt ein <b>Extraleben</b>, aber <b>nur ein einziges Mal</b> pro Spiel." },
    warnung: { kurz: "Letzte Chance", text: "Sobald nur noch <b>1 Leben</b> übrig ist, steht in der Statusleiste zusätzlich <b>LETZTE CHANCE</b>." }
  };
  const nummer = (klasse, name) => hash("AUFTRAG|" + klasse + "|" + nameKey(name)) % 10000;
  const nrText = nr => String(nr).padStart(4, "0");
  function auftrag(nr) {
    const w = (was, liste) => liste[hash(was + "#" + nr) % liste.length];
    const steuer = w("steuer", Object.keys(STEUER)), pp = w("pp", [2, 3, 4, 5]);
    const a = { nr, steuer, gegnerart: w("gegner", Object.keys(GEGNER)),
      // Maus + "zurueck zum Start" passt nicht zusammen: Der Held klebt noch an der Maus
      sonder: w("sonder", Object.keys(SONDER).filter(x => !(steuer === "maus" && x === "start"))),
      aenderung: w("aenderung", Object.keys(AENDERUNG)), pp, sieg: pp * w("sieg", [6, 7, 8, 9]), leben: w("leben", [3, 4, 5]), anzahl: w("anzahl", [2, 3]) };
    return a;
  }
  const fuell = (t, a, plan) => t.replace(/\{(\w+)\}/g, (_, k) => ({ PP: a.pp, BP: 3 * a.pp, SIEG: a.sieg, LEBEN: a.leben, ANZAHL: a.anzahl, NR: nrText(a.nr),
    STEUER: STEUER[a.steuer].text, STEUERHILFE: STEUER[a.steuer].hilfe, GEGNERART: GEGNER[a.gegnerart].text, GEGNERHILFE: GEGNER[a.gegnerart].hilfe,
    SONDER: fuellEinfach(SONDER[a.sonder].text, a), SONDERHILFE: SONDER[a.sonder].hilfe, AENDERUNG: fuellEinfach(AENDERUNG[a.aenderung].text, a),
    held: plan && plan.held, ziel: plan && plan.ziel, gegner: plan && plan.gegner, bonus: plan && plan.bonus, hg: plan && plan.hg })[k] ?? "{" + k + "}");
  const fuellEinfach = (t, a) => t.replace("{BP}", 3 * a.pp).replace("{PP}", a.pp);
  // Kriterien: auto = Schritt in Modul 9, der die Punkte bringt; sonst bewertet die Lehrkraft
  const KRITERIEN = [
    { id: "steuerung", name: "Steuerung", max: 3, schritt: 2 }, { id: "ziel", name: "Ziel und Punkte", max: 3, schritt: 3 },
    { id: "gegner", name: "Gegner", max: 3, schritt: 4 }, { id: "leben", name: "Leben", max: 2, schritt: 5 },
    { id: "ende", name: "Spielende", max: 2, schritt: 6 }, { id: "sonder", name: "Sonderregel", max: 2, schritt: 7 },
    { id: "aufbau", name: "Programmaufbau", max: 3, schritt: 8 }, { id: "aenderung", name: "Änderungsauftrag", max: 4, schritt: 10 },
    { id: "doku", name: "Projektheft", max: 6, stufen: "je 0 bis 2 Punkte für Plan, Tagebuch und Testprotokoll: 2 = vollständig und in eigenen Worten · 1 = knapp oder lückenhaft · 0 = fehlt" },
    { id: "erklaeren", name: "Code erklären", max: 6, stufen: "6 = erklärt jede gezeigte Stelle sicher und weiß, was eine Änderung bewirkt · 4 = fast alles · 2 = nur einzelne Zeilen · 0 = gar nicht" },
    { id: "idee", name: "Eigene Idee", max: 3, stufen: "3 = deutlich mehr als der Auftrag · 2 = eine gelungene eigene Zutat · 1 = kleine Zutat · 0 = nur der Auftrag" },
    { id: "gestaltung", name: "Gestaltung", max: 3, stufen: "3 = stimmig, abwechslungsreich und gut spielbar · 2 = stimmiges Thema · 1 = nur Bilder ausgetauscht · 0 = nicht gestaltet" }
  ];
  const FRAGEN = {
    pfeile: "Was steht in keyCode, und was passiert bei einer Taste, die du nicht abfragst?", wasd: "Was steht in keyCode, und was passiert bei einer Taste, die du nicht abfragst?",
    knoepfe: "Woher weiß buttonPressed, welcher Knopf gedrückt wurde?", maus: "Was ist der Unterschied zwischen lPress und lDrag?",
    pendelt: "Woran erkennt der Gegner, dass er umdrehen muss?", faellt: "Was passiert, wenn der Gegner unten ankommt? Zeig mir die Zeile.", prallt: "Warum steht einmal 180 und einmal 360 in der Rechnung?", durch: "Was passiert am Rand? Zeig mir die Zeile.",
    bonus: "Warum hat die Bonusfigur eine eigene Klasse?", start: "Wie findet der Held seinen Startplatz wieder?", tempo: "Wie schnell ist das Spiel nach 3 Teilen? Rechne vor.", pause: "Woher weiß dein Programm, ob gerade Pause ist?",
    immer: ["Was würde passieren, wenn hinter return in collide eine 0 steht?", "Warum brauchst du global punkte?"]
  };
  // Projektheft: Felder (Kuerzel, Frage, Mindestlaenge) und Zahlen im Arbeitsprotokoll. Von index.html und lehrer.html genutzt.
  const HEFT = {
    plan: [["name", "Wie heißt dein Spiel?", 2], ["ziel", "Was muss man schaffen?", 15], ["start", "Was sieht man am Anfang?", 15], ["mitte", "Was passiert während des Spiels?", 15], ["ende", "Wann und wie endet es?", 15]],
    tag: [["g", "Was hast du gebaut? Wie funktioniert es?", 25], ["p", "Welches Problem hattest du, und wie hast du es gelöst?", 25]],
    test: [["w", "Was hast du getestet?", 8], ["e", "Was sollte passieren?", 8], ["i", "Was ist passiert? Was hast du geändert?", 8]],
    prot: ["Arbeitszeit", "Starts", "Getippte Zeichen", "Gesperrte Einfügeversuche"]
  };
  const zeit = s => s < 60 ? (s ? "unter 1 min" : "–") : Math.round(s / 60) + " min";
  // Spielideen: Figuren, Hintergrund und Tipps (ohne fertigen Code)
  const IDEEN = [
    { name: "Asteroiden-Alarm", held: "raumschiff", ziel: "diamant", gegner: "stein", bonus: "herz", hg: "weltraum", text: "Dein Schiff ist leck geschlagen. Sammle Energiekristalle, bevor dich die Asteroiden zerlegen.", tipps: ["Gib jedem Asteroiden ein eigenes Tempo: <code>randint</code> im <code>__init__</code>.", "Mit <code>True</code> bei <code>Actor.__init__</code> dreht sich das Schiff in Flugrichtung.", "Zeige statt „Leben“ lieber „Schutzschild“ an."] },
    { name: "Die Katzen-Entführung", held: "ufo", ziel: "katze", gegner: "hund", bonus: "pizza", hg: "neonstadt", text: "Du bist das Ufo. Dein Auftrag: alle Katzen der Stadt an Bord holen. Die Hunde sind dagegen.", tipps: ["Lass die Katzen mit <code>showNextSprite</code> nervös zappeln.", "Beim Einsammeln könnte kurz <b>MIAU!</b> in der Titelzeile stehen.", "Kleine Kollisionskreise bei den Hunden machen es fairer."] },
    { name: "Fluchtwagen", held: "auto", ziel: "muenze", gegner: "bombe", bonus: "pokal", hg: "strasse", text: "Der Coup ist geglückt, aber die Beute liegt über die ganze Autobahn verteilt.", tipps: ["Lass das Auto nur zwischen y = 60 und y = 300 fahren, dann bleibt es auf der Straße.", "Drei feste Fahrspuren geben dem Spiel Ordnung.", "Mit dem Spielstand kann auch die Farbe der Anzeige wechseln."] },
    { name: "Nacht der Schädel", held: "heldin", ziel: "schluessel", gegner: "totenkopf", bonus: "krone", hg: "friedhof", text: "Um Mitternacht öffnen sich die Gräber. Nur mit genug Schlüsseln kommst du durch das Tor.", tipps: ["Lass die Schädel an verschiedenen Stellen starten, nie direkt neben der Heldin.", "Nach dem Sieg darf ein eigener Schluss-Satz erscheinen.", "Eine große, blasse Anzeige wirkt gruselig."] },
    { name: "Der Boden ist Lava", held: "ninja", ziel: "diamant", gegner: "feuer", bonus: "herz", hg: "lavahoehle", text: "Ein Ninja, eine Höhle, viel zu viel Feuer. Hol die Diamanten raus.", tipps: ["Mit <code>showNextSprite</code> flackern die Flammen.", "Wer zu tief kommt (y über 300), könnte zusätzlich ein Leben verlieren.", "Die Diamanten sollten nie in der Lava auftauchen: Begrenze y bei <code>randint</code>."] },
    { name: "Der Schatz im Riff", held: "schildkroete", ziel: "muenze", gegner: "bombe", bonus: "krone", hg: "unterwasser", text: "Ein Piratenschatz liegt im Riff, bewacht von alten Seeminen.", tipps: ["Die Schildkröte dreht sich mit <code>True</code> in Schwimmrichtung.", "Langsame Bewegungen fühlen sich an wie unter Wasser.", "Die Krone könnte nur alle paar Sekunden auftauchen."] },
    { name: "Einbruch in die Burg", held: "maus", ziel: "schluessel", gegner: "roboter", bonus: "krone", hg: "burg", text: "Nachts, wenn die Wachroboter ihre Runden drehen, schleicht die Meisterdiebin durch den Saal.", tipps: ["Verschiedene Startplätze verhindern, dass alle Wachen im Gleichschritt laufen.", "Bei einem Treffer passt <b>ALARM!</b> in die Statusleiste.", "Lege Schlüssel absichtlich dicht an die Wege der Wachen."] },
    { name: "Dino-Apokalypse", held: "dino", ziel: "burger", gegner: "feuer", bonus: "geschenk", hg: "wueste", text: "Der Meteoriten-Schauer hat begonnen, und der letzte Dino will vorher noch etwas essen.", tipps: ["Spiegle den Dino mit <code>setHorzMirror</code>, wenn er umdreht.", "Nach jedem Burger könnte er kurz sein Bild wechseln.", "Zeige am Ende, wie viele Burger er geschafft hat."] },
    { name: "Monster-Arena", held: "roboter", ziel: "blitz", gegner: "monster", bonus: "pokal", hg: "stadion", text: "Dein Roboter kämpft vor vollem Haus. Blitze laden seinen Akku.", tipps: ["Eine große Anzeige wie im Stadion baust du mit <code>TextActor</code>.", "Lass die Monster mit verschiedenem Tempo antreten.", "Nenne die Punkte in der Anzeige „Akku“."] },
    { name: "Virus-Jäger", held: "kaefer", ziel: "schluessel", gegner: "spinne", bonus: "stern", hg: "computer", text: "Du steckst im Computer! Sammle die Datenschlüssel ein, bevor dich das Virus erwischt.", tipps: ["Grüne Schrift auf Schwarz sieht aus wie ein alter Bildschirm.", "Statt GAME OVER passt auch <b>GAME OVER: SYSTEM GEHACKT</b>.", "Die Spinnen drehen sich mit <code>True</code> in Laufrichtung."] },
    { name: "Expedition Eisplanet", held: "astronaut", ziel: "stern", gegner: "ufo", bonus: "rakete", hg: "polarlicht", text: "Dein Raumschiff ist abgestürzt. Sammle Sternenstaub für den Rückflug und lass dich nicht von den Ufos fangen.", tipps: ["Mit einer Tempo-Variable rutscht der Astronaut ein Stück weiter.", "Die Rakete als Bonusfigur könnte nur am Rand landen.", "Lass die Ufos blinken: <code>showNextSprite</code>."] },
    { name: "Dschungel-Sprint", held: "frosch", ziel: "banane", gegner: "fledermaus", bonus: "pilz", hg: "dschungel", text: "Der Frosch hat keine Lust mehr auf Fliegen. Im Dschungel gibt es Besseres, aber nicht ohne Streit.", tipps: ["Mit <code>showNextSprite</code> schlagen die Fledermäuse mit den Flügeln.", "Der Frosch wirkt lebendig, wenn er in großen Sprüngen vorankommt.", "Der Pilz könnte den Hintergrund wechseln: <code>setBgImagePath</code>."] }
  ];
  return { hash, nummer, nrText, auftrag, fuell, STEUER, GEGNER, SONDER, AENDERUNG, KRITERIEN, FRAGEN, HEFT, zeit, IDEEN };
})();
if (typeof module !== "undefined") module.exports = PROJEKT;
