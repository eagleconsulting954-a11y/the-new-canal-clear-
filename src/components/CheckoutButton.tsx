'use client';

import { useState } from 'react';
import { WaterwayId, UserMode } from '@/types';
import { clsx } from 'clsx';

interface CheckoutButtonProps {
  planId: WaterwayId;
  mode: UserMode;
  vesselCount?: number;
  variant?: 'primary' | 'secondary';
  label?: string;
}

export function CheckoutButton({
  planId,
  mode,
  vesselCount = 1,
  variant = 'primary',
  label,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, mode, vesselCount }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Connection failed. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handleCheckout}
        disabled={loading}
        className={clsx(
          'w-full py-3.5 px-4 rounded-xl font-semibold transition-all text-sm',
          loading && 'opacity-70 cursor-not-allowed',
          variant === 'primary'
            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30'
            : 'bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 text-white'
        )}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Redirecting to Stripe...
          </span>
        ) : (
          label ?? 'Subscribe Now'
        )}
      </button>
      {error && (
        <p className="text-red-400 text-xs mt-2 text-center">{error}</p>
      )}
    </div>
  );
}
