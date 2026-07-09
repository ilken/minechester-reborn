import { Link } from '@tanstack/react-router'

interface MetroTileProps {
  to: string
  title: string
  subtitle?: string
  detail?: string
  color: string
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
  wide = false,
  index,
}: MetroTileProps) {
  return (
    <Link
      to={to}
      className={`group flex animate-tile-enter flex-col justify-between p-4 shadow-tile transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] ${color} ${
        wide ? 'col-span-2 aspect-[2.05/1]' : 'aspect-square'
      }`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <span className="text-xs font-semibold tracking-widest text-white/70 uppercase">
        {subtitle}
      </span>
      <div>
        {detail && <span className="block text-sm font-medium text-white/80">{detail}</span>}
        <span className="text-xl leading-tight font-bold text-white">{title}</span>
      </div>
    </Link>
  )
}
