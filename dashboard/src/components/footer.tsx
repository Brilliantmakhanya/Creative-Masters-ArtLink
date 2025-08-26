export function Footer() {
  return (
    <footer className="border-t border-muted mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-muted-enhanced">
        © {new Date().getFullYear()} Creator Platform. All rights reserved.
      </div>
    </footer>
  );
}