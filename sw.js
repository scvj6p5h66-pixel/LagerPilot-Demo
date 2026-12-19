/* LagerPilot – Service Worker (AP6.1, Befund B2: App ohne Internet neu starten)
   Zweck: Nach einem erfolgreichen Online-Aufruf die App-Dateien (HTML, CSS, lokale Bibliothek) im Gerät vorhalten,
   damit die Demo auch ohne Internet neu geladen werden kann.
   Grenzen (bewusst):
   - Dieser Worker speichert NUR Programmdateien. Lagerdaten liegen weiterhin ausschließlich im localStorage des Browsers.
     Ein Service Worker hat darauf keinen Zugriff; Cache-Aktualisierungen können Lagerdaten daher weder löschen noch überschreiben.
   - Keine Synchronisierung zwischen Geräten. Offline-Buchungen gelten nur für den lokalen Datenbestand dieses Browsers.
   - Kein Eingriff in fremde Adressen/Unterseiten: Es werden nur Dateien aus der eigenen Liste (LP_REQUIRED/LP_OPTIONAL) beantwortet.
   Versionssicherheit:
   - LP_BUILD ist der SHA-256-Fingerabdruck aller Programmdateien (tools/stamp-sw.js). Jede Änderung an einer Datei ändert den Cache-Namen.
   - Install ist atomar: schlägt eine Pflichtdatei fehl, wird die neue Version NICHT aktiv, die alte bleibt vollständig erhalten.
   - Kein automatisches skipWaiting: Eine neue Version wartet, bis die Seite sie nach Rückfrage des Benutzers aktiviert
     (verhindert Mischung aus alter Seite und neuen Dateien). */
'use strict';
/*LP-STAMP-BEGIN*/
const LP_BUILD="9df6a76a54bcc3f9";
const LP_REQUIRED=["index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","mitarbeiter.html","styles/01-basis.css","styles/02-auftraege.css","styles/03-design.css","styles/04-marke.css","styles/05-kommissionierung.css","styles/06-druck.css","styles/07-gewicht.css","styles/08-kommissionierschein.css","styles/09-mitarbeiterportal.css","styles/10-design3a.css","styles/11-design3b.css","styles/12-design3c.css"];
const LP_OPTIONAL=["vendor/html5-qrcode/html5-qrcode.min.js","vendor/html5-qrcode/LICENSE","LICENSE","NOTICE.md","demo/musterlager-d1.json"];
/*LP-STAMP-END*/
const LP_PREFIX='lagerpilot-shell::'+self.registration.scope+'::';
const LP_CACHE=LP_PREFIX+LP_BUILD;
const LP_SCOPE_PATH=new URL(self.registration.scope).pathname;
const keyFor=url=>{const u=new URL(url);if(u.origin!==self.location.origin)return null;if(!u.pathname.startsWith(LP_SCOPE_PATH))return null;let rel=u.pathname.slice(LP_SCOPE_PATH.length);if(rel==='')rel='index.html';return LP_REQUIRED.includes(rel)||LP_OPTIONAL.includes(rel)?rel:null};

self.addEventListener('install',event=>{event.waitUntil((async()=>{
  const cache=await caches.open(LP_CACHE);
  for(const f of LP_REQUIRED){const r=await fetch(new Request(new URL(f,self.registration.scope),{cache:'reload'}));if(!r.ok)throw new Error('Pflichtdatei nicht ladbar: '+f+' ('+r.status+')');await cache.put(f,r)}
  for(const f of LP_OPTIONAL){try{const r=await fetch(new Request(new URL(f,self.registration.scope),{cache:'reload'}));if(r.ok)await cache.put(f,r)}catch(e){/* optionale Datei fehlt (z. B. lokale Kamerabibliothek noch nicht ausgeliefert) */}}
})())});

self.addEventListener('activate',event=>{event.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(LP_PREFIX)&&k!==LP_CACHE)await caches.delete(k);
  await self.clients.claim();
})())});

self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET')return;
  const key=keyFor(req.url);if(!key)return; // fremde/unbekannte Adressen: normales Netzwerkverhalten
  event.respondWith((async()=>{const cache=await caches.open(LP_CACHE);const hit=await cache.match(key);if(hit)return hit;return fetch(req)})());
});

self.addEventListener('message',event=>{
  if(!event.data)return;
  if(event.data.type==='SKIP_WAITING')self.skipWaiting();
  if(event.data.type==='GET_VERSION'&&event.source)event.source.postMessage({type:'VERSION',build:LP_BUILD});
});
