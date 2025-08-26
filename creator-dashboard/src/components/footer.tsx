export function Footer() {
  return (
    <footer className="border-t border-muted mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-muted-foreground flex items-center justify-between">
        <p>© {new Date().getFullYear()} Creato. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-enhanced">Privacy</a>
          <a href="#" className="hover:text-enhanced">Terms</a>
          <a href="#" className="hover:text-enhanced">Support</a>
        </div>
      </div>
    </footer>
  )
}