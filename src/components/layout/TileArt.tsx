export type TileArtId =
  | 'grid-flag'
  | 'grid-numbers'
  | 'grid-mine'
  | 'controllers'
  | 'robot'
  | 'honeycomb'
  | 'question'
  | 'trophy'
  | 'medal'
  | 'swatches'

/**
 * Flat white live-tile glyphs, redrawn from the 2014 tile images: the
 * Multiplayer joystick controllers with tangled cables, the Challenge AI
 * robot, the hexagonal honeycomb — modernised into Metro-style monochrome.
 */
export function TileArt({ art }: { art: TileArtId }) {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-auto" fill="white" aria-hidden="true">
      {ART[art]}
    </svg>
  )
}

function MiniGrid({ children }: { children?: React.ReactNode }) {
  const cells: React.ReactNode[] = []
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      cells.push(
        <rect
          key={`${row}${col}`}
          x={2 + col * 15.5}
          y={2 + row * 15.5}
          width={13}
          height={13}
          rx={2}
          opacity={0.35}
        />,
      )
    }
  }
  return (
    <>
      {cells}
      {children}
    </>
  )
}

const ART: Record<TileArtId, React.ReactNode> = {
  'grid-flag': (
    <MiniGrid>
      <rect x={17.5} y={17.5} width={13} height={13} rx={2} opacity={0.9} />
      <g fill="#00000090">
        <rect x={25} y={21} width={1.8} height={7} rx={0.9} />
        <path d="M25.5 21.2 L21.5 23 L25.5 24.8 Z" />
      </g>
    </MiniGrid>
  ),

  'grid-numbers': (
    <MiniGrid>
      <rect x={2} y={2} width={13} height={13} rx={2} opacity={0.9} />
      <rect x={33} y={17.5} width={13} height={13} rx={2} opacity={0.9} />
      <rect x={17.5} y={33} width={13} height={13} rx={2} opacity={0.9} />
      <g fill="#00000090" fontFamily="inherit" fontSize="10" fontWeight="700" textAnchor="middle">
        <text x={8.5} y={12}>
          1
        </text>
        <text x={39.5} y={27.5}>
          2
        </text>
        <text x={24} y={43}>
          3
        </text>
      </g>
    </MiniGrid>
  ),

  'grid-mine': (
    <MiniGrid>
      <rect x={17.5} y={17.5} width={13} height={13} rx={2} opacity={0.9} />
      <g fill="#00000090">
        <circle cx={24} cy={24} r={3.2} />
        <rect x={23.4} y={18.6} width={1.2} height={10.8} rx={0.6} />
        <rect x={18.6} y={23.4} width={10.8} height={1.2} rx={0.6} />
        <rect x={23.4} y={19.6} width={1.2} height={8.8} rx={0.6} transform="rotate(45 24 24)" />
        <rect x={23.4} y={19.6} width={1.2} height={8.8} rx={0.6} transform="rotate(-45 24 24)" />
      </g>
    </MiniGrid>
  ),

  controllers: (
    <>
      {/* Tangled cables, like the original artwork */}
      <path
        d="M14 30 C 16 22, 22 26, 24 18 C 26 10, 30 16, 34 12"
        fill="none"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity={0.55}
      />
      <path
        d="M34 30 C 30 24, 26 28, 24 22 C 22 16, 17 18, 14 12"
        fill="none"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity={0.55}
      />
      {/* Left joystick */}
      <g opacity={0.95}>
        <rect x={4} y={30} width={16} height={12} rx={3} />
        <rect x={10.6} y={24} width={2.8} height={7} rx={1.4} />
        <circle cx={12} cy={23.5} r={3} />
        <circle cx={8.5} cy={36} r={1.9} fill="#00000090" />
        <circle cx={15.5} cy={36} r={1.9} fill="#00000090" />
      </g>
      {/* Right joystick */}
      <g opacity={0.95}>
        <rect x={28} y={30} width={16} height={12} rx={3} />
        <rect x={34.6} y={24} width={2.8} height={7} rx={1.4} />
        <circle cx={36} cy={23.5} r={3} />
        <circle cx={32.5} cy={36} r={1.9} fill="#00000090" />
        <circle cx={39.5} cy={36} r={1.9} fill="#00000090" />
      </g>
    </>
  ),

  robot: (
    <>
      {/* Antenna */}
      <rect x={23.1} y={7} width={1.8} height={6} rx={0.9} opacity={0.7} />
      <circle cx={24} cy={5.5} r={2.2} opacity={0.9} />
      {/* Head */}
      <rect x={10} y={13} width={28} height={24} rx={4} opacity={0.95} />
      {/* Ears */}
      <rect x={5.5} y={20} width={4} height={10} rx={2} opacity={0.6} />
      <rect x={38.5} y={20} width={4} height={10} rx={2} opacity={0.6} />
      {/* Eyes */}
      <circle cx={18} cy={22} r={3.6} fill="#00000090" />
      <circle cx={30} cy={22} r={3.6} fill="#00000090" />
      <circle cx={18.9} cy={21.1} r={1.1} fill="white" />
      <circle cx={30.9} cy={21.1} r={1.1} fill="white" />
      {/* Grill mouth */}
      <g fill="#00000090">
        <rect x={16} y={29.5} width={2.4} height={4} rx={1} />
        <rect x={20.4} y={29.5} width={2.4} height={4} rx={1} />
        <rect x={24.8} y={29.5} width={2.4} height={4} rx={1} />
        <rect x={29.2} y={29.5} width={2.4} height={4} rx={1} />
      </g>
      {/* Neck */}
      <rect x={19} y={38} width={10} height={4} rx={1.5} opacity={0.6} />
    </>
  ),

  honeycomb: (
    <>
      <Hex cx={24} cy={24} opacity={0.95} />
      <Hex cx={24} cy={11} opacity={0.45} />
      <Hex cx={24} cy={37} opacity={0.45} />
      <Hex cx={13} cy={17.5} opacity={0.65} />
      <Hex cx={35} cy={17.5} opacity={0.3} />
      <Hex cx={13} cy={30.5} opacity={0.3} />
      <Hex cx={35} cy={30.5} opacity={0.65} />
    </>
  ),

  question: (
    <>
      <rect x={8} y={8} width={32} height={32} rx={4} opacity={0.35} />
      <text
        x={24}
        y={33}
        fill="white"
        fontFamily="inherit"
        fontSize="26"
        fontWeight="700"
        textAnchor="middle"
      >
        ?
      </text>
    </>
  ),

  trophy: (
    <>
      <path d="M14 8 H34 V18 C34 24 30 28 24 28 C18 28 14 24 14 18 Z" opacity={0.95} />
      <path
        d="M14 11 H8 V15 C8 19 10.5 21.5 14.5 22 Z M34 11 H40 V15 C40 19 37.5 21.5 33.5 22 Z"
        opacity={0.55}
      />
      <rect x={21.5} y={28} width={5} height={6} opacity={0.7} />
      <rect x={15} y={34} width={18} height={4} rx={1.5} opacity={0.95} />
      <text
        x={24}
        y={21}
        fill="#00000090"
        fontFamily="inherit"
        fontSize="11"
        fontWeight="700"
        textAnchor="middle"
      >
        1
      </text>
    </>
  ),

  medal: (
    <>
      <path d="M17 4 H23 L20 20 H14 Z" opacity={0.55} />
      <path d="M31 4 H25 L28 20 H34 Z" opacity={0.55} />
      <circle cx={24} cy={28} r={13} opacity={0.95} />
      <path
        d="M24 20.5 L26.2 25 L31.2 25.7 L27.6 29.2 L28.4 34.2 L24 31.8 L19.6 34.2 L20.4 29.2 L16.8 25.7 L21.8 25 Z"
        fill="#00000090"
      />
    </>
  ),

  swatches: (
    <>
      <rect x={6} y={6} width={16} height={16} rx={3} opacity={0.95} />
      <rect x={26} y={6} width={16} height={16} rx={3} opacity={0.6} />
      <rect x={6} y={26} width={16} height={16} rx={3} opacity={0.35} />
      <rect x={26} y={26} width={16} height={16} rx={3} opacity={0.8} />
      <circle cx={34} cy={34} r={3.5} fill="#00000090" />
    </>
  ),
}

function Hex({ cx, cy, opacity }: { cx: number; cy: number; opacity: number }) {
  const r = 6.8
  const points = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i - 90)
    return `${cx + r * Math.sin(angle) * -1},${cy - r * Math.cos(angle)}`
  }).join(' ')
  return <polygon points={points} opacity={opacity} />
}
