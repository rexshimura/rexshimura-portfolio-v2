import { useEffect, useRef, useState } from 'react'

interface HoverScrollTextProps {
  text: string
  active: boolean
  as?: 'h3' | 'p'
  className?: string
  containerClassName?: string
}

/**
 * Truncates overflowing single-line text and smoothly scrolls it horizontally
 * when `active` (typically card hover) is true.
 */
export function HoverScrollText({
  text,
  active,
  as = 'p',
  className = '',
  containerClassName = '',
}: HoverScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [overflowPx, setOverflowPx] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    const span = textRef.current
    if (!container || !span) return

    function measure() {
      if (!container || !span) return
      const diff = Math.max(0, span.scrollWidth - container.clientWidth)
      setOverflowPx(diff)
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [text])

  const shouldScroll = active && overflowPx > 0
  const durationMs = Math.max(1400, overflowPx * 18)
  const Tag = as

  return (
    <div ref={containerRef} className={`overflow-hidden ${containerClassName}`}>
      <Tag title={text} className={className}>
        <span
          ref={textRef}
          style={{
            transform: shouldScroll
              ? `translateX(-${overflowPx}px)`
              : 'translateX(0px)',
            transitionDuration: shouldScroll ? `${durationMs}ms` : '350ms',
          }}
          className={`inline-block whitespace-nowrap transition-transform ease-linear motion-reduce:transition-none ${
            !shouldScroll && overflowPx > 0 ? 'max-w-full truncate align-bottom' : ''
          }`}
        >
          {text}
        </span>
      </Tag>
    </div>
  )
}
