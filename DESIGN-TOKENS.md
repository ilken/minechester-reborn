# Minechester — Design Tokens

Single source: `src/styles/index.css` (`@theme` block + board-theme variables). This file
documents intent; change values there.

## Surfaces — modernised Metro dark

Slate-plum stack from `--color-base` (#0f0e13) up through `--color-surface-1…4`.
Flat panels, no rounded corners on tiles/buttons (Metro edge), `shadow-tile` only for tiles.

## Metro tile accents

`tile-purple` #7c3aed · `tile-cobalt` #2563eb · `tile-magenta` #d0286e · `tile-orange` #ea7317 ·
`tile-teal` #0d9488 · `tile-green` #5a9e1f. Brand accent `--color-accent` #a855f7 (the 2014
purple, brightened) with `--color-on-accent` text.

## Type

Inter (variable, 200–800). Display numerals and headings at `font-extralight`; labels
uppercase, tracked wide, `text-xs font-semibold`. Tabular numerals globally (`font-feature-settings: 'tnum'`).

## Board colourways (theme system)

Cells read only `--cell-hidden`, `--cell-hidden-accent`, `--cell-revealed`, `--cell-empty`,
`--cell-mine`, `--cell-flag`, switched by `data-board-theme` on `<html>` (persisted in
`minechester/settings` localStorage):

- **classic** — the 2014 purple & black
- **manchester** — worker-bee amber on industrial black
- **london** — bus red over fog navy
- **cyprus** — Mediterranean turquoise & sand

Mine-count digit colours (`--color-count-1…8`) are theme-independent and tuned for dark cells.
