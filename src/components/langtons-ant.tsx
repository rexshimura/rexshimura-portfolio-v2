import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

const COLS = 64
const ROWS = 32
const CELL_SIZE = 10
const GAP = 2
const STEP_MS = 45

type Dir = 0 | 1 | 2 | 3 // 0: up, 1: right, 2: down, 3: left

interface AntState {
  grid: Uint8Array
  x: number
  y: number
  dir: Dir
  steps: number
}

function createInitialState(): AntState {
  return {
    grid: new Uint8Array(COLS * ROWS),
    x: Math.floor(COLS / 2),
    y: Math.floor(ROWS / 2),
    dir: 0,
    steps: 0,
  }
}

function stepAnt(state: AntState) {
  const idx = state.y * COLS + state.x
  const isOn = state.grid[idx] === 1

  // On blank cell: turn 90° clockwise; on filled cell: turn 90° counter-clockwise
  state.dir = ((state.dir + (isOn ? 3 : 1)) % 4) as Dir
  state.grid[idx] = isOn ? 0 : 1

  if (state.dir === 0) state.y = (state.y - 1 + ROWS) % ROWS
  else if (state.dir === 1) state.x = (state.x + 1) % COLS
  else if (state.dir === 2) state.y = (state.y + 1) % ROWS
  else state.x = (state.x - 1 + COLS) % COLS

  state.steps += 1
}

interface LangtonsAntProps {
  embedded?: boolean
}

export function LangtonsAnt({ embedded = false }: LangtonsAntProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef<AntState>(createInitialState())
  const [steps, setSteps] = useState(0)
  const [running, setRunning] = useState(true)

  function draw() {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isDark = document.documentElement.classList.contains('dark')
    const emptyColor = isDark ? '#1d1f24' : '#eceef2'
    const filledColor = isDark ? '#f4f4f5' : '#18181b'
    const antColor = '#f97316'

    const width = COLS * (CELL_SIZE + GAP) - GAP
    const height = ROWS * (CELL_SIZE + GAP) - GAP
    const dpr = window.devicePixelRatio || 1

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr
      canvas.height = height * dpr
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)

    const { grid, x: antX, y: antY } = stateRef.current

    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const px = x * (CELL_SIZE + GAP)
        const py = y * (CELL_SIZE + GAP)
        if (x === antX && y === antY) {
          ctx.fillStyle = antColor
        } else {
          ctx.fillStyle = grid[y * COLS + x] === 1 ? filledColor : emptyColor
        }
        ctx.beginPath()
        ctx.roundRect(px, py, CELL_SIZE, CELL_SIZE, 2)
        ctx.fill()
      }
    }
  }

  useEffect(() => {
    draw()
    const observer = new MutationObserver(() => draw())
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      stepAnt(stateRef.current)
      setSteps(stateRef.current.steps)
      draw()
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [running])

  function handleReset() {
    stateRef.current = createInitialState()
    setSteps(0)
    draw()
  }

  const content = (
    <div className={embedded ? 'rounded-lg border bg-background p-4' : 'rounded-xl bg-background p-4'}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          {!embedded ? (
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Favorite Algorithm · Langton&apos;s Ant
            </p>
          ) : null}
          <p className="max-w-[60ch] text-xs leading-relaxed text-muted-foreground">
            Two local rules — turn right on empty, left on filled, flip, and step — producing
            emergent order out of chaos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border bg-card px-2.5 py-1.5 text-xs font-medium tabular-nums text-muted-foreground">
            {steps.toLocaleString()} steps
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setRunning((prev) => !prev)}
            aria-label={running ? 'Pause simulation' : 'Play simulation'}
            className="min-h-10 gap-1.5 rounded-lg px-3"
          >
            {running ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            <span>{running ? 'Pause' : 'Play'}</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReset}
            aria-label="Reset simulation"
            className="min-h-10 gap-1.5 rounded-lg px-3"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset</span>
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border bg-card/60 p-2.5">
        <canvas
          ref={canvasRef}
          aria-label="Animated Langton's Ant cellular automaton grid"
          className="block h-auto w-full"
        />
      </div>
    </div>
  )

  if (embedded) return content

  return (
    <section className="animate-mask-reveal rounded-2xl border bg-card p-2">
      {content}
    </section>
  )
}
