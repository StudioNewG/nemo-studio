import type { CSSProperties } from 'react'

const palettes = {
  restaurant: { page: '#2f3e2c', ink: '#f6f1e7', action: '#e9b44c', photo: '#55694f' },
  garage: { page: '#1e293b', ink: '#f8fafc', action: '#f97316', photo: '#334155' },
  boutique: { page: '#f6e3da', ink: '#5b2e22', action: '#b4532a', photo: '#e9c4b4' },
}

const shapes = [
  'inset-[0_0_89.52%_0] bg-[#f1f2f4]',
  'inset-[3.81%_94.29%_93.33%_3.57%] rounded-[3px] bg-[#d5d7dd]',
  'inset-[3.81%_90.71%_93.33%_7.14%] rounded-[3px] bg-[#d5d7dd]',
  'inset-[3.81%_87.14%_93.33%_10.71%] rounded-[3px] bg-[#d5d7dd]',
  'inset-[17.14%_81.43%_80%_5.71%] rounded-[3px] bg-(--demo-ink)',
  'inset-[17.62%_21.43%_80.48%_73.57%] rounded-xs bg-(--demo-ink)/60',
  'inset-[17.62%_14.29%_80.48%_80.71%] rounded-xs bg-(--demo-ink)/60',
  'inset-[17.62%_7.14%_80.48%_87.86%] rounded-xs bg-(--demo-ink)/60',
  'inset-[33.33%_51.43%_60.95%_5.71%] rounded-[3px] bg-(--demo-ink)',
  'inset-[41.9%_62.14%_52.38%_5.71%] rounded-[3px] bg-(--demo-ink)',
  'inset-[52.38%_55%_45.24%_5.71%] rounded-xs bg-(--demo-ink)/60',
  'inset-[57.14%_65.71%_40.48%_5.71%] rounded-xs bg-(--demo-ink)/60',
  'inset-[65.71%_72.86%_25.71%_5.71%] rounded-full bg-(--demo-action)',
  'inset-[29.52%_5.71%_20.95%_57.14%] rounded-[10px] bg-(--demo-photo)',
  'inset-[87.62%_67.14%_-6.67%_5.71%] rounded-md bg-(--demo-ink)/14',
  'inset-[87.62%_36.43%_-6.67%_36.43%] rounded-md bg-(--demo-ink)/14',
  'inset-[87.62%_5.71%_-6.67%_67.14%] rounded-md bg-(--demo-ink)/14',
]

// Visuel provisoire de la maquette, à remplacer par une capture du site de démonstration.
export default function DemoPreview({ kind }: { kind: keyof typeof palettes }) {
  const palette = palettes[kind]

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[278/210] w-full overflow-hidden bg-(--demo-page)"
      style={
        {
          '--demo-page': palette.page,
          '--demo-ink': palette.ink,
          '--demo-action': palette.action,
          '--demo-photo': palette.photo,
        } as CSSProperties
      }
    >
      {shapes.map((shape) => (
        <div key={shape} className={`absolute ${shape}`} />
      ))}
    </div>
  )
}
