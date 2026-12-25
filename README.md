# Van-Routen Europa

Karte zu 50 Van-Routen und 150 ähnlichen Touren in Europa, als private Begleitung zu einem gedruckten Reisebuch: beste Reisezeit, Anreise ab Wien, Tourdauer und Seitenverweis.

- `routen.js`, `buch.js`: Eckdaten und eigene Kurztexte
- `wege.json`: echte Straßenverläufe und Fahrzeiten, berechnet mit OSRM auf Basis von OpenStreetMap
- `tools/routen.mjs`: berechnet `wege.json`. Läuft automatisch über GitHub Actions, sobald sich `buch.js` ändert
- `basis.json`: Landkarte aus Natural Earth, funktioniert auch offline

Kartendaten © OpenStreetMap-Mitwirkende (ODbL). Reisezeit und Dauer der ähnlichen Touren sind geschätzt.
