import { CircleCheckIcon, SearchIcon } from 'lucide-react'
import { motion } from 'motion/react'

import Tilt from '@/components/ui/Tilt'
import { websites } from '@/data/websites'
import { revealTransition } from '@/lib/motion'

const browserShapes = [
  'top-[-1px] left-[-1px] h-9 w-[430px] bg-muted',
  'top-[13px] left-[13px] size-2 rounded-full bg-[#d5d7dd]',
  'top-[13px] left-[27px] size-2 rounded-full bg-[#d5d7dd]',
  'top-[13px] left-[41px] size-2 rounded-full bg-[#d5d7dd]',
  'top-[9px] left-[119px] h-4 w-[190px] rounded-lg bg-surface',
  'top-[35px] left-[-1px] h-[274px] w-[430px] bg-[#0b0d17]',
  'top-[57px] left-[23px] h-2 w-14 rounded-sm bg-white',
  'top-[59px] left-[329px] h-[5px] w-5 rounded-xs bg-white/60',
  'top-[59px] left-[355px] h-[5px] w-5 rounded-xs bg-white/60',
  'top-[59px] left-[381px] h-[5px] w-5 rounded-xs bg-white/60',
  'top-[103px] left-[23px] h-[18px] w-[190px] rounded-sm bg-white',
  'top-[129px] left-[23px] h-[18px] w-[140px] rounded-sm bg-white',
  'top-[163px] left-[23px] h-[7px] w-[170px] rounded-[3px] bg-white/60',
  'top-[177px] left-[23px] h-[7px] w-[120px] rounded-[3px] bg-white/60',
  'top-[203px] left-[23px] h-7 w-[92px] rounded-full bg-accent',
  'top-[91px] left-[249px] size-[156px] rounded-[14px] bg-[#1b2140]',
  'top-[269px] left-[23px] h-[60px] w-[114px] rounded-lg bg-white/14',
  'top-[269px] left-[157px] h-[60px] w-[114px] rounded-lg bg-white/14',
  'top-[269px] left-[291px] h-[60px] w-[114px] rounded-lg bg-white/14',
]

const phoneShapes = [
  'top-1.5 left-1.5 h-[288px] w-[138px] rounded-[20px] bg-[#0b0d17]',
  'top-7 left-[18px] h-1.5 w-10 rounded-[3px] bg-white',
  'top-14 left-[18px] h-3 w-[100px] rounded-[3px] bg-white',
  'top-[74px] left-[18px] h-3 w-[76px] rounded-[3px] bg-white',
  'top-[98px] left-[18px] h-[5px] w-[90px] rounded-xs bg-white/60',
  'top-[116px] left-[18px] h-[22px] w-16 rounded-full bg-accent',
  'top-[154px] left-[18px] h-[84px] w-[114px] rounded-[10px] bg-[#1b2140]',
  'top-[250px] left-[18px] h-[30px] w-[114px] rounded-lg bg-white/14',
]

const chipClassName =
  'absolute hidden items-center gap-2 rounded-full border bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap shadow-card xl:flex'

const float = (distance: number, duration: number) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
})

export default function HeroVisual() {
  return (
    <motion.div
      aria-hidden="true"
      className="relative h-[300px] w-[350px] shrink-0 xl:h-[480px] xl:w-[560px]"
      initial={{ opacity: 0, rotateY: -24, rotateX: 10 }}
      animate={{ opacity: 1, rotateY: 0, rotateX: 0 }}
      transition={{ ...revealTransition, duration: 1.1, delay: 0.15 }}
      style={{ transformPerspective: 1400 }}
    >
      <Tilt maxTilt={10} className="h-full w-full">
        <div className="absolute top-0 left-0 h-[480px] w-[560px] origin-top-left scale-[0.625] [transform-style:preserve-3d] xl:scale-100">
          <div
            className="absolute top-[10px] left-[90px] h-[420px] w-[470px] rounded-xl border border-dashed border-accent"
            style={{ transform: 'translateZ(-60px)' }}
          />
          <div
            className="absolute top-[30px] left-[70px] h-[420px] w-[470px] rounded-xl bg-accent-soft"
            style={{ transform: 'translateZ(-30px)' }}
          />
          <motion.div
            className="absolute top-[84px] left-0 h-[310px] w-[430px] overflow-hidden rounded-lg border bg-surface shadow-card"
            style={{ z: 20 }}
            {...float(6, 6)}
          >
            {browserShapes.map((shape) => (
              <div key={shape} className={`absolute ${shape}`} />
            ))}
          </motion.div>
          <motion.div
            className="absolute top-[150px] left-[396px] h-[300px] w-[150px] overflow-hidden rounded-[26px] bg-inverse shadow-card"
            style={{ z: 60 }}
            {...float(10, 5)}
          >
            {phoneShapes.map((shape) => (
              <div key={shape} className={`absolute ${shape}`} />
            ))}
          </motion.div>
          <motion.div
            className={`${chipClassName} top-[44px] left-[230px]`}
            style={{ z: 90 }}
            {...float(8, 4)}
          >
            <SearchIcon className="size-4 text-accent" />
            {websites.visualChips.google}
          </motion.div>
          <motion.div
            className={`${chipClassName} top-[416px] left-[28px]`}
            style={{ z: 80 }}
            {...float(7, 4.6)}
          >
            <CircleCheckIcon className="size-4 text-success" />
            {websites.visualChips.together}
          </motion.div>
        </div>
      </Tilt>
    </motion.div>
  )
}
