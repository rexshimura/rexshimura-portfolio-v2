import { Button } from '@/components/ui/button'

export function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Portfolio
      </h1>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
        Workspace initialized. Ready to build.
      </p>
      <div className="mt-6">
        <Button variant="outline" size="sm">
          Ready
        </Button>
      </div>
    </main>
  )
}

export default App
