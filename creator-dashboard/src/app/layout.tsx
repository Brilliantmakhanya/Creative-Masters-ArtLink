import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Creator Dashboard",
  description: "Track your earnings and manage your creative business",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
