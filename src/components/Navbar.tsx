import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">⚓</span>
          <span className="text-white font-bold text-xl tracking-tight">CanalClear</span>
        </Link>
        <div className="flex items-center gap-5">
          <Link
            href="/demo"
            className="text-slate-400 hover:text-white transition-colors text-sm font-medium hidden sm:block"
          >
            Demo
          </Link>
          <Link
            href="/dashboard"
            className="text-slate-400 hover:text-white transition-colors text-sm font-medium hidden sm:block"
          >
            Dashboard
          </Link>
          <Link
            href="/pricing"
            className="text-slate-400 hover:text-white transition-colors text-sm font-medium hidden sm:block"
          >
            Pricing
          </Link>
          <Link
            href="https://canalclear.org/knowledge-base"
            className="text-slate-400 hover:text-white transition-colors text-sm font-medium hidden md:block"
          >
            Docs
          </Link>
          <Link
            href="/pricing"
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
