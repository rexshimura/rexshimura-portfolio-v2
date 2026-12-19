import { EDUCATION, PROFILE, TECH_STACK } from '@/data/portfolio'

export function AboutTab() {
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
    </div>
  )
}
