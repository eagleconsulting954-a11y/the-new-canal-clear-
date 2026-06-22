'use client';

import { useState } from 'react';
import { PricingCard } from '@/components/PricingCard';
import { PlanToggle } from '@/components/PlanToggle';
import { PLANS } from '@/lib/plans';
import { UserMode } from '@/types';

export default function PricingPage() {
  const [mode, setMode] = useState<UserMode>('agent-pro');
  const [vesselCount, setVesselCount] = useState(1);

  const bundlePlan = PLANS.find((p) => p.id === 'all-7')!;
  const individualPlans = PLANS.filter((p) => p.id !== 'all-7');

  return (
    <main className="min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            No per-transit fees. No surprises. Cancel anytime.
          </p>
        </div>

        {/* Mode toggle */}
        <PlanToggle mode={mode} onChange={setMode} />

        {/* Vessel count (Ops Manager only) */}
        {mode === 'ops-manager' && (
          <div className="flex items-center justify-center gap-4 mt-6">
            <label className="text-slate-300 font-medium">Vessels in fleet:</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setVesselCount((v) => Math.max(1, v - 1))}
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 text-white font-bold hover:bg-slate-700 transition-colors"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                max={500}
                value={vesselCount}
                onChange={(e) =>
                  setVesselCount(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="w-16 rounded-lg bg-slate-800 border border-slate-600 text-white px-2 py-1.5 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => setVesselCount((v) => Math.min(500, v + 1))}
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 text-white font-bold hover:bg-slate-700 transition-colors"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Bundle — featured */}
        <div className="mt-10 max-w-2xl mx-auto">
          <PricingCard plan={bundlePlan} mode={mode} vesselCount={vesselCount} />
        </div>

        {/* Individual waterway plans */}
        <div className="mt-12">
          <p className="text-center text-slate-500 text-xs font-semibold uppercase tracking-widest mb-8">
            — or choose individual waterways —
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {individualPlans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                mode={mode}
                vesselCount={vesselCount}
              />
            ))}
          </div>
        </div>

        {/* Trust signals */}
        <div className="mt-20 border-t border-slate-800 pt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: '🔒',
              title: 'Secure Payments',
              desc: 'Powered by Stripe. PCI-DSS Level 1 compliant. AES-256 encryption at rest.',
            },
            {
              icon: '🔄',
              title: 'Cancel Anytime',
              desc: 'No long-term contracts. Downgrade or cancel your subscription at any time.',
            },
            {
              icon: '💳',
              title: 'All Major Cards',
              desc: 'Visa, Mastercard, Amex, Discover. ACH bank transfer available on request.',
            },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
