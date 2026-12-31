# GuardiHack — Cellule RSSI

## Current release — 27 December 2026 · shutdown fix

**Windows x64 (desktop and laptop):** [Download guardihack-rssi.exe](https://github.com/0xCLUTCH404/guardihack-rssi/releases/download/desktop-preview-2026-12-27.2/guardihack-rssi.exe) · [SHA256SUMS.txt](https://github.com/0xCLUTCH404/guardihack-rssi/releases/download/desktop-preview-2026-12-27.2/SHA256SUMS.txt) · [Release details](https://github.com/0xCLUTCH404/guardihack-rssi/releases/tag/desktop-preview-2026-12-27.2). Verify the checksum before running. The portable executable is unsigned; source files are for developers. Microsoft Edge WebView2 Runtime is required; the browser edition remains available.

## Windows desktop edition

The existing local web project has a separate CLUTCH red, white and black desktop theme. The Windows application uses WebView2 and the original JavaScript. Install Python 3.10+ and the Microsoft Edge WebView2 Runtime, then `py -3 -m pip install pywebview==6.2.1` and double-click `scripts/Launch-Windows.cmd`. The desktop window uses a private session, so saved browser progress does not carry over between sessions. The existing browser version remains unchanged.

Run `scripts/Build-Windows.cmd` to package the desktop edition or check [Windows Actions artifacts](https://github.com/0xCLUTCH404/guardihack-rssi/actions/workflows/desktop-windows.yml) after a successful build. The executable requires the WebView2 Runtime.

[![Jouer en ligne](https://img.shields.io/badge/Jouer%20en%20ligne-GitHub%20Pages-70B9AE?style=for-the-badge)](https://0xclutch404.github.io/guardihack-rssi/)

Maquette indépendante et interactive de simulations de crise cyber.

## Démonstration

https://0xclutch404.github.io/guardihack-rssi/

Trois scénarios originaux, quatre décisions par scénario :

- Phishing : débutant, 90 secondes par décision.
- Rançongiciel : intermédiaire, 60 secondes par décision.
- Prestataire compromis : expert, 40 secondes par décision.

Impacts fictifs sur la continuité, la confiance, les données et les équipes ; budget simulé, bilan exportable et progression locale. Aucun compte des sites de référence n’est connecté.

## Utilisation locale

Ouvrir index.html dans un navigateur récent ou servir ce dossier avec un serveur HTTP statique. Les fichiers index.html, style.css et app.js suffisent. Les polices Google Fonts nécessitent Internet ; des polices de repli sont prévues.

## Hébergement

GitHub Pages : branche main, dossier racine. Aucun outil de compilation nécessaire. Vérifier le statut du déploiement dans l’onglet Actions et l’adresse publiée dans Settings → Pages. Modifier les fichiers sur main met à jour la démo.

## Limites

Prototype côté navigateur : pas de serveur de jeu, de comptes, de classement partagé ni de protection anti-triche. Les étapes sont fixes ; les choix modifient les indicateurs, le score et les explications. Montants et scores pédagogiques fictifs. Les résultats restent dans le navigateur et peuvent être modifiés localement.

L’intégration à GuardiHack nécessitera une authentification et une validation des décisions, des chronos et des scores côté serveur. Les scénarios doivent être relus avant un usage en compétition.

## Tests manuels

Voir [la checklist de non-régression](docs/TESTING.md) avant de publier une modification.

## Documentation and contributing

- [Architecture](docs/ARCHITECTURE.md) · [Technical guide](docs/technical-guide.md)
- [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
- [CI runs](https://github.com/0xCLUTCH404/guardihack-rssi/actions)


