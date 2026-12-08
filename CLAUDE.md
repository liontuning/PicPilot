# PicPilot – Hinweise für Claude

- Nutzer (Lion Tuning) beschreibt Änderungen auf Deutsch im Chat; Claude setzt sie hier um und rollt sie selbst aus.
- Oberflächen-Updates: nur `app/` ändern, `app/version.json` (version + notes + files) erhöhen, CHANGELOG.md ergänzen, auf `main` pushen. Kein neuer Installer nötig.
- Hüllen-Updates (`shell/`, Electron-Version, neue Rechte): `package.json` version erhöhen, pushen, dann den Nutzer bitten, auf GitHub ein Release `vX.Y.Z` zu veröffentlichen (Releases/Tags darf die Session nicht anlegen). Das Veröffentlichen startet den Workflow, der Windows-/Mac-Installer baut und anhängt.
- Vor dem Push testen: Playwright aus /opt/node-tools gegen `app/index.html` (ohne `window.lt`) – keine pageerror, Tasten 1–4/0/,/O/K/F/? funktionieren.
- Neue Kategorie: `app/data/<id>.json` ({base, items:[{id,a,t,k,p,u,g[]}], optional kindNames}) + Eintrag in `app/categories.json` + in `version.json.files`.
- Bewertungen liegen im localStorage der App; Schlüssel je Kategorie. Keine Änderung, die diese Schlüssel umbenennt.
- Antworten an den Nutzer kurz, Deutsch, idiotensicher.
