import { createFileRoute } from '@tanstack/react-router'

import { MetroTile } from '@/components/layout/MetroTile'
import { useStats } from '@/hooks/use-stats'
import { formatBestTime } from '@/lib/format'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const stats = useStats()

  return (
    <div className="flex flex-col gap-8">
      <section className="animate-fade-up">
        <h1 className="text-3xl font-extralight tracking-tight sm:text-4xl">
          Mine<span className="font-bold text-accent">chester</span>
        </h1>
        <p className="mt-1 text-on-surface-variant">
          Minesweeper, made in Manchester. Reborn from a 2014 Windows 8 game.
        </p>
      </section>

      <TileGroup title="Classic">
        <MetroTile
          index={0}
          to="/play/easy"
          title="Easy"
          art="grid-flag"
          subtitle="10 × 10 · 5 mines"
          detail={`Best ${formatBestTime(stats.classic.easy.bestTimeMs)}`}
          color="bg-tile-purple"
          wide
        />
        <MetroTile
          index={1}
          to="/play/medium"
          title="Medium"
          art="grid-numbers"
          subtitle="12 × 12 · 20 mines"
          detail={`Best ${formatBestTime(stats.classic.medium.bestTimeMs)}`}
          color="bg-tile-cobalt"
        />
        <MetroTile
          index={2}
          to="/play/pro"
          title="Pro"
          art="grid-mine"
          subtitle="16 × 16 · 40 mines"
          detail={`Best ${formatBestTime(stats.classic.pro.bestTimeMs)}`}
          color="bg-tile-magenta"
        />
      </TileGroup>

      <TileGroup title="Modern">
        <MetroTile
          index={3}
          to="/multiplayer"
          title="Multiplayer"
          art="controllers"
          subtitle="2 players · hot seat"
          color="bg-tile-orange"
          wide
        />
        <MetroTile
          index={4}
          to="/challenge-ai"
          title="Challenge AI"
          art="robot"
          subtitle="you vs the algorithm"
          detail={`Beaten ${stats.challengeAi.playerWins}×`}
          color="bg-tile-teal"
        />
        <MetroTile
          index={5}
          to="/hexagonal"
          title="Hexagonal"
          art="honeycomb"
          subtitle="17 × 17 · 40 mines"
          detail={`Best ${formatBestTime(stats.classic.hex.bestTimeMs)}`}
          color="bg-tile-green"
        />
      </TileGroup>

      <TileGroup title="Extras">
        <MetroTile
          index={6}
          to="/tutorial"
          title="Tutorial"
          art="question"
          subtitle="learn the ropes"
          color="bg-surface-4"
        />
        <MetroTile
          index={7}
          to="/high-scores"
          title="High Scores"
          art="trophy"
          subtitle="best times & records"
          color="bg-surface-3"
        />
        <MetroTile
          index={8}
          to="/achievements"
          title="Achievements"
          art="medal"
          subtitle="8 to unlock"
          color="bg-surface-3"
        />
        <MetroTile
          index={9}
          to="/settings"
          title="Themes"
          art="swatches"
          subtitle="board colourways"
          color="bg-surface-4"
        />
      </TileGroup>
    </div>
  )
}

function TileGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold tracking-widest text-on-surface-variant uppercase">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{children}</div>
    </section>
  )
}
