# PicPilot – Hinweise für Claude

- Nutzer (Lion Tuning) beschreibt Änderungen auf Deutsch im Chat; Claude setzt sie hier um und rollt sie selbst aus.
- Oberflächen-Updates: nur `app/` ändern, `app/version.json` (version + notes + files) erhöhen, CHANGELOG.md ergänzen, auf `main` pushen. Kein neuer Installer nötig.
- Hüllen-Updates (`shell/`, Electron-Version, neue Rechte): `package.json` version erhöhen, Release `vX.Y.Z` per API anlegen (gh api repos/liontuning/PicPilot/releases -f tag_name=vX.Y.Z -f target_commitish=main -f name=...) → Workflow baut Windows-/Mac-Installer und hängt sie an. Tag-Pushes über git sind aus der Session blockiert.
- Vor dem Push testen: Playwright aus /opt/node-tools gegen `app/index.html` (ohne `window.lt`) – keine pageerror, Tasten 1–4/0/,/O/K/F/? funktionieren.
- Neue Kategorie: `app/data/<id>.json` ({base, items:[{id,a,t,k,p,u,g[]}], optional kindNames}) + Eintrag in `app/categories.json` + in `version.json.files`.
- Bewertungen liegen im localStorage der App; Schlüssel je Kategorie. Keine Änderung, die diese Schlüssel umbenennt.
- Antworten an den Nutzer kurz, Deutsch, idiotensicher.
