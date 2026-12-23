# Savepoint

A personal, multi-game **integrated story-and-power walkthrough library** built with React, TypeScript, and Vite. Each guide follows the story chronologically and tells you which side quests open at each checkpoint, how to start them, when they become unavailable, and what power/build progress to make before moving on.

The library currently contains four integrated guides:

- **Dragon’s Dogma 2**, including the separately tracked **Dark Arisen** expansion route
- **Fire Emblem: Fortune’s Weave**, with a Leda-first powergaming order
- **Grand Theft Auto VI**, focused on map unlocks, cash, yellow weapons, robberies, hideouts, and easter eggs rather than XP levels
- **Yu-Gi-Oh! Legacy of the Duelist: Link Evolution**, with deck breakpoints, targeted card farming, and all 183 scenarios as reference

Research notes distinguish released content from upcoming DLC and flag details that are still being documented.

## Use the planning tools

Open **Planner & tools** in the sidebar, **Tools** on a phone or the shortcuts above any guide chapter. The game selector changes the active guide. **Set as my current stage** on an itinerary links directly to the corresponding plan.

- **Planner** remembers the route stage, priority and task status for each game. Started time-sensitive activities take priority. In Dragon’s Dogma 2, add your level, vocation, loadout and expansion preference. Level informs the expansion preparation tip. Equipment and quest availability follow the selected story stage.
- **Before you advance** separates sourced cutoffs, time-sensitive activities, reported guide windows and optional stops. The app cannot observe an in-game clock or save file. Mark accepted quests as started and check your quest log before advancing.
- **Database** searches claims, quest steps, rewards and locations. Use **Linked sources only** to hide entries without attached evidence. A verification label applies to the individual claim. Suggested ordering is editorial advice. Separate walkthrough notes can still need review.
- **Equipment** compares selected base-game items by an unenhanced stat, vocation, stage, ownership and spending limits. Check shop availability, enhancement style and special effects in game.
- **Map** uses an original schematic in Dragon’s Dogma 2 and a route diagram in GTA VI. The locations are planning aids. Use the linked references for precise navigation.
- **Collection** in Link Evolution supports pasted inventories, a custom Main/Extra/Side list, 127 recipes and pack unlocks. Its [shop index](https://www.linkevolutionpro.com/updated-card-shop-guide) and [March 2020 Ranked list](https://www.linkevolutionpro.com/forbidden-limited-list) are game-specific. The checker tests deck sizes, card types, combined copies and shared names. You can override a limit, preview optional substitutions and prioritize packs by how many distinct missing cards they cover per DP. Pull rates are unknown.
- **Deck lab** checks 127 builds against the [updated card pool](https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=exist) and [multiplayer limits](https://www.konami.com/yugioh/lotd_le/jp/ja/cardlist/?list=limited). Use the practice hand or export all opening tests as CSV. The opponent models cover three offline challenges and four late-game ranked lists. Starter access counts any listed pattern once per hand, assuming required targets and board conditions. These tests do not run the game AI. Only completed duels entered locally contribute to win rates. Duel results stay in that browser and are excluded from backup and sync.
- To check just Link Evolution, run `node scripts/check-limits.mjs`. Set `DECK_AUDIT=1` to print the paired-hand results. The test checks recipe imports, card types and copy limits, tests the exact draw probabilities and runs four scripted finishes on a fixed, non-interactive Shark board.

## Save and sync

- Progress stays local by default. **Sync & backup** exports or merges a Savepoint JSON file without signing in. Use a backup before joining devices. Keep private copies of the file.
- To opt into sync, choose **Connect to Puter**, sign in, then enable the displayed account on each device. Use the same site and account. Changes sync while the app is open. Wait for **Synced** before switching devices. Puter’s [privacy policy](https://puter.com/privacy) and usage limits apply.
- Each browser stores a separate copy in Puter KV. The latest timestamp wins for each checkpoint, card count, task or profile field. Lists such as equipped gear, unlocked packs and the custom deck merge as whole fields. Keep device clocks accurate. Disconnection stops future sync on this browser and leaves existing copies in place.
- The sync transport is checked with simulated clients. To verify a release on two signed-in devices, tick a task on the first device, sync both and check it on the second. Undo there and repeat in reverse.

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

- The browser imports v1 checklist and last-chapter data into `savepoint-store-v2`. Resetting guide checkpoints leaves planner and collection data alone.
- Maintain claim evidence in `src/tools/evidence.ts` with a review date, version, game, stage, status and source links. For every new route, check stage assignments in `src/tools/planning.ts` and preserve quest IDs across revisions.
- External guide references are linked from the relevant source section rather than copied wholesale.

## Accuracy and regression checks

Read the [December 2026 review](docs/accuracy-review.md) for corrected examples, scope and unresolved questions. Run `npm test` to validate the exported guide data. The same checks run before `npm run build`. They check internal consistency and selected regressions. New claims about quest triggers, ranked limits or rewards still need evidence for the relevant version of the game.
