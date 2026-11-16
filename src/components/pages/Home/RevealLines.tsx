import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

export default function RevealLines({
  lines,
  isShown: isForcedShown,
}: {
  lines: readonly string[]
  isShown?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [isSeen, setIsSeen] = useState(false)
  const isShown = isForcedShown ?? isSeen

  useEffect(() => {
    const element = ref.current
    if (!element || isForcedShown !== undefined) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setIsSeen(true)
        observer.disconnect()
      },
      { threshold: 0.3 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [isForcedShown])

  return (
    <span ref={ref} className="block">
      {lines.map((line, index) => (
        <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
          <span
            className={cn(
              'inline-block transition-transform duration-1000 ease-studio motion-reduce:translate-y-0 motion-reduce:transition-none',
              isShown ? 'translate-y-0' : 'translate-y-[110%]',
            )}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            {line}
          </span>{' '}
        </span>
      ))}
    </span>
  )
}
