// Adresse des Servers für die Live-Übersicht (Cloudflare Worker, siehe server/README.md).
// Leer = Live-Übersicht aus: Der Spielautomat fragt nicht nach einer Klasse und sendet nichts.
// Gilt für index.html und lehrer.html. Nie eine localhost-Adresse einchecken.
const LIVE_URL = 'https://spielautomat.informatik9.workers.dev';
