import { CheckIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import SceneFrame from '@/components/ui/SceneFrame'
import useScenePlayer from '@/components/ui/useScenePlayer'
import { scenes } from '@/data/scenes'
import { revealTransition, softSpringTransition, springTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'

const ownSlotByPhase = [5, 5, 5, 3, 0]
const gaugeByPhase = [0, 0.06, 0.3, 0.62, 0.94]
const checkedByPhase = [0, 0, 2, 4, 5]
const ownRow = 'own'

export default function SearchClimbScene() {
  const scene = scenes.searchClimb
  const { stageRef, phase, replay } = useScenePlayer(scene.thresholds)
  const isOnFirstPage = phase >= 3
  const rows: string[] = [...scene.competitors]
  rows.splice(ownSlotByPhase[phase] ?? 0, 0, ownRow)

  return (
    <SceneFrame
      stageRef={stageRef}
      captions={scene.captions}
      phase={phase}
      summary={scene.summary}
      onReplay={replay}
      replayLabel={scenes.replayLabel}
      className="border bg-surface"
    >
      <div aria-hidden="true" className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1 truncate rounded-full border px-4 py-2.5 text-sm text-secondary">
              {scene.query}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={scene.pages[phase]}
                className={cn(
                  'shrink-0 rounded-full px-3 py-1.5 font-mono text-xs',
                  isOnFirstPage ? 'bg-accent text-on-accent' : 'bg-muted text-secondary',
                )}
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ transformPerspective: 400 }}
              >
                {scene.pages[phase]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex flex-col gap-2 [perspective:1200px]">
            {rows.map((row) =>
              row === ownRow ? (
                <motion.div
                  key={row}
                  layout
                  className={cn(
                    'relative z-10 flex h-16 items-center justify-between gap-3 rounded-lg border px-4 transition-colors duration-700',
                    isOnFirstPage
                      ? 'border-accent bg-accent text-on-accent'
                      : 'bg-surface text-secondary',
                  )}
                  initial={false}
                  animate={{
                    opacity: phase === 0 ? 0 : 1,
                    z: isOnFirstPage ? 40 : 0,
                    rotateX: phase === 3 ? 8 : 0,
                    boxShadow: isOnFirstPage
                      ? '0 24px 40px -16px rgb(30 50 140 / 0.5)'
                      : '0 0 0 0 rgb(30 50 140 / 0)',
                  }}
                  transition={softSpringTransition}
                >
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-[15px] font-semibold">{scene.ownSite}</span>
                    <span className="truncate text-xs opacity-80">
                      {phase >= 4 ? scene.ownTopDetails : scene.ownUrl}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs">{scene.ranks[phase]}</span>
                </motion.div>
              ) : (
                <motion.div
                  key={row}
                  layout
                  className="flex h-16 flex-col justify-center gap-1.5 rounded-lg border bg-surface px-4"
                  initial={false}
                  animate={{ opacity: phase === 1 ? 0.4 : 1 }}
                  transition={softSpringTransition}
                >
                  <span className="text-sm font-semibold text-secondary">{row}</span>
                  <span className="h-1.5 w-3/5 rounded-full bg-muted" />
                </motion.div>
              ),
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3.5 lg:w-[300px]">
          <span className="font-mono text-eyebrow text-secondary uppercase">
            {scene.checklistTitle}
          </span>
          {scene.checklist.map((item, index) => {
            const isDone = index < (checkedByPhase[phase] ?? 0)
            return (
              <div
                key={item}
                className={cn(
                  'flex items-center gap-3 font-medium transition-colors duration-500',
                  isDone ? 'text-primary' : 'text-disabled',
                )}
              >
                <span
                  className={cn(
                    'flex size-6 items-center justify-center rounded-full transition-colors duration-500',
                    isDone ? 'bg-accent text-on-accent' : 'bg-disabled',
                  )}
                >
                  <AnimatePresence>
                    {isDone && (
                      <motion.span
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        transition={{ ...springTransition, delay: (index % 2) * 0.25 }}
                      >
                        <CheckIcon className="size-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                {item}
              </div>
            )
          })}
          <div className="mt-2 flex flex-col gap-2">
            <span className="text-sm text-secondary">{scene.visibilityLabel}</span>
            <div className="h-3 overflow-hidden rounded-full bg-disabled">
              <motion.div
                className="h-full origin-left rounded-full bg-accent"
                initial={false}
                animate={{ scaleX: gaugeByPhase[phase] ?? 0 }}
                transition={revealTransition}
              />
            </div>
          </div>
          <div className="flex min-h-9 flex-wrap gap-2">
            <AnimatePresence>
              {phase >= 4 &&
                scene.notifications.map((notification, index) => (
                  <motion.span
                    key={notification}
                    className="rounded-full bg-inverse px-3.5 py-2 text-[13px] text-on-inverse"
                    initial={{ opacity: 0, y: 16, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ ...springTransition, delay: index * 0.3 }}
                  >
                    {notification}
                  </motion.span>
                ))}
            </AnimatePresence>
          </div>
          <span className="text-xs text-secondary">{scene.disclaimer}</span>
        </div>
      </div>
    </SceneFrame>
  )
}
