import Link from 'next/link';

const WATERWAYS = [
  { flag: '🇵🇦', name: 'Panama Canal', stat: '13,404 transits/yr' },
  { flag: '🇪🇬', name: 'Suez Canal', stat: '12,758 transits/yr' },
  { flag: '🇹🇷', name: 'Bosporus', stat: '45,000+ transits/yr' },
  { flag: '🇸🇬', name: 'Malacca Strait', stat: '83,000+ transits/yr' },
  { flag: '🌍', name: 'Cape of Good Hope', stat: '20,000+ vessels/yr' },
  { flag: '🇩🇪', name: 'Kiel Canal', stat: '32,000 transits/yr' },
  { flag: '🇨🇦', name: 'Saint Lawrence', stat: '4,000 transits/yr' },
];

const VALUE_PROPS = [
  {
    icon: '⚡',
    title: 'Automated Filing',
    desc: '11 AI agents handle document generation, validation, and submission across all 7 waterways automatically.',
  },
  {
    icon: '⏰',
    title: 'Deadline Alerts',
    desc: 'Escalating alerts at 120h → 100h → 96h for Panama-style windows. Never miss a critical filing window again.',
  },
  {
    icon: '✅',
    title: 'Pre-Submission Validation',
    desc: 'Up to 26-rule engines catch errors before they reach the authority portal — eliminating the 30–40% first-transit failure rate.',
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen text-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        <div className="inline-block bg-blue-900/40 border border-blue-700/50 text-blue-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          Maritime Compliance Automation Platform
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Seven Waterways.
          <br />
          <span className="text-blue-400">One Platform.</span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10">
          CanalClear automates compliance filing for all 7 critical maritime waterways.
          No missed deadlines. No per-transit fees. No paperwork.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/pricing"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
          >
            View Pricing
          </Link>
          <Link
            href="https://canalclear.org/demo/dashboard"
            className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
          >
            Live Demo
          </Link>
        </div>
      </section>

      {/* Waterways grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-center text-slate-500 text-sm font-semibold uppercase tracking-wider mb-8">
          Complete coverage across all critical waterways
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {WATERWAYS.map((w) => (
            <div
              key={w.name}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-center"
            >
              <div className="text-3xl mb-2">{w.flag}</div>
              <div className="text-white text-sm font-medium">{w.name}</div>
              <div className="text-slate-500 text-xs mt-1">{w.stat}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUE_PROPS.map((item) => (
            <div
              key={item.title}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-white text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h2 className="text-4xl font-bold mb-4">Start automating compliance today</h2>
        <p className="text-slate-400 text-lg mb-8">
          No per-transit fees. No long-term contracts. Cancel anytime.
        </p>
        <Link
          href="/pricing"
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-xl transition-colors text-lg"
        >
          See Plans &amp; Pricing
        </Link>
      </section>
    </main>
  );
}
