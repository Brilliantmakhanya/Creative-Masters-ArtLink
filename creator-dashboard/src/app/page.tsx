import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-enhanced">Creator Dashboard</h1>
        <p className="text-muted-foreground">Go to the dashboard page.</p>
        <Link href="/dashboard" className="inline-block px-4 py-2 rounded-md bg-accent text-accent-foreground">Open Dashboard</Link>
      </div>
    </main>
  )
}
