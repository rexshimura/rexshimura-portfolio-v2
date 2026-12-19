import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  EXPERIMENTS,
  PROCESS_STEPS,
  PROJECTS,
  type ProjectItem,
} from '@/data/portfolio'

interface ProjectCardProps {
  project: ProjectItem
  index: number
  isExpanded: boolean
  isDimmed: boolean
  onToggle: () => void
  onHover: () => void
}

function ProjectCard({
  project,
  index,
  isExpanded,
  isDimmed,
  onToggle,
  onHover,
}: ProjectCardProps) {
  return (
    <article
      style={{ animationDelay: `${Math.min(index, 6) * 35}ms` }}
      onMouseEnter={onHover}
      className={`animate-mask-reveal rounded-2xl border bg-card p-2 transition-all duration-200 ${
        isDimmed ? 'opacity-65' : 'opacity-100'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="flex min-h-11 w-full items-start justify-between gap-4 rounded-lg p-3 text-left transition-colors hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-medium tabular-nums text-muted-foreground">
              {project.index}
            </span>
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {project.title}
            </h3>
          </div>
          <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 pt-0.5">
          <span className="text-xs tabular-nums text-muted-foreground">
            {project.year}
          </span>
          <ChevronDown
            className={`size-4 text-muted-foreground transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </div>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-1 space-y-4 rounded-lg border bg-background p-4">
            <dl className="grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Problem</dt>
                <dd className="mt-1 leading-relaxed text-foreground">
                  {project.problem}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Approach</dt>
                <dd className="mt-1 leading-relaxed text-foreground">
                  {project.approach}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Outcome</dt>
                <dd className="mt-1 leading-relaxed text-foreground">
                  {project.outcome}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Source
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Live Demo
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function WorkTab() {
  const [showAll, setShowAll] = useState(false)
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    []
  )

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return PROJECTS
    return PROJECTS.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.year.includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query))
    )
  }, [search])

  const focusId = hoveredId ?? expandedId

  if (showAll) {
    return (
      <section className="animate-mask-reveal space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowAll(false)
                setSearch('')
              }}
              className="min-h-11 gap-1.5 px-2.5"
            >
              <ArrowLeft className="size-4" />
              Back
            </Button>
            <h2 className="text-sm font-semibold tracking-tight text-foreground">
              All Projects
            </h2>
          </div>

          <span className="text-xs font-medium tabular-nums text-muted-foreground">
            {filteredProjects.length} / {PROJECTS.length}
          </span>
        </div>

        {/* Search Bar (shadcn Input) */}
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by name, stack, or year..."
            aria-label="Search projects"
            className="h-11 rounded-xl pr-10 pl-10"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="space-y-3" onMouseLeave={() => setHoveredId(null)}>
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isExpanded={expandedId === project.id}
                isDimmed={focusId !== null && focusId !== project.id}
                onToggle={() =>
                  setExpandedId(expandedId === project.id ? null : project.id)
                }
                onHover={() => setHoveredId(project.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border bg-card p-6 text-center">
            <p className="text-sm text-muted-foreground">
              No projects match “{search}”.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSearch('')}
              className="mt-3 min-h-10"
            >
              Clear Search
            </Button>
          </div>
        )}
      </section>
    )
  }

  return (
    <div className="space-y-10">
      {/* Tier 1: Flagship Projects */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Projects
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(true)}
            className="min-h-9 gap-1.5 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <span>View All</span>
            <span className="tabular-nums">({PROJECTS.length})</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <div className="space-y-3" onMouseLeave={() => setHoveredId(null)}>
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isExpanded={expandedId === project.id}
              isDimmed={focusId !== null && focusId !== project.id}
              onToggle={() =>
                setExpandedId(expandedId === project.id ? null : project.id)
              }
              onHover={() => setHoveredId(project.id)}
            />
          ))}
        </div>
      </section>

      {/* Tier 2: Experiments & Mini-Builds */}
      <section className="space-y-3">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Experiments &amp; Mini-Builds
        </h2>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {EXPERIMENTS.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-11 flex-col justify-between rounded-xl border bg-background p-3.5 transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-ring"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-medium text-foreground">
                  {item.title}
                </h3>
                <div className="flex shrink-0 items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
                  <span>{item.year}</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Tier 3: How I Build */}
      <section className="space-y-3 border-t pt-6">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          How I Build
        </h2>

        <div className="grid gap-5 sm:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] font-medium tabular-nums text-muted-foreground">
                  {step.index}
                </span>
                <h3 className="text-sm font-medium text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
