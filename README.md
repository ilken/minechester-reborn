# Minechester Reborn

Minesweeper, made in Manchester — a 2014 Windows 8 (WinJS + jQuery) game
reborn as a modern web app. Original: [ilken/Minechester](https://github.com/ilken/Minechester).

**Live:** https://ilken.github.io/minechester-reborn/

## Modes

- **Classic** — Easy 10×10/5, Medium 12×12/20, Pro 16×16/40, with a watch-it-play Solver
- **Multiplayer** — hot-seat 2-player on a 20×20/99 board with turn-based scoring
- **Challenge AI** — you vs the solver algorithm (Easy/Pro), no cheating: the AI sees only
  what you see
- **Hexagonal** — 17×17 honeycomb board, 40 mines
- **Extras** — tutorial, high scores, achievements, board colourway themes

All stats, achievements and settings persist in versioned localStorage.

## Stack

Vite · React 19 · TypeScript · Tailwind v4 · TanStack Router · Vitest. All game and AI
logic lives in plain TS classes under `src/engine/` — zero React imports, fully unit-tested.

## Develop

```bash
yarn          # install
yarn dev      # dev server
yarn test     # engine unit tests
yarn validate # typecheck + lint + format + test + build
```
