# SOP: Index und Projektübersicht

## Ziel
Die KI pflegt Inhalte direkt in statischem HTML. Hubi liefert üblicherweise deutsche Rohtexte und keine Markdown-Dateien. Gleichwertige Sprachversionen: Index `index.html` / `de/index.html`, Projektübersicht `projekte/index.html` / `de/projekte/index.html`. Kein CMS, keine Build-Pipeline.

## Ablauf
1. `AGENTS.md`, beide Index- und Übersichtsseiten, CSS und bei Bedarf `assets/js/projects.js` lesen. Designentscheidungen wahren.
2. Nutzertext redigieren und idiomatisch ins britische Englisch übertragen. Schweizer Rechtschreibung auf DE-Seiten. Fakten, Aussage, Ton und Eigennamen erhalten. Fehlende Fakten erfragen, nicht erfinden.
3. Alle vier Übersichtsseiten synchron pflegen. Die vollständigen Projektübersichten enthalten sämtliche Projekte; Index enthält nur die sechs neuesten. Nach Erstellungsdatum (Created) absteigend sortieren, bei gleichem Datum eine konsistente Reihenfolge verwenden. Nicht nach Last updated sortieren. Datum aus bestätigten Projektinformationen übernehmen, kein willkürliches Datum für reale Beiträge erfinden. Bei Testinhalten klar als Test kennzeichnen.
4. Pro Projekt ein `article.project[data-category][data-created]` mit stabilem, sprachübergreifendem Kategorie-Schlüssel und ISO-Created-Datum, Titel-Link `a.project-title`, Kategorie-Link `a.project-tag` als dezenter Petrol-Chip zur gefilterten Projektübersicht, `time.project-date[datetime]` und kurzer Beschreibung. Der Titel-Link deckt den ganzen Block ab, Kategorie bleibt separat anklickbar. Nummerierung auf beiden Sprachseiten konsistent halten.
5. Bei mehr als sechs Projekten den Link «Weitere Projekte» / «More projects» am Ende des Index zeigen; sonst weglassen. Navigationslink und Abschnittstitel Projekte / Projects führen zur vollständigen Projektübersicht. Beide Navigationen beginnen mit Home / Startseite; die aktuelle Seite (Home oder Projects) mit `aria-current="page"` und Mintfarbe kennzeichnen. Dort Suchfeld und klickbare Kategorien; Suche erfasst auch ältere Beiträge und kombiniert sich mit Kategorie-Filtern. Filter-URL `?tag=<schlüssel>` und Suchparameter `q` erhalten.
6. Sprache nur auf dem Index wechseln; Deutsch bei deutscher Browsersprache, sonst Englisch; explizite Auswahl lokal speichern. Tooltip oberhalb, ohne Unterstrich, für Sprachwechsel (aktuelle Sprache angezeigt), keine zusätzlichen Schalter auf Unterseiten. Projektlinks und Kategorie-Links bleiben innerhalb der jeweiligen Sprache. Kontaktadressen nicht übersetzen.
7. Prüfen: beide Sprachen, Links, responsive Darstellung, Tastatur, Suche inklusive älterer Projekte, Kategorie-Filter per Label-Auswahl, Datumsreihenfolge, sechs neueste auf Index und weitere Projekte. Vor Veröffentlichung alle Testkopien und Platzhalter entfernen oder ersetzen. Git-Workflow des Nutzers einhalten.

## Gestaltung
Ruhige, konsistente Übersicht, keine Fülltexte. Fliesstext maximal etwa 78ch, korrekte Seitensprache und automatische Silbentrennung. Projekte, kurze Notizen, Experimente und Blog-artige Beiträge in derselben chronologischen Liste.
