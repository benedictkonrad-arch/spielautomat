// Figurenlager: selbst gezeichnete Pixelfiguren (12 x 12), im Programm als "sprites/<name>.png".
// Ein Buchstabe = ein Pixel (Farben unten). 6 Zeichen breit = linke Haelfte, wird gespiegelt; 12 breit = ganze Figur.
// r: von oben gezeichnet, Nase zeigt nach oben -> wird gedreht, damit Richtung 0 nach rechts zeigt.
(function () {
  const FARBEN = { k: "#15152a", w: "#ffffff", r: "#f0384f", R: "#a3182c", o: "#ff9b2f", y: "#ffd93b", Y: "#c98f12", g: "#45c955", G: "#1f8a3c",
    b: "#3f8cff", B: "#2f55c4", c: "#6fe3ff", p: "#ff7fc0", v: "#a06bff", n: "#a5673a", N: "#6d3f20", s: "#ffcf9e", a: "#b4b9cc", A: "#6c7190" };
  const F = {}, gruppe = (g, o) => { for (const n in o) { const [p, r] = Array.isArray(o[n]) ? o[n] : [o[n], 0]; F[n] = { g, r, p: p.trim().split(/\s+/) }; } };
  gruppe("Helden", {
    held: "..nnnn .nnnnn .nssss .sskss .sssss ..ssrr ..bbbb .bbbbb s.bbbb ..BBBB ..BB.. ..nn..",
    heldin: "..oooo .ooooo .oosss .ookss .oosss .oosrr ..pppp .ppppp s.pppp .ppppp ..ss.. ..rr..",
    astronaut: "..wwww .wwwww .wcccc .wcccc .wwccc ..wwww .wwwww w.wwrb w.wwww ..wwww ..ww.. ..aa..",
    ninja: "..AAAA .AAAAA .AAAAA .swkss .AAAAA .AAAAA ..rrrr .AAAAA A.AAAA s.AAAA ..AA.. ..AA..",
    roboter: ".....r .....a .aaaaa .aAAAA .aAccA .aAAAA .aaaaa aa.aaa a.aaya a.aaaa ..aaaa ..aa.."
  });
  gruppe("Fahrzeuge", {
    rakete: [".....r ....rr ....ww ...www ...wbb ...wbb ...www ..rwww .rrwww .rrwww ....oo .....y", 1],
    raumschiff: [".....c .....c ....cc ....ww b...ww b..www b.wwbb bwwwbb wwwwww ww.www b...oo ....y.", 1],
    flugzeug: [".....a ....aa ....ac ....aa ..aaaa aaaaaa aaaaaa ..b.aa ....aa ...aaa ..aaaa .....a", 1],
    auto: ["....rr ...rrr .AArrr .AArcc ...rcc ...rrr ...rrr ...rrr .AArcc .AArrr ...rrr ...RRR", 1],
    ufo: ".....c ....cc ...ccw ...ccc .aaaaa aaaaaa aayaaa .AAAAA ...y.. ..y...",
    segelboot: ".....n ....wn ...wwn ..wwwn .wwwwn wwwwwn .....n nnnnnn .nnnnn .NNNNN ..NNNN"
  });
  gruppe("Tiere", {
    katze: "o..... oo.... oooooo oooooo ookkoo ookkoo oooooo oooowp .ooowk .ooooo ..oooo",
    hund: ".nnnnn nNnnnn NNnnnn NNkknn NNkknn NNnnnn .Nnwww ..nwkk ..nwwk ...www ....pp",
    maus: ".aaa.. aapaa. apppaa aapaaa .aaaaa .akkaa .akkaa ..aaaa ..aaaa ...aaa ....ap",
    hase: "..ww.. ..wp.. ..wp.. ..wp.. ..wwww .wwwww .wkkww .wkkww .wwwwp .wwwww ..wwww",
    frosch: ".ggg.. gwwwg. gwkwgg gwwwgg gggggg gggggg gkgggg ggkkkk .ggggg .GGggg GGG.gg GG....",
    pinguin: "...BBB ..BBBB ..BwwB ..Bwkw ..Bwww .BBwoo BBwwwo B.wwww ..wwww ..Bwww ...BBB ..ooo.",
    fisch: ".....ooo.... o...oooooo.. oo.oooooooo. ooooowoookoo ooooowoooooo oooowwoooooo oo.owooooooo o...oooooo.. .....ooo....",
    dino: ".......gggg. .......gkggg .......ggggg .......ggg.. g.....gggw.. gg...ggggg.. ggg.gggggg.g .gggggggggg. .ggggggggg.. ..gggggggg.. ...ggg.gg... ...gg..gg...",
    schildkroete: [".....g ....gg ....gk gg.GGG ggGnnn ..GnGn ..Gnnn ..GnGn ggGnnn gg.GGG .....g", 1],
    kaefer: ["...A.. ....AA ...AAA ..ArrA .rrrrA ArkrrA .rkrrA ArrrrA .rrkrA ArrkrA ..rrrA ....rA", 1]
  });
  gruppe("Gegner", {
    monster: ".v.... .vv... ..vvvv .vvvvv vvwwvv vvwkvv vvvvvv vkkkkk vkwkwk vvkkkk .vvvvv .vv.vv",
    totenkopf: "..wwww .wwwww wwwwww wkkkww wkkkww wwkwwk .wwwww ..wwww ..wkwk ..wkwk ...www",
    fledermaus: "v..... vv...v vvv.vv vvvvvv vvvvrv v.vvvv ...vvv ....vv",
    spinne: ["v..v.. .v.v.. ..vvvv vv.vvv ..vvrv .vvvvv v.vvvv .vvvvv v..vvv v.v... ..v...", 1],
    bombe: ".....n ....oy .....A ...AAA ..AAAA .AAwAA .AwAAA .AAAAA .AAAAA ..AAAA ...AAA",
    feuer: ".....o ....oo .o..oo .oo.oy .ooooy oooyyy ooyyyw ooyyww .oyyww ..oyyw ...ooo",
    blitz: "......yyyy.. .....yyyy... ....yyyy.... ...yyyy..... ..yyyyyyy... .....yyyy... ....yyy..... ...yyy...... ..yy........ .y..........",
    stein: "...aaa ..aaaa .aawaa .awaaa aaaaAa aaaaaa aAaaaa AAAaaa .AAAAA"
  });
  gruppe("Schätze", {
    stern: ".....y .....y ....yy ....yy yyyyyy .yyyyy ..yyyy ..yyyy ..yyyy .yyy.. .yy... .y....",
    herz: ".rrr.. rrrrr. rwrrrr rwrrrr rrrrrr .rrrrr ..rrrr ...rrr ....rr .....r",
    diamant: "..cccc .cwccc cwcccc cccccc .cbccc .ccbcc ..ccbc ...ccb ....cc .....c",
    muenze: "...yyy ..yyyy .yyYYY yyYyyy yyYyYY yyYyYy yyYyYY yyYyyy .yyYYY ..yyyy ...yyy",
    schluessel: ".yyy........ yyyyy....... yy.yyyyyyyyy yy.yyyyyyyyy yyyyy..y.y.y .yyy...y...y",
    krone: "y....y yy...y yyy.yy yyyyyy yryyyb yyyyyy YYYYYY",
    pokal: ".yyyyy yyyyyy y.ywyy y.ywyy yyywyy ..yyyy ...yyy .....y .....y ...nnn ..nnnn",
    geschenk: ".rr..r .r.r.r ..rrrr bbbbrr bbbbrr .bbbrr .bbbrr .bbbrr .bbbrr .bbbrr"
  });
  gruppe("Essen", {
    apfel: ".....n .....n ..rr.n .rrrrr rrwrrr rwrrrr rrrrrr rrrrrr .rrrrr .rrrrr ..rrrr ...rr.",
    kirsche: ".......GG... .....GG.GG.. ....G....G.. ...G.....G.. ..rrr...rrr. .rrrrr.rrrrr .rwrrr.rwrrr .rrrrr.rrrrr ..rrr...rrr.",
    banane: ".........nn. .........yy. ........yyy. ........yyy. .......yyyy. ......yyyy.. ....yyyyy... yyyyyyyy.... .yyyyyy..... ...yyy......",
    pizza: "oooooo .yyyyy .yyyry ..yryy ..yyyy ...yyy ...yry ....yy ....yy .....y",
    burger: "..oooo .oowoo oooooo gggggg NNNNNN yyyyyy NNNNNN oooooo .ooooo",
    muffin: ".....r ...ppp ..pppp .ppwpp .ppppp pppppp .nYnYn .nYnYn ..nYnY ..nYnY",
    eis: "...ppp ..pppp ..pwpp .wwwww .wwwww ..YnYn ..nYnY ...YnY ...nYn ....Yn .....Y",
    pilz: "...rrr ..rrww .rrrww rwwrrr rwwrrr rrrrrr ..ssss ..skss ..skss ..ssss ...sss"
  });
  gruppe("Dinge", {
    fussball: "...www ..wwww .wwwkk wwwwkk wwwwwk wkwwww kkwwww wkwwkw .wwkkw ..wwww ...www",
    kiste: "NNNNNN NNnnnn NnNnnn NnnNnn NnnnNn NnnnnN NnnnnN NnnnNn NnnNnn NnNnnn NNnnnn NNNNNN",
    baum: "....gg ..gggg .ggggg .gGggg gggggG gggGgg .ggggg ..gggg .....n .....n .....n ....nn",
    kaktus: "....gg ....gg .g..gG gg..gg gg..gg ggg.gG .ggggg ..gggg ....gG ....gg ....gg ...nnn",
    haus: ".....r ....rr ...rrr ..rrrr .rrrrr rrrrrr .sssss .sccss .sccsn .ssssn .ssssn",
    wolke: "....ww ...www .wwwww wwwwww wwwwww .wwwww",
    flagge: "..nrrrrr.... ..nrrrrrrr.. ..nrrrrrrrr. ..nrrrrrrr.. ..nrrrrr.... ..n......... ..n......... ..n......... ..n......... ..n......... ..n.........",
    schuss: [".....w .....y .....y .....o", 1]
  });
  window.FIGUREN = F;
  const fertig = {};
  function leinwand(n) {
    if (fertig[n]) return fertig[n];
    const zeilen = F[n].p.map(z => z.length === 6 ? z + [...z].reverse().join("") : z);
    const c = document.createElement("canvas"); c.width = c.height = 96;
    const x = c.getContext("2d"), oben = Math.floor((12 - zeilen.length) / 2);
    zeilen.forEach((z, i) => [...z].forEach((f, j) => { if (FARBEN[f]) { x.fillStyle = FARBEN[f]; x.fillRect(j * 8, (oben + i) * 8, 8, 8); } }));
    return (fertig[n] = c);
  }
  // Name aus "sprites/rakete.png" -> "rakete" (oder null)
  window.figurName = bild => { const r = /^(?:.*\/)?([^\/.]+)(?:\.\w+)?$/.exec(String(bild || "").toLowerCase()); return r && Object.prototype.hasOwnProperty.call(F, r[1]) ? r[1] : null; };
  // zeichnet um den Nullpunkt; id 1 = zweites Bild (leicht gestaucht -> Trickfilm)
  window.zeichneFigur = (c, z, n, id) => {
    const g = z * 0.8; c.save(); c.imageSmoothingEnabled = false;
    if (F[n].r) c.rotate(Math.PI / 2);
    if (id % 2) { c.translate(0, g * 0.05); c.scale(1.06, 0.88); }
    c.drawImage(leinwand(n), -g / 2, -g / 2, g, g); c.restore();
  };
  // Hintergruende: makeGameGrid(600, 360, 1, None, "sprites/weltraum.png", False)
  // Gezeichnet auf 200 x 120 grosse Pixel, dann hart vergroessert -> gleicher Pixel-Look wie die Figuren.
  let saat = 1; const zufall = (a = 0, b = 1) => { saat = (saat * 16807) % 2147483647; return a + (b - a) * saat / 2147483647; };
  const R = (c, f, x, y, b, h) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(b), Math.round(h)); };
  const verlauf = (c, y0, y1, farben) => farben.forEach((f, i) => { const h = (y1 - y0) / farben.length; R(c, f, 0, y0 + i * h, 200, h + 1);
    if (i) for (let x = i % 2; x < 200; x += 2) R(c, farben[i - 1], x, y0 + i * h, 1, 1); });
  const kreis = (c, f, x, y, r) => { for (let dy = -r; dy <= r; dy++) { const b = Math.floor(Math.sqrt(r * r - dy * dy)); R(c, f, x - b, y + dy, 2 * b + 1, 1); } };
  const sterne = (c, n, h) => { for (let i = 0; i < n; i++) R(c, ["#ffffff", "#9fb4ff", "#ffe9a8", "#7f78c8"][i % 4], zufall(0, 200), zufall(0, h), 1, 1); };
  // Berge/Boden: Hoehe schwankt weich, darunter gefuellt
  const huegel = (c, f, y, hoch, breit, phase = 0) => { for (let x = 0; x < 200; x++) { const h = Math.sin(x / breit + phase) * hoch + Math.sin(x / breit * 2.3 + phase * 2) * hoch * 0.4; R(c, f, x, y + h, 1, 130); } };
  const zacken = (c, f, y, hoch, schritt) => { let a = y; for (let x = 0; x < 200; x += schritt) { const b = y - zufall(0, hoch); for (let i = 0; i < schritt; i++) R(c, f, x + i, a + (b - a) * i / schritt, 1, 130); a = b; } };
  const HG = {
    weltraum(c) { verlauf(c, 0, 120, ["#070616", "#0b0922", "#110c30", "#170f3b"]); for (let i = 0; i < 26; i++) kreis(c, i % 2 ? "#2a1458" : "#1d1a5e", zufall(20, 130), 30 + zufall(0, 45), Math.round(zufall(5, 13))); sterne(c, 110, 120);
      kreis(c, "#8a3b1d", 163, 34, 19); kreis(c, "#d9733a", 160, 32, 17); for (const [y, b] of [[24, 24], [30, 30], [38, 28]]) R(c, "#f0a062", 160 - b / 2, y, b, 2); for (let x = -31; x <= 31; x++) if (Math.abs(x) > 15 || x % 40 > 0) R(c, "#f6d9a8", 161 + x, 34 - x * 0.22, 1, 2); kreis(c, "#6a7bd0", 28, 96, 8); kreis(c, "#8b9cf0", 27, 95, 6); },
    neonstadt(c) { verlauf(c, 0, 90, ["#12062e", "#24084a", "#450d66", "#7a1674", "#c02a74", "#f2596a"]); sterne(c, 40, 40); kreis(c, "#ffd35c", 100, 62, 24); for (let y = 58; y < 88; y += 5) R(c, "#c02a74", 74, y, 53, 2);
      for (let x = 0; x < 200;) { const b = zufall(10, 20), h = zufall(18, 52); R(c, "#1b0b3b", x, 90 - h, b, h); for (let y = 93 - h; y < 88; y += 4) for (let k = x + 2; k < x + b - 2; k += 4) if (zufall() > 0.55) R(c, ["#27e1ff", "#ff3ea5", "#ffd93b"][Math.floor(zufall(0, 3))], k, y, 2, 2); x += b + 1; }
      R(c, "#0d0524", 0, 90, 200, 30); for (const y of [91, 94, 99, 106, 115]) R(c, "#b52a9b", 0, y, 200, 1); for (let i = -14; i <= 14; i++) for (let y = 90; y < 120; y++) R(c, "#b52a9b", 100 + i * (5 + (y - 90) * 0.75), y, 1, 1); },
    lavahoehle(c) { verlauf(c, 0, 120, ["#160a14", "#210d18", "#33111a", "#4c161b", "#701f1a"]); zacken(c, "#1a0c16", 88, 30, 14); R(c, "#ff5a1f", 0, 100, 200, 20); R(c, "#ffb02e", 0, 100, 200, 2); for (let i = 0; i < 40; i++) R(c, i % 3 ? "#ff8a2b" : "#ffe06a", zufall(0, 200), zufall(103, 119), zufall(3, 12), 1);
      for (let x = 0; x < 200; x += 9) { const h = zufall(6, 26); for (let i = 0; i < 9; i++) R(c, "#0e0710", x + i, 0, 1, h * (1 - Math.abs(i - 4) / 5)); } for (const x of [38, 141]) { R(c, "#ff7a24", x, 56, 5, 46); R(c, "#ffd257", x + 1, 56, 2, 46); } for (let i = 0; i < 30; i++) R(c, "#ff9b3d", zufall(0, 200), zufall(30, 98), 1, 1); },
    unterwasser(c) { verlauf(c, 0, 120, ["#1f8fc4", "#1a7ab4", "#1565a0", "#11508a", "#0d3d72", "#0a2d5a"]); c.globalAlpha = 0.13; for (const x of [30, 78, 120, 168]) for (let y = 0; y < 100; y++) R(c, "#d6f6ff", x - y * 0.35, y, 9 + y * 0.12, 1); c.globalAlpha = 1; huegel(c, "#0b2a52", 96, 5, 19); huegel(c, "#d2b06c", 110, 2, 13, 2);
      for (let i = 0; i < 13; i++) { const x = zufall(4, 196), h = zufall(12, 34); for (let y = 0; y < h; y++) R(c, i % 2 ? "#1f9a63" : "#157a54", x + Math.sin(y / 3 + i) * 2, 112 - y, 2, 1); } for (const [x, f] of [[24, "#ff6f91"], [92, "#ffa24d"], [172, "#c77dff"]]) for (let i = 0; i < 5; i++) { R(c, f, x + i * 3, 113 - 5 - (i % 3) * 3, 2, 8 + (i % 3) * 3); } for (let i = 0; i < 24; i++) R(c, "#a8e6ff", zufall(0, 200), zufall(5, 100), i % 3 ? 1 : 2, i % 3 ? 1 : 2); },
    friedhof(c) { verlauf(c, 0, 95, ["#0c1030", "#141a45", "#1f2659", "#2f3370", "#4a4486"]); sterne(c, 45, 55); kreis(c, "#f7f0c4", 152, 28, 15); for (const [x, y, r] of [[147, 24, 3], [157, 32, 4], [150, 36, 2]]) kreis(c, "#ddd19a", x, y, r); huegel(c, "#141a38", 78, 6, 22); huegel(c, "#1a2a2c", 97, 3, 17, 1);
      const baum = (x, y) => { R(c, "#0b0d1f", x, y - 40, 4, 42); for (const [a, b, l, d] of [[0, 14, 14, -1], [3, 22, 16, 1], [0, 30, 11, -1], [3, 35, 9, 1]]) for (let i = 0; i < l; i++) R(c, "#0b0d1f", x + a + d * i, y - b - i * 0.7, 2, 2); }; baum(22, 100); baum(182, 98); for (const [x, y] of [[48, 104], [76, 108], [106, 102], [134, 109], [160, 105]]) { R(c, "#6d7597", x, y - 12, 10, 13); R(c, "#6d7597", x + 1, y - 14, 8, 2); R(c, "#454c6c", x + 8, y - 12, 2, 13); R(c, "#30365a", x + 4, y - 10, 1, 6); R(c, "#30365a", x + 2, y - 8, 5, 1); } c.globalAlpha = 0.18; for (let i = 0; i < 14; i++) R(c, "#cfd6ff", zufall(-20, 190), zufall(88, 116), zufall(20, 50), 2); c.globalAlpha = 1; },
    polarlicht(c) { verlauf(c, 0, 90, ["#050a24", "#081235", "#0c1c48", "#12295a"]); sterne(c, 70, 70); c.globalAlpha = 0.5; for (let x = 0; x < 200; x++) for (const [y, f, p] of [[20, "#35f2a0", 0], [31, "#27c8e8", 2], [12, "#a35cff", 4]]) { const o = y + Math.sin(x / 18 + p) * 8; for (let i = 0; i < 20; i += 2) if ((x + i) % 3) R(c, f, x, o + i, 1, 1); } c.globalAlpha = 1; zacken(c, "#274a7c", 84, 34, 17); zacken(c, "#7fb0d8", 98, 22, 21); huegel(c, "#e4f4ff", 104, 2, 21); huegel(c, "#bfe0f5", 112, 2, 15, 1); },
    dschungel(c) { verlauf(c, 0, 120, ["#0d3b34", "#11493a", "#175a3f", "#1f6d44", "#2a8048"]); for (let i = 0; i < 9; i++) R(c, "#0c2f2a", zufall(0, 196), 0, zufall(4, 9), 110); for (let i = 0; i < 45; i++) kreis(c, ["#0f5a36", "#167244", "#0b4a31"][i % 3], zufall(0, 200), zufall(-4, 20), Math.round(zufall(5, 11))); for (let i = 0; i < 11; i++) { const x = zufall(0, 200), l = zufall(20, 58); for (let y = 10; y < l; y++) R(c, "#3fa552", x + Math.sin(y / 6) * 2, y, 1, 1); }
      huegel(c, "#123f2b", 101, 3, 14); huegel(c, "#0c3022", 110, 2, 11, 2); for (let i = 0; i < 26; i++) { const x = zufall(0, 200); for (let k = -5; k <= 5; k++) R(c, "#2f9a4d", x + k, 110 - 6 + Math.abs(k) * 0.9, 1, 3); } for (let i = 0; i < 16; i++) R(c, "#f4ff8a", zufall(0, 200), zufall(30, 100), 1, 1); for (const x of [30, 88, 149]) { R(c, "#ff5f8f", x, 104, 3, 3); R(c, "#ffd93b", x + 1, 105, 1, 1); } },
    burg(c) { R(c, "#2a2540", 0, 0, 200, 120); for (let y = 0; y < 100; y += 8) for (let x = (y / 8) % 2 ? -8 : 0; x < 200; x += 16) { R(c, zufall() > 0.75 ? "#3f385e" : "#352f50", x + 1, y + 1, 14, 6); } R(c, "#1b172b", 0, 100, 200, 20); for (let x = 0; x < 200; x += 20) { R(c, "#4a4268", x + 1, 101, 18, 8); R(c, "#3b3455", x - 9, 111, 18, 8); }
      for (const x of [62, 138]) { R(c, "#0b0d24", x - 8, 24, 17, 34); kreis(c, "#0b0d24", x, 24, 8); R(c, "#8f9be0", x, 30, 1, 1); R(c, "#8f9be0", x + 4, 40, 1, 1); R(c, "#56507a", x, 16, 1, 42); R(c, "#56507a", x - 8, 38, 17, 1); } for (const x of [22, 100, 178]) { c.globalAlpha = 0.12; kreis(c, "#ffb13b", x, 44, 17); kreis(c, "#ffb13b", x, 44, 11); c.globalAlpha = 1; R(c, "#7a4a24", x - 1, 48, 3, 12); R(c, "#ff7a24", x - 2, 41, 5, 7); R(c, "#ffe06a", x - 1, 43, 3, 5); } for (const x of [42, 156]) { R(c, "#a3182c", x, 14, 11, 34); R(c, "#ffd93b", x + 4, 24, 3, 9); R(c, "#ffd93b", x + 2, 27, 7, 3); } },
    stadion(c) { verlauf(c, 0, 26, ["#0a1030", "#121b46", "#1d2a5e"]); R(c, "#232a4a", 0, 14, 200, 18); for (let y = 15; y < 31; y += 3) for (let x = (y % 2); x < 200; x += 3) R(c, ["#ff6b6b", "#ffd93b", "#6fe3ff", "#ffffff", "#a06bff"][Math.floor(zufall(0, 5))], x, y, 2, 2); R(c, "#e8ecff", 0, 32, 200, 4); for (let x = 4; x < 200; x += 26) R(c, ["#f0384f", "#3f8cff", "#45c955"][(x / 26 | 0) % 3], x, 33, 18, 2);
      for (let i = 0; i < 10; i++) R(c, i % 2 ? "#2c8f43" : "#34a04d", i * 20, 36, 20, 84); const w = "#d8f5dc"; R(c, w, 6, 40, 188, 1); R(c, w, 6, 115, 188, 1); R(c, w, 6, 40, 1, 76); R(c, w, 193, 40, 1, 76); R(c, w, 100, 40, 1, 76); for (let g = 0; g < 360; g += 3) R(c, w, 100 + Math.cos(g * Math.PI / 180) * 17, 78 + Math.sin(g * Math.PI / 180) * 17, 1, 1); for (const x of [6, 168]) { R(c, w, x, 60, 26, 1); R(c, w, x, 96, 26, 1); R(c, w, x === 6 ? 31 : 168, 60, 1, 37); } for (const x of [18, 180]) { R(c, "#9aa2c8", x, 6, 2, 26); R(c, "#fffbd0", x - 6, 2, 14, 5); } },
    strasse(c) { R(c, "#1d5a35", 0, 0, 200, 120); for (let i = 0; i < 90; i++) R(c, i % 2 ? "#2a7443" : "#174a2c", zufall(0, 200), zufall(0, 120), 2, 1); R(c, "#8b90a8", 0, 12, 200, 3); R(c, "#8b90a8", 0, 105, 200, 3); R(c, "#333748", 0, 15, 200, 90); for (let i = 0; i < 120; i++) R(c, "#3c4156", zufall(0, 200), zufall(16, 104), 2, 1); R(c, "#f4f4f4", 0, 17, 200, 1); R(c, "#f4f4f4", 0, 102, 200, 1); for (const y of [44, 74]) for (let x = 4; x < 200; x += 20) R(c, "#ffd93b", x, y, 11, 1); for (let x = 12; x < 200; x += 44) for (const y of [5, 114]) { kreis(c, "#114426", x, y + 1, 4); kreis(c, "#2f9a4d", x, y, 3); } },
    wueste(c) { verlauf(c, 0, 80, ["#3b1c5a", "#7a2d62", "#c24a58", "#f07b4b", "#ffb257"]); kreis(c, "#ffe58a", 140, 56, 15); huegel(c, "#8a3f4e", 72, 3, 26); for (const [x, b, h] of [[20, 26, 30], [64, 16, 22], [170, 30, 26]]) { R(c, "#6d2f47", x, 76 - h, b, h + 4); R(c, "#8a3f4e", x, 76 - h, b, 3); R(c, "#54243c", x + b - 5, 79 - h, 5, h); } huegel(c, "#d98a4c", 82, 4, 24, 1); huegel(c, "#eba75e", 96, 3, 31, 3); huegel(c, "#f5bf74", 110, 2, 19); for (const [x, y] of [[36, 96], [118, 92], [186, 103]]) { R(c, "#2d6b45", x, y - 16, 3, 17); R(c, "#2d6b45", x - 5, y - 11, 5, 2); R(c, "#2d6b45", x - 5, y - 15, 2, 5); R(c, "#2d6b45", x + 3, y - 8, 5, 2); R(c, "#2d6b45", x + 6, y - 13, 2, 6); } },
    computer(c) { R(c, "#04140f", 0, 0, 200, 120); for (let x = 0; x < 200; x += 10) R(c, "#072219", x, 0, 1, 120); for (let y = 0; y < 120; y += 10) R(c, "#072219", 0, y, 200, 1); for (let i = 0; i < 30; i++) { let x = Math.round(zufall(0, 20)) * 10, y = Math.round(zufall(0, 12)) * 10; const f = i % 4 ? "#0f5c43" : "#1fae78"; kreis(c, f, x, y, 2); for (let k = 0; k < 4; k++) { const l = Math.round(zufall(1, 4)) * 10; if (k % 2) { R(c, f, x, y, 1, l); y += l; } else { R(c, f, x, y, l, 1); x += l; } } kreis(c, f, x, y, 1); }
      for (const [x, y] of [[82, 44], [22, 78], [152, 18]]) { const g = x === 82 ? 34 : 20; R(c, "#0b1f2a", x, y, g, g); R(c, "#27e1ff", x, y, g, 1); R(c, "#27e1ff", x, y + g, g + 1, 1); R(c, "#27e1ff", x, y, 1, g); R(c, "#27e1ff", x + g, y, 1, g); for (let i = 3; i < g; i += 4) { R(c, "#7fa3a8", x + i, y - 3, 1, 3); R(c, "#7fa3a8", x + i, y + g + 1, 1, 3); } } }
  };
  const bilder = {};
  window.HINTERGRUENDE = {};
  for (const n in HG) window.HINTERGRUENDE[n] = (c, B, H) => {
    if (!bilder[n]) { const l = bilder[n] = document.createElement("canvas"); l.width = 200; l.height = 120; saat = 7; HG[n](l.getContext("2d")); }
    c.save(); c.imageSmoothingEnabled = false; c.drawImage(bilder[n], 0, 0, B, H); c.restore();
  };
})();
