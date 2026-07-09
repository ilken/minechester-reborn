import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

import { NavBar } from '@/components/layout/NavBar'
import { useBoardTheme } from '@/hooks/use-board-theme'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  useBoardTheme() // applies the persisted board colourway to <html>

  return (
    <div className="min-h-dvh bg-base pb-10">
      <NavBar />
      <main className="mx-auto max-w-5xl px-4 pt-6">
        <Outlet />
      </main>
    </div>
  )
}

function NotFound() {
  return (
    <div className="flex animate-fade-up flex-col items-center gap-4 py-24 text-center">
      <p className="text-4xl font-extrabold text-accent">404</p>
      <p className="text-on-surface-variant">You swept right off the board.</p>
      <Link
        to="/"
        className="bg-accent px-4 py-2 text-sm font-bold text-on-accent transition-transform duration-150 active:scale-[0.97]"
      >
        Back to the start screen
      </Link>
    </div>
  )
}
