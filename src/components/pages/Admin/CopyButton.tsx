import { CheckIcon, CopyIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { prospectsScreen } from '@/data/admin'

const iconSwap =
  'absolute size-4 transition-[opacity,scale,filter] duration-200 ease-out-quint motion-reduce:transition-none'

export default function CopyButton({
  value,
  label,
  tooltip,
  copiedMessage,
}: {
  value: string
  label: string
  tooltip: string
  copiedMessage: string
}) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setIsCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [isCopied])

  return (
    <span
      className={`relative flex shrink-0 transition-opacity duration-150 ease-out-quint focus-within:opacity-100 group-hover/copy:opacity-100 motion-reduce:transition-none ${isCopied ? 'opacity-100' : 'opacity-0'}`}
    >
      <button
        type="button"
        aria-label={label}
        title={isCopied ? undefined : tooltip}
        onClick={(event) => {
          event.stopPropagation()
          void navigator.clipboard.writeText(value).then(() => setIsCopied(true))
        }}
        className="relative flex size-6 cursor-pointer items-center justify-center rounded text-horse-grey transition-transform duration-150 ease-out-quint hover:bg-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-accent active:scale-[0.97]"
      >
        <CopyIcon
          aria-hidden
          strokeWidth={1.5}
          className={`${iconSwap} ${isCopied ? 'scale-50 opacity-0 blur-[2px]' : 'scale-100 opacity-100 blur-0'}`}
        />
        <CheckIcon
          aria-hidden
          strokeWidth={1.5}
          className={`${iconSwap} text-accent ${isCopied ? 'scale-100 opacity-100 blur-0' : 'scale-50 opacity-0 blur-[2px]'}`}
        />
        <span className="sr-only" aria-live="polite">
          {isCopied ? copiedMessage : ''}
        </span>
      </button>
      <span
        aria-hidden
        className={`pointer-events-none absolute top-full left-1/2 z-10 mt-1 -translate-x-1/2 origin-top rounded bg-horse-black px-2 py-1 text-xs whitespace-nowrap text-horse-white transition-[opacity,scale] duration-150 ease-out-quint motion-reduce:transition-none ${isCopied ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
      >
        {prospectsScreen.copiedTooltip}
      </span>
    </span>
  )
}
