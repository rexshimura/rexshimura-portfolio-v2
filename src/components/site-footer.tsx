import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'

function getLocalTimeString() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date())
}

interface SiteFooterProps {
  onOpenInquiry: () => void
}

export function SiteFooter({ onOpenInquiry }: SiteFooterProps) {
  const [localTime, setLocalTime] = useState(getLocalTimeString)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(getLocalTimeString())
    }, 1000)
    return () => window.clearInterval(interval)
  }, [])

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="mt-20 border-t pt-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Get in Touch
          </p>
          <p className="max-w-[42ch] text-base font-medium tracking-tight text-foreground">
            &ldquo;Make it exist first, then improve it later.&rdquo;
          </p>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            <span>{PROFILE.email}</span>
            <ArrowUpRight className="size-3.5" />
          </button>
        </div>

        <div className="space-y-1 sm:text-right">
          <p className="text-xs text-muted-foreground">Cebu, PH · UTC+8</p>
          <p className="text-sm font-medium tabular-nums text-foreground">
            {localTime}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <img
            src={PROFILE.brandIcon}
            alt={PROFILE.brand}
            width={16}
            height={16}
            loading="lazy"
            className="size-4 rounded-sm object-contain"
          />
          <span className="tabular-nums">
            {PROFILE.name} · 2026
          </span>
        </div>

        <nav aria-label="Footer links" className="flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="size-3" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-foreground"
          >
            Resume
            <ArrowUpRight className="size-3" />
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-foreground"
          >
            Top
            <ArrowUp className="size-3" />
          </button>
        </nav>
      </div>
    </footer>
  )
}
