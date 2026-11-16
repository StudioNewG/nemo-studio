import { home } from '@/data/home'

type SequenceLoaderProps = { percent: number }

export default function SequenceLoader({ percent }: SequenceLoaderProps) {
  return (
    <div
      role="progressbar"
      aria-label={home.sequence.loadingLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="absolute left-5 top-5 z-10 grid size-14 place-items-center md:left-8"
    >
      <div className="loader-ring absolute inset-0 motion-reduce:animate-none" />
      <span className="font-mono text-[11px] font-medium tabular-nums text-accent">
        {percent}%
      </span>
    </div>
  )
}
