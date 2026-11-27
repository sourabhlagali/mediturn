'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { useAuthStore } from '@/lib/store/auth-store';
import { useQueueStore } from '@/lib/store/queue-store';

export default function CustomerDashboardPage() {
  const user = useAuthStore((s) => s.user);
  const tokens = useQueueStore((s) => s.tokens);
  const customerId = user?.id || 'demo-customer-001';
  const myTokens = tokens.filter((t) => t.customer_id === customerId);
  const active = myTokens.filter(
    (t) => !['completed', 'cancelled'].includes(t.status)
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-[11px] font-bold mb-1.5">
              Customer Portal
            </span>
            <h1 className="text-2xl font-bold text-on-surface">
              Welcome, {user?.full_name || 'Rajesh Kumar (Demo)'}
            </h1>
            <p className="text-xs text-on-surface-variant mt-1">
              {active.length} active token(s) today • Live sync enabled
            </p>
          </div>
          <Link
            href="/book-token"
            className="px-5 py-3 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors self-start sm:self-auto"
          >
            + Book New Token
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/explore"
            className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 hover:border-primary/50 transition-all"
          >
            <span className="material-symbols-outlined text-primary text-2xl">
              domain
            </span>
            <h2 className="font-bold text-sm mt-2">Explore Organizations</h2>
            <p className="text-xs text-on-surface-variant mt-1">
              Hospitals, banks, government & temples
            </p>
          </Link>
          <Link
            href="/queue-tracking"
            className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 hover:border-primary/50 transition-all"
          >
            <span className="material-symbols-outlined text-secondary text-2xl">
              sensors
            </span>
            <h2 className="font-bold text-sm mt-2">Live Queue Tracking</h2>
            <p className="text-xs text-on-surface-variant mt-1">
              Watch your turn & counter assignment
            </p>
          </Link>
          <Link
            href="/staff/workspace"
            className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 hover:border-primary/50 transition-all"
          >
            <span className="material-symbols-outlined text-tertiary text-2xl">
              desktop_windows
            </span>
            <h2 className="font-bold text-sm mt-2">Staff Terminal</h2>
            <p className="text-xs text-on-surface-variant mt-1">
              Test calling tokens from staff view
            </p>
          </Link>
        </div>

        {active.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Your Active Passes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active.map((t) => (
                <Link
                  key={t.id}
                  href={`/token-pass/${t.id}`}
                  className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 hover:shadow-md transition-all flex items-center justify-between"
                >
                  <div>
                    <div className="text-2xl font-extrabold text-primary">
                      #{t.token_number}
                    </div>
                    <div className="text-xs text-on-surface-variant mt-0.5">
                      {t.service_name || t.service_id}
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-primary text-xs font-bold uppercase">
                    {t.status}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
