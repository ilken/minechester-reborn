import { Link } from '@tanstack/react-router'

const LINKS = [
  { to: '/', label: 'Play' },
  { to: '/high-scores', label: 'Scores' },
  { to: '/achievements', label: 'Awards' },
  { to: '/tutorial', label: 'How to' },
  { to: '/settings', label: 'Themes' },
] as const

export function NavBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-outline-variant bg-base/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="text-lg font-extrabold tracking-tight">
          MINE<span className="text-accent">CHESTER</span>
        </Link>
        <div className="flex gap-1 text-sm">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-2 py-1 text-on-surface-variant transition-colors hover:text-on-surface [&.active]:font-bold [&.active]:text-on-surface"
              activeOptions={{ exact: link.to === '/' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
