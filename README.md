# Savepoint

A personal, multi-game **integrated story-and-power walkthrough library** built with React, TypeScript, and Vite. Each guide follows the story chronologically and tells you which side quests open at each checkpoint, how to start them, when they become unavailable, and what power/build progress to make before moving on.

The library currently contains four integrated guides:

- **Dragon’s Dogma 2**, including the separately tracked **Dark Arisen** expansion route
- **Fire Emblem: Fortune’s Weave**, with a Leda-first powergaming order
- **Grand Theft Auto VI**, focused on map unlocks, cash, yellow weapons, robberies, hideouts, and easter eggs rather than XP levels
- **Yu-Gi-Oh! Legacy of the Duelist: Link Evolution**, with deck breakpoints, targeted card farming, and all 183 scenarios as reference

Research notes distinguish released content from upcoming DLC and flag details that are still being documented.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

The build uses relative asset paths and hash-based routing, so the contents of `dist/` can also be hosted on a basic static web server.

## Publish to GitHub Pages

This repository includes `.github/workflows/deploy-pages.yml`. After the source is on GitHub:

1. Open the repository’s **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Merge the deployment workflow into `main`, or run it manually from the **Actions** tab.
4. GitHub will provide the public `github.io` address after the deployment finishes.

The workflow installs dependencies with `npm ci`, builds the static site, and deploys `dist/`. No account credentials or secrets are required by the workflow.

## What is included

- Responsive game library with guide-status filters
- A continuous full-route walkthrough plus regional/chapter sections with the same integrated checkpoints
- Main / story and Side / optional labels, plus Hourglass badges for timed content
- Integrated story-and-power itinerary cards with side-quest start conditions, finish/no-longer-available deadlines, and power checkpoints
- Regional/chapter “Notable regional finds” tables for treasures, dungeons, quest hubs, and power unlocks
- Dedicated missable timelines for every game
- Power-detour cards with exact story-exit timing, efficient steps, power gained, and return conditions
- Detailed quest/reference chapters behind the primary integrated routes
- Searchable FAQs and troubleshooting
- Global search across games, power detours, quests, FAQs, and checkpoints (`Cmd/Ctrl + K`)
- Persistent checklist progress in browser local storage
- Per-game and per-chapter progress indicators
- Mobile navigation and responsive guide layouts
- Source links and explicit uncertainty notes for version- or guide-dependent details

## Add another walkthrough

1. Create a content file in `src/data/`, following `dragons-dogma-2.ts`.
2. Add or update the game entry in `src/data/games.ts` and attach the exported `Guide` object.
3. Use the existing block types from `src/types.ts`: prose, callouts, integrated itineraries with timed flags, steps, power detours, detailed quest cards, choices, FAQs, checklists, tables, and source links.
4. Give every checklist item a stable, unique ID. Changing an ID later resets that checkpoint for existing users.
5. Run `npm run build` before publishing.

The shared UI, search index, routes, and progress calculations will pick up the new guide automatically.

## Content and progress notes

- Guide progress is stored under the `savepoint-progress-v1` local-storage key.
- Progress is device- and browser-specific; there is no backend or account sync.
- External guide references are linked from the relevant source section rather than copied wholesale.

## Accuracy and regression checks

Read the [December 2026 review](docs/accuracy-review.md) for corrected examples, scope and unresolved questions. Run `npm test` to validate the exported guide data. The same checks run before `npm run build`. They check internal consistency and selected regressions. New claims about quest triggers, ranked limits or rewards still need evidence for the relevant version of the game.
