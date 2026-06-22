'use client';

import { UserMode } from '@/types';
import { clsx } from 'clsx';

interface PlanToggleProps {
  mode: UserMode;
  onChange: (mode: UserMode) => void;
}

const OPTIONS: { value: UserMode; label: string; desc: string }[] = [
  { value: 'agent-pro', label: '🏢 Agent Pro', desc: 'For shipping agents' },
  { value: 'ops-manager', label: '⚓ Ops Manager', desc: 'For fleet operators' },
];

export function PlanToggle({ mode, onChange }: PlanToggleProps) {
  return (
    <div className="flex justify-center">
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-1 flex gap-1">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={clsx(
              'px-6 py-3 rounded-lg text-sm font-semibold transition-all',
              mode === opt.value
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            )}
          >
            <div>{opt.label}</div>
            <div
              className={clsx(
                'text-xs font-normal mt-0.5',
                mode === opt.value ? 'text-blue-200' : 'text-slate-500'
              )}
            >
              {opt.desc}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
