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
- `assets/js/logo.js` – feste Prismenglas-Verzerrung des Logos
- `assets/textures/` – lokale Papierkörnung und gröbere, unregelmässige Fasern
- `assets/fonts/` – lokale Fraunces-Schriftdateien mit SIL Open Font License
- `assets/logo/original.webp` – Originalvorlage des Logos

Es sind keine Build-Werkzeuge, Paketinstallationen, externen Schriften oder CDNs nötig.

## GitHub Pages

Sobald die Platzhalter ersetzt sind:

1. Unter **Settings → Pages** als Quelle **Deploy from a branch** auswählen.
2. Branch `main`, Ordner `/ (root)` auswählen und speichern.
3. Nach erfolgreicher Veröffentlichung bei Bedarf die eigene Domain unter **Custom domain** konfigurieren und die DNS-Einträge entsprechend den GitHub-Anweisungen anpassen.
4. HTTPS aktivieren, sobald die Domain validiert ist.

Solange Pages nicht aktiviert ist, bleibt die Website unveröffentlicht. Die Dateien in diesem Repository sind öffentlich.

[GitHub Pages – offizielle Anleitung](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Die Beispielprojekte, Beschreibungen und Kontaktadresse müssen vor der Veröffentlichung geprüft und ersetzt werden.
