'use client';

import { PricingPlan, UserMode } from '@/types';
import { clsx } from 'clsx';
import { CheckoutButton } from './CheckoutButton';

interface PricingCardProps {
  plan: PricingPlan;
  mode: UserMode;
  vesselCount: number;
}

export function PricingCard({ plan, mode, vesselCount }: PricingCardProps) {
  const isOpsManager = mode === 'ops-manager';
  const unitPrice = isOpsManager ? plan.opsManagerPrice : plan.agentProPrice;
  const totalPrice = isOpsManager ? unitPrice * vesselCount : unitPrice;

  return (
    <div
      className={clsx(
        'rounded-2xl border p-6 flex flex-col gap-5 relative',
        plan.popular
          ? 'border-blue-500 bg-gradient-to-b from-blue-950/40 to-slate-900/80'
          : 'border-slate-700 bg-slate-900/60',
        plan.comingSoon && 'opacity-70'
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap shadow">
            ★ BEST VALUE — SAVE 20%
          </span>
        </div>
      )}
      {plan.comingSoon && (
        <div className="absolute -top-3 right-4">
          <span className="bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-1 rounded-full">
            Coming Soon
          </span>
        </div>
      )}

      {/* Plan header */}
      <div className="flex items-start gap-3">
        <span className="text-3xl leading-none mt-0.5">{plan.flag}</span>
        <h3 className="text-white text-xl font-bold leading-tight">{plan.name}</h3>
      </div>

      {/* Price */}
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-slate-400 text-lg">$</span>
          <span className="text-5xl font-bold text-white">
            {totalPrice.toLocaleString()}
          </span>
          <span className="text-slate-400">/mo</span>
        </div>
        {isOpsManager && vesselCount > 1 && (
          <p className="text-slate-500 text-sm mt-1">
            ${unitPrice.toLocaleString()}/vessel × {vesselCount} vessels
          </p>
        )}
        {!isOpsManager && plan.id !== 'all-7' && (
          <p className="text-slate-500 text-sm mt-1">Unlimited clients</p>
        )}
        {plan.id === 'all-7' && (
          <p className="text-blue-400 text-sm mt-1 font-medium">Save 20% vs. individual plans</p>
        )}
      </div>

      {/* Feature list */}
      <ul className="flex flex-col gap-2.5 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <svg
              className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-300 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-auto pt-2">
        {plan.comingSoon ? (
          <button
            disabled
            className="w-full py-3 px-4 rounded-xl bg-slate-800 text-slate-500 font-semibold cursor-not-allowed text-sm"
          >
            Notify Me When Available
          </button>
        ) : (
          <CheckoutButton
            planId={plan.id}
            mode={mode}
            vesselCount={vesselCount}
            variant={plan.popular ? 'primary' : 'secondary'}
          />
        )}
      </div>
    </div>
  );
}
