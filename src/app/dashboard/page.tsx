import Link from 'next/link';

// Static dashboard stub — replace with real data from your database
const MOCK_VESSELS = [
  { name: 'MV Atlantic Pioneer', imo: '9876543', scores: { panama: 92, suez: 78, malacca: 85 }, alert: null },
  { name: 'MV Pacific Trader', imo: '9234567', scores: { suez: 54, cape: 41 }, alert: 'ISSC expires in 22 days' },
  { name: 'MV Nordic Star', imo: '9345678', scores: { bosporus: 88, kiel: 72 }, alert: null },
];

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80 ? 'bg-green-900/40 text-green-400 border-green-700'
    : score >= 60 ? 'bg-amber-900/40 text-amber-400 border-amber-700'
    : 'bg-red-900/40 text-red-400 border-red-700';
  return (
    <span className={`inline-block px-2 py-0.5 rounded-md border text-xs font-bold ${color}`}>
      {score}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Fleet Dashboard</h1>
            <p className="text-slate-400 mt-1">Compliance scores across all active waterways</p>
          </div>
          <Link
            href="/pricing"
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            + Add Waterway
          </Link>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Vessels Monitored', value: '3', icon: '🚢' },
            { label: 'Active Waterways', value: '5', icon: '🌊' },
            { label: 'Certificates Expiring Soon', value: '1', icon: '⚠️', alert: true },
          ].map((card) => (
            <div
              key={card.label}
              className={`rounded-xl border p-5 ${
                card.alert ? 'border-amber-700 bg-amber-900/20' : 'border-slate-700 bg-slate-900/60'
              }`}
            >
              <div className="text-3xl mb-2">{card.icon}</div>
              <div className="text-2xl font-bold text-white">{card.value}</div>
              <div className="text-slate-400 text-sm">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Vessel table */}
        <div className="bg-slate-900/60 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="text-white font-semibold">Vessel Compliance Scores</h2>
          </div>
          <div className="divide-y divide-slate-800">
            {MOCK_VESSELS.map((vessel) => (
              <div key={vessel.imo} className="px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="text-white font-semibold">{vessel.name}</div>
                  <div className="text-slate-500 text-xs font-mono mt-0.5">IMO {vessel.imo}</div>
                  {vessel.alert && (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-amber-400 text-xs bg-amber-900/30 border border-amber-700/50 px-2.5 py-1 rounded-full">
                      <span>⚠️</span> {vessel.alert}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  {Object.entries(vessel.scores).map(([waterway, score]) => (
                    <div key={waterway} className="flex items-center gap-1.5">
                      <span className="text-slate-500 text-xs capitalize">{waterway}</span>
                      <ScoreBadge score={score} />
                    </div>
                  ))}
                </div>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                  View Filing →
                </button>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-slate-600 text-sm">
          This is a demo view. Connect your fleet database to see live compliance data.
        </p>
      </div>
    </main>
  );
}
