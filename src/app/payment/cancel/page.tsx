import Link from 'next/link';

export default function CancelPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 text-white">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">↩️</div>
        <h1 className="text-3xl font-bold mb-4">Payment Cancelled</h1>
        <p className="text-slate-400 mb-8">
          No worries — your card was not charged. Return to pricing whenever
          you&apos;re ready.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/pricing"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Back to Pricing
          </Link>
          <Link
            href="/"
            className="border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
