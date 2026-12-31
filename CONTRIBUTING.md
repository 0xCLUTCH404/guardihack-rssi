# Contributing

1. Read [README](README.md), [architecture](docs/ARCHITECTURE.md) and [security policy](SECURITY.md).
2. Discuss substantial changes before implementation. For a bug, include expected and actual behavior and a sanitized reproduction.
3. Create a focused branch from the default branch. Keep changes and tests in the same PR where practical; do not split changes solely to inflate contribution counts.
4. Use a recent browser and Node.js 22+ for local checks. No build step or npm dependencies.

Run from the repository root:

```sh
node --check src/app.js
node --test tests/*.test.cjs
```

Open the demo locally, complete each scenario, test reload/keyboard/mobile, and record results using [TESTING.md](docs/TESTING.md). Automated checks cover JavaScript syntax and static mission structure, not real browser interaction.

5. In your PR describe scope, test evidence, known limitations and any AI assistance. Never commit secrets, private data or unauthorized third-party material. Keep the existing license and credits intact; if licensing is unclear, discuss before submitting copied material.
6. Wait for CI and review. A passing run is not an independent security audit.
