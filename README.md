# stammkarte-demo

Klickbare Demo einer digitalen Stempelkarte mit App für den Laden. Alle Kunden, Termine und Zahlen sind erfunden, es wird nichts verschickt.

**App öffnen:** https://raw.githack.com/Berkandjudj/stammkarte-demo/main/index.html

## Ändern

Dieser Link zeigt immer den Stand von `main`. Jede Änderung soll dort ankommen:

1. In `quelle/` ändern (nicht in `index.html`, die wird gebaut).
2. `npm install` und `npm run build`
3. `index.html` und `quelle/` zusammen auf `main` pushen. Die App prüft beim Öffnen selbst, ob es auf GitHub einen neueren Stand gibt (`quelle/update.js`).

## Aufrufe

- Link ohne Zusatz: Der Laden wählt einmal seine Branche und sieht danach nur noch diese.
- `#chef` am Ende: Übersicht „Meine Läden“ für den Betreiber und alle Branchen zum Vorführen, mit eigenem Speicher. Zahlung, Erinnerung und Sperre sind nachgespielt.
- `#laden=Name` am Ende: wie oben, der Ladenname steht beim ersten Start schon drin.
- `#neu` am Ende: löscht die Einträge auf diesem Gerät und zeigt die Auswahl noch einmal.

Das ist noch kein Login. Alles liegt nur im Browser des jeweiligen Geräts.
