import { AnimatePresence, motion } from 'motion/react'

import SceneFrame from '@/components/ui/SceneFrame'
import useScenePlayer from '@/components/ui/useScenePlayer'
import { scenes } from '@/data/scenes'
import { revealTransition, springTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'

const dots = [0, 1, 2, 3, 4, 5, 6, 7]

export default function NoWebsiteScene() {
  const scene = scenes.noWebsite
  const { stageRef, phase, replay } = useScenePlayer(scene.thresholds)
  const isFound = phase >= 3
  const shop = isFound ? scene.shopAfter : scene.shopBefore
  const flow = phase < 2 ? 'idle' : isFound ? 'enter' : 'pass'

  return (
    <SceneFrame
      stageRef={stageRef}
      captions={scene.captions}
      phase={phase}
      summary={scene.summary}
      onReplay={replay}
      replayLabel={scenes.replayLabel}
    >
      <div
        aria-hidden="true"
        className="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-10"
      >
        <motion.div
          className="h-[440px] w-[280px] shrink-0 rounded-[36px] bg-[#1b1f31] p-2.5 shadow-card"
          initial={false}
          animate={{ rotateY: isFound ? 0 : -8, rotateX: isFound ? 0 : 4 }}
          transition={springTransition}
          style={{ transformPerspective: 1000 }}
        >
          <div className="relative flex h-full flex-col gap-3 rounded-[28px] bg-surface px-4 py-5">
            <div className="overflow-hidden rounded-full border px-3.5 py-2.5 text-sm whitespace-nowrap text-secondary">
              <motion.span
                key={flow}
                className="inline-block"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.2, ease: 'linear' }}
              >
                {scene.query}
              </motion.span>
            </div>
            <motion.div
              className="flex flex-col gap-2.5"
              initial={false}
              animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 12 }}
              transition={revealTransition}
            >
              {scene.competitors.map((name) => (
                <div key={name} className="flex flex-col gap-1 rounded-lg border p-3">
                  <span className="text-sm font-semibold">{name}</span>
                  <span className="text-xs text-success">{scene.competitorStatus}</span>
                  <span className="text-[11px] text-accent">{scene.competitorLinks}</span>
                </div>
              ))}
              <motion.div
                className={cn(
                  'flex flex-col gap-1 rounded-lg border p-3 transition-colors duration-700',
                  isFound ? 'border-accent bg-accent-soft' : 'bg-muted',
                )}
                initial={false}
                animate={{
                  scale: isFound ? 1.04 : 1,
                  opacity: phase === 1 || phase === 2 ? 0.55 : 1,
                }}
                transition={springTransition}
              >
                <span className="text-sm font-semibold">{scene.shopName}</span>
                <span className={cn('text-xs', isFound ? 'text-success' : 'text-disabled')}>
                  {shop.status}
                </span>
                <span className={cn('text-[11px]', isFound ? 'text-accent' : 'text-disabled')}>
                  {shop.links}
                </span>
              </motion.div>
            </motion.div>
            <AnimatePresence>
              {phase >= 4 && (
                <motion.div
                  className="absolute inset-x-3 bottom-4 flex items-center gap-2.5 rounded-lg bg-inverse px-3.5 py-3 text-[13px] text-on-inverse"
                  initial={{ opacity: 0, y: 24, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={springTransition}
                >
                  <motion.span
                    className="size-2.5 rounded-full bg-[#22c55e]"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  {scene.incomingCall}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="relative h-[300px] w-full overflow-hidden rounded-xl bg-[#e9ebf1] [perspective:1100px] md:h-[440px]">
          <div
            className="absolute inset-[-12%] [transform-style:preserve-3d]"
            style={{ transform: 'rotateX(48deg) rotateZ(-10deg)' }}
          >
            <div className="absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 bg-surface" />
            <div className="absolute inset-y-0 left-[30%] w-11 bg-surface" />
            <div className="absolute inset-y-0 left-[82%] w-11 bg-surface" />
            <motion.div
              className={cn(
                'absolute top-[calc(50%-110px)] left-[36%] flex h-20 w-28 items-center justify-center rounded-lg p-2 text-center text-[13px] font-semibold transition-colors duration-700',
                isFound ? 'bg-accent text-on-accent' : 'bg-disabled text-secondary',
              )}
              initial={false}
              animate={{
                z: isFound ? 40 : 0,
                boxShadow: isFound
                  ? '0 30px 40px -12px rgb(30 50 140 / 0.45)'
                  : '0 0 0 0 rgb(30 50 140 / 0)',
              }}
              transition={springTransition}
            >
              {scene.shopName}
            </motion.div>
            <div
              className="absolute top-[calc(50%+34px)] right-[20%] flex h-20 w-28 items-center justify-center rounded-lg border bg-surface p-2 text-center text-[13px] font-semibold text-secondary shadow-card"
              style={{ transform: 'translateZ(20px)' }}
            >
              {scene.competitorOnMap}
            </div>
            <div key={flow} className="absolute inset-x-[4%] top-[calc(50%-12px)] h-6">
              {flow !== 'idle' &&
                dots.map((dot) => {
                  const top = (dot * 7) % 16
                  return (
                    <motion.span
                      key={dot}
                      className={cn(
                        'absolute size-2.5 rounded-full',
                        flow === 'pass' ? 'bg-[#a1a3ab]' : 'bg-accent',
                      )}
                      style={{ top }}
                      initial={{ left: '0%', opacity: 0 }}
                      animate={
                        flow === 'pass'
                          ? { left: ['0%', '100%'], opacity: [0, 1, 1, 0] }
                          : {
                              left: ['0%', '34%', '38%'],
                              top: [top, top, -70],
                              opacity: [0, 1, 1, 0],
                            }
                      }
                      transition={{
                        duration: flow === 'pass' ? 3 : 2.2,
                        delay: dot * 0.36,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  )
                })}
            </div>
          </div>
          <span className="absolute top-3 right-4 font-mono text-[11px] text-secondary">
            {scenes.illustrationLabel}
          </span>
        </div>
      </div>
    </SceneFrame>
  )
}
