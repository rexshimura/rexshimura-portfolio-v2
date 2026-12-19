import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { RollingNumber } from '@/components/rolling-number'
import { PROFILE } from '@/data/portfolio'

interface GitHubUserResponse {
  public_repos: number
  followers: number
}

interface GitHubRepoResponse {
  name: string
  html_url: string
  stargazers_count: number
  language: string | null
  fork: boolean
  pushed_at: string
}

interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

interface ContributionsResponse {
  total: {
    lastYear?: number
  }
  contributions: ContributionDay[]
}

interface GitHubStatsData {
  publicRepos: number
  followers: number
  totalStars: number
  topLanguages: Array<{ name: string; count: number }>
  recentRepos: Array<{
    name: string
    url: string
    stars: number
    language: string | null
  }>
  contributionsTotal: number | null
  contributionWeeks: ContributionDay[][]
  commits2026: number
  monthlyCounts: number[]
  longestStreak: number
  bestMonth: string
  bestDay: string
}

const GITHUB_USERNAME = 'rexshimura'
const GIT_WRAPPED_URL = `https://git-wrapped.com/?u=${GITHUB_USERNAME}&s=day`
let cachedStats: GitHubStatsData | null = null

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-muted',
  1: 'bg-emerald-500/25 dark:bg-emerald-500/25',
  2: 'bg-emerald-500/50 dark:bg-emerald-500/45',
  3: 'bg-emerald-500/75 dark:bg-emerald-500/70',
  4: 'bg-emerald-600 dark:bg-emerald-400',
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

function groupIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }
  return weeks
}

function computeWrappedStats(days: ContributionDay[]) {
  const yearDays = days.filter((d) => d.date.startsWith('2026-'))
  const source = yearDays.length > 0 ? yearDays : days

  let commits2026 = 0
  let longestStreak = 0
  let running = 0
  const monthlyCounts = Array.from({ length: 12 }, () => 0)
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0]

  for (const day of source) {
    commits2026 += day.count
    if (day.count > 0) {
      running += 1
      if (running > longestStreak) longestStreak = running
      const parsed = new Date(`${day.date}T00:00:00`)
      monthlyCounts[parsed.getMonth()] += day.count
      weekdayTotals[parsed.getDay()] += day.count
    } else {
      running = 0
    }
  }

  let bestMonthIdx = 0
  for (let i = 1; i < monthlyCounts.length; i += 1) {
    if (monthlyCounts[i] > monthlyCounts[bestMonthIdx]) bestMonthIdx = i
  }

  let bestDayIdx = 0
  for (let i = 1; i < weekdayTotals.length; i += 1) {
    if (weekdayTotals[i] > weekdayTotals[bestDayIdx]) bestDayIdx = i
  }

  return {
    commits2026,
    monthlyCounts,
    longestStreak,
    bestMonth: MONTHS[bestMonthIdx],
    bestDay: WEEKDAYS[bestDayIdx],
  }
}

export function GitHubStats() {
  const [data, setData] = useState<GitHubStatsData | null>(cachedStats)
  const [loading, setLoading] = useState(!cachedStats)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (cachedStats) return

    const controller = new AbortController()

    async function loadStats() {
      setError(false)
      try {
        const [userResult, reposResult, contribResult] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
            { signal: controller.signal }
          ),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
            { signal: controller.signal }
          ),
        ])

        if (controller.signal.aborted) return

        if (
          userResult.status !== 'fulfilled' ||
          reposResult.status !== 'fulfilled' ||
          !userResult.value.ok ||
          !reposResult.value.ok
        ) {
          throw new Error('GitHub API request failed')
        }

        const user: GitHubUserResponse = await userResult.value.json()
        const repos: GitHubRepoResponse[] = await reposResult.value.json()

        let contributionsTotal: number | null = null
        let contributionWeeks: ContributionDay[][] = []
        let wrapped = {
          commits2026: 0,
          monthlyCounts: Array.from({ length: 12 }, () => 0),
          longestStreak: 0,
          bestMonth: '—',
          bestDay: '—',
        }

        if (contribResult.status === 'fulfilled' && contribResult.value.ok) {
          const contrib: ContributionsResponse = await contribResult.value.json()
          contributionsTotal =
            typeof contrib.total?.lastYear === 'number'
              ? contrib.total.lastYear
              : contrib.contributions.reduce((sum, d) => sum + d.count, 0)
          contributionWeeks = groupIntoWeeks(contrib.contributions.slice(-371))
          wrapped = computeWrappedStats(contrib.contributions)
        }

        const ownRepos = repos.filter((repo) => !repo.fork)
        const totalStars = repos.reduce(
          (sum, repo) => sum + repo.stargazers_count,
          0
        )

        const langCounts = new Map<string, number>()
        for (const repo of ownRepos) {
          if (repo.language) {
            langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1)
          }
        }

        const topLanguages = Array.from(langCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({ name, count }))

        const recentRepos = ownRepos.slice(0, 3).map((repo) => ({
          name: repo.name,
          url: repo.html_url,
          stars: repo.stargazers_count,
          language: repo.language,
        }))

        const nextData: GitHubStatsData = {
          publicRepos: user.public_repos,
          followers: user.followers,
          totalStars,
          topLanguages,
          recentRepos,
          contributionsTotal,
          contributionWeeks,
          ...wrapped,
        }

        cachedStats = nextData
        setData(nextData)
      } catch (err) {
        if (!controller.signal.aborted && (err as Error).name !== 'AbortError') {
          setError(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadStats()
    return () => controller.abort()
  }, [])

  const maxMonthCount = data
    ? Math.max(...data.monthlyCounts, 1)
    : 1

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          GitHub Activity
        </h2>
        <div className="flex items-center gap-3">
          <a
            href={GIT_WRAPPED_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Wrapped 2026
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            @{GITHUB_USERNAME}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>

      <section
        style={{ animationDelay: '60ms' }}
        className="animate-mask-reveal rounded-2xl border bg-card p-2"
      >
        <div className="rounded-lg bg-background p-4 sm:p-5">
          {loading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading GitHub statistics">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="h-28 animate-pulse rounded-xl bg-muted" />
                <div className="h-28 animate-pulse rounded-xl bg-muted" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="h-16 animate-pulse rounded-xl bg-muted" />
                <div className="h-16 animate-pulse rounded-xl bg-muted" />
                <div className="h-16 animate-pulse rounded-xl bg-muted" />
              </div>
              <div className="h-24 w-full animate-pulse rounded-lg bg-muted" />
            </div>
          ) : error || !data ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Live GitHub stats are temporarily unavailable.
              </p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
              >
                View Profile
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Row 1: Commits + Streak Bento */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl border bg-card p-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      2026 Commits
                    </p>
                    <p className="mt-1.5 text-3xl font-semibold tracking-tight text-foreground">
                      <RollingNumber value={data.commits2026} />
                    </p>
                  </div>

                  {/* 12-Month Mini Bar Chart */}
                  <div
                    className="mt-4 flex h-10 items-end gap-1"
                    aria-label="Monthly commit distribution"
                  >
                    {data.monthlyCounts.map((count, idx) => {
                      const heightPct = Math.max(
                        10,
                        Math.round((count / maxMonthCount) * 100)
                      )
                      const isPeak = count === maxMonthCount && count > 0
                      return (
                        <span
                          key={MONTHS[idx]}
                          title={`${MONTHS[idx]}: ${count}`}
                          style={{ height: `${heightPct}%` }}
                          className={`flex-1 rounded-xs transition-all ${
                            isPeak ? 'bg-foreground' : 'bg-foreground/25'
                          }`}
                        />
                      )
                    })}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border bg-card p-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Streak
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="text-3xl font-semibold tracking-tight text-foreground">
                        <RollingNumber value={data.longestStreak} />
                      </span>
                      <span className="text-xs text-muted-foreground">
                        days in a row
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                    {Array.from({ length: 7 }, (_, i) => (
                      <span
                        key={i}
                        className="h-3 flex-1 rounded-xs bg-foreground/85"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Best Month, Best Day, Stars */}
              <dl className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border bg-card px-3.5 py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Best Month
                  </dt>
                  <dd className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    {data.bestMonth}
                  </dd>
                </div>
                <div className="rounded-xl border bg-card px-3.5 py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Best Day
                  </dt>
                  <dd className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    {data.bestDay}
                  </dd>
                </div>
                <div className="rounded-xl border bg-card px-3.5 py-3">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Stars
                  </dt>
                  <dd className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    <RollingNumber value={data.totalStars} />
                  </dd>
                </div>
              </dl>

              {/* Contributions Graph */}
              {data.contributionWeeks.length > 0 ? (
                <div className="space-y-2.5 border-t pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium tabular-nums text-muted-foreground">
                      {data.contributionsTotal?.toLocaleString() ?? 0} contributions in the last year
                    </p>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <span>Less</span>
                      {([0, 1, 2, 3, 4] as const).map((level) => (
                        <span
                          key={level}
                          className={`size-2.5 rounded-[2px] ${LEVEL_CLASSES[level]}`}
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>

                  <div className="thin-scrollbar overflow-x-auto pb-2">
                    <div
                      style={{
                        gridTemplateColumns: `repeat(${data.contributionWeeks.length}, minmax(0, 1fr))`,
                      }}
                      className="grid min-w-[680px] gap-[3px]"
                    >
                      {data.contributionWeeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[3px]">
                          {week.map((day) => (
                            <span
                              key={day.date}
                              title={`${day.count} contribution${
                                day.count === 1 ? '' : 's'
                              } on ${day.date}`}
                              className={`aspect-square w-full rounded-[2px] ${
                                LEVEL_CLASSES[day.level]
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Top Languages */}
              {data.topLanguages.length > 0 ? (
                <div className="border-t pt-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Top Languages ({data.publicRepos} public repos · {data.followers} followers)
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {data.topLanguages.map((lang) => (
                      <li
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        <span>{lang.name}</span>
                        <span className="tabular-nums text-muted-foreground">
                          {lang.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Recently Pushed */}
              {data.recentRepos.length > 0 ? (
                <div className="border-t pt-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Recently Updated
                  </p>
                  <div className="mt-2 divide-y">
                    {data.recentRepos.map((repo) => (
                      <a
                        key={repo.name}
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex min-h-10 items-center justify-between gap-3 py-2 text-xs transition-colors first:pt-0 last:pb-0 hover:text-foreground"
                      >
                        <span className="truncate font-medium text-foreground">
                          {repo.name}
                        </span>
                        <span className="flex shrink-0 items-center gap-3 tabular-nums text-muted-foreground">
                          {repo.language ? <span>{repo.language}</span> : null}
                          <span>★ {repo.stars}</span>
                          <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
