import Link from 'next/link';

const DEMOS = [
  {
    flag: '🇵🇦',
    name: 'Panama Canal',
    href: 'https://canalclear.org/demo/panama',
    desc: 'VUMPA pre-arrival package, PCSOPEP tracking, 18-rule validation engine',
    deadline: '96h hard deadline',
    risk: '$50K–$150K/day vessel burn if transit slot missed',
  },
  {
    flag: '🇪🇬',
    name: 'Suez Canal',
    href: 'https://canalclear.org/demo/suez',
    desc: '12-document SCA package, SCNT toll calculator, IMDG 42-24 validation',
    deadline: 'ISPS at 72h / 48h / 24h',
    risk: '30–40% first-transit failure rate without automation',
  },
  {
    flag: '🇹🇷',
    name: 'Bosporus',
    href: 'https://canalclear.org/demo/bosporus',
    desc: 'SP-1 filing across 3 Turkish authorities, Montreux Convention compliance',
    deadline: '24h standard / 48h DG cargo',
    risk: 'Avg rejection cost $42,000 per transit',
  },
  {
    flag: '🇸🇬',
    name: 'Strait of Malacca',
    href: 'https://canalclear.org/demo/malacca',
    desc: 'STRAITREP + digitalPORT@SG + ReCAAP ISC, 3-nation authority routing',
    deadline: 'VTIS 2h / DG cargo 24h',
    risk: 'PSC flag across Singapore, Malaysia & Indonesia',
  },
  {
    flag: '🌍',
    name: 'Cape of Good Hope',
    href: 'https://canalclear.org/demo/cape',
    desc: 'SAMSA ISPS pre-arrival, last 10 port calls, IOMOU deficiency tracking',
    deadline: '96h before port entry',
    risk: '3–7 day detention · $60K–$280K off-hire',
  },
  {
    flag: '🇩🇪',
    name: 'Kiel Canal',
    href: '#',
    desc: 'ELWIS pre-notification, WSV registration, dimensional compliance',
    deadline: '48h before lock entry',
    comingSoon: true,
  },
  {
    flag: '🇨🇦',
    name: 'Saint Lawrence',
    href: '#',
    desc: 'ECOS pre-arrival, CBSA + CBP multi-authority, Seawaymax compliance',
    deadline: '96h before first lock',
    comingSoon: true,
  },
];

export default function DemoPage() {
  return (
    <main className="min-h-screen text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Live Platform Demos</h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Explore each waterway&apos;s compliance workflow. No account required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEMOS.map((demo) => (
            <div
              key={demo.name}
              className="bg-slate-900/60 border border-slate-700 rounded-2xl p-6 flex flex-col gap-4 relative"
            >
              {demo.comingSoon && (
                <span className="absolute top-4 right-4 bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-1 rounded-full">
                  Coming Soon
                </span>
              )}
              <div className="flex items-center gap-3">
                <span className="text-3xl">{demo.flag}</span>
                <h2 className="text-white text-xl font-bold">{demo.name}</h2>
              </div>
              <p className="text-slate-400 text-sm">{demo.desc}</p>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-amber-400">⏰</span>
                  <span className="text-slate-300">{demo.deadline}</span>
                </div>
                {'risk' in demo && demo.risk && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-red-400">⚠️</span>
                    <span className="text-slate-400">{demo.risk}</span>
                  </div>
                )}
              </div>
              {demo.comingSoon ? (
                <button
                  disabled
                  className="mt-auto w-full py-2.5 px-4 rounded-xl bg-slate-800 text-slate-500 font-semibold cursor-not-allowed text-sm"
                >
                  Demo Coming Soon
                </button>
              ) : (
                <Link
                  href={demo.href}
                  className="mt-auto w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors text-sm text-center"
                >
                  Launch Demo →
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/dashboard"
            className="inline-block bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
          >
            📊 View Fleet Dashboard Demo
          </Link>
        </div>
      </div>
    </main>
  );
}
