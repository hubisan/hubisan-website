# Hubisan Website

## Ziel

Eine kleine persönliche statische Website, direkt über GitHub Pages betreibbar. Der User iteriert zuerst am Design und ergänzt danach Inhalte. Bestehende Designentscheide bei Änderungen beibehalten, sofern der User keine Änderung wünscht.

## Technische Basis

- HTML, CSS und Vanilla JavaScript ohne Build-Schritt.
- Lokale Assets und relative Pfade für GitHub Pages, auch unter einem Projektpfad.
- Keine externen Schriften, CDN-Abhängigkeiten oder Frameworks.
- Inhalte in `index.html`, Gestaltung in `assets/css/style.css`, Logo-Effekt in `assets/js/logo.js`.
- Responsive Darstellung und sichtbare, gewöhnliche Navigation.
- Bei lokalen Anleitungen Linux/Bash verwenden.
- Schweizer Rechtschreibung.

## Festgelegtes Design

- Eine einzige dunkle Farbwelt mit Kupfer/Bronze, tiefem Violett und dunkler Mitte. Kein Theme-Switcher.
- Breiter, flacher Farbbogen im Hintergrund, dunkle gedämpfte Töne, Mint nur als dezenter Schimmer ganz unten. Kein schwarzer Umriss.
- Eine durchgehende, sichtbare Papiertextur im Hintergrund, mit feiner Körnung und gröberen, deutlich transparenteren unregelmässigen Fasern und Flecken. Keine separaten Texturflächen auf den Inhalten.
- Keine Titelbilder, keine Ortsbezüge, kein grosser Hero-Bereich, kein Domainname im Header.
- Mittiges rundes Kupfer-Signet ohne sichtbaren «Hubisan»-Schriftzug, klassische Navigation darunter in Fraunces. Der Kreisrand läuft gleichmässig weich in den Seitenhintergrund aus. Dieselbe Papierstruktur und Körnung wie im Hintergrund wird per CSS auf das Signet gelegt.
- Grosses kupferfarbenes H-Logo im Hintergrund, leicht nach links versetzt mit `top: 275px`. Gewählter Effekt: D – Prismenglas mit gedämpfter Deckkraft (78 % der ursprünglichen Darstellung). Kein Vergleichs-Switcher, keine zusätzlichen Linien um das Logo.
- Dezentes Parallax-Scrolling für das dekorative Hintergrund-H; das mittige Signet bewegt sich deutlich stärker über die gesamte Scrollstrecke bis hinter den Bereich «Über mich» und wird dabei dezent transparenter. Navigation, Texte und Linien scrollen normal. Auf ausdrücklichen Wunsch unabhängig von der systemweiten Einstellung für reduzierte Bewegung.
- Fraunces für Fliesstext, Navigation, Projektnamen, Metadaten und Footer. Playfair Display für den Markenschriftzug und Playfair Display SC für Abschnittstitel. Schriftgrössen mit sinnvollen Maximalwerten begrenzen. Standardligaturen bei allen Schriften aktivieren. Helle, deckende Schriftfarben mit direkt auf die Buchstaben beschnittener, ausschliesslich feiner Pigmenttextur ohne gröbere dunkle Flecken oder unterbrochene Schriftstriche (`assets/textures/ink-grain.svg`), damit die Textur sichtbar bleibt, ohne die gesamte Schrift durch Transparenz abzudunkeln. Feiner dunkler Schlagschatten mit kleinem Versatz, weichem Blur und niedriger Deckkraft für Tiefe und gute Lesbarkeit.
- Abschnittstitel deutlich vom Fliesstext unterscheiden: Playfair Display SC in Kapitälchen, Regular (400), nicht kursiv, bis 28 px, Laufweite 0.075 em mit dem Kupferton `#E5A371` als visuelle Farbreferenz.
- Reihenfolge: Projekte, Über mich, Kontakt. Keine Linie unter der Navigation. Kräftigere Trennlinie vor jedem Abschnittstitel, dünne Linien darunter und zwischen Projektzeilen, mit Abstand vor neuen Abschnitten.
- Aufklappbare Projektbeschreibungen mit 300 ms Auf- und Zuklappanimation über Web Animations API; ohne JS oder WAAPI bleibt die native Details-Funktion erhalten. Der Farbverlauf bleibt auf die Höhe des geschlossenen Layouts bezogen und ändert sich beim Öffnen nicht. Schmale, violette Scrollbar mit dezentem Kupfer-Hover; Browser-Standard bei erzwungenen Systemfarben. Klare Lesbarkeit auch mobil. Aktuelle Farben und Abstände sind im CSS festgehalten.

## Prüfen

- Lokal mit `python3 -m http.server 8000` ansehen.
- Vor Änderungen und Veröffentlichung Platzhalter prüfen, keine erfundenen Fakten zur Person ergänzen.
- Desktop- und Mobilansicht kontrollieren, insbesondere Überlagerung des Logos, Kontrast, Schriftgrössen, Navigation und aufklappbare Projekte.
- Keine Secrets oder privaten Daten in dieses öffentliche Repository aufnehmen.
