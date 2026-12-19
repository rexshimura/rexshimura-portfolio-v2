import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react'
import { AboutTab } from '@/components/about-tab'
import { CraftTab } from '@/components/craft-tab'
import { ScrollToTop } from '@/components/scroll-to-top'
import { SiteFooter } from '@/components/site-footer'
import { ThemeToggle } from '@/components/theme-toggle'
import { WorkTab } from '@/components/work-tab'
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
  const [hoveredInquiry, setHoveredInquiry] = useState<string | null>(null)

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
      <div className="mx-auto flex min-h-svh w-full max-w-3xl flex-col px-5 pt-6 pb-28 sm:px-8 sm:pt-10 sm:pb-28">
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

              <a
                href={PROFILE.resumeUrl}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Resume
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                GitHub
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </section>

          {/* Primary Navigation Tabs (Hick's Law: 3 text-only tabs) */}
          <section className="mt-8 sm:mt-10">
            <Tabs defaultValue="work">
              <TabsList
                variant="line"
                className="w-full justify-start gap-2 border-b pb-0"
              >
                <TabsTrigger
                  value="work"
                  className="min-h-11 flex-none px-3 text-sm"
                >
                  Work
                </TabsTrigger>
                <TabsTrigger
                  value="craft"
                  className="min-h-11 flex-none px-3 text-sm"
                >
                  Craft
                </TabsTrigger>
                <TabsTrigger
                  value="about"
                  className="min-h-11 flex-none px-3 text-sm"
                >
                  About
                </TabsTrigger>
              </TabsList>

              <TabsContent value="work" className="mt-5">
                <WorkTab />
              </TabsContent>

              <TabsContent value="craft" className="mt-5">
                <CraftTab />
              </TabsContent>

              <TabsContent value="about" className="mt-5">
                <AboutTab />
              </TabsContent>
            </Tabs>
          </section>
        </main>

        {/* Peak-End Closing Footer */}
        <SiteFooter onOpenInquiry={() => setShowInquiryPicker(true)} />
      </div>

      {/* Floating Bottom CTA Bar */}
      {showBanner ? (
        <aside
          aria-label="Contact prompt"
          className="animate-mask-reveal fixed inset-x-0 bottom-4 z-40 mx-auto w-full max-w-3xl px-4 sm:px-8"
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
    </div>
  )
}

export default App
