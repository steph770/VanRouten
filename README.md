# Van-Routen und Roadtrips

Karte zu 100 Routen und rund 300 ähnlichen Touren, als private Begleitung zu zwei gedruckten Reisebüchern (Van-Trips in Europa, Roadtrips weltweit): beste Reisezeit, Anreise ab Wien, Tourdauer und Seitenverweis.

- `routen.js`, `buch.js`: Eckdaten und eigene Kurztexte zum Van-Buch
- `roadtrips.js`: Eckdaten und eigene Kurztexte zum Roadtrip-Buch
- `wege.json`: echte Straßenverläufe und Fahrzeiten, berechnet mit OSRM auf Basis von OpenStreetMap
- `tools/routen.mjs`: berechnet `wege.json`. Läuft automatisch über GitHub Actions, sobald sich `buch.js` oder `roadtrips.js` ändert
- `basis.json`: Landkarte aus Natural Earth, funktioniert auch offline

Kartendaten © OpenStreetMap-Mitwirkende (ODbL). Reisezeit und Dauer der ähnlichen Touren sind geschätzt.
