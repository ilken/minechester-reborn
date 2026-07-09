import { createFileRoute } from '@tanstack/react-router'

import { useBoardTheme } from '@/hooks/use-board-theme'
import { BOARD_THEME_LABELS, BOARD_THEMES, type BoardTheme } from '@/storage/settings-store'

export const Route = createFileRoute('/settings')({
  component: SettingsPage,
})

const THEME_BLURBS: Record<BoardTheme, string> = {
  classic: 'The 2014 purple-and-black original.',
  manchester: 'Worker-bee amber on industrial black.',
  london: 'Bus red over fog and navy.',
  cyprus: 'Mediterranean turquoise and sand.',
}

function SettingsPage() {
  const [theme, setTheme] = useBoardTheme()

  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col gap-6">
      <div>
        <h1 className="text-3xl font-extralight">Themes</h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Pick a board colourway — it applies everywhere and sticks around.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {BOARD_THEMES.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTheme(option)}
            data-board-theme={option}
            className={`border-2 bg-surface-2 p-4 text-left transition-colors ${
              theme === option ? 'border-accent' : 'border-transparent hover:border-outline'
            }`}
          >
            <div className="flex items-baseline justify-between">
              <p className="font-bold">{BOARD_THEME_LABELS[option]}</p>
              {theme === option && <span className="text-xs font-bold text-accent">ACTIVE</span>}
            </div>
            <p className="mt-1 text-sm text-on-surface-variant">{THEME_BLURBS[option]}</p>
            <ThemePreview />
          </button>
        ))}
      </div>
    </div>
  )
}

/** Mini board rendered from the same cell variables the real board uses. */
function ThemePreview() {
  return (
    <div className="mt-3 grid w-fit grid-cols-5 gap-[2px]">
      {(
        [
          'hidden',
          'hidden',
          'empty',
          'number',
          'flag',
          'empty',
          'number',
          'hidden',
          'mine',
          'hidden',
        ] as const
      ).map((kind, index) => (
        <div
          key={index}
          className="flex size-6 items-center justify-center text-[10px] font-bold"
          style={{
            backgroundColor:
              kind === 'number'
                ? 'var(--cell-revealed)'
                : kind === 'flag'
                  ? 'var(--cell-hidden)'
                  : `var(--cell-${kind})`,
          }}
        >
          {kind === 'number' && <span className="text-count-2">2</span>}
          {kind === 'flag' && <span style={{ color: 'var(--cell-flag)' }}>⚑</span>}
          {kind === 'mine' && <span className="text-black/70">✸</span>}
        </div>
      ))}
    </div>
  )
}
