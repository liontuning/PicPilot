# PicPilot

Desktop-App (Windows + Mac) von Lion Tuning: Produktbilder des Shops je Kategorie prüfen und passende Bilder von KITT Tuning (carpartstuning.de) laden.

## Installieren
Unter **Releases** die passende Datei laden:
- Windows: `PicPilot-Setup-x.y.z.exe` (bei der SmartScreen-Warnung „Weitere Informationen → Trotzdem ausführen“)
- Mac: `PicPilot-x.y.z-arm64.dmg` (Apple-Chip) bzw. `-x64.dmg`; beim ersten Start Rechtsklick → „Öffnen“

## Bedienung
- **1–4** bewerten · **0/Leertaste** überspringen · **,** zurück · **O** nächstes offenes · **F** Fokus · **?** Hilfe
- **K** öffnet die KITT-Suche, Produkt anklicken, **D** speichert alle Bilder nach `KITT-Bilder/<Art.-Nr.>/<Art.-Nr.>.jpg, -1.jpg …` (Ordner wird beim ersten Mal abgefragt)

## Aufbau
- `app/` – die Oberfläche (HTML/JS) und Daten (`app/data/*.json`, Liste in `app/categories.json`)
- `shell/` – Electron-Hülle: Fenster, KITT-Download, Update-Prüfung
- `app/version.json` – Version der Oberfläche; die App lädt eine neuere Version beim Start automatisch von `main` nach

## Updates ausrollen
1. Änderung in `app/` machen, `app/version.json` → `version` hochzählen, `notes` ausfüllen, neue Dateien in `files` eintragen.
2. `CHANGELOG.md` ergänzen, auf `main` pushen → alle Apps zeigen „Update bereit“.
3. Nur bei Änderungen an `shell/`: `package.json`-Version erhöhen und auf GitHub ein Release `vX.Y.Z` veröffentlichen → GitHub Actions baut neue Installer und hängt sie an das Release.
