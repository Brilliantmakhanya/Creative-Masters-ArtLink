"use client"

import Link from "next/link"

export function Navigation() {
  return (
    <nav className="w-full border-b border-muted bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl text-enhanced">Creato</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/dashboard" className="text-muted-foreground hover:text-enhanced">Dashboard</Link>
          <Link href="/about" className="text-muted-foreground hover:text-enhanced">About</Link>
        </div>
      </div>
    </nav>
  )
}