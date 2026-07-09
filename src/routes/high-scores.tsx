import { createFileRoute } from '@tanstack/react-router'

import { useStats } from '@/hooks/use-stats'
import { formatBestTime } from '@/lib/format'
import type { ModeStats } from '@/storage/stats-store'

export const Route = createFileRoute('/high-scores')({
  component: HighScoresPage,
})

function HighScoresPage() {
  const stats = useStats()

  const playerRows: [string, ModeStats][] = [
    ['Easy', stats.classic.easy],
    ['Medium', stats.classic.medium],
    ['Pro', stats.classic.pro],
    ['Hexagonal', stats.classic.hex],
  ]
  const solverRows: [string, ModeStats][] = [
    ['Solver · Easy', stats.solver.easy],
    ['Solver · Medium', stats.solver.medium],
    ['Solver · Pro', stats.solver.pro],
  ]

  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col gap-8">
      <h1 className="text-3xl font-extralight">High Scores</h1>

      <ScoreTable title="Player" rows={playerRows} />

      <section>
        <h2 className="mb-3 text-sm font-semibold tracking-widest text-on-surface-variant uppercase">
          Versus
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="AI games" value={String(stats.challengeAi.played)} />
          <Stat label="Your wins" value={String(stats.challengeAi.playerWins)} />
          <Stat label="AI wins" value={String(stats.challengeAi.aiWins)} />
          <Stat label="Multiplayer games" value={String(stats.multiplayer.played)} />
        </div>
      </section>

      <ScoreTable title="Solver Algorithm" rows={solverRows} />

      <p className="text-sm text-on-surface-variant">
        Total games played: <span className="font-bold">{stats.totalGamesPlayed}</span>
      </p>
    </div>
  )
}

function ScoreTable({ title, rows }: { title: string; rows: [string, ModeStats][] }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold tracking-widest text-on-surface-variant uppercase">
        {title}
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-outline-variant text-xs tracking-wider text-on-surface-variant uppercase">
              <th className="py-2 pr-4 font-semibold">Mode</th>
              <th className="py-2 pr-4 font-semibold">Best time</th>
              <th className="py-2 pr-4 font-semibold">Played</th>
              <th className="py-2 pr-4 font-semibold">Won</th>
              <th className="py-2 font-semibold">Lost</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, mode]) => (
              <tr key={label} className="border-b border-outline-variant/50">
                <td className="py-2 pr-4 font-medium">{label}</td>
                <td className="py-2 pr-4 tabular-nums">{formatBestTime(mode.bestTimeMs)}</td>
                <td className="py-2 pr-4 tabular-nums">{mode.played}</td>
                <td className="py-2 pr-4 tabular-nums text-success">{mode.won}</td>
                <td className="py-2 tabular-nums text-error">{mode.lost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface-2 px-4 py-3">
      <p className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase">
        {label}
      </p>
      <p className="text-2xl font-extralight tabular-nums">{value}</p>
    </div>
  )
}
