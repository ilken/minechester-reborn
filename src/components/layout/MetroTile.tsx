import { Link } from '@tanstack/react-router'

import { TileArt, type TileArtId } from './TileArt'

interface MetroTileProps {
  to: string
  title: string
  subtitle?: string
  detail?: string
  color: string
  art?: TileArtId
  wide?: boolean
  index: number
}

/** A Windows 8 start-screen style live tile, modernised. */
export function MetroTile({
  to,
  title,
  subtitle,
  detail,
  color,
  art,
  wide = false,
  index,
}: MetroTileProps) {
  return (
    <Link
      to={to}
      className={`group relative flex animate-tile-enter flex-col justify-between overflow-hidden p-4 shadow-tile transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] ${color} ${
        wide ? 'col-span-2 aspect-[2.05/1]' : 'aspect-square'
      }`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {art && (
        <div
          className={`pointer-events-none absolute transition-transform duration-150 group-hover:scale-105 ${
            wide
              ? 'top-1/2 right-5 h-[52%] -translate-y-1/2'
              : 'top-[41%] left-1/2 h-[44%] -translate-x-1/2 -translate-y-1/2'
          }`}
        >
          <TileArt art={art} />
        </div>
      )}
      <span className="relative text-xs font-semibold tracking-widest text-white/70 uppercase">
        {subtitle}
      </span>
      <div className="relative">
        {detail && <span className="block text-sm font-medium text-white/80">{detail}</span>}
        <span className="text-xl leading-tight font-bold text-white">{title}</span>
      </div>
    </Link>
  )
}
