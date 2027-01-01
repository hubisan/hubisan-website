# Hubisan Website

## Ziel

Eine kleine persönliche statische Website, direkt über GitHub Pages betreibbar. Der User iteriert zuerst am Design und ergänzt danach Inhalte. Bestehende Designentscheide bei Änderungen beibehalten, sofern der User keine Änderung wünscht.

## Technische Basis

- HTML, CSS und Vanilla JavaScript ohne Build-Schritt.
- Lokale Assets und relative Pfade für GitHub Pages, auch unter einem Projektpfad.
- Keine externen Schriften, CDN-Abhängigkeiten oder Frameworks.
- Inhalte direkt in `index.html`, `projekte/index.html` und `projekte/<slug>/` (EN) sowie den jeweiligen Gegenstücken unter `de/` (DE), Gestaltung in `assets/css/style.css`, kurze Sprungnavigation in `assets/js/navigation.js`.
- Responsive Darstellung und sichtbare, gewöhnliche Navigation.
- Bei lokalen Anleitungen Linux/Bash verwenden.
- Schweizer Rechtschreibung in Dokumentation; sämtliche sichtbaren Website-Inhalte zweisprachig in britischem Englisch (`lang="en-GB"`) und Schweizer Hochdeutsch (`lang="de-CH"`).

## Festgelegtes Design

- Eine einzige dunkle Farbwelt mit Kupfer/Bronze, tiefem Violett und dunkler Mitte. Kein Theme-Switcher.
- Sehr breiter, flacher Farbbogen (horizontale Ellipse 135 %, keine kreisartige Mitte) im Hintergrund, dunkle gedämpfte Töne, Mint nur als dezenter Schimmer ganz unten. Kein schwarzer Umriss. Auf allen Seiten identisches dokumentverankertes Farbfeld mit fixer Referenzhöhe (1950 px, mobil 2150 px, mindestens Viewporthöhe), unabhängig von Seitenlänge oder Trefferzahl; längere Seiten laufen weich ins dunkle Violett aus.
- Eine durchgehende, sichtbare Papiertextur im Hintergrund, mit feiner Körnung und gröberen, deutlich transparenteren unregelmässigen Fasern und Flecken. Für flüssigeres Scrollen als vorkalkulierte WebP-Kacheln mit bereits enthaltener Deckkraft, ohne SVG-Filter oder seitenweite Blend-Überlagerung. Keine separaten Texturflächen auf den Inhalten.
- Startseite ohne Titelbild, Ortsbezüge, grossen Hero-Bereich oder Domainname im Header. Projekt-Unterseiten zeigen eigene Projektbilder statt des Signets (rechteckige Panoramen ohne Auslauf oder Projektbild-Parallax; Morgenlicht in der Kupfer-/Violett-/Petrol-Farbwelt, Unterwegs und Form und Farbe unverändert) und keine Hauptnavigation; Rücklink «back to projects» bzw. «zu den Projekten».
- Mittiges rundes Kupfer-Signet auf Home und Projektübersicht, klassische Navigation darunter in Fraunces mit «Hubisan» rechts. Das Signet ist fest 400 px breit, auch auf schmalen Bildschirmen. Der Abstand zur Navigation ist um 30 px reduziert. Der erweiterte, auslaufende Rand ist im Bildasset `badge-round-expanded.webp` enthalten, ohne CSS-Maske. Das bisherige Asset bleibt erhalten.
- Grosses kupferfarbenes H-Logo im Hintergrund, leicht nach links versetzt mit `top: 500px`. Gewählter Effekt: D – Prismenglas mit gedämpfter Deckkraft (30 % der ursprünglichen Darstellung). Kein Vergleichs-Switcher, keine zusätzlichen Linien um das Logo.
- Das dekorative Hintergrund-H bewegt sich mit einer Geschwindigkeit zwischen der ursprünglichen und der halbierten Parallax-Einstellung (387.5 px bzw. mobil 312.5 px Gegentranslation pro 800 px Scroll). Die dekorative Ebene ist auf die tatsächliche Seitenhöhe begrenzt, damit kein leerer Scrollbereich unter dem Footer entsteht; das mittige Signet scrollt etwas langsamer als die Seite, ohne in den Profilbereich zu wandern. Navigation, Texte und Linien scrollen normal. Interne Sprunglinks verwenden den Algorithmus von relaxedbaby.ch: pro Animationsframe ein Drittel der verbleibenden Distanz, abgerundet auf mindestens 1 px, bis zum Ziel; der Rücklink von Projekten nutzt wenn möglich den Browser-Verlauf. Auf ausdrücklichen Wunsch unabhängig von der systemweiten Einstellung für reduzierte Bewegung.
- Fraunces für Fliesstext, Navigation, Projektnamen, Metadaten und Footer. Playfair Display für den Markenschriftzug und Playfair Display SC für Abschnittstitel. Schriftgrössen mit sinnvollen Maximalwerten begrenzen. Standardligaturen bei allen Schriften aktivieren. Helle, deckende Schriftfarben mit direkt auf die Buchstaben beschnittener, ausschliesslich feiner Pigmenttextur ohne gröbere dunkle Flecken oder unterbrochene Schriftstriche (`assets/textures/ink-grain.webp`, gerastert aus der erhaltenen SVG-Quelle), damit die Textur sichtbar bleibt, ohne die gesamte Schrift durch Transparenz abzudunkeln. Feiner dunkler Schlagschatten mit kleinem Versatz, weichem Blur und niedriger Deckkraft für Tiefe und gute Lesbarkeit.
- Abschnittstitel deutlich vom Fliesstext unterscheiden: Playfair Display SC in Kapitälchen, Regular (400), nicht kursiv, bis 28 px, Laufweite 0.075 em mit dem Kupferton `#E5A371` als visuelle Farbreferenz.
- Reihenfolge: Projekte, Über mich, Kontakt. Dezenter Sprachwechsel links auf der Navigationshöhe, nur auf dem Index, mit Anzeige der aktuellen Sprache und wiederverwendbarem Tooltip oberhalb bei Hover/Fokus, ohne Unterstrich. Keine Linie unter der Navigation. Kräftigere Trennlinie vor jedem Abschnittstitel, dünne Linien darunter und zwischen Projektzeilen, mit Abstand vor neuen Abschnitten.
- Projektbeschreibungen sind immer sichtbar; Projekttitel und der nach rechts weisende interne Linkpfeil sind auf allen Bildschirmbreiten dauerhaft mintfarben. Projektmetadaten sind 15 px (mobil 14 px), Kategorien als dezente Petrol-Chips (14 px, gerundete Form, leicht getönte Fläche ohne Rahmen) auf allen Bildschirmbreiten. Fliesstext hat eine maximale Zeilenbreite von circa 78 ch und automatische sprachabhängige Silbentrennung; Projekttitel haben zusätzliche vertikale Fläche für Unterlängen; die ganzen Projektblöcke verlinken statische Unterseiten in `projekte/` bzw. `de/projekte/`; Kategorien sind Links zur gefilterten vollständigen Projektübersicht. Index zeigt nur die sechs neuesten Einträge, sortiert nach Created (ISO-Datum absteigend); Navigation, Abschnittstitel und «Weitere Projekte» führen zur Projektübersicht. Kein Suchfeld auf dem Index; in der Projektübersicht wird live über alle Projekte gesucht und über ein Label-Feld gefiltert. Auf Detailseiten Kategorie als Chip verlinken, echte Daten anzeigen: «Updated 31 Dec 2026 · 20 Dec 2026» / «Aktualisiert 31. Dez. 2026 · 20. Dez. 2026», Aktualisierung in gedämpfter Farbe und Erstellungsdatum ohne sichtbares Label; bei identischen Daten nur das Erstellungsdatum zeigen. Rücklink auf Detailseiten führt immer zur vollständigen Projektübersicht, von dort führt die normale Navigation zur Startseite; wenn die Herkunft dem Ziel entspricht, kann der Browserverlauf verwendet werden. Projektblöcke mit 20 px linkem Innenabstand und dezentem Petrolschimmer bei Hover bzw. Tastaturfokus, der im letzten Viertel nach rechts auf 0 % ausläuft, ohne zusätzlichen Hover-Rahmen. Schmale, violette Scrollbar mit dezentem Kupfer-Hover; Browser-Standard bei erzwungenen Systemfarben. Klare Lesbarkeit auch mobil. Aktuelle Farben und Abstände sind im CSS festgehalten.

## Prüfen

- Lokal mit `python3 serve.py` ansehen; klickbarer URL ohne Klammern.
- Vor Änderungen und Veröffentlichung Platzhalter prüfen, keine erfundenen Fakten zur Person ergänzen.
- Desktop- und Mobilansicht kontrollieren, insbesondere Überlagerung des Logos, Kontrast, Schriftgrössen, Navigation und Projektlinks und Unterseiten.
- Keine Secrets oder privaten Daten in dieses öffentliche Repository aufnehmen.

## Content-SOPs (verbindlich)

- Startseite / Index: [docs/sop-index.md](docs/sop-index.md).
- Projekt-Unterseiten: [docs/sop-projects.md](docs/sop-projects.md).
- Der Nutzer liefert normalerweise Rohtext auf Deutsch. KI bearbeitet direkt die beiden HTML-Sprachversionen, übersetzt ins britische Englisch und wahrt die inhaltliche Aussage. Keine Markdown-Inhaltsquelle oder Build-Pipeline einführen.

- Startseite und Projektübersicht: Navigation Home / Startseite, Projekte, Über mich, Kontakt; aktuelle Seite mit Kupferschrift und `aria-current="page"` markieren. Projektübersicht: gleicher Header wie Home (400 px Signet und «Hubisan» rechts), ohne Sprachwechsel und ohne zusätzlichen Rücklink; schmale Ansichten zeigen Sprachschalter/Marke über der Navigation. Darunter Such- und Label-Feld nebeneinander, eigenes Label-Dropdown in der Markenwelt (native Select-Optionen als Datenquelle, Tastaturbedienung, X zum Rücksetzen, Mint-Unterlinie nur während geöffnetem Menü), Hintergrundverlauf unabhängig von Trefferzahl. Projekt-Unterseiten: «Hubisan» rechts neben dem Rücklink. DE-Datumsformat z. B. 20. Dez. 2026, EN z. B. 20 Dec 2026.
