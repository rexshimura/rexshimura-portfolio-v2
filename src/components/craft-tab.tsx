import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GitHubStats } from '@/components/github-stats'
import { RollingNumber } from '@/components/rolling-number'
import { CERTIFICATIONS } from '@/data/portfolio'

export function CraftTab() {
  const [latency, setLatency] = useState(118)
  const [isLoading, setIsLoading] = useState(false)
  const [pulsing, setPulsing] = useState(false)
  const [expandedCert, setExpandedCert] = useState<string | null>(null)

  function handleSimulateMetric() {
    setPulsing(true)
    setLatency((prev) => (prev === 118 ? 84 : prev === 84 ? 142 : 118))
    window.setTimeout(() => setPulsing(false), 220)
  }

  return (
    <div className="space-y-6">
      {/* Interactive Micro-Demos */}
      <div className="grid gap-3 sm:grid-cols-2">
        <section className="animate-mask-reveal rounded-2xl border bg-card p-2">
          <div className="flex h-full flex-col justify-between rounded-lg bg-background p-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                01 · Rolling Numbers &amp; Tabular Alignment
              </p>
              <div className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                <RollingNumber value={latency} suffix="ms" />
              </div>
              <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
                Digits roll vertically inside fixed-width tabular slots so surrounding text never shifts.
              </p>
            </div>

            <div className="mt-5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSimulateMetric}
                className={`min-h-11 px-4 ${pulsing ? 'animate-pulse-confirm' : ''}`}
              >
                Cycle Latency
              </Button>
            </div>
          </div>
        </section>

        <section
          style={{ animationDelay: '45ms' }}
          className="animate-mask-reveal rounded-2xl border bg-card p-2"
        >
          <div className="flex h-full flex-col justify-between rounded-lg bg-background p-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                02 · Geometry-Matched Skeleton
              </p>

              <div className="mt-4 min-h-[84px]">
                {isLoading ? (
                  <div className="space-y-2.5" aria-busy="true" aria-label="Loading preview">
                    <div className="h-5 w-40 animate-pulse rounded-md bg-muted" />
                    <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
                    <div className="h-4 w-3/4 animate-pulse rounded-md bg-muted" />
                  </div>
                ) : (
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      Zero Layout Shift
                    </h3>
                    <p className="mt-1.5 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
                      Placeholders mirror the exact height and width of the incoming text block.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsLoading((prev) => !prev)}
                className="min-h-11 px-4"
              >
                {isLoading ? 'Show Content' : 'Preview Skeleton'}
              </Button>
            </div>
          </div>
        </section>
      </div>

      {/* Live GitHub Statistics */}
      <GitHubStats />

      {/* Certifications (Expand in Place) */}
      <div className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Certifications
        </h2>

        {CERTIFICATIONS.map((cert) => {
          const isExpanded = expandedCert === cert.id

          return (
            <article
              key={cert.id}
              style={{ animationDelay: '80ms' }}
              className="animate-mask-reveal rounded-2xl border bg-card p-2"
            >
              <button
                type="button"
                onClick={() => setExpandedCert(isExpanded ? null : cert.id)}
                aria-expanded={isExpanded}
                className="flex min-h-11 w-full items-center justify-between gap-4 rounded-lg p-3 text-left transition-colors hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <img
                    src={cert.image}
                    alt={`${cert.issuer} — ${cert.title}`}
                    width={64}
                    height={48}
                    loading="lazy"
                    className="h-12 w-16 shrink-0 rounded-md border object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      {cert.issuer} · <span className="tabular-nums">{cert.year}</span>
                    </p>
                    <h3 className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <ChevronDown
                  className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mt-1 space-y-3 rounded-lg border bg-background p-4">
                    <img
                      src={cert.image}
                      alt={`${cert.issuer} ${cert.title} Certificate`}
                      loading="lazy"
                      className="w-full rounded-md border object-contain"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="max-w-[55ch] text-xs leading-relaxed text-muted-foreground">
                        {cert.summary} ({cert.issued})
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {cert.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
