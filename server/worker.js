/* Spielautomat · Server für die Live-Übersicht (Cloudflare Worker + D1)
   Aufbau wie bei "Serverausfall" (Klasse 8), eigener Server und eigene Datenbank.

   Öffentlich (für den Spielautomaten, nur mit gültigem Klassencode):
     POST /api/klasse   {k, n?}             Klassencode prüfen, optional: ist der Deckname schon vergeben?
     POST /api/stand    {k, n, m, s, a, d, r?}  Fortschritt melden
     POST /api/da       {k, n}              Lebenszeichen ("arbeitet gerade")
     POST /api/projekt  {k, n, nr, h, p}    Abschlussprojekt: Projektheft h und Arbeitsprotokoll p (nur Zahlen je Schritt)
   Die Seite sendet als text/plain (keine CORS-Vorabprüfung), der Inhalt ist trotzdem JSON.
     m = Modul (0 = Übersicht), s = Schritt ab 1 (Bonus = Anzahl Schritte + 1), a = Name des Schritts,
     d = geschaffte Schritte ["1-1", "1-2", …], r = reparierte Module [1, 2, …] (für den Spielstand-Code
     auf der Lehrerseite; fehlt r, bleibt das Gespeicherte). Der Server vereinigt d und r mit dem schon Gemeldeten:
     Ein neues Gerät mit weniger Fortschritt löscht also nichts in der Übersicht.

   Nur mit Lehrerschlüssel (Header "Authorization: Bearer …"):
     GET    /api/lehrer/klassen            alle Klassen
     POST   /api/lehrer/klassen   {name}   neue Klasse anlegen
     DELETE /api/lehrer/klassen/CODE       Klasse samt allen Einträgen löschen
     GET    /api/lehrer/stand/CODE         Fortschritt einer Klasse
     DELETE /api/lehrer/stand/CODE/NKEY    einen Eintrag löschen (samt Projektheft)
     GET    /api/lehrer/projekt/CODE       Projekthefte einer Klasse

   Datenschutz: Gespeichert werden Deckname, Fortschritt und im Abschlussprojekt das Projektheft samt Arbeitsprotokoll. Keine IP-Adressen, kein Programmcode,
   keine Fehlermeldungen. Einträge ohne Lebenszeichen werden nach AUFBEWAHRUNG_TAGE gelöscht (täglicher Cron). */

const B32 = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const NAME = /^[\p{L}\p{N}][\p{L}\p{N} .'’-]{1,19}$/u;
const nameKey = v => String(v || '').normalize('NFC').toLocaleLowerCase('de').replace(/[^\p{L}\p{N}]/gu, '');
const kKey = v => String(v || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/I/g, '1');
const SCHRITT = /^\d{1,2}-\d{1,2}$/;   // "Modul-Schritt", z. B. "2-3"
const MAX_PRO_KLASSE = 60;
const MAX_KLASSEN = 40;
const enc = new TextEncoder();

function cors(req, env) {
  const o = req.headers.get('Origin');
  const ok = String(env.ERLAUBT || '').split(',').map(s => s.trim()).filter(Boolean);
  const h = { 'Vary': 'Origin' };
  if (o && ok.includes(o)) {
    h['Access-Control-Allow-Origin'] = o;
    h['Access-Control-Allow-Methods'] = 'GET, POST, DELETE, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}
const json = (body, status, h) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: { ...h, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});
const fehler = (text, status, h) => json({ fehler: text }, status, h);

async function body(req, max = 4096) {
  const t = await req.text();
  if (t.length > max) throw new Error('zu groß');
  const o = JSON.parse(t);
  if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('kein Objekt');
  return o;
}
const int = (v, lo, hi) => { const n = Number(v); return Number.isInteger(n) && n >= lo && n <= hi ? n : null; };
const txt = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, max);
const sortiere = l => [...new Set(l)].sort((a, b) => { const [p, q] = a.split('-').map(Number), [r, s] = b.split('-').map(Number); return p - r || q - s; });
const modListe = v => v == null ? [] : Array.isArray(v) && v.length <= 20 && v.every(x => int(x, 1, 20) != null) ? v.map(Number) : null;
const liste = (v, max) => Array.isArray(v) && v.length <= max && v.every(x => SCHRITT.test(String(x))) ? v.map(String) : null;

// Projektheft: nur bekannte Felder, Text mit Zeilenumbrüchen, höchstens 600 Zeichen. null = ungültig
const HEFTFELD = /^(plan_(name|ziel|start|mitte|ende)|t([1-9]|10)_[gp]|p[1-5]_[wei]|am_(plan|t([1-9]|10)|p[1-5])|wahl_ae)$/;
function heftOk(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const o = {};
  for (const [k, t] of Object.entries(v)) {
    if (!HEFTFELD.test(k) || typeof t !== 'string') return null;
    const x = t.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').slice(0, 600);
    if (x.trim()) o[k] = x;
  }
  return o;
}
function protokollOk(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const o = {};
  for (const [k, l] of Object.entries(v)) {
    if (!/^([1-9]|10)$/.test(k) || !Array.isArray(l) || l.length !== 4 || !l.every(x => int(x, 0, 9999999) != null)) return null;
    o[k] = l.map(Number);
  }
  return o;
}
const lies = t => { try { return JSON.parse(t) || {}; } catch (e) { return {}; } };

async function lehrerOk(req, env) {
  const soll = String(env.LEHRER_SCHLUESSEL || '');
  if (soll.length < 12) return false;               // ohne gesetzten Schlüssel ist der Lehrerbereich zu
  const m = /^Bearer (.+)$/.exec(req.headers.get('Authorization') || '');
  if (!m) return false;
  const [a, b] = await Promise.all([m[1], soll].map(s => crypto.subtle.digest('SHA-256', enc.encode(s))));
  return crypto.subtle.timingSafeEqual(a, b);
}
async function klasse(env, k) {
  return env.DB.prepare('SELECT code, name FROM klassen WHERE code = ?').bind(k).first();
}
function neuerCode() {
  const r = crypto.getRandomValues(new Uint8Array(6));
  return [...r].map(x => B32[x & 31]).join('');
}

async function spiel(req, env, pfad, h) {
  let o;
  try { o = await body(req, pfad === '/api/projekt' ? 60000 : 4096); } catch (e) { return fehler('Ungültige Anfrage', 400, h); }
  const k = kKey(o.k);
  if (k.length !== 6) return fehler('Diesen Klassencode gibt es nicht.', 404, h);
  const kl = await klasse(env, k);
  if (!kl) return fehler('Diesen Klassencode gibt es nicht.', 404, h);
  const jetzt = Date.now();

  if (pfad === '/api/klasse') {
    let vergeben = false;
    if (o.n != null) {
      const nk = nameKey(o.n);
      vergeben = !!(nk && await env.DB.prepare('SELECT 1 FROM stand WHERE klasse = ? AND nkey = ?').bind(k, nk).first());
    }
    return json({ ok: true, klasse: kl.name, code: k, vergeben }, 200, h);
  }

  const n = String(o.n || '').trim().replace(/\s+/g, ' ');
  const nk = nameKey(n);
  if (!NAME.test(n) || nk.length < 2) return fehler('Ungültiger Deckname', 400, h);

  if (pfad === '/api/da') {
    await env.DB.prepare('UPDATE stand SET aktiv = ? WHERE klasse = ? AND nkey = ? AND aktiv < ?')
      .bind(jetzt, k, nk, jetzt - 30000).run();
    return json({ ok: true }, 200, h);
  }

  if (pfad === '/api/projekt') {
    const nr = int(o.nr, 0, 9999), heft = heftOk(o.h), p = protokollOk(o.p);
    if (nr == null || !heft || !p) return fehler('Ungültiges Projektheft', 400, h);
    // Nur für gemeldete Decknamen: begrenzt die Anzahl und hängt an deren Löschung.
    if (!await env.DB.prepare('SELECT 1 FROM stand WHERE klasse = ? AND nkey = ?').bind(k, nk).first()) return fehler('Erst den Spielstand melden.', 409, h);
    const alt = await env.DB.prepare('SELECT heft, protokoll FROM projekt WHERE klasse = ? AND nkey = ?').bind(k, nk).first();
    // Vereinigen: Leere Felder eines anderen Geräts löschen nichts, beim Protokoll zählt der höhere Wert.
    const H = { ...(alt ? lies(alt.heft) : {}), ...heft }, P = alt ? lies(alt.protokoll) : {};
    for (const s of Object.keys(p)) P[s] = p[s].map((x, i) => Math.max(x, (P[s] || [])[i] || 0));
    const hj = JSON.stringify(H), pj = JSON.stringify(P);
    if (!alt || alt.heft !== hj || alt.protokoll !== pj)
      await env.DB.prepare(`INSERT INTO projekt (klasse, nkey, nr, heft, protokoll, erste, geaendert) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6)
          ON CONFLICT (klasse, nkey) DO UPDATE SET nr = excluded.nr, heft = excluded.heft, protokoll = excluded.protokoll, geaendert = excluded.geaendert`)
        .bind(k, nk, nr, hj, pj, jetzt).run();
    return json({ ok: true }, 200, h);
  }

  // /api/stand
  const m = int(o.m, 0, 20), s = int(o.s, 0, 30), d = liste(o.d, 200), r = modListe(o.r);
  if (m == null || s == null || d == null || r == null) return fehler('Ungültiger Spielstand', 400, h);
  const alt = await env.DB.prepare('SELECT erledigt, repariert FROM stand WHERE klasse = ? AND nkey = ?').bind(k, nk).first();
  if (!alt) {
    const c = await env.DB.prepare('SELECT COUNT(*) AS n FROM stand WHERE klasse = ?').bind(k).first();
    if (c.n >= MAX_PRO_KLASSE) return fehler('Diese Klasse ist voll.', 429, h);
  }
  const erledigt = sortiere(d.concat(alt && alt.erledigt ? alt.erledigt.split(',') : [])).slice(0, 300).join(',');
  const repariert = [...new Set(r.concat(alt && alt.repariert ? alt.repariert.split(',').map(Number) : []))].sort((a, b) => a - b).join(',');
  await env.DB.prepare(`INSERT INTO stand (klasse, nkey, name, modul, schritt, aufgabe, erledigt, repariert, erste, fortschritt, aktiv)
      VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?9, ?8, ?8, ?8)
      ON CONFLICT (klasse, nkey) DO UPDATE SET
        fortschritt = CASE WHEN modul IS NOT excluded.modul OR schritt IS NOT excluded.schritt OR erledigt IS NOT excluded.erledigt
                             OR repariert IS NOT excluded.repariert
                           THEN excluded.fortschritt ELSE fortschritt END,
        name = excluded.name, modul = excluded.modul, schritt = excluded.schritt, aufgabe = excluded.aufgabe,
        erledigt = excluded.erledigt, repariert = excluded.repariert, aktiv = excluded.aktiv`)
    .bind(k, nk, n, m, s, txt(o.a, 60), erledigt, jetzt, repariert).run();
  return json({ ok: true }, 200, h);
}

async function lehrer(req, env, teile, h) {
  if (!await lehrerOk(req, env)) return fehler('Lehrerschlüssel fehlt oder ist falsch.', 401, h);
  const [bereich, code, nk] = teile;
  const jetzt = Date.now();

  if (bereich === 'klassen' && !code) {
    if (req.method === 'GET') {
      const r = await env.DB.prepare(`SELECT k.code, k.name, k.angelegt, COUNT(s.nkey) AS anzahl, MAX(s.aktiv) AS aktiv
          FROM klassen k LEFT JOIN stand s ON s.klasse = k.code GROUP BY k.code ORDER BY k.angelegt`).all();
      return json({ jetzt, klassen: r.results }, 200, h);
    }
    if (req.method === 'POST') {
      let o;
      try { o = await body(req); } catch (e) { return fehler('Ungültige Anfrage', 400, h); }
      const name = txt(o.name, 40).trim();
      if (!name) return fehler('Bitte einen Namen für die Klasse angeben.', 400, h);
      const z = await env.DB.prepare('SELECT COUNT(*) AS n FROM klassen').first();
      if (z.n >= MAX_KLASSEN) return fehler('Zu viele Klassen. Bitte zuerst alte Klassen löschen.', 429, h);
      for (let v = 0; v < 5; v++) {
        const c = neuerCode();
        const r = await env.DB.prepare('INSERT OR IGNORE INTO klassen (code, name, angelegt) VALUES (?, ?, ?)').bind(c, name, jetzt).run();
        if (r.meta.changes) return json({ ok: true, code: c, name }, 200, h);
      }
      return fehler('Bitte nochmal versuchen.', 500, h);
    }
  }
  if (bereich === 'klassen' && code && req.method === 'DELETE') {
    const k = kKey(code);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM projekt WHERE klasse = ?').bind(k),
      env.DB.prepare('DELETE FROM stand WHERE klasse = ?').bind(k),
      env.DB.prepare('DELETE FROM klassen WHERE code = ?').bind(k)
    ]);
    return json({ ok: true }, 200, h);
  }
  if (bereich === 'projekt' && code && !nk && req.method === 'GET') {
    const k = kKey(code);
    if (!await klasse(env, k)) return fehler('Diese Klasse gibt es nicht.', 404, h);
    const r = await env.DB.prepare('SELECT nkey, nr, heft, protokoll, erste, geaendert FROM projekt WHERE klasse = ?').bind(k).all();
    return json({ jetzt, projekte: r.results.map(x => ({ ...x, heft: lies(x.heft), protokoll: lies(x.protokoll) })) }, 200, h);
  }
  if (bereich === 'stand' && code) {
    const k = kKey(code);
    const kl = await klasse(env, k);
    if (!kl) return fehler('Diese Klasse gibt es nicht.', 404, h);
    if (req.method === 'GET' && !nk) {
      const r = await env.DB.prepare(`SELECT nkey, name, modul, schritt, aufgabe, erledigt, repariert, erste, fortschritt, aktiv
          FROM stand WHERE klasse = ? ORDER BY name`).bind(k).all();
      return json({ jetzt, klasse: kl, stand: r.results }, 200, h);
    }
    if (req.method === 'DELETE' && nk) {
      const x = nameKey(decodeURIComponent(nk));
      await env.DB.batch([
        env.DB.prepare('DELETE FROM projekt WHERE klasse = ? AND nkey = ?').bind(k, x),
        env.DB.prepare('DELETE FROM stand WHERE klasse = ? AND nkey = ?').bind(k, x)
      ]);
      return json({ ok: true }, 200, h);
    }
  }
  return fehler('Nicht gefunden', 404, h);
}

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    const url = new URL(req.url);
    const pfad = url.pathname.replace(/\/+$/, '');
    if (req.method === 'OPTIONS') return new Response(null, { status: h['Access-Control-Allow-Origin'] ? 204 : 403, headers: h });
    // Nur Seiten aus der Liste ERLAUBT dürfen den Server benutzen.
    const o = req.headers.get('Origin');
    if (o && !h['Access-Control-Allow-Origin']) return fehler('Nicht erlaubt', 403, h);
    try {
      if (req.method === 'POST' && ['/api/klasse', '/api/stand', '/api/da', '/api/projekt'].includes(pfad)) return await spiel(req, env, pfad, h);
      if (pfad.startsWith('/api/lehrer/')) return await lehrer(req, env, pfad.slice(12).split('/'), h);
      if (pfad === '' || pfad === '/') return new Response('Spielautomat · Server für die Live-Übersicht läuft.', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      return fehler('Nicht gefunden', 404, h);
    } catch (e) {
      return fehler('Serverfehler', 500, h);
    }
  },
  // Täglich: Einträge ohne Lebenszeichen nach AUFBEWAHRUNG_TAGE löschen.
  async scheduled(ev, env) {
    const tage = Number(env.AUFBEWAHRUNG_TAGE) || 120;
    await env.DB.prepare('DELETE FROM stand WHERE aktiv < ?').bind(Date.now() - tage * 86400000).run();
    await env.DB.prepare('DELETE FROM projekt WHERE NOT EXISTS (SELECT 1 FROM stand s WHERE s.klasse = projekt.klasse AND s.nkey = projekt.nkey)').run();
  }
};
