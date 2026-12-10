import { CheckIcon, CopyIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { prospectsScreen } from '@/data/admin'

export default function CopyEmailButton({ email }: { email: string }) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setIsCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [isCopied])

  return (
    <button
      type="button"
      aria-label={prospectsScreen.copyEmail(email)}
      title={isCopied ? prospectsScreen.emailCopied : prospectsScreen.copyEmailTooltip}
      onClick={(event) => {
        event.stopPropagation()
        void navigator.clipboard.writeText(email).then(() => setIsCopied(true))
      }}
      className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-horse-grey hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-accent active:scale-[0.97]"
    >
      {isCopied ? (
        <CheckIcon className="size-4 text-accent" strokeWidth={1.5} />
      ) : (
        <CopyIcon className="size-4" strokeWidth={1.5} />
      )}
      <span className="sr-only" aria-live="polite">
        {isCopied ? prospectsScreen.emailCopied : ''}
      </span>
    </button>
  )
}
