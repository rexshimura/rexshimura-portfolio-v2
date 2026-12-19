import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { LangtonsAnt } from '@/components/langtons-ant'
import { EDUCATION, PROFILE, TECH_STACK } from '@/data/portfolio'

const BEYOND_CODE = [
  {
    index: '01',
    title: 'Music & Guitar',
    detail: 'I love music and unwind by playing acoustic guitar.',
    sprite: '/icon/guitar-sprite.png',
  },
  {
    index: '02',
    title: 'Game Development',
    detail: 'I love making games and systems more than playing.',
    sprite: '/icon/gamedev-sprite.png',
  },
  {
    index: '03',
    title: 'Donghua, Manhua & Manga',
    detail: 'I watch donghua and read manhua and manga series.',
    sprite: '/icon/manhua-sprite.jpg',
  },
] as const

const SPRITE_FRAMES = 4

export function AboutTab() {
  const [showFavAlgo, setShowFavAlgo] = useState(false)
  const [hoveredInterest, setHoveredInterest] = useState<string | null>(null)
  const [spriteFrame, setSpriteFrame] = useState(0)

  useEffect(() => {
    if (!hoveredInterest) return
    const id = window.setInterval(() => {
      setSpriteFrame((prev) => (prev + 1) % SPRITE_FRAMES)
    }, 150)
    return () => window.clearInterval(id)
  }, [hoveredInterest])
  return (
    <div className="space-y-6">
      {/* Intro + Portrait */}
      <section className="animate-mask-reveal rounded-2xl border bg-card p-2">
        <div className="flex flex-col gap-5 rounded-lg bg-background p-4 sm:flex-row sm:items-center sm:p-5">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={96}
            height={96}
            loading="lazy"
            className="size-24 shrink-0 rounded-xl border object-cover"
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h2 className="text-sm font-semibold tracking-tight text-foreground">
                Background
              </h2>
              <span className="text-xs text-muted-foreground">
                Known as &ldquo;Rexshimura&rdquo;
              </span>
            </div>
            <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
              Based in {PROFILE.location} and currently a 4th-year BSIT student. I build
              lean, fast software from UI primitives and backend APIs to AI workflows and
              games—prioritizing optimization and clarity before visual polish.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        style={{ animationDelay: '40ms' }}
        className="animate-mask-reveal rounded-2xl border bg-card p-2"
      >
        <div className="rounded-lg bg-background p-4 sm:p-5">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Education
          </h2>
          <div className="mt-4 divide-y">
            {EDUCATION.map((item) => (
              <div
                key={item.school}
                className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.logo}
                    alt={item.school}
                    width={36}
                    height={36}
                    loading="lazy"
                    className={`size-9 shrink-0 rounded-full object-contain ${
                      item.logo.includes('ans.png') ? 'dark:bg-white dark:p-0.5' : ''
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {item.school}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {item.program}
                    </p>
                  </div>
                </div>

                <span className="w-fit shrink-0 rounded-md bg-secondary px-2.5 py-1 text-[11px] font-medium tabular-nums tracking-wide text-secondary-foreground">
                  {item.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section
        style={{ animationDelay: '80ms' }}
        className="animate-mask-reveal rounded-2xl border bg-card p-2"
      >
        <div className="rounded-lg bg-background p-4 sm:p-5">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Tech Stack
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {TECH_STACK.map((group) => (
              <div key={group.group}>
                <h3 className="text-xs font-medium text-muted-foreground">
                  {group.group}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border bg-card px-2 py-0.5 text-xs font-medium text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond Code */}
      <section
        style={{ animationDelay: '120ms' }}
        className="animate-mask-reveal rounded-2xl border bg-card p-2"
      >
        <div className="rounded-lg bg-background p-4 sm:p-5">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Beyond Code
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {BEYOND_CODE.map((item) => {
              const isHovered = hoveredInterest === item.title
              const frame = isHovered ? spriteFrame : 0

              return (
                <div
                  key={item.title}
                  onMouseEnter={() => {
                    setHoveredInterest(item.title)
                    setSpriteFrame(1)
                  }}
                  onMouseLeave={() => {
                    setHoveredInterest(null)
                    setSpriteFrame(0)
                  }}
                  className="group flex items-center gap-4 rounded-xl border bg-card p-3.5 transition-colors hover:border-foreground/25"
                >
                  <div
                    role="img"
                    aria-label={item.title}
                    style={{
                      backgroundImage: `url(${item.sprite})`,
                      backgroundSize: '400% 100%',
                      backgroundPosition: `${(frame * 100) / (SPRITE_FRAMES - 1)}% 50%`,
                      backgroundRepeat: 'no-repeat',
                    }}
                    className="size-13 shrink-0 invert contrast-125 mix-blend-multiply dark:invert-0 dark:mix-blend-screen"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-medium text-foreground">
                        {item.title}
                      </h3>
                      <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
                        {item.index}
                      </span>
                    </div>
                    <p className="mt-1 max-w-[45ch] text-xs leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Epithets */}
      <section
        style={{ animationDelay: '150ms' }}
        className="animate-mask-reveal rounded-2xl border bg-card p-2"
      >
        <div className="rounded-lg bg-background p-4 sm:p-5">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Epithets
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium tabular-nums text-muted-foreground">
                01
              </p>
              <blockquote className="mt-1 text-sm font-medium tracking-tight text-foreground">
                &ldquo;Cause and effect — all actions from before lead me to this moment.&rdquo;
              </blockquote>
            </div>

            <div>
              <p className="text-xs font-medium tabular-nums text-muted-foreground">
                02
              </p>
              <blockquote className="mt-1 text-sm font-medium tracking-tight text-foreground">
                &ldquo;Modern problems require modern solutions.&rdquo;
              </blockquote>
              <p className="mt-1 text-xs text-muted-foreground">
                Dave Chappelle · Chappelle&apos;s Show (2004)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Favorite Algorithm: Langton's Ant (Expand in Place) */}
      <article
        style={{ animationDelay: '160ms' }}
        className="animate-mask-reveal rounded-2xl border bg-card p-2"
      >
        <button
          type="button"
          onClick={() => setShowFavAlgo((prev) => !prev)}
          aria-expanded={showFavAlgo}
          className="flex min-h-11 w-full items-center justify-between gap-4 rounded-lg p-3 text-left transition-colors hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">
              Favorite Algorithm
            </p>
            <h2 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
              Langton&apos;s Ant
            </h2>
          </div>

          <ChevronDown
            className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
              showFavAlgo ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </button>

        {showFavAlgo ? (
          <div className="mt-1">
            <LangtonsAnt embedded />
          </div>
        ) : null}
      </article>
    </div>
  )
}
