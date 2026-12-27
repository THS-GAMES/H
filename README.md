# HSF Creator AI

**History • Series • Films**

Starter project for the HSF Creator AI app. The first version establishes the Portuguese interface and product structure for creating documentaries, fact-based series, fictional stories and original films.

## Current prototype

- Portuguese (Brazil) interface.
- Production library with separate project cards.
- Production types: documentaries/facts, series based on real events, fictional stories and original films.
- Two fictional-story workflows: generate from a prompt or develop the user's idea.
- Two production workflows: complete episode or scene-by-scene review.
- Series continuation means **adding a new episode/video to an existing series**, preserving that production's own characters and continuity.
- Character profile concept and film continuity dossier.
- Language and duration choices, including 1, 2 and 3 hours.
- Account/cloud, AI research, script generation, image/video generation and export are planned integrations, not yet connected.

## Run locally

Requirements: Node.js LTS and npm.

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` to launch an Android emulator.

## GitHub

1. Create a new repository on GitHub.
2. Extract this ZIP.
3. Upload the contents of this folder to the repository (the `README.md` should be at the repository root), or run:

```bash
git init
git add .
git commit -m "Initial HSF Creator AI prototype"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Replace the example repository URL with your own.

## Important security note

Do not put passwords, creator access codes, API keys, or other secrets in the mobile app or GitHub. Creator privileges must be checked by a trusted backend after authentication. This repository intentionally contains no private access code.

## Planned architecture

See [`docs/ROADMAP.md`](docs/ROADMAP.md) for the next development stages.
