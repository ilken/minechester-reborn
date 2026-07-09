# Minechester — Motion Spec

Eases and animations live in the `@theme` block of `src/styles/index.css`.
All CSS motion is disabled under `prefers-reduced-motion`; JS-driven pacing
(solver playback) drops to near-instant via `useReducedMotion`.

| Animation             | Use                                 | Duration / ease             |
| --------------------- | ----------------------------------- | --------------------------- |
| `tile-enter`          | Home tiles arriving (40 ms stagger) | 350 ms decelerate           |
| `fade-up` / `fade-in` | Page/banner arrival                 | 300 ms decelerate           |
| `cell-reveal`         | Every revealed cell                 | 150 ms decelerate           |
| `flag-pop`            | Flag placement                      | 200 ms expressive overshoot |
| `mine-shake`          | Board on a lost game                | 400 ms standard             |
| `score-float`         | Versus score deltas (+100/−500)     | 600 ms decelerate, fades    |

Interaction states: buttons/tiles scale `0.97–0.98` on press, tiles `1.02` on hover, 150 ms.
Solver playback: one solver batch every 320 ms (50 ms reduced-motion), AI thinking delay 550 ms.
