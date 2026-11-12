import { RotateCcwIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode, Ref } from 'react'

import Reveal from '@/components/ui/Reveal'
import Tilt from '@/components/ui/Tilt'
import { revealTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'

export default function SceneFrame({
  stageRef,
  captions,
  phase,
  summary,
  onReplay,
  replayLabel,
  className,
  children,
}: {
  stageRef: Ref<HTMLDivElement>
  captions: readonly string[]
  phase: number
  summary: string
  onReplay: () => void
  replayLabel: string
  className?: string
  children: ReactNode
}) {
  return (
    <Reveal>
      <figure className="flex flex-col gap-4">
        <Tilt maxTilt={3} className="rounded-xl">
          <div
            ref={stageRef}
            className={cn('relative overflow-hidden rounded-xl bg-muted p-4 sm:p-8', className)}
          >
            {children}
          </div>
        </Tilt>
        <figcaption className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="sr-only">{summary}</p>
          <div aria-hidden="true" className="min-h-16 sm:max-w-[640px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={phase}
                className="font-heading text-h3 font-medium"
                initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ ...revealTransition, duration: 0.45 }}
              >
                {captions[phase]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-4">
            <div aria-hidden="true" className="flex gap-1.5">
              {captions.map((caption, index) => (
                <span key={caption} className="h-1 w-7 overflow-hidden rounded-full bg-disabled">
                  <motion.span
                    className="block h-full origin-left rounded-full bg-accent"
                    initial={false}
                    animate={{ scaleX: index <= phase ? 1 : 0 }}
                    transition={revealTransition}
                  />
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold hover:border-strong"
            >
              <RotateCcwIcon aria-hidden="true" className="size-4" />
              {replayLabel}
            </button>
          </div>
        </figcaption>
      </figure>
    </Reveal>
  )
}
