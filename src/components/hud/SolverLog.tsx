import type { SolverLogEntry } from '@/hooks/use-classic-game'

export function SolverLog({ entries }: { entries: SolverLogEntry[] }) {
  if (entries.length === 0) return null
  return (
    <div className="max-h-40 w-full overflow-y-auto bg-surface-1 p-3 font-mono text-xs text-on-surface-variant">
      {entries.map((entry) => (
        <p key={entry.seq}>{entry.text}</p>
      ))}
    </div>
  )
}
