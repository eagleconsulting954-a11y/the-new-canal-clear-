import Link from 'next/link';

interface Props {
  searchParams: { session_id?: string };
}

export default function SuccessPage({ searchParams }: Props) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 text-white">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
        <p className="text-slate-400 mb-2">
          Your CanalClear subscription is now active.
        </p>
        <p className="text-slate-500 text-sm mb-8">
          A confirmation email is on its way. Your compliance dashboard is ready.
        </p>
        {searchParams.session_id && (
          <p className="text-slate-600 text-xs font-mono mb-8 break-all">
            Ref: {searchParams.session_id}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="https://canalclear.org/dashboard"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Open Dashboard
          </Link>
          <Link
            href="/pricing"
            className="border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Add More Waterways
          </Link>
        </div>
      </div>
    </main>
  );
}
