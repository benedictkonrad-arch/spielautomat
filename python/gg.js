// Laufzeit fuer das eigene gamegrid: Skulpt + JS-Modul _gg (Zeichnen, Takt, delay, Ereignisse)
(function () {
  const GG = window.GG = {
    canvas: null, ctx: null, zustand: null, aktiv: null,
    ausgabe: t => {}, titel: t => {}, status: (an, t) => {}, fehler: t => {}
  };

  // --- Figuren selbst zeichnen (keine fremden Bilddateien noetig -> offline) ---
  function figur(c, z, bild, id, stil) {
    const n = String(bild || "").toLowerCase();
    // Figurenlager (figuren.js)
    const lager = window.figurName && !n.startsWith("text:") ? window.figurName(bild) : null;
    if (lager) { window.zeichneFigur(c, z, lager, id); return; }
    if (n.includes("pacman")) {
      c.fillStyle = "#ffd400"; c.beginPath(); c.moveTo(0, 0);
      const m = id % 2 === 0 ? 0.25 : 0.05;
      c.arc(0, 0, z * 0.4, m * Math.PI, (2 - m) * Math.PI); c.closePath(); c.fill();
      c.fillStyle = "#000"; c.beginPath(); c.arc(z * 0.05, -z * 0.2, z * 0.05, 0, 7); c.fill();
    } else if (n.includes("ghost")) {
      const r = z * 0.36;
      c.fillStyle = ["#ff4d6d", "#4dd2ff", "#ffa94d", "#c77dff"][id % 4];
      c.beginPath(); c.arc(0, -r * 0.15, r, Math.PI, 0); c.lineTo(r, r);
      for (let i = 0; i < 4; i++) c.lineTo(r - (i + 0.5) * r / 2, r * (i % 2 ? 1 : 0.7));
      c.lineTo(-r, r); c.closePath(); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(-r * 0.35, -r * 0.2, r * 0.25, 0, 7); c.arc(r * 0.35, -r * 0.2, r * 0.25, 0, 7); c.fill();
      c.fillStyle = "#1a237e"; c.beginPath(); c.arc(-r * 0.25, -r * 0.2, r * 0.11, 0, 7); c.arc(r * 0.45, -r * 0.2, r * 0.11, 0, 7); c.fill();
    } else if (n.includes("strawberry")) {
      const r = z * 0.28;
      c.fillStyle = id === 0 ? "#e53935" : "#ff8a80";
      c.beginPath(); c.moveTo(-r, -r * 0.4); c.quadraticCurveTo(0, -r * 1.2, r, -r * 0.4); c.quadraticCurveTo(r * 0.9, r * 0.8, 0, r * 1.3); c.quadraticCurveTo(-r * 0.9, r * 0.8, -r, -r * 0.4); c.fill();
      c.fillStyle = "#43a047"; c.beginPath(); c.moveTo(-r * 0.7, -r * 0.6); c.lineTo(0, -r * 1.2); c.lineTo(r * 0.7, -r * 0.6); c.lineTo(0, -r * 0.3); c.fill();
      c.fillStyle = "#ffeb3b"; for (const [a, b] of [[-0.4, 0], [0.4, 0], [0, 0.5], [-0.2, 0.9], [0.25, 0.85]]) c.fillRect(a * r, b * r, 2, 2);
    } else if (n.includes("button")) {
      // Arcade-Knopf: id 1 = gedrueckt
      const f = n.includes("gruen") ? ["#39d97a", "#157a3d"] : n.includes("blau") ? ["#39b8ff", "#12608f"] : n.includes("gelb") ? ["#ffd400", "#9a7d00"] : ["#ff5470", "#96162d"];
      const r = z * 0.38, tief = id === 1 ? 0 : z * 0.09;
      c.fillStyle = "#1b1640"; c.beginPath(); c.arc(0, z * 0.04, r * 1.16, 0, 7); c.fill();
      c.fillStyle = f[1]; c.beginPath(); c.arc(0, z * 0.04, r, 0, 7); c.fill();
      c.fillStyle = f[0]; c.beginPath(); c.arc(0, z * 0.04 - tief, r, 0, 7); c.fill();
      c.fillStyle = "#fff"; c.strokeStyle = "#fff"; c.lineWidth = z * 0.07; c.lineCap = "round"; c.beginPath();
      const y = z * 0.04 - tief, k = r * 0.45;
      if (n.includes("links")) { c.moveTo(k, y - k); c.lineTo(-k, y); c.lineTo(k, y + k); c.fill(); }
      else if (n.includes("rechts") || n.includes("start")) { c.moveTo(-k * 0.8, y - k); c.lineTo(k, y); c.lineTo(-k * 0.8, y + k); c.fill(); }
      else if (n.includes("hoch")) { c.moveTo(-k, y + k * 0.8); c.lineTo(0, y - k); c.lineTo(k, y + k * 0.8); c.fill(); }
      else if (n.includes("runter")) { c.moveTo(-k, y - k * 0.8); c.lineTo(0, y + k); c.lineTo(k, y - k * 0.8); c.fill(); }
      else if (n.includes("stopp")) { c.fillRect(-k * 0.8, y - k * 0.8, k * 1.6, k * 1.6); }
      else if (n.includes("plus")) { c.moveTo(-k, y); c.lineTo(k, y); c.moveTo(0, y - k); c.lineTo(0, y + k); c.stroke(); }
      else if (n.includes("minus")) { c.moveTo(-k, y); c.lineTo(k, y); c.stroke(); }
    } else if (n.startsWith("text:") && stil) {
      const t = String(bild).slice(5), g = stil[2] || Math.round(z * 0.45), rgb = f => `rgb(${f[0]},${f[1]},${f[2]})`;
      c.font = (stil[3] ? "bold " : "") + g + "px system-ui"; c.textBaseline = "middle";
      const w = c.measureText(t).width;
      if (stil[1]) { c.fillStyle = rgb(stil[1]); c.fillRect(-z / 2, -g * 0.7, w + 16, g * 1.4); }
      c.fillStyle = rgb(stil[0] || [255, 255, 255]); c.fillText(t, -z / 2 + 8, 0);
    } else if (n.startsWith("text:")) {
      const t = String(bild).slice(5);
      c.font = "bold " + Math.round(z * 0.45) + "px system-ui"; c.textBaseline = "middle";
      const w = c.measureText(t).width;
      c.fillStyle = "rgba(0,0,0,.7)"; c.fillRect(-z / 2, -z * 0.35, w + 16, z * 0.7);
      c.fillStyle = "#ffeb3b"; c.fillText(t, -z / 2 + 8, 0);
    } else if (n.includes("alien")) {
      c.fillStyle = "#76ff03"; c.beginPath(); c.ellipse(0, 0, z * 0.35, z * 0.25, 0, 0, 7); c.fill();
      c.fillStyle = "#000"; c.beginPath(); c.arc(-z * 0.12, -z * 0.03, z * 0.06, 0, 7); c.arc(z * 0.12, -z * 0.03, z * 0.06, 0, 7); c.fill();
      c.strokeStyle = "#76ff03"; c.lineWidth = 3; c.beginPath();
      const s2 = id % 2 ? 0.1 : -0.1;
      c.moveTo(-z * 0.15, -z * 0.2); c.lineTo(-z * (0.25 + s2), -z * 0.4); c.moveTo(z * 0.15, -z * 0.2); c.lineTo(z * (0.25 + s2), -z * 0.4); c.stroke();
    } else if (n.includes("peg") || n.includes("token")) {
      const farbe = n.includes("token") ? "#ffc107" : (n.includes("_1") ? "#29b6f6" : "#ef5350");
      c.fillStyle = farbe; c.beginPath(); c.arc(0, 0, z * 0.22, 0, 7); c.fill();
      c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.arc(-z * 0.07, -z * 0.07, z * 0.07, 0, 7); c.fill();
    } else if (n.includes("target")) {
      for (const [r, f] of [[0.38, "#e53935"], [0.27, "#fff"], [0.16, "#e53935"], [0.06, "#fff"]]) { c.fillStyle = f; c.beginPath(); c.arc(0, 0, z * r, 0, 7); c.fill(); }
    } else {
      if (GG.aktiv && !(GG.aktiv.unbekannt || (GG.aktiv.unbekannt = {}))[n]) { GG.aktiv.unbekannt[n] = 1; GG.ausgabe("Hinweis: Die Figur \"" + bild + "\" gibt es nicht (graues Quadrat). Pruefe den Namen.\n"); }
      c.fillStyle = "#9e9e9e"; c.fillRect(-z * 0.35, -z * 0.35, z * 0.7, z * 0.7);
    }
  }

  function male() {
    const s = GG.zustand; if (!s || !GG.ctx) return;
    const c = GG.ctx, z = s.zelle, B = s.breite * z, H = s.hoehe * z;
    c.save();
    c.fillStyle = s.hg ? `rgb(${s.hg[0]},${s.hg[1]},${s.hg[2]})` : "#fff"; c.fillRect(0, 0, B, H);
    if (s.hgbild) s.hgbild(c, B, H);
    if (s.gitter && z > 1) {
      c.strokeStyle = `rgb(${s.gitter[0]},${s.gitter[1]},${s.gitter[2]})`; c.lineWidth = 1; c.beginPath();
      for (let x = 0; x <= s.breite; x++) { c.moveTo(x * z + 0.5, 0); c.lineTo(x * z + 0.5, H); }
      for (let y = 0; y <= s.hoehe; y++) { c.moveTo(0, y * z + 0.5); c.lineTo(B, y * z + 0.5); }
      c.stroke();
    }
    const fz = z > 1 ? z : 60;
    for (const [bild, x, y, richtung, drehbar, id, hs, vs, versatz, stil] of s.figuren || []) {
      c.save();
      const vx = versatz ? versatz[0] : 0, vy = versatz ? versatz[1] : 0;
      c.translate((z > 1 ? x * z + z / 2 : x) + vx, (z > 1 ? y * z + z / 2 : y) + vy);
      if (drehbar) c.rotate(richtung * Math.PI / 180);
      if (hs) c.scale(-1, 1);
      if (vs) c.scale(1, -1);
      figur(c, fz, bild, id, stil);
      c.restore();
    }
    c.restore();
  }

  GG.male = male;
  // Das Python-Modul _gg (wird von gamegrid.py importiert)
  function ggModul(name) {
    const mod = {}, GG = window.GG, J = Sk.ffi.remapToJs, NONE = Sk.builtin.none.none$;
    const lauf = GG.aktiv;
    const f = fn => new Sk.builtin.func(fn);
    let takt = null, tickFn = null, beschaeftigt = false, periode = 200;
    lauf.stoppeTakt = () => { clearInterval(takt); takt = null; };
    function tick() {
      if (beschaeftigt || lauf.beendet) return;
      beschaeftigt = true;
      Sk.misceval.asyncToPromise(() => Sk.misceval.callsimOrSuspendArray(tickFn, []))
        .then(() => { beschaeftigt = false; }, e => { beschaeftigt = false; lauf.stoppe(); GG.fehler(e); });
    }
    mod.setup = f((b, h, z, g) => {
      GG.zustand = { breite: J(b), hoehe: J(h), zelle: J(z), gitter: J(g), hg: [255, 255, 255], figuren: [] };
      const z1 = GG.zustand.zelle;
      GG.canvas.width = GG.zustand.breite * z1 + (z1 > 1 ? 1 : 0);
      GG.canvas.height = GG.zustand.hoehe * z1 + (z1 > 1 ? 1 : 0);
      GG.male(); return NONE;
    });
    mod.zeichne = f((hg, daten) => {
      if (GG.zustand) { GG.zustand.hg = J(hg); GG.zustand.figuren = J(daten); if (!lauf.malt) { lauf.malt = true; requestAnimationFrame(() => { lauf.malt = false; GG.male(); }); } }
      return NONE;
    });
    mod.hintergrund = f(b => { const n = String(J(b)).toLowerCase().replace(/^.*\//, "").replace(/\.\w+$/, ""); if (GG.zustand && window.HINTERGRUENDE) GG.zustand.hgbild = window.HINTERGRUENDE[n] || null; return NONE; });
    mod.status = f((an, t) => { GG.status(J(an), J(t)); return NONE; });
    mod.titel = f(t => { GG.titel(J(t)); return NONE; });
    mod.periode = f(ms => { periode = J(ms); if (takt) { clearInterval(takt); takt = setInterval(tick, periode); } return NONE; });
    mod.starteTakt = f((fn, ms) => { tickFn = fn; periode = J(ms); clearInterval(takt); takt = setInterval(tick, periode); return NONE; });
    mod.stoppeTakt = f(() => { lauf.stoppeTakt(); return NONE; });
    mod.schlafe = f(ms => Sk.misceval.promiseToSuspension(new Promise(r => setTimeout(r, J(ms)))));
    mod.beendet = f(() => lauf.beendet ? Sk.builtin.bool.true$ : Sk.builtin.bool.false$);
    mod.ereignisse = f(verteile => { lauf.verteile = verteile; return NONE; });
    return mod;
  }

  function ereignis(art, a, b, c) {
    const lauf = GG.aktiv; if (!lauf || lauf.beendet || !lauf.verteile) return;
    const P = v => new Sk.builtin.int_(v);
    Sk.misceval.asyncToPromise(() => Sk.misceval.callsimOrSuspendArray(lauf.verteile, [new Sk.builtin.str(art), P(a), P(b), P(c)]))
      .catch(e => { lauf.stoppe(); GG.fehler(e); });
  }

  GG.verbinde = function (canvas) {
    GG.canvas = canvas; GG.ctx = canvas.getContext("2d");
    const pos = e => { const r = canvas.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) * canvas.width / r.width), Math.floor((e.clientY - r.top) * canvas.height / r.height)]; };
    let gedrueckt = 0;      // 1 = links, 3 = rechts
    canvas.addEventListener("contextmenu", e => e.preventDefault());
    canvas.addEventListener("mousedown", e => { gedrueckt = e.button === 2 ? 3 : 1; const [x, y] = pos(e); ereignis("mousePressed", x, y, gedrueckt); });
    canvas.addEventListener("mousemove", e => { if (gedrueckt) { const [x, y] = pos(e); ereignis("mouseDragged", x, y, gedrueckt); } });
    window.addEventListener("mouseup", e => { if (gedrueckt) { gedrueckt = 0; const [x, y] = pos(e); ereignis("mouseReleased", x, y, e.button === 2 ? 3 : 1); } });
    canvas.tabIndex = 0;
    const taste = e => { if ([32, 37, 38, 39, 40].includes(e.keyCode)) e.preventDefault(); ereignis("keyPressed", e.keyCode, 0, 0); };
    canvas.addEventListener("keydown", taste);
    // Liegt die Tastatur nirgends (daneben geklickt), gehoert sie dem laufenden Spiel. Editor, Eingabefelder und Knoepfe behalten ihre Tasten.
    document.addEventListener("keydown", e => {
      const l = GG.aktiv; if (!GG.tastenspiel || !l || l.beendet || e.target !== document.body || e.ctrlKey || e.altKey || e.metaKey || e.key === "Tab" || document.querySelector(".overlay.an")) return;
      canvas.focus({ preventScroll: true }); taste(e);
    });
  };

  const DATEIEN = { "src/lib/gamegrid.py": () => window.GAMEGRID_PY, "src/lib/_gg.js": () => "var $builtinmodule = " + ggModul.toString() };
  function lies(n) {
    if (DATEIEN[n]) return DATEIEN[n]();
    if (Sk.builtinFiles && Sk.builtinFiles.files[n] !== undefined) return Sk.builtinFiles.files[n];
    throw "Datei nicht gefunden: '" + n + "'";
  }

  GG.stoppe = function () { if (GG.aktiv) GG.aktiv.stoppe(); };

  GG.starte = function (code) {
    GG.stoppe();
    const lauf = GG.aktiv = { beendet: false, stoppeTakt: () => {} };
    lauf.stoppe = () => { lauf.beendet = true; lauf.stoppeTakt(); };
    Sk.configure({ output: t => { if (!lauf.beendet || true) GG.ausgabe(t); }, read: lies, __future__: Sk.python3, yieldLimit: 50, execLimit: null });
    for (const m of ["gamegrid", "_gg", "__main__"]) { try { Sk.sysmodules.mp$del_subscript(new Sk.builtin.str(m)); } catch (e) {} }
    GG.zustand = null; GG.titel(""); GG.status(false, "");
    return Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, code, true))
      .then(() => "fertig", e => { if (!lauf.beendet) { GG.fehler(e); } lauf.stoppe(); return "fehler"; });
  };
})();
