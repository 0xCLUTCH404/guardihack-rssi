# Architecture

## Data flow

`index.html` holds navigation, dialog and application root; `style.css` styles the responsive layout; `app.js` defines three missions, decisions, timers, score, localStorage validation and result export. GitHub Pages serves the three static files.

## Runtime and trust boundaries

Use a recent browser and Node.js 22+ for local checks. No build step or npm dependencies.

Educational simulation with fictional incidents and scores. No backend, account, anti-cheat or real incident data. Local storage can be manipulated; exported results are not authoritative. Google Fonts may make network requests. Do not upload real reports.

## Verification

Open the demo locally, complete each scenario, test reload/keyboard/mobile, and record results using [TESTING.md](TESTING.md). Automated checks cover JavaScript syntax and static mission structure, not real browser interaction.

See [technical guide](docs/technical-guide.md) and [security policy](SECURITY.md).
