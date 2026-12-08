# Savepoint

A personal, multi-game walkthrough library built with React, TypeScript, and Vite.

The library currently contains four long-form guides:

- **Dragon’s Dogma 2**, including the separately tracked **Dark Arisen** expansion route
- **Fire Emblem: Fortune’s Weave**, including all four routes and Paralogues
- **Grand Theft Auto VI**, including the story, side activities, missables, and 100% requirements
- **Yu-Gi-Oh! Legacy of the Duelist: Link Evolution**, including all 183 scenarios and card-pack unlocks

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

- Responsive game library with ready/planned filters
- Chapter-based, long-form walkthroughs with detailed quest cards
- Exact triggers, numbered objectives, choices, failure states, and practical tips
- Searchable FAQ and troubleshooting chapter
- Global search across games, chapters, quests, and checkpoints (`Cmd/Ctrl + K`)
- Persistent checklist progress in browser local storage
- Per-game and per-chapter progress indicators
- Mobile navigation and responsive guide layouts
- Source links and explicit uncertainty notes for version- or guide-dependent details

## Add another walkthrough

1. Create a content file in `src/data/`, following `dragons-dogma-2.ts`.
2. Add or update the game entry in `src/data/games.ts` and attach the exported `Guide` object.
3. Use the existing block types from `src/types.ts`: prose, callouts, steps, detailed quest cards, choices, FAQs, checklists, tables, and source links.
4. Give every checklist item a stable, unique ID. Changing an ID later resets that checkpoint for existing users.
5. Run `npm run build` before publishing.

The shared UI, search index, routes, and progress calculations will pick up the new guide automatically.

## Content and progress notes

- Guide progress is stored under the `savepoint-progress-v1` local-storage key.
- Progress is device- and browser-specific; there is no backend or account sync.
- External guide references are linked from the relevant source section rather than copied wholesale.
