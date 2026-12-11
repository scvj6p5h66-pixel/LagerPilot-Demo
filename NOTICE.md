# NOTICE – LagerPilot 3.0 (öffentliche Demonstrationsversion mit fiktiven Daten)

© 2026 Pascal Kaufmann · IntraBold. Alle Rechte vorbehalten, soweit gesetzlich geschützt.
Projektinhaber und Initiator: Pascal Kaufmann. Entwickelt mit Unterstützung künstlicher Intelligenz. Keine Open-Source-Lizenz für LagerPilot selbst (siehe `LICENSE`). Dieser Hinweis ist kein Impressum.

## 1. Drittkomponenten

### html5-qrcode 2.3.8 (Kamera-/QR-Scanner)
| Angabe | Wert |
|---|---|
| Datei | `vendor/html5-qrcode/html5-qrcode.min.js` (unverändert aus dem Original) |
| Lizenz | Apache License, Version 2.0 – Volltext lokal: `vendor/html5-qrcode/LICENSE` |
| Urheber / Herkunft | Minhaz (GitHub-Nutzer `mebjas`), https://github.com/mebjas/html5-qrcode, Release v2.3.8 |
| Prüfsumme SHA-256 | `660b12437b1d747e3e68b8be0685c08cb728140110ad213f167b14b66f8b1d8e` |
| Änderungen | Keine. Die Datei wird nicht verändert. |

**Eingebettet:** zxing-js (https://github.com/zxing-js/library, Apache License 2.0). Das Original-README nennt zxing-js ausdrücklich als Decoder; im Bundle sind ZXing-Klassen nachweisbar.

**Stand der Prüfung der Apache-2.0-Pflichten (2026-12-10):**
- Lizenzkopie mitgeliefert: ja (`vendor/html5-qrcode/LICENSE`, zusätzlich in der App unter Mehr → Über LagerPilot lesbar, auch offline).
- Die LICENSE des Originals enthält keine namentliche Copyright-Zeile; die minifizierte Datei trägt keinen Lizenzkopf.
- Original-NOTICE-Datei: In der geprüften Repository-Ansicht von `mebjas/html5-qrcode` ist keine NOTICE-Datei aufgeführt (Ansicht möglicherweise unvollständig; Prüfung nicht abschließend).
- **Offen / nicht abschließend verifizierbar:** Öffentliche Drittlisten nennen für html5-qrcode weitere gebündelte Bestandteile: ts-custom-error (MIT, Copyright (c) 2019 Adrien Gibrat), text-encoding (Unlicense oder Apache-2.0) und jai-imageio-Hinweise (BSD-artig). Ob diese in der minifizierten Datei 2.3.8 tatsächlich enthalten sind, konnte nicht belegt werden. Vorsorglich wird der MIT-Hinweis hier mitgeführt: *ts-custom-error – Copyright (c) 2019 Adrien Gibrat, MIT License.* Ein Abgleich mit dem Quellpaket steht aus.
- Die Demo lädt die Bibliothek zuerst lokal; ein Rückgriff auf unpkg.com ist als Übergangslösung im Programm vorgesehen.

## 2. Eigene Gestaltungselemente – Herkunft
| Element | Herkunft | Rechtestatus |
|---|---|---|
| App-Symbole und Logo-Elemente (IB-Symbol, Hochregal-Logo, Icons) | Im Projekt eigens (KI-unterstützt) erzeugt; keine Fremdvorlage bekannt. | **Ungeklärt:** Schutzfähigkeit und Urheberschaft bei KI-Unterstützung nicht rechtlich geprüft. |
| Schriften | Nur Systemschriften; keine Webfonts, keine mitgelieferten Schriftdateien. | Keine eigenen Rechte betroffen. |
| Farbwelt (Navy #0B2040, Blau #0064E0, Türkis #00B5D8) | Eigene Gestaltungsentscheidung; Farben allein sind nicht schutzfähig. | – |
| Musterdaten (`demo/musterlager-d1.json`) | Vollständig fiktiv. Keine echten Firmen-, Kunden- oder Personendaten, keine Fotos. | – |

## 3. Namen und Marken
„LagerPilot“ und „IntraBold“ sind Projektbezeichnungen. Es besteht keine Markenanmeldung oder -eintragung; eine Markenrecherche wurde nicht durchgeführt. Ältere Rechte Dritter sind nicht ausgeschlossen.

## 4. Offene rechtliche Fragen (ausdrücklich ungeklärt)
1. Urheberrechtlicher Schutz und Umfang bei KI-unterstütztem Code und KI-unterstützt erzeugten Gestaltungselementen.
2. Markenlage „LagerPilot“ und „IntraBold“ (keine Recherche).
3. Vollständigkeit der Drittlizenz-Hinweise im Bundle von html5-qrcode 2.3.8 (siehe oben).
4. Bedingungen eines späteren produktiven oder kommerziellen Einsatzes (Haftung, Gewährleistung, Datenschutz) – nicht Gegenstand dieser Demo.
5. Eine gegebenenfalls bestehende Impressumspflicht für diese öffentliche Seite ist gesondert zu prüfen; dieser Bereich ersetzt kein Impressum.

Dieser Text ist keine Rechtsberatung.
