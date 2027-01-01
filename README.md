# Tornami

„Tornami“ ist Italienisch für „komm zu mir zurück“. Klickbare Demo einer App, mit der kleine Läden ihre Kunden zurückholen: Termine, Kunden, Nachrichten und eine digitale Karte fürs Handy. Repository und Speicher heißen weiter `stammkarte`, damit Links und gespeicherte Daten bleiben. Alle Kunden, Termine und Zahlen sind erfunden, es wird nichts verschickt.

**App öffnen:** https://raw.githack.com/Berkandjudj/stammkarte-demo/main/index.html

## Ändern

Dieser Link zeigt immer den Stand von `main`. Jede Änderung soll dort ankommen:

1. In `quelle/` ändern (nicht in `index.html`, die wird gebaut).
2. `npm install` und `npm run build`
3. `index.html` und `quelle/` zusammen auf `main` pushen. Die App prüft beim Öffnen selbst, ob es auf GitHub einen neueren Stand gibt (`quelle/update.js`).

## Aufrufe

- Link ohne Zusatz: Der Laden wählt einmal seine Branche und sieht danach nur noch diese.
- `#chef` am Ende: Übersicht „Meine Läden“ für den Betreiber und alle Branchen zum Vorführen, mit eigenem Speicher. Zahlung, Erinnerung und Sperre sind nachgespielt.
- `#alle` am Ende: direkt in die App, alle Branchen stehen immer oben zum Antippen, auch auf dem Handy. Nur zum Vorführen.
- `#laden=Name` am Ende: wie oben, der Ladenname steht beim ersten Start schon drin.
- `#anmelden` am Ende: So meldet sich ein Laden später selbst an (Laden, Person, Code per E-Mail, 7 Tage testen). Nur zum Vorführen: Es wird nichts verschickt, der Code steht auf der Seite. Die Anmeldung erscheint in „Meine Läden“ (`#chef`) auf dem gleichen Gerät.
- `#test` oder `#test=Name` am Ende: Probelink für Läden mit eigenem Speicher. Die 7 Tage zählen ab „starten“. Danach löscht die App beim nächsten Öffnen alles und zeigt nur noch eine Schlussseite. Die Grenze liegt nur im Browser und ist kein echter Schutz.
- `#neu` am Ende: löscht die Einträge auf diesem Gerät und zeigt die Auswahl noch einmal.

Das ist noch kein Login. Alles liegt nur im Browser des jeweiligen Geräts.

## Kundenlink, Plakat und Sprachen

- `#karte=…` öffnet nur die Karte für Kunden, ohne die App vom Laden. Den Link und das Plakat (A4) erzeugt die App unter „Laden“ → „Neue Kunden“. Name, Farbe, Prämie, Sticker und ob Termine an sind stehen im Link selbst, Logo und Titelbild nicht.
- Ohne Server kommen neue Kunden aus diesem Link noch nicht in der App vom Laden an.
- Texte der Kundenkarte auf Englisch und Türkisch stehen in `quelle/sprachen.js`.
- Der QR-Code kommt von `qrcode-generator` (MIT). Vor dem ersten Bauen einmal `npm install` ausführen.

## Handy vom Kunden

Der Weg entspricht dem echten Ablauf: Karte im Wallet (`card`) → „•••“ → Details mit Links (`info`) → Seite im Browser (`book`, `visits`, `abo`, `invite`). Auf Android stehen die Links direkt unter der Karte. „Code scannen“ öffnet die Übersicht im Browser (`wallet` heißt im Code diese Seite, nicht die Wallet-Karte). Über den Kundenlink `#karte=…` gibt es nur die Seiten im Browser.

Termin, Besuche, Abo, Einladen und Sprache liegen auf dem Handy selbst. Unter bzw. neben dem Handy stehen nur Knöpfe zum Vorführen. Ist die Karte voll, liegt dort ein Geschenk; nach dem Öffnen bleibt die Karte golden, bis der Laden die Prämie einlöst.

## Logo

Liegt in `logo/`: `app-symbol.svg` (Startbildschirm, Ecken rundet das Handy ab), `app-symbol-rund.svg` und `zeichen-blau.svg`. Die PNG-Dateien sind daraus gemacht. In der App steht das Zeichen als `TN` in `quelle/app.js`.

## Webseite (Entwurf)

In `seite/` liegt der Entwurf für tornami.de: `index.html`, `impressum.html`, `datenschutz.html`, `stil.css` und Bilder aus der Demo. Die Dateien werden direkt geändert, nicht gebaut. „Demo ausprobieren“ öffnet `../index.html#neu`.

Bevor die Seite online geht: gelbe Lücken in Impressum und Datenschutz füllen und prüfen lassen, `noindex` in allen drei Dateien entfernen, Symbol und Demo-Link anpassen. Die Texte zu Wallet, Nachrichten und Buchung beschreiben das fertige Produkt und stimmen erst, wenn es das wirklich kann.
