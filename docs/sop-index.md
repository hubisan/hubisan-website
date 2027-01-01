# SOP: Index und Projektübersicht

## Ziel
Die KI pflegt die Startseite direkt in HTML. Hubi liefert in der Regel deutsche Rohtexte oder Änderungswünsche, nicht Markdown-Dateien. Es gibt zwei gleichwertige statische Sprachversionen: `index.html` (EN-GB) und `de/index.html` (DE-CH). Kein CMS und keine Build-Pipeline.

## Ablauf
1. `AGENTS.md`, beide Index-Seiten, die gemeinsame CSS-Datei und bei Bedarf `assets/js/projects.js` lesen. Bestehende Designentscheide wahren.
2. Nutzertext sorgfältig redigieren, Bedeutung und Fakten erhalten. Deutsch in Schweizer Rechtschreibung, Englisch natürlich und idiomatisch in britischem Englisch. Bei fehlenden wesentlichen Fakten nachfragen; nichts erfinden.
3. Beide Sprachversionen in derselben Änderung aktualisieren. Marken und Eigennamen nicht ungefragt übersetzen. Echte Links, Bildtexte, aria-Labels und Metadaten passend lokalisieren; Kontaktadressen nicht übersetzen.
4. Neue Projekte im gleichen Index anlegen und nach Veröffentlichungsdatum absteigend ordnen (neueste zuerst). Die sichtbare Jahreszahl aus den bereitgestellten Informationen übernehmen. IDs und Kategorie-Schlüssel sprachübergreifend identisch halten; z. B. `photography` mit Fotografie / Photography. Bei einer neuen Kategorie eine kurze, sinnvolle Bezeichnung wählen, keine redundanten Tags.
5. Pro Eintrag `article.project[data-category]` mit Titel-Link `a.project-title`, zweisprachig beschrifteter `button.project-tag[data-tag]`, Jahr und prägnanter Beschreibung pflegen. Der Titel-Link deckt den ganzen Block ab, Kategorie-Button bleibt separat anklickbar. Die Nummerierung in beiden Sprachen aktuell halten. Im Index-Script werden die ersten zehn Treffer angezeigt, weitere zehn auf Anfrage. Nicht manuell ältere Einträge löschen oder verstecken. Suche und Filter erfassen sämtliche statischen Einträge inklusive älterer Projekte.
6. Startseite und alle Projektseiten konsistent verlinken. Der Sprachwechsel bleibt nur auf dem Index; ein deutscher Browser bekommt ohne gespeicherte Wahl standardmässig Deutsch, sonst Englisch. Eine explizite Sprachwahl wird lokal gespeichert.
7. Vor der Übergabe beide Sprachversionen, interne Links, mobile Darstellung, Zugriff per Tastatur, Suche, Filter, zehn Einträge und den Button bei mehr als zehn testen. Ohne JS bleiben Projektlinks und Texte erreichbar. Veröffentlicht wird nur nach dem gewünschten Git-Workflow.

## Gestalterische Regeln
Die Startseite bleibt bewusst ruhig und wiedererkennbar. Projektkarte, Navigation und Markenwirkung sind konsistent. Keine zusätzlichen Badges oder Floskeln. Kurze, prägnante Texte; Fliesstext maximal etwa 78ch, automatische Silbentrennung mit korrektem `lang`. Projekte, kurze Notizen, Experimente und Blog-artige Beiträge erscheinen zunächst in derselben chronologischen Liste.
