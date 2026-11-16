import { cn } from '@/lib/utils'

const layerCount = 18

// Un caractère en relief : des copies empilées en profondeur, côtés noirs et face avant bleue qui luit.
export default function ExtrudedGlyph({
  glyph,
  size,
  reverse = false,
}: {
  glyph: string
  size: number
  reverse?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative block [transform-style:preserve-3d]',
        reverse ? 'animate-turn-back' : 'animate-turn',
      )}
    >
      {Array.from({ length: layerCount }, (_, layer) => {
        const isFront = layer === layerCount - 1
        const sideShade = Math.round(70 + (30 * layer) / (layerCount - 1))
        return (
          <span
            key={layer}
            className="absolute top-1/2 left-1/2 leading-none font-semibold tracking-[-0.06em] whitespace-nowrap"
            style={{
              fontSize: size,
              color: isFront
                ? 'var(--color-horse-blue)'
                : `color-mix(in srgb, var(--color-horse-black) ${sideShade}%, black)`,
              textShadow: isFront
                ? '0 0 28px var(--color-horse-aura), 0 0 8px var(--color-horse-aura)'
                : undefined,
              transform: `translate(-50%, -50%) translateZ(${(layer - layerCount / 2) * 1.6}px)`,
            }}
          >
            {glyph}
          </span>
        )
      })}
    </span>
  )
}
