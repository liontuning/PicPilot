# Änderungen

## 1.5.2 – 2026-12-09 (Oberflächen-Update)
- Kreispfeil am Update-Knopf war wegen einer Logo-Regel immer 30 px groß – jetzt fest 14 px.

## 1.5.0 – 2026-12-09 (Oberflächen-Update)
- KITT-Treffer werden nach Ähnlichkeit zum eigenen Produkttitel sortiert (Karosserie, ABE, NBL, M-Look …). Die 3 besten bekommen „★ passt am besten“, schwache Treffer werden blass.
- Bis zu 64 Treffer auf einer Seite statt 32.

## 1.4.1 – 2026-12-08 (Oberflächen-Update)
- Kreispfeil am Update-Knopf auf Texthöhe verkleinert, dünnere Linie.

## 1.4.0 – 2026-12-08 (Oberflächen-Update)
- KITT-Suche sucht in der passenden KITT-Kategorie (Front-, Heckstoßstange, Komplett-Kits) statt nur nach dem Auto. Kategorie im KITT-Bereich umstellbar (auch Diffusor, Frontspoiler, Alle).
- Suchbegriff = Modell/Baureihe aus dem Titel (ohne Marke und Füllwörter), weil die KITT-Suche lange Titel nicht versteht.
- 0 Treffer → sucht automatisch mit weniger Wörtern, dann in allen Kategorien, und sagt das an.
- Alle Ergebnisse statt nur lagernde.

## 1.3.2 – 2026-12-08 (Oberflächen-Update)
- Update-Knopf mit größerem, sauber ausgerichtetem Kreispfeil; dreht sich während der Suche.

## 1.3.1 – 2026-12-08 (Oberflächen-Update)
- „Bilder laden (D)“ ist ausgegraut, solange bei KITT keine Produktseite offen ist; Hinweis „① Produkt anklicken ② Bilder laden“.
- Doppeltes Auslösen während eines laufenden Downloads verhindert; Fehler werden abgefangen statt die App zu blockieren.


## 1.3.0 – 2026-12-08 (Oberflächen-Update)
- Neuer Knopf „↻ Updates“ oben: sucht sofort nach Updates und lädt sie direkt – ohne PicPilot neu zu starten (ab Installer 1.0.1; mit 1.0.0 startet die App dafür kurz neu).
- Hinweis „Update bereit – jetzt laden“ lädt die neue Version direkt im Fenster.


## 1.2.1 – 2026-12-08 (Oberflächen-Update)
- Übersicht mit festem Layout: feste Spaltenbreiten, feste Vorschau-Breite, Filterleiste in zwei festen Zeilen – nichts verrutscht mehr beim Klicken oder Filtern.
- Erneuter Klick auf die gewählte Bewertung entfernt sie wieder (Produkt ist dann wieder „offen“) – in der Vorschau und beim Prüfen.
- Gewählte Zeile mit schwarzem Rand links, Anzahl der Produkte in der Auswahl sichtbar.


## 1.2.0 – 2026-12-08 (Oberflächen-Update)
- Aufgeräumt: oben nur noch Kategorie, Fortschritt und die zwei Ansichten „Prüfen“ und „Übersicht“ (Taste L).
- Prüfen: KITT-Suchfeld wandert ins KITT-Fenster, Filterleiste und Zusatzknöpfe entfernt; aktive Auswahl wird als gelbes Schild angezeigt (✕ hebt sie auf).
- Übersicht ersetzt die Ergebnisliste: eine Tabelle aller Produkte mit Filtern (Bewertung, KITT-Bilder ✓, Typ, Suche) und Vorschau rechts (Shop-Bilder, geladene KITT-Bilder, Speicherort, Bewertung ändern, Notiz).
- Export, Fortschritt sichern/laden, KITT-Adresse, KITT-Ordner und Zurücksetzen gesammelt unter „Export & Mehr“.
- KITT-Downloads merken sich jetzt den Speicherort. „Ordner öffnen“ erscheint ab Installer 1.0.1.


## Installer 1.0.1 – 2026-12-08
- Mac: App wird ad-hoc signiert, damit macOS sie nicht mehr als „beschädigt“ meldet.
- Updates ohne Neustart: automatische Prüfung beim Start, alle 15 Minuten und beim Zurückkehren ins Fenster; neue Version wird direkt im Fenster geladen.
- „Ordner öffnen“ für KITT-Bilder.
- KITT-Download prüft zuerst, ob eine Produktseite offen ist (fragt sonst nicht nach dem Ordner), und fängt Fehler ab.

## 1.1.0 – 2026-12-08 (Oberflächen-Update)
- Bildherkunft wird dokumentiert: „Bilder laden (D)“ merkt sich Datum, Anzahl und KITT-Quelle; Bewertungen „KI einzeln/komplett“ bekommen ein Datum.
- Ergebnisliste: neuer Bereich „Bildherkunft: KI & KITT“ mit CSV-Export (Art.-Nr., Titel, Herkunft, Details, Datum, KITT-Quelle, Produkt-URL) und „Art.-Nr. kopieren“.
- Produktanzeige zeigt „KITT-Bilder ✓“, wenn für das Produkt schon Bilder geladen wurden.

## 1.0.0 – 2026-12-08
- Erste App-Version (Windows + Mac).
- Prüfer mit vier Bewertungen, Fokus-Modus, automatischer Speicherung, Ergebnisliste/CSV.
- KITT-Suche im App-Fenster, Knopf „Bilder laden (D)“: speichert alle Bilder des geöffneten KITT-Produkts als ART.jpg, ART-1.jpg … im Ordner KITT-Bilder/ART.
- Kategorien-Auswahl (erste Kategorie: Stoßstangen, 1.212 Produkte).
- Selbst-Update der Oberfläche aus diesem Repo.
