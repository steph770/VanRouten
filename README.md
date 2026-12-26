# Van-Routen und Roadtrips

Karte zu 317 Routen und rund 470 Extrarouten, als private Begleitung zu neun Reisebüchern (zwei gedruckte, sieben E-Books): beste Reisezeit, Anreise ab Wien, Tourdauer und Seitenverweis.

- `routen.js`, `buch.js`: Eckdaten und eigene Kurztexte zum Van-Buch
- `roadtrips.js`: Eckdaten und eigene Kurztexte zum Roadtrip-Buch
- `ebooks.js`: Eckdaten und eigene Kurztexte zu den sieben E-Books, Orte aus OpenStreetMap (Nominatim)
- `wege.json`: echte Straßenverläufe und Fahrzeiten, berechnet mit OSRM auf Basis von OpenStreetMap
- `tools/routen.mjs`: berechnet `wege.json`. Läuft automatisch über GitHub Actions, sobald sich `buch.js`, `roadtrips.js` oder `ebooks.js` ändert
- `basis.json`: Landkarte aus Natural Earth, funktioniert auch offline

Kartendaten © OpenStreetMap-Mitwirkende (ODbL). Reisezeit und Dauer der ähnlichen Touren sind geschätzt.
