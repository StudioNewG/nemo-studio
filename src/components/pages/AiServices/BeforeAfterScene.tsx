import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import SceneFrame from '@/components/ui/SceneFrame'
import useScenePlayer from '@/components/ui/useScenePlayer'
import { scenes } from '@/data/scenes'
import { springTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'

export default function BeforeAfterScene() {
  const scene = scenes.beforeAfter
  const { stageRef, phase, replay } = useScenePlayer(scene.thresholds)
  const [serviceIndex, setServiceIndex] = useState(0)
  const [manualState, setManualState] = useState<boolean | null>(null)
  const service = scene.services[serviceIndex] ?? scene.services[0]
  const isWithNemo = manualState ?? phase >= 1
  const captions = [scene.withoutLabel, scene.withLabel]

  const pickService = (index: number) => {
    setServiceIndex(index)
    setManualState(null)
    replay()
  }

  return (
    <SceneFrame
      stageRef={stageRef}
      captions={[scene.withoutCaption, service.result]}
      phase={isWithNemo ? 1 : 0}
      summary={scene.services.map((item) => `${item.name}. ${item.without} ${item.with}`).join(' ')}
      onReplay={() => {
        setManualState(null)
        replay()
      }}
      replayLabel={scenes.replayLabel}
      className="border bg-surface"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <div
          role="group"
          aria-label={scene.servicesLabel}
          className="flex flex-wrap gap-2 lg:w-[260px] lg:flex-col lg:flex-nowrap"
        >
          {scene.services.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === serviceIndex}
              onClick={() => pickService(index)}
              className={cn(
                'min-h-11 cursor-pointer rounded-lg border px-3.5 text-left text-sm font-medium transition-colors',
                index === serviceIndex
                  ? 'border-transparent bg-inverse text-on-inverse'
                  : 'bg-surface hover:border-strong',
              )}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex items-center gap-3.5 font-semibold">
            <span className={isWithNemo ? 'text-disabled' : 'text-primary'}>
              {scene.withoutLabel}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isWithNemo}
              aria-label={scene.toggleLabel}
              onClick={() => setManualState(!isWithNemo)}
              className={cn(
                'flex h-9 w-16 cursor-pointer items-center rounded-full p-1 transition-colors duration-300',
                isWithNemo ? 'justify-end bg-accent' : 'justify-start bg-[#a1a3ab]',
              )}
            >
              <motion.span
                layout
                transition={springTransition}
                className="size-7 rounded-full bg-surface"
              />
            </button>
            <span className={isWithNemo ? 'text-accent' : 'text-disabled'}>{scene.withLabel}</span>
          </div>
          <div aria-live="polite" className="grid [perspective:1400px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${serviceIndex}-${isWithNemo}`}
                className={cn(
                  'flex min-h-[260px] flex-col justify-center gap-4 rounded-xl border p-6 sm:p-9',
                  isWithNemo ? 'border-accent bg-surface shadow-card' : 'bg-muted',
                )}
                initial={{ rotateY: isWithNemo ? -80 : 80, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: isWithNemo ? 80 : -80, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <span
                  className={cn(
                    'font-mono text-eyebrow uppercase',
                    isWithNemo ? 'text-accent' : 'text-secondary',
                  )}
                >
                  {captions[isWithNemo ? 1 : 0]}
                </span>
                <p
                  className={cn(
                    'font-heading text-h3 font-medium',
                    isWithNemo ? 'text-primary' : 'text-secondary',
                  )}
                >
                  {isWithNemo ? service.with : service.without}
                </p>
                <span className="text-sm text-secondary">{scene.validation}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SceneFrame>
  )
}
