import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyThemeClass(next: Theme) {
  const root = document.documentElement
  if (next === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  localStorage.setItem('theme', next)
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [pulsing, setPulsing] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    setPulsing(true)
    window.setTimeout(() => setPulsing(false), 220)

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> }
    }

    if (!doc.startViewTransition || prefersReducedMotion) {
      applyThemeClass(next)
      setTheme(next)
      return
    }

    const rect = buttonRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 32
    const y = rect ? rect.top + rect.height / 2 : 32
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyThemeClass(next)
        setTheme(next)
      })
    })

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 450,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      )
    })
  }, [theme])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'p'
      ) {
        event.preventDefault()
        toggleTheme()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleTheme])

  const isDark = theme === 'dark'

  return (
    <div className="flex items-center gap-2">
      <kbd
        aria-hidden="true"
        className="hidden rounded-md border bg-card px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline-flex"
      >
        Alt + P
      </kbd>
      <Button
        ref={buttonRef}
        type="button"
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        aria-label={
          isDark
            ? 'Switch to light mode (Alt + P)'
            : 'Switch to dark mode (Alt + P)'
        }
        aria-keyshortcuts="Alt+P"
        title="Toggle theme (Alt + P)"
        className={`group relative size-11 rounded-lg ${
          pulsing ? 'animate-pulse-confirm' : ''
        }`}
      >
        <Sun
          className={`size-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isDark
              ? 'rotate-90 scale-50 opacity-0 blur-[3px]'
              : 'rotate-0 scale-100 opacity-100 blur-0 group-hover:rotate-45'
          }`}
        />
        <Moon
          className={`absolute size-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isDark
              ? 'rotate-0 scale-100 opacity-100 blur-0 group-hover:-rotate-12'
              : '-rotate-90 scale-50 opacity-0 blur-[3px]'
          }`}
        />
      </Button>
    </div>
  )
}
