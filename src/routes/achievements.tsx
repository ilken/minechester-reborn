import { createFileRoute } from '@tanstack/react-router'

import { useStats } from '@/hooks/use-stats'
import { achievementProgress, ACHIEVEMENTS } from '@/storage/achievements'

export const Route = createFileRoute('/achievements')({
  component: AchievementsPage,
})

function AchievementsPage() {
  const stats = useStats()

  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col gap-6">
      <h1 className="text-3xl font-extralight">Achievements</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {ACHIEVEMENTS.map((achievement) => {
          const progress = achievementProgress(achievement, stats)
          const done = progress >= achievement.target
          return (
            <div
              key={achievement.id}
              className={`border-l-4 bg-surface-2 px-4 py-3 ${done ? 'border-success' : 'border-outline'}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-bold">{achievement.title}</p>
                <p className="text-sm text-on-surface-variant tabular-nums">
                  {progress}/{achievement.target}
                </p>
              </div>
              <p className="mt-1 text-sm text-on-surface-variant">{achievement.description}</p>
              <div className="mt-3 h-1.5 w-full bg-surface-4">
                <div
                  className={`h-full transition-[width] duration-300 ${done ? 'bg-success' : 'bg-accent'}`}
                  style={{ width: `${(progress / achievement.target) * 100}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
