import { Suspense, lazy, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react'
import { ScrollToTop } from '@/components/scroll-to-top'
import { SiteFooter } from '@/components/site-footer'
import { ThemeToggle } from '@/components/theme-toggle'
import { WorkTab } from '@/components/work-tab'

const CraftTab = lazy(() =>
  import('@/components/craft-tab').then((m) => ({ default: m.CraftTab })),
)
const AboutTab = lazy(() =>
  import('@/components/about-tab').then((m) => ({ default: m.AboutTab })),
)
const ResumeDialog = lazy(() =>
  import('@/components/resume-dialog').then((m) => ({ default: m.ResumeDialog })),
)

const VALID_TABS = new Set(['work', 'craft', 'about'])

function getInitialTab() {
  const param = new URLSearchParams(window.location.search).get('tab')
  return param && VALID_TABS.has(param) ? param : 'work'
}
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  buildGmailComposeUrl,
  CORE_FOCUS,
  EMAIL_INQUIRY_OPTIONS,
  PROFILE,
} from '@/data/portfolio'

export function App() {
  const [copied, setCopied] = useState(false)
  const [pulsingCopy, setPulsingCopy] = useState(false)
  const [showBanner, setShowBanner] = useState(true)
  const [showInquiryPicker, setShowInquiryPicker] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [activeTab, setActiveTab] = useState(getInitialTab)
  const [hoveredInquiry, setHoveredInquiry] = useState<string | null>(null)

  function handleTabChange(next: string) {
    if (!VALID_TABS.has(next)) return
    setActiveTab(next)
    const url = new URL(window.location.href)
    if (next === 'work') url.searchParams.delete('tab')
    else url.searchParams.set('tab', next)
    window.history.replaceState({}, '', url)
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      // Fallback if clipboard API is unavailable
    }
    setCopied(true)
    setPulsingCopy(true)
    window.setTimeout(() => setPulsingCopy(false), 220)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-5 pt-6 pb-28 sm:px-8 sm:pt-10 sm:pb-28 lg:px-10">
        {/* Top Utility Bar */}
        <header className="flex items-center justify-between">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
          >
            <img
              src="/icon/ravenlabs.png"
              alt="Ravenlabs Development"
              width={20}
              height={20}
              className="size-5 rounded-sm object-contain"
            />
            <span>Ravenlabs Development</span>
          </a>
          <ThemeToggle />
        </header>

        {/* Main Content */}
        <main id="top" className="mt-6 flex-1 sm:mt-8">
          {/* Identity & 5-Second Positioning */}
          <section className="animate-mask-reveal">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {PROFILE.name}
            </h1>

            <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              {PROFILE.headline}
            </p>

            {/* Core Focus Pills: continuous 1-row marquee on mobile, static row on sm+ */}
            <div
              className="mt-4 overflow-hidden sm:hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              }}
              aria-label="Core focus areas"
            >
              <div className="animate-marquee flex w-max gap-1.5">
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 items-center gap-1.5"
                  >
                    {CORE_FOCUS.map((area) => (
                      <li
                        key={`${copy}-${area}`}
                        className="shrink-0 whitespace-nowrap rounded-md border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>

            <ul
              className="mt-4 hidden flex-wrap gap-1.5 sm:flex"
              aria-label="Core focus areas"
            >
              {CORE_FOCUS.map((area) => (
                <li
                  key={area}
                  className="rounded-md border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {area}
                </li>
              ))}
            </ul>

            {/* High-Frequency Actions (Fitts's Law: >= 44px height) */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                size="sm"
                onClick={handleCopyEmail}
                className={`relative min-h-11 px-4 ${
                  pulsingCopy ? 'animate-pulse-confirm' : ''
                }`}
              >
                <span className="relative mr-2 inline-flex size-4 items-center justify-center">
                  <Copy
                    className={`size-3.5 transition-all duration-200 ${
                      copied
                        ? 'scale-75 opacity-0 blur-[2px]'
                        : 'scale-100 opacity-100 blur-0'
                    }`}
                  />
                  <Check
                    className={`absolute size-3.5 transition-all duration-200 ${
                      copied
                        ? 'scale-100 opacity-100 blur-0'
                        : 'scale-75 opacity-0 blur-[2px]'
                    }`}
                  />
                </span>
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </Button>

              <button
                type="button"
                onClick={() => setShowResume(true)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Resume
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:border-0 sm:px-3 sm:hover:bg-transparent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4 sm:hidden"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                <span className="hidden sm:inline">GitHub</span>
                <ArrowUpRight className="hidden size-3.5 sm:inline" />
              </a>
            </div>
          </section>

          {/* Primary Navigation Tabs (Hick's Law: 3 text-only tabs) */}
          <section className="mt-8 sm:mt-10">
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <TabsList
                variant="line"
                className="w-full justify-start gap-2 border-b pb-0"
              >
                <TabsTrigger
                  value="work"
                  className="min-h-11 flex-none px-2.5 text-xs sm:px-3 sm:text-sm"
                >
                  Work
                </TabsTrigger>
                <TabsTrigger
                  value="craft"
                  className="min-h-11 flex-none px-2.5 text-xs sm:px-3 sm:text-sm"
                >
                  Craft
                </TabsTrigger>
                <TabsTrigger
                  value="about"
                  className="min-h-11 flex-none px-2.5 text-xs sm:px-3 sm:text-sm"
                >
                  About
                </TabsTrigger>
              </TabsList>

              <TabsContent value="work" className="mt-7">
                <WorkTab />
              </TabsContent>

              <TabsContent value="craft" className="mt-7">
                <Suspense fallback={null}>
                  <CraftTab />
                </Suspense>
              </TabsContent>

              <TabsContent value="about" className="mt-7">
                <Suspense fallback={null}>
                  <AboutTab />
                </Suspense>
              </TabsContent>
            </Tabs>
          </section>
        </main>

        {/* Peak-End Closing Footer */}
        <SiteFooter
          onOpenInquiry={() => setShowInquiryPicker(true)}
          onOpenResume={() => setShowResume(true)}
        />
      </div>

      {/* Floating Bottom CTA Bar */}
      {showBanner ? (
        <aside
          aria-label="Contact prompt"
          className="animate-mask-reveal fixed inset-x-0 bottom-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10"
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl border bg-background/95 p-2 pl-4 shadow-lg backdrop-blur-md">
            <p className="min-w-0 text-xs font-medium text-foreground sm:text-sm">
              Need a Custom Website or App?
            </p>

            <div className="flex shrink-0 items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                onClick={() => setShowInquiryPicker(true)}
                className="min-h-10 gap-1.5 rounded-lg px-3.5 text-xs font-medium"
              >
                <Mail className="size-3.5" />
                <span>Send me an Email</span>
              </Button>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                aria-label="Dismiss contact bar"
                className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {/* Scroll to Top */}
      <ScrollToTop hasBottomBanner={showBanner} />

      {/* Centered 3-Choice Inquiry Dialog */}
      <Dialog
        open={showInquiryPicker}
        onOpenChange={(open) => {
          setShowInquiryPicker(open)
          if (!open) setHoveredInquiry(null)
        }}
      >
        <DialogContent className="rounded-3xl p-3 sm:max-w-md">
          <DialogHeader className="px-2 pt-2">
            <DialogTitle className="text-base font-semibold tracking-tight">
              What is this regarding?
            </DialogTitle>
            <DialogDescription className="max-w-[45ch] text-xs leading-relaxed text-muted-foreground">
              Choose a topic to open Gmail with the subject pre-filled.
            </DialogDescription>
          </DialogHeader>

          <div
            className="space-y-1.5 pt-1"
            onMouseLeave={() => setHoveredInquiry(null)}
          >
            {EMAIL_INQUIRY_OPTIONS.map((option, idx) => {
              const isDimmed =
                hoveredInquiry !== null && hoveredInquiry !== option.label

              return (
                <a
                  key={option.label}
                  href={buildGmailComposeUrl(option.subject)}
                  target="_blank"
                  rel="noreferrer"
                  style={{ animationDelay: `${idx * 40}ms` }}
                  onMouseEnter={() => setHoveredInquiry(option.label)}
                  onClick={() => {
                    setHoveredInquiry(null)
                    setShowInquiryPicker(false)
                  }}
                  className={`animate-mask-reveal group flex min-h-12 items-center justify-between gap-3 rounded-xl border bg-card px-3.5 py-3 transition-all duration-150 hover:border-foreground/30 hover:bg-accent/50 focus-visible:outline-2 focus-visible:outline-ring ${
                    isDimmed ? 'opacity-60' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium tabular-nums text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {option.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {option.hint}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )
            })}
          </div>
        </DialogContent>
      </Dialog>

      {/* Resume Viewer Dialog */}
      {showResume ? (
        <Suspense fallback={null}>
          <ResumeDialog open={showResume} onOpenChange={setShowResume} />
        </Suspense>
      ) : null}
    </div>
  )
}

export default App
