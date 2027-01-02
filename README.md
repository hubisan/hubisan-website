# Hubisan

Persönliche, statische Website. Der Stand ist ein Designentwurf mit Platzhalterinhalten.

## Lokal ansehen

Im Repository-Verzeichnis ausführen:

```bash
make serve
```

http://127.0.0.1:8000/

Der Server gibt diese URL ohne Klammern auf einer separaten Zeile aus. Optional einen anderen Port angeben, z. B. `make serve PORT=8080`. Alternativ funktioniert weiterhin `python3 serve.py 8080`. Er lauscht standardmässig nur lokal.

## Struktur

- `index.html` – englische Startseite (Standard)
- `de/index.html` – deutsche Startseite
- `projekte/index.html` und `de/projekte/index.html` – vollständige Projektübersicht mit Suche und Kategorienfilter
- `de/projekte/` – deutsche Projekt-Unterseiten
- `assets/js/language.js` – Sprache auf der Startseite anhand Browser und gespeicherter Auswahl
- `assets/js/projects.js` – Live-Suche und Kategorienfilter auf der Projektübersicht
- `docs/sop-index.md`, `docs/sop-projects.md` – verbindliche Anleitungen zur KI-gestützten Inhaltspflege
- `assets/css/style.css` – Layout, Farbverlauf, Typografie und responsives Design
- `projekte/` – einzelne Projekt-Unterseiten
- `assets/projects/` – generierte Beispielbilder der Projektseiten und Varianten (vor Veröffentlichung ersetzen)
- `assets/js/navigation.js` – Sprungnavigation mit dem Algorithmus von relaxedbaby.ch (ein Drittel der verbleibenden Distanz pro Frame) und Rückkehr zur Übersicht über den Browserverlauf
- `assets/logo/logo-art.png` – das H mit fester Prismenglas-Verzerrung, gerendert mit `tools/render-logo.html`
- `tools/render-logo.html` – erzeugt `logo-art.png` neu (siehe unten)
- `assets/textures/` – gerasterte, verlustfreie WebP-Texturkacheln für Papier, Fasern und Pigment; SVG-Quellen bleiben erhalten
- `assets/fonts/` – lokale Fraunces-Schriftdateien mit SIL Open Font License
- `assets/logo/original.webp` – Originalvorlage des Logos

Es sind keine Build-Werkzeuge, Paketinstallationen, externen Schriften oder CDNs nötig.

## Header-Logo: aktueller Designstand

Das runde kupferfarbene Signet ist mittig angeordnet. Das Bild `assets/logo/badge-round-expanded.webp` enthält den bis auf 0 % auslaufenden Rand und wird fest 400 px breit (auch mobil) angezeigt. Das bisherige `badge-round.webp` bleibt erhalten. Das grosse dekorative Hintergrund-H ist wieder sichtbar, mit `top: 500px`. Die anderen Logo-Assets bleiben erhalten.

## Logo neu rendern

Die Prismenglas-Verzerrung des H wird nicht im Browser der Besucher berechnet,
sondern einmal als Bild gespeichert. Nach einer Änderung an Form, Farbe oder
Effekt in `tools/render-logo.html`:

1. Lokalen Server starten (siehe oben) und http://localhost:8000/tools/render-logo.html öffnen.
2. Auf «logo-art.png herunterladen» klicken und die Datei nach `assets/logo/logo-art.png` kopieren.
3. In `index.html` die Versionsnummer `?v=` beim Bild ergänzen oder erhöhen, damit Browser das neue Bild laden.

## Animationen

Parallax des Hintergrund-H und des runden Signets auf Home sind reines CSS. Auf der Projektübersicht folgt das Signet per JavaScript der absoluten Scrollposition, unabhängig von der Trefferzahl; CSS bleibt als Fallback verfügbar. Die Projektbeschreibungen sind immer sichtbar und die gesamten Projektblöcke verlinken eigene Unterseiten. Das Signet scrollt etwas langsamer als die Seite, ohne zusätzliche Transparenzanimation. Browser ohne
Unterstützung (Parallax: Firefox vor 159) zeigen die Seite ohne Bewegung.
Die Parallax läuft bewusst auch bei «Bewegung reduzieren» im System.

## GitHub Pages

`main` ist der Entwicklungsbranch, `gh-pages` der separate Veröffentlichungsbranch. Ein Push auf `main` soll keine neue Veröffentlichung auslösen. Es ist kein Build-Schritt nötig.

### Einmalige Konfiguration

1. Unter **Settings → Pages** als Quelle **Deploy from a branch** auswählen.
2. Branch `gh-pages`, Ordner `/ (root)` auswählen und speichern.
3. Bei Bedarf die eigene Domain konfigurieren. Eine `CNAME`-Datei für die eigene Domain auf `main` mitpflegen, damit der Veröffentlichungsbranch nicht durch separate Änderungen auseinanderläuft.
4. HTTPS aktivieren, sobald die Domain validiert ist.

[GitHub Pages – offizielle Anleitung](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Bewusst veröffentlichen

```bash
git pull --ff-only
make deploy
```

`make deploy` veröffentlicht nur einen sauberen, committed und mit `origin/main` synchronisierten Stand von `main`, indem dieser Commit per Fast-Forward auf `gh-pages` gepusht wird. Keine uncommitted Dateien, kein Force-Push. GitHub Pages übernimmt anschliessend die Veröffentlichung, sofern die einmalige Konfiguration aktiv ist. `gh-pages` nicht direkt bearbeiten. Bei auseinanderlaufenden Branches stoppt der Push; die Ursache prüfen, nicht einfach überschreiben.

Die 42 ausdrücklich als Test gekennzeichneten Projekte bleiben vorerst erhalten und werden bei einer Testveröffentlichung mit veröffentlicht. Vor der endgültigen öffentlichen Freigabe die Testprojekte entfernen sowie Beispieltexte, Bilder, Datumsangaben und Kontaktadresse prüfen und ersetzen. Das Repository ist öffentlich; auch `noindex` verhindert keinen Zugriff auf Testseiten.
