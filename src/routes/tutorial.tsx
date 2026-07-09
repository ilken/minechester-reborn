import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/tutorial')({
  component: TutorialPage,
})

const SECTIONS = [
  {
    title: 'Reveal cells',
    body: 'Left-click (or tap) a cell to reveal it. Numbers tell you how many of the surrounding cells hide a mine. A blank cell has no mines nearby and clears its whole neighbourhood for free.',
  },
  {
    title: 'Flag the mines',
    body: 'Right-click (or long-press on touch) to plant a flag where you know a mine sits. The mine counter ticks down with every flag — clear every safe cell to win.',
  },
  {
    title: 'Chord to go faster',
    body: 'Click a revealed number that already has the right amount of flags around it and the remaining neighbours open at once. Flag wrong and the chord will find the mine for you — the hard way.',
  },
  {
    title: 'Watch the Solver',
    body: 'On the classic boards you can hand the game to the solver algorithm. It plays Straight Forward logic, then the Multi Box subset rule, then probability-based Best Guesses — and its wins are tracked on their own leaderboard.',
  },
  {
    title: 'Versus scoring',
    body: 'In Multiplayer and Challenge AI you score +100 × the number on each cell you reveal, +100 per blank, and +500 for a correct flag. Reveal a mine (−100) or flag wrong (−500) and the turn switches. Highest score when the board is exhausted wins.',
  },
  {
    title: 'Go hexagonal',
    body: 'The honeycomb board plays by classic rules with six neighbours per cell. Corners are safer; the middle is a warzone.',
  },
]

function TutorialPage() {
  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col gap-6">
      <h1 className="text-3xl font-extralight">How to play</h1>
      <div className="flex flex-col gap-3">
        {SECTIONS.map((section, index) => (
          <section key={section.title} className="bg-surface-2 px-4 py-3">
            <h2 className="font-bold">
              <span className="mr-2 text-accent tabular-nums">{index + 1}.</span>
              {section.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{section.body}</p>
          </section>
        ))}
      </div>
      <Link
        to="/play/$mode"
        params={{ mode: 'easy' }}
        className="self-start bg-accent px-4 py-2 text-sm font-bold text-on-accent transition-transform duration-150 active:scale-[0.97]"
      >
        Start with an Easy board
      </Link>
    </div>
  )
}
