// Cross-Origin-Isolation fuer GitHub Pages.
// GitHub Pages kann die Header COOP/COEP nicht selbst setzen. Dieser Service Worker
// ergaenzt sie fuer die Seite, damit WebTigerPython eingebettet laufen kann.
if (typeof window === "undefined") {
  self.addEventListener("install", () => self.skipWaiting());
  self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
  self.addEventListener("fetch", (e) => {
    const r = e.request;
    if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
    if (r.mode !== "navigate") {
      // eigene Dateien (module.js, Startprogramme) immer auf Aktualitaet pruefen
      e.respondWith(fetch(r.url, { cache: "no-cache", credentials: "same-origin" }).catch(() => fetch(r)));
      return;
    }
    e.respondWith(
      fetch(r.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => {
        if (res.status === 0) return res;
        const h = new Headers(res.headers);
        h.set("Cross-Origin-Embedder-Policy", "require-corp");
        h.set("Cross-Origin-Opener-Policy", "same-origin");
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
      })
    );
  });
} else {
  (() => {
    if (window.crossOriginIsolated) { sessionStorage.removeItem("coiReload"); return; }
    if (!window.isSecureContext || !("serviceWorker" in navigator)) return;
    if (sessionStorage.getItem("coiReload") === "2") return;   // keine Endlosschleife
    navigator.serviceWorker.register(document.currentScript.src).then((reg) => {
      const neu = () => {
        sessionStorage.setItem("coiReload", String(Number(sessionStorage.getItem("coiReload") || 0) + 1));
        location.reload();
      };
      if (reg.active && !navigator.serviceWorker.controller) neu();
      else if (navigator.serviceWorker.controller) neu();
      else reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        sw && sw.addEventListener("statechange", () => { if (sw.state === "activated") neu(); });
      });
    });
  })();
}
