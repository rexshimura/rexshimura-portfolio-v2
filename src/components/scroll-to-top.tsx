import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ScrollToTopProps {
  hasBottomBanner?: boolean
}

export function ScrollToTop({ hasBottomBanner = false }: ScrollToTopProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 240)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function handleClick() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={handleClick}
      aria-label="Scroll to top"
      title="Back to top"
      className={`fixed right-4 z-40 size-11 rounded-xl bg-background/95 shadow-md backdrop-blur-md transition-all duration-200 sm:right-6 ${
        hasBottomBanner ? 'bottom-20 lg:bottom-5' : 'bottom-5'
      } ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <ArrowUp className="size-4" />
    </Button>
  )
}
