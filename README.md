# Hubisan

Persönliche, statische Website. Der Stand ist ein Designentwurf mit Platzhalterinhalten.

## Lokal ansehen

Im Repository-Verzeichnis ausführen:

```bash
python3 -m http.server 8000
```

Im Browser http://localhost:8000 öffnen.

## Struktur

- `index.html` – Inhalte und semantischer Seitenaufbau
- `assets/css/style.css` – Layout, Farbverlauf, Typografie und responsives Design
- `assets/js/backdrop.js` – hält den Farbverlauf auf der Höhe der zugeklappten Seite
- `assets/logo/logo-art.png` – das H mit fester Prismenglas-Verzerrung, gerendert mit `tools/render-logo.html`
- `tools/render-logo.html` – erzeugt `logo-art.png` neu (siehe unten)
- `assets/textures/` – lokale Papierkörnung und gröbere, unregelmässige Fasern
- `assets/fonts/` – lokale Fraunces-Schriftdateien mit SIL Open Font License
- `assets/logo/original.webp` – Originalvorlage des Logos

Es sind keine Build-Werkzeuge, Paketinstallationen, externen Schriften oder CDNs nötig.

## Header-Logo: aktueller Designstand

Das runde kupferfarbene Signet ist standardmässig mittig angeordnet. Für den Designvergleich stehen die kräftigere Orange–Petrol-Variante (`?logo=orange`) und die linke Position (`?position=left`) zur Verfügung. Die Kombination `?logo=orange&position=left` zeigt Orange–Petrol links. Das grosse dekorative Hintergrund-H bleibt ausgeblendet. Alle bisherigen Logo-Assets bleiben erhalten.

## Logo neu rendern

Die Prismenglas-Verzerrung des H wird nicht im Browser der Besucher berechnet,
sondern einmal als Bild gespeichert. Nach einer Änderung an Form, Farbe oder
Effekt in `tools/render-logo.html`:

1. Lokalen Server starten (siehe oben) und http://localhost:8000/tools/render-logo.html öffnen.
2. Auf «logo-art.png herunterladen» klicken und die Datei nach `assets/logo/logo-art.png` kopieren.
3. In `index.html` die Versionsnummer `?v=` beim Bild ergänzen oder erhöhen, damit Browser das neue Bild laden.

## Animationen

Parallax des H und Aufklappen der Projekte sind reines CSS. Browser ohne
Unterstützung (Parallax: Firefox vor 159) zeigen die Seite ohne Bewegung.
Die Parallax läuft bewusst auch bei «Bewegung reduzieren» im System.

## GitHub Pages

Sobald die Platzhalter ersetzt sind:

1. Unter **Settings → Pages** als Quelle **Deploy from a branch** auswählen.
2. Branch `main`, Ordner `/ (root)` auswählen und speichern.
3. Nach erfolgreicher Veröffentlichung bei Bedarf die eigene Domain unter **Custom domain** konfigurieren und die DNS-Einträge entsprechend den GitHub-Anweisungen anpassen.
4. HTTPS aktivieren, sobald die Domain validiert ist.

Solange Pages nicht aktiviert ist, bleibt die Website unveröffentlicht. Die Dateien in diesem Repository sind öffentlich.

[GitHub Pages – offizielle Anleitung](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Die Beispielprojekte, Beschreibungen und Kontaktadresse müssen vor der Veröffentlichung geprüft und ersetzt werden.
