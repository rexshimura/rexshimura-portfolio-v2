import { ArrowUpRight, Download } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { PROFILE } from '@/data/portfolio'

interface ResumeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SKILL_GROUPS = [
  {
    label: 'Languages',
    items: 'JavaScript, TypeScript, Python, SQL, C, C++, C#, Java, Bash, Shell, HTML, CSS',
  },
  {
    label: 'Frameworks & Libraries',
    items: 'React, Next.js, Vite, Vue, Inertia.js, React Native, Expo, Node.js, Laravel, Django, Flask, Tailwind CSS, Bootstrap',
  },
  {
    label: 'Databases, Cloud & APIs',
    items: 'MongoDB, PostgreSQL, MySQL, Firebase, Firestore, Supabase, AWS, Vercel, REST APIs, Xendit API, Groq AI, Gemini AI',
  },
  {
    label: 'Tools & Workflow',
    items: 'Git, GitHub, VS Code, JetBrains IDEs, Figma, Qt Designer, Notion, Trello, ClickUp',
  },
  {
    label: 'Networking & Hardware',
    items: 'IP Subnetting, VLSM, Arduino UNO, Raspberry Pi, ESP32, Hardware Sensors',
  },
] as const

const EXPERIENCE_ITEMS = [
  {
    title: 'Project Ensemble — Full Stack Developer & Architect',
    period: 'Present',
    bullets: [
      'Architected and developed the Jobs & Gigs Marketplace module for a collaborative video editing platform.',
      'Engineered real-time communication workflows, dynamic feed systems, and role-based user authentication and management.',
    ],
  },
  {
    title: 'ERP System for BCJ Logistics Company — Full Stack Developer',
    period: '2025 – 2026',
    bullets: [
      'Designed and built a web-based enterprise resource planning platform to automate requisition, inventory tracking, and procurement workflows.',
      'Replaced manual spreadsheet tracking with a centralized, role-based web system to reduce manual entry errors and streamline supply chain approvals.',
    ],
  },
  {
    title: 'CookMate AI (Web App) — Co-Developer & UI/UX',
    period: '2025',
    bullets: [
      'Developed an AI-powered recipe assistant integrating RESTful NLP endpoints via the Groq API to generate and customize personalized recipes.',
      'Built a responsive single-page frontend using React.js (Vite) and Tailwind CSS for fast, intuitive user interaction across devices.',
    ],
  },
] as const

const EDUCATION_ITEMS = [
  {
    degree: 'Bachelor of Science in Information Technology',
    period: 'September 2023 – Present',
    school: 'Cebu Technological University – Cebu City, Philippines',
    note: null,
  },
  {
    degree: 'Senior High School — Information and Communications Technology (ICT) Strand',
    period: '2021 – 2023',
    school: 'Asian Institute of Computer Studies – Capitol Site, Cebu City, Philippines',
    note: 'With High Honors · Programmer of the Year',
  },
] as const

export function ResumeDialog({ open, onOpenChange }: ResumeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl p-4 sm:max-w-3xl sm:p-6">
        <DialogHeader className="border-b pb-4 pr-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-lg font-semibold tracking-tight text-foreground">
                John Paul P. Mahilom
              </DialogTitle>
              <DialogDescription className="text-xs leading-relaxed text-muted-foreground tabular-nums">
                Mabolo, Cebu City, Philippines · +63 949 160 2609 · {PROFILE.email}
              </DialogDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.resumeUrl}
                download="John_Paul_P._Mahilom_Resume.pdf"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Download className="size-3.5" />
                <span>Download PDF</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              >
                <span>Open PDF</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>
        </DialogHeader>

        <div className="thin-scrollbar max-h-[68svh] space-y-6 overflow-y-auto pr-1 pt-2">
          <section className="space-y-1.5">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Professional Summary
            </h3>
            <p className="max-w-[72ch] text-sm leading-relaxed text-foreground/90">
              Detail-oriented BS Information Technology student and Full Stack Developer experienced
              in JavaScript, TypeScript, React, Node.js, REST APIs, and relational/NoSQL databases.
              Proven ability to architect and deliver end-to-end web applications, automate
              workflows, and collaborate effectively in remote development environments. Seeking a
              Software Engineering Internship to contribute clean, maintainable code to production
              projects.
            </p>
          </section>

          <section className="space-y-2.5 border-t pt-5">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Technical Skills
            </h3>
            <dl className="space-y-2 rounded-2xl border bg-card p-3.5 text-sm">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1 border-b pb-2 last:border-b-0 last:pb-0 sm:grid-cols-[180px_1fr] sm:gap-3"
                >
                  <dt className="text-xs font-medium text-muted-foreground">{group.label}</dt>
                  <dd className="text-xs leading-relaxed text-foreground">{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3 border-t pt-5">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Key Projects &amp; Development Experience
            </h3>
            <div className="space-y-3">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={item.title} className="rounded-2xl border bg-card p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-medium text-foreground">{item.title}</h4>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-2 max-w-[72ch] list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 border-t pt-5">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Education
            </h3>
            <div className="space-y-2.5">
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.degree} className="rounded-2xl border bg-card p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-medium text-foreground">{edu.degree}</h4>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{edu.school}</p>
                  {edu.note ? (
                    <p className="mt-1 text-xs font-medium text-foreground/85">{edu.note}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
