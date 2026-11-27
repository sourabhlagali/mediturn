'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';
import { useQueueStore } from '@/lib/store/queue-store';

export default function OfflinePage() {
  const tokens = useQueueStore((s) => s.tokens);
  const active = tokens.filter(
    (t) => t.customer_id === 'demo-customer-001' && !['completed', 'cancelled'].includes(t.status)
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-12 flex flex-col items-center text-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-error-container text-on-error-container flex items-center justify-center">
          <Icon name="wifi_off" className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold">You Are Currently Offline</h1>
        <p className="text-sm text-on-surface-variant">
          Your saved digital passes remain viewable, but booking or modifying
          queue tokens is disabled until your connection returns.
        </p>

        {active.length > 0 && (
          <div className="w-full bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/40 text-left flex flex-col gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-secondary">
              Cached Local Token Pass
            </div>
            {active.map((t) => (
              <div key={t.id} className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-primary">
                  #{t.token_number}
                </span>
                <span className="text-xs font-semibold uppercase px-2.5 py-1 rounded-full bg-surface-container">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold cursor-pointer"
        >
          Retry Connection
        </button>
        <Link href="/" className="text-xs text-primary font-semibold hover:underline">
          Return to Homepage
        </Link>
      </main>
    </div>
  );
}
