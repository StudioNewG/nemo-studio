import { CheckIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import SceneFrame from '@/components/ui/SceneFrame'
import useScenePlayer from '@/components/ui/useScenePlayer'
import { scenes } from '@/data/scenes'
import { revealTransition, softSpringTransition, springTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'

const taskHeight = { md: 56, lg: 72 }
const automatedHeight = 24
const freedHeight = 96

export default function TimeBackScene() {
  const scene = scenes.timeBack
  const { stageRef, phase, replay } = useScenePlayer(scene.thresholds)
  const isAutomated = phase >= 2
  const isFreed = phase >= 3
  const hours = isAutomated ? scene.hoursAfter : phase >= 1 ? scene.hoursBefore : '0 h'

  return (
    <SceneFrame
      stageRef={stageRef}
      captions={scene.captions}
      phase={phase}
      summary={scene.summary}
      onReplay={replay}
      replayLabel={scenes.replayLabel}
    >
      <div aria-hidden="true" className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <div className="grid min-w-0 flex-1 grid-cols-7 gap-1.5 sm:gap-2.5">
          {scene.days.map((day, dayIndex) => (
            <div key={day} className="flex flex-col gap-2">
              <span className="text-center font-mono text-[11px] text-secondary">{day}</span>
              <div className="flex h-[320px] flex-col gap-1.5 rounded-lg border bg-surface p-1 sm:h-[380px] sm:p-2">
                {scene.tasks
                  .map((task, taskIndex) => ({ ...task, taskIndex }))
                  .filter((task) => task.day === dayIndex)
                  .map((task) => (
                    <motion.div
                      key={task.taskIndex}
                      className={cn(
                        'overflow-hidden rounded-md p-1.5 text-[11px] leading-tight font-medium transition-colors duration-700 sm:p-2',
                        isAutomated
                          ? 'bg-accent-soft text-accent-strong'
                          : 'bg-[#e2e4ea] text-secondary',
                      )}
                      initial={false}
                      animate={{
                        height: isAutomated ? automatedHeight : taskHeight[task.size],
                        opacity: phase >= 1 ? 1 : 0,
                        rotateX: phase >= 1 ? 0 : -70,
                      }}
                      transition={{
                        ...softSpringTransition,
                        delay: phase === 1 ? task.taskIndex * 0.12 : (task.taskIndex % 7) * 0.05,
                      }}
                      style={{ transformPerspective: 600, transformOrigin: '50% 0%' }}
                    >
                      <span className="hidden sm:inline">
                        {isAutomated ? scene.automatedLabel : task.label}
                      </span>
                    </motion.div>
                  ))}
                {scene.freedTime
                  .filter((freed) => freed.day === dayIndex)
                  .map((freed) => (
                    <motion.div
                      key={freed.label}
                      className="overflow-hidden rounded-md bg-[#fff1e6] p-1.5 text-[11px] leading-tight font-medium text-[#9a3412] sm:p-2"
                      initial={false}
                      animate={{
                        height: isFreed ? freedHeight : 0,
                        opacity: isFreed ? 1 : 0,
                        paddingTop: isFreed ? 6 : 0,
                        paddingBottom: isFreed ? 6 : 0,
                      }}
                      transition={{ ...softSpringTransition, delay: dayIndex * 0.08 }}
                    >
                      <span className="hidden sm:inline">{freed.label}</span>
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 lg:w-[260px]">
          <div className="flex flex-col gap-1.5 rounded-xl border bg-surface p-5">
            <span className="text-sm text-secondary">{scene.hoursLabel}</span>
            <span className="relative block h-[1.2em] font-heading text-display-sm font-medium [perspective:500px]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={hours}
                  className={cn(
                    'absolute inset-0 [backface-visibility:hidden]',
                    isAutomated ? 'text-accent' : 'text-secondary',
                  )}
                  initial={{ rotateX: -90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={{ rotateX: 90, opacity: 0 }}
                  transition={revealTransition}
                  style={{ transformOrigin: '50% 50% -20px' }}
                >
                  {hours}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="font-mono text-[11px] text-secondary">{scenes.exampleLabel}</span>
          </div>
          <ul className="flex flex-col gap-2">
            <AnimatePresence>
              {isAutomated &&
                scene.automated.map((item, index) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-2.5 rounded-lg bg-accent-soft px-3 py-2.5 text-[13px] font-medium text-accent-strong"
                    initial={{ opacity: 0, x: 24, rotateY: -30 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ ...springTransition, delay: index * 0.15 }}
                    style={{ transformPerspective: 800 }}
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                      <CheckIcon className="size-3" />
                    </span>
                    {item}
                  </motion.li>
                ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </SceneFrame>
  )
}
