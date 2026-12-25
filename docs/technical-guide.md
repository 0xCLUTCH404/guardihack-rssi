# Technical guide

## Prerequisites

Use a recent browser and Node.js 22+ for local checks. No build step or npm dependencies.

## Reproducible example

```sh
python -m http.server 8000
```

Open the demo locally, complete each scenario, test reload/keyboard/mobile, and record results using [TESTING.md](../TESTING.md). Automated checks cover JavaScript syntax and static mission structure, not real browser interaction.

## Validation and CI

```sh
node --check app.js
node --test test/*.test.cjs
```

CI checks JavaScript syntax and validates the static mission/assets contract. Browser-specific behavior still requires manual checks.

## Operational limitations

Educational simulation with fictional incidents and scores. No backend, account, anti-cheat or real incident data. Local storage can be manipulated; exported results are not authoritative. Google Fonts may make network requests. Do not upload real reports.

See [architecture](../ARCHITECTURE.md), [security](../SECURITY.md) and [contribution workflow](../CONTRIBUTING.md).
