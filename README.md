# Cops vs Robbers — Tic-Tac-Toe

A tactile, responsive 3×3 **Tic-Tac-Toe** web app built with **React 19**, **Next.js (App Router)**, **Strict TypeScript**, and **Tailwind CSS v4**, themed around **Cops vs Robbers** with custom handcrafted SVG characters and a 1-click toggle to classic `X / O`.

## Features

- **Core Gameplay:** 2-player local turns on a 3×3 board, clear winner & draw detection with an animated SVG winning line, and an instant **New Game** reset.
- **Custom Theme + Classic Toggle:** Handcrafted geometric SVG **Cop** (police cap, gold badge, shades) and **Robber** (knit beanie, domino mask) icons, switchable anytime to **Classic X / O**.
- **Scoreboard & Round Tracker:** Tracks Cop (`X`) wins, Standoffs (draws), and Robber (`O`) wins across rounds, plus **Undo** and **Reset** controls.
- **Single-Player Bot Modes:** Play as either Cop or Robber against **Casual** or **Unbeatable (Minimax + alpha-beta pruning)** AI.
- **Polished UX:** Light & Dark modes, optional zero-dependency Web Audio sound effects, hover ghost move preview, keyboard accessibility (`aria-label` + `aria-live`), and mobile-first responsive layout.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4
- **Testing:** Native Node.js test runner (`node:test`) covering all 8 win lines, draw logic, move immutability, and an exhaustive Minimax game-tree proof that Unbeatable mode never loses.

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, tactile background, keyframe animations
│   ├── icon.svg             # Custom Cops vs Robbers favicon
│   ├── layout.tsx           # Metadata and Geist font setup
│   └── page.tsx             # Entry route
├── components/
│   ├── GameBoard.tsx        # Accessible 3×3 grid + animated SVG winning line
│   ├── MarkIcon.tsx         # Custom Cop, Robber, Classic X, and Classic O SVGs
│   ├── Scoreboard.tsx       # 3-column live scoreboard strip
│   └── TicTacToeGame.tsx    # Mode controls, status pill, board, and action bar
├── hooks/
│   └── useTicTacToe.ts      # Atomic useReducer game state + useSyncExternalStore prefs
└── lib/
    ├── game.ts              # Pure game evaluation & Minimax AI engine
    ├── game.test.ts         # Automated unit & game-tree verification tests
    └── sound.ts             # Optional Web Audio API tactile sound cues
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Commands

```bash
npm test            # Pure engine & exhaustive Minimax tests (7/7)
npx tsc --noEmit    # Strict TypeScript type-check
npm run lint        # ESLint (Next.js + React 19 hooks rules)
npm run build       # Production build
```

## Deployment

Deploy directly to Vercel production:

```bash
npx vercel --prod
```

## Screenshots

| Light Mode (Cop Wins) | Dark Mode (Robber Wins) |
| --- | --- |
| ![Light Mode Cop Wins](./screenshots/01-cops-vs-robbers-light-win.png) | ![Dark Mode Robber Wins](./screenshots/02-cops-vs-robbers-dark-win.png) |
