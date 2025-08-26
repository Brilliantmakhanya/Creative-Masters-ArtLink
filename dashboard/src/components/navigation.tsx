"use client";

import Link from "next/link";

export function Navigation() {
  return (
    <nav className="bg-background/80 backdrop-blur-sm border-b border-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-enhanced">Creator</Link>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/dashboard" className="text-muted-enhanced hover:text-foreground">Dashboard</Link>
          <Link href="/dashboard/analytics" className="text-muted-enhanced hover:text-foreground">Analytics</Link>
          <Link href="/dashboard/transactions" className="text-muted-enhanced hover:text-foreground">Transactions</Link>
        </div>
      </div>
    </nav>
  );
}