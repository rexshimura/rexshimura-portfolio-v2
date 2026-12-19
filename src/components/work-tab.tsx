import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  LayoutList,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  EXPERIMENTS,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  resolveMediaAsset,
  type ProjectCategory,
  type ProjectItem,
  type ProjectMediaAsset,
} from '@/data/portfolio'

function useIsDarkMode() {
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  )

  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains('dark'))
    })
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return isDark
}

function ProjectActions({
  project,
  mode = 'all',
  compactPills = false,
}: {
  project: ProjectItem
  mode?: 'all' | 'pills' | 'buttons'
  compactPills?: boolean
}) {
  const showPills = mode === 'all' || mode === 'pills'
  const showButtons = mode === 'all' || mode === 'buttons'

  return (
    <div
      className={`flex border-t pt-3 ${
        compactPills
          ? 'flex-col items-start gap-2.5'
          : `flex-wrap items-center gap-2.5 ${
              showPills && showButtons ? 'justify-between' : 'justify-start'
            }`
      }`}
    >
      {showPills ? (
        <ul className="flex flex-wrap gap-1">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className={`rounded-md bg-secondary font-medium text-secondary-foreground ${
                compactPills
                  ? 'px-1.5 py-0.5 text-[10px]'
                  : 'px-2 py-0.5 text-xs'
              }`}
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      {showButtons ? (
        <div className="flex items-center gap-2">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              Source
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : (
            <span className="inline-flex min-h-9 items-center rounded-lg border border-dashed px-3 text-xs font-medium text-muted-foreground/70">
              Private Source
            </span>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Live Demo
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : (
            <span className="inline-flex min-h-9 items-center rounded-lg border border-dashed px-3 text-xs font-medium text-muted-foreground/70">
              Live Demo Unavailable
            </span>
          )}
        </div>
      ) : null}
    </div>
  )
}

interface ProjectDetailsProps {
  project: ProjectItem
  stacked?: boolean
  actionsMode?: 'all' | 'buttons' | 'none'
}

function ProjectDetails({
  project,
  stacked = false,
  actionsMode = 'all',
}: ProjectDetailsProps) {
  return (
    <div className="flex h-full flex-col justify-between space-y-4">
      <dl
        className={`grid gap-3 text-sm ${
          stacked ? 'grid-cols-1' : 'sm:grid-cols-3'
        }`}
      >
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

      {actionsMode === 'none' ? null : (
        <ProjectActions project={project} mode={actionsMode} />
      )}
    </div>
  )
}

function ProjectExpandedBody({
  project,
  isDark,
  inDialog = false,
  onZoom,
}: {
  project: ProjectItem
  isDark: boolean
  inDialog?: boolean
  onZoom: (images: ProjectMediaAsset[], index: number, title: string) => void
}) {
  const screens = project.supportingImages ?? []
  const hasMedia = Boolean(project.thumbnail || screens.length > 0)
  const thumbSrc = project.thumbnail
    ? resolveMediaAsset(project.thumbnail, isDark)
    : null

  return (
    <div
      className={
        hasMedia
          ? 'grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_1fr] lg:items-start'
          : ''
      }
    >
      {hasMedia ? (
        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_84px] sm:items-start">
          <div className="space-y-3">
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt={project.title}
                loading="lazy"
                className="aspect-video w-full rounded-lg border object-cover"
              />
            ) : null}
            <ProjectActions
              project={project}
              mode={inDialog ? 'all' : 'pills'}
              compactPills={inDialog}
            />
          </div>

          {screens.length > 0 ? (
            <div className="no-scrollbar grid grid-cols-3 gap-1 sm:flex sm:max-h-[304px] sm:flex-col sm:overflow-y-auto">
              {screens.map((asset, idx) => {
                const src = resolveMediaAsset(asset, isDark)
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => onZoom(screens, idx, project.title)}
                    title="Click to zoom"
                    className="group shrink-0 overflow-hidden rounded-md border bg-card focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <img
                      src={src}
                      alt={`${project.title} screen ${idx + 1}`}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      <ProjectDetails
        project={project}
        stacked={hasMedia}
        actionsMode={hasMedia ? (inDialog ? 'none' : 'buttons') : 'all'}
      />
    </div>
  )
}

interface ProjectCardProps {
  project: ProjectItem
  index: number
  isDark: boolean
  isExpanded: boolean
  isDimmed: boolean
  onToggle: () => void
  onHover: () => void
  onZoom: (images: ProjectMediaAsset[], index: number, title: string) => void
}

function ProjectCard({
  project,
  index,
  isDark,
  isExpanded,
  isDimmed,
  onToggle,
  onHover,
  onZoom,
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
          <div className="mt-1 rounded-lg border bg-background p-4">
            <ProjectExpandedBody
              project={project}
              isDark={isDark}
              onZoom={onZoom}
            />
          </div>
        </div>
      </div>
    </article>
  )
}

interface HoverScrollTitleProps {
  text: string
  active: boolean
}

function HoverScrollTitle({ text, active }: HoverScrollTitleProps) {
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

  return (
    <div ref={containerRef} className="mt-1.5 overflow-hidden">
      <h3 title={text} className="text-base font-semibold tracking-tight text-foreground">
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
      </h3>
    </div>
  )
}

interface ProjectGridCardProps {
  project: ProjectItem
  index: number
  isDark: boolean
  isDimmed: boolean
  onSelect: () => void
  onHover: () => void
}

function ProjectGridCard({
  project,
  index,
  isDark,
  isDimmed,
  onSelect,
  onHover,
}: ProjectGridCardProps) {
  const [cardHovered, setCardHovered] = useState(false)
  const thumbSrc = project.thumbnail
    ? resolveMediaAsset(project.thumbnail, isDark)
    : null

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 6) * 35}ms` }}
      onMouseEnter={() => {
        setCardHovered(true)
        onHover()
      }}
      onMouseLeave={() => setCardHovered(false)}
      className={`animate-mask-reveal overflow-hidden rounded-2xl border bg-card transition-all duration-200 ${
        isDimmed ? 'opacity-65' : 'opacity-100'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="group flex h-full w-full flex-col justify-between bg-background text-left transition-colors hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <div className="w-full">
          {thumbSrc ? (
            <div className="overflow-hidden border-b bg-card">
              <img
                src={thumbSrc}
                alt={project.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          ) : null}

          <div className="p-4 pb-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {project.index}
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">
                {project.year}
              </span>
            </div>
            <HoverScrollTitle text={project.title} active={cardHovered} />
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-4 flex w-full items-center justify-between gap-2 border-t px-4 py-3">
          <span className="truncate text-[11px] font-medium text-muted-foreground">
            {project.stack.slice(0, 3).join(' · ')}
          </span>
          <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </button>
    </article>
  )
}

interface ViewModeToggleProps {
  viewMode: 'rows' | 'cards'
  onChange: (mode: 'rows' | 'cards') => void
}

function ViewModeToggle({ viewMode, onChange }: ViewModeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Project layout view"
      className="inline-flex items-center rounded-lg border bg-card p-0.5"
    >
      <button
        type="button"
        onClick={() => onChange('rows')}
        aria-pressed={viewMode === 'rows'}
        aria-label="Rows view"
        title="Rows view"
        className={`inline-flex size-8 items-center justify-center rounded-md transition-colors ${
          viewMode === 'rows'
            ? 'bg-background text-foreground shadow-xs'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <LayoutList className="size-3.5" />
      </button>
      <button
        type="button"
        onClick={() => onChange('cards')}
        aria-pressed={viewMode === 'cards'}
        aria-label="Cards view"
        title="Cards view"
        className={`inline-flex size-8 items-center justify-center rounded-md transition-colors ${
          viewMode === 'cards'
            ? 'bg-background text-foreground shadow-xs'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <LayoutGrid className="size-3.5" />
      </button>
    </div>
  )
}

type FilterOption = 'All' | 'Featured' | ProjectCategory

export function WorkTab() {
  const isDark = useIsDarkMode()
  const [showAll, setShowAll] = useState(false)
  const [viewMode, setViewMode] = useState<'rows' | 'cards'>('cards')
  const [categoryFilter, setCategoryFilter] = useState<FilterOption>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [lightbox, setLightbox] = useState<{
    images: ProjectMediaAsset[]
    index: number
    title: string
  } | null>(null)
  const [zoomLevel, setZoomLevel] = useState(1)
  const stageRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  function openLightbox(images: ProjectMediaAsset[], index: number, title: string) {
    setZoomLevel(1)
    setLightbox({ images, index, title })
  }

  function stepLightbox(delta: number) {
    setZoomLevel(1)
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev
      const nextIndex =
        (prev.index + delta + prev.images.length) % prev.images.length
      return { ...prev, index: nextIndex }
    })
  }

  useEffect(() => {
    if (!lightbox) {
      if (!selectedProject) {
        document.body.style.removeProperty('overflow')
      }
      return
    }

    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightbox(null)
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1)
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1)
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))
      } else if (e.key === '-') {
        setZoomLevel((z) => Math.max(1, Number((z - 0.5).toFixed(1))))
      }
    }

    const stage = stageRef.current
    function handleWheel(e: WheelEvent) {
      e.preventDefault()
      const step = e.deltaY < 0 ? 0.25 : -0.25
      setZoomLevel((z) =>
        Math.min(2.5, Math.max(1, Number((z + step).toFixed(2))))
      )
    }

    window.addEventListener('keydown', handleKeyDown)
    stage?.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      document.body.style.removeProperty('overflow')
      window.removeEventListener('keydown', handleKeyDown)
      stage?.removeEventListener('wheel', handleWheel)
    }
  }, [lightbox, selectedProject])

  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    []
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: PROJECTS.length,
      Featured: featuredProjects.length,
      Websites: 0,
      'Integrated AI': 0,
      Desktop: 0,
      Extensions: 0,
      IoT: 0,
      Games: 0,
      Tools: 0,
    }
    for (const p of PROJECTS) {
      counts[p.category] += 1
    }
    return counts
  }, [featuredProjects.length])

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      const matchesCategory =
        categoryFilter === 'All'
          ? true
          : categoryFilter === 'Featured'
            ? Boolean(project.featured)
            : project.category === categoryFilter

      if (!matchesCategory) return false
      if (!query) return true

      return (
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.year.includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query))
      )
    })
  }, [categoryFilter, search])

  const focusId = hoveredId ?? expandedId

  const projectDialog = (
    <>
      <Dialog
        open={selectedProject !== null && lightbox === null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProject(null)
          }
        }}
      >
        <DialogContent className="thin-scrollbar max-h-[85svh] overflow-y-auto rounded-3xl p-4 sm:max-w-4xl">
          {selectedProject ? (
            <div className="space-y-4">
              <DialogHeader className="pr-8">
                <div className="flex items-center gap-2 text-xs font-medium tabular-nums text-muted-foreground">
                  <span>{selectedProject.index}</span>
                  <span>·</span>
                  <span>{selectedProject.year}</span>
                </div>
                <DialogTitle className="text-lg font-semibold tracking-tight">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-xl border bg-card p-4">
                <ProjectExpandedBody
                  project={selectedProject}
                  isDark={isDark}
                  inDialog
                  onZoom={openLightbox}
                />
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Framed Media Lightbox (matches sm:max-w-4xl popup size + concentric corners) */}
      {lightbox && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${lightbox.title} screen ${lightbox.index + 1}`}
              onClick={() => setLightbox(null)}
              className="animate-in fade-in-0 fixed inset-0 z-[100] flex items-center justify-center bg-black/10 p-3 backdrop-blur-xs duration-150 sm:px-16 sm:py-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full max-w-[96vw] items-center justify-center sm:max-w-[90vw] 2xl:max-w-[1440px]"
              >
                {lightbox.images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                    className="absolute -left-2 z-10 inline-flex size-11 items-center justify-center rounded-xl border bg-background/95 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-accent sm:-left-14"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                ) : null}

                <div className="animate-in zoom-in-95 fade-in-0 flex w-full flex-col overflow-hidden rounded-3xl bg-background shadow-2xl duration-200">
                  {/* Top Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLightbox(null)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent"
                      >
                        <ArrowLeft className="size-3.5" />
                        <span>Back to Project</span>
                      </button>
                      {lightbox.images.length > 1 ? (
                        <span className="text-xs font-medium tabular-nums text-muted-foreground">
                          {lightbox.index + 1} / {lightbox.images.length}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setZoomLevel((z) =>
                            Math.max(1, Number((z - 0.5).toFixed(1)))
                          )
                        }
                        disabled={zoomLevel <= 1}
                        aria-label="Zoom out"
                        className="inline-flex size-10 items-center justify-center rounded-xl border bg-card text-foreground transition-colors hover:bg-accent disabled:opacity-40"
                      >
                        <ZoomOut className="size-4" />
                      </button>
                      <span className="min-w-12 text-center text-xs font-medium tabular-nums text-muted-foreground">
                        {Math.round(zoomLevel * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setZoomLevel((z) =>
                            Math.min(2.5, Number((z + 0.5).toFixed(1)))
                          )
                        }
                        disabled={zoomLevel >= 2.5}
                        aria-label="Zoom in"
                        className="inline-flex size-10 items-center justify-center rounded-xl border bg-card text-foreground transition-colors hover:bg-accent disabled:opacity-40"
                      >
                        <ZoomIn className="size-4" />
                      </button>
                      {zoomLevel > 1 ? (
                        <button
                          type="button"
                          onClick={() => setZoomLevel(1)}
                          aria-label="Reset zoom"
                          className="inline-flex size-10 items-center justify-center rounded-xl border bg-card text-foreground transition-colors hover:bg-accent"
                        >
                          <RotateCcw className="size-3.5" />
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setLightbox(null)}
                        aria-label="Close media preview"
                        className="ml-1 inline-flex size-10 items-center justify-center rounded-xl border bg-card text-foreground transition-colors hover:bg-accent"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>

                  {/* Seamless Edge-to-Edge Image Stage */}
                  <div
                    ref={stageRef}
                    className={`thin-scrollbar flex max-h-[88svh] w-full items-center justify-center ${
                      zoomLevel > 1 ? 'overflow-auto' : 'overflow-hidden'
                    }`}
                  >
                    <div
                      key={resolveMediaAsset(lightbox.images[lightbox.index], isDark)}
                      className="animate-in fade-in-0 zoom-in-95 w-full duration-200 motion-reduce:animate-none"
                    >
                      <img
                        src={resolveMediaAsset(lightbox.images[lightbox.index], isDark)}
                        alt={`${lightbox.title} screen ${lightbox.index + 1}`}
                        onClick={() => setZoomLevel((z) => (z > 1 ? 1 : 1.5))}
                        style={{
                          transform: `scale(${zoomLevel})`,
                          transformOrigin: 'center center',
                        }}
                        className={`block max-h-[88svh] w-full object-contain transition-transform duration-200 ease-out motion-reduce:transition-none ${
                          zoomLevel > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {lightbox.images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                    className="absolute -right-2 z-10 inline-flex size-11 items-center justify-center rounded-xl border bg-background/95 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-accent sm:-right-14"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                ) : null}
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  )

  if (showAll) {
    return (
      <>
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
                  setCategoryFilter('All')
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

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {filteredProjects.length} / {PROJECTS.length}
              </span>
              <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />
            </div>
          </div>

          {/* Search Bar + Category Filter (shadcn Input & DropdownMenu) */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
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

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 shrink-0 gap-2 rounded-xl px-3.5 text-xs font-medium"
                  />
                }
              >
                <SlidersHorizontal className="size-3.5" />
                <span>{categoryFilter === 'All' ? 'Filter' : categoryFilter}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 rounded-xl p-1.5">
                <DropdownMenuLabel className="px-2 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Categories
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={categoryFilter}
                  onValueChange={(value) => setCategoryFilter(value as FilterOption)}
                >
                  {(['All', 'Featured', ...PROJECT_CATEGORIES] as FilterOption[]).map(
                    (cat) => (
                      <DropdownMenuRadioItem
                        key={cat}
                        value={cat}
                        className="flex items-center justify-between rounded-lg py-2 text-xs font-medium"
                      >
                        <span>{cat}</span>
                        <span className="ml-auto pl-3 text-[11px] tabular-nums text-muted-foreground">
                          {categoryCounts[cat]}
                        </span>
                      </DropdownMenuRadioItem>
                    )
                  )}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {filteredProjects.length > 0 ? (
            viewMode === 'cards' ? (
              <div
                className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
                onMouseLeave={() => setHoveredId(null)}
              >
                {filteredProjects.map((project, idx) => (
                  <ProjectGridCard
                    key={project.id}
                    project={project}
                    index={idx}
                    isDark={isDark}
                    isDimmed={
                      hoveredId !== null && hoveredId !== project.id
                    }
                    onSelect={() => setSelectedProject(project)}
                    onHover={() => setHoveredId(project.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3" onMouseLeave={() => setHoveredId(null)}>
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    isDark={isDark}
                    isExpanded={expandedId === project.id}
                    isDimmed={focusId !== null && focusId !== project.id}
                    onToggle={() =>
                      setExpandedId(expandedId === project.id ? null : project.id)
                    }
                    onHover={() => setHoveredId(project.id)}
                    onZoom={openLightbox}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="rounded-2xl border bg-card p-6 text-center">
              <p className="text-sm text-muted-foreground">
                No projects match your current filter.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch('')
                  setCategoryFilter('All')
                }}
                className="mt-3 min-h-10"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </section>
        {projectDialog}
      </>
    )
  }

  return (
    <>
      <div className="space-y-10">
        {/* Tier 1: Flagship Projects */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Projects
            </h2>
            <div className="flex items-center gap-2">
              <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />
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
          </div>

          {viewMode === 'cards' ? (
            <div
              className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
              onMouseLeave={() => setHoveredId(null)}
            >
              {featuredProjects.map((project, idx) => (
                <ProjectGridCard
                  key={project.id}
                  project={project}
                  index={idx}
                  isDark={isDark}
                  isDimmed={hoveredId !== null && hoveredId !== project.id}
                  onSelect={() => setSelectedProject(project)}
                  onHover={() => setHoveredId(project.id)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3" onMouseLeave={() => setHoveredId(null)}>
              {featuredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  isDark={isDark}
                  isExpanded={expandedId === project.id}
                  isDimmed={focusId !== null && focusId !== project.id}
                  onToggle={() =>
                    setExpandedId(expandedId === project.id ? null : project.id)
                  }
                  onHover={() => setHoveredId(project.id)}
                  onZoom={openLightbox}
                />
              ))}
            </div>
          )}
        </section>

        {/* Tier 2: Experiments & Mini-Builds */}
        <section className="space-y-3 border-t pt-8">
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
                className="group flex min-h-11 items-center gap-3.5 rounded-xl border bg-background p-3 transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-ring"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width={80}
                  height={50}
                  loading="lazy"
                  className="h-12.5 w-20 shrink-0 rounded-md border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-medium text-foreground">
                      {item.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
                      <span>{item.year}</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>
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
      {projectDialog}
    </>
  )
}
