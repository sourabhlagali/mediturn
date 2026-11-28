'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';
import { useQueueStore } from '@/lib/store/queue-store';
import { useAuthStore } from '@/lib/store/auth-store';
import { DEMO_BRANCHES, DEMO_ORGS, DEMO_SERVICES } from '@/lib/demo-data';

export default function QueueTrackingPage() {
  const user = useAuthStore((s) => s.user);
  const { tokens, counters, cancelToken } = useQueueStore();
  const [actionError, setActionError] = useState<string | null>(null);
  const customerId = user?.id || 'demo-customer-001';

  const myTokens = tokens.filter((t) => t.customer_id === customerId);
  const activeTokens = myTokens.filter(
    (t) => !['completed', 'cancelled'].includes(t.status)
  );
  const pastTokens = myTokens.filter((t) =>
    ['completed', 'cancelled'].includes(t.status)
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">
              Live Queue Tracking
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Real-time updates when staff calls your token in another tab or
              terminal.
            </p>
          </div>
          <Link
            href="/book-token"
            className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold self-start sm:self-auto"
          >
            + Book Another Token
          </Link>
        </div>

        {actionError && (
          <div className="p-3.5 rounded-xl bg-error-container text-on-error-container text-xs font-semibold">
            {actionError}
          </div>
        )}

        {/* Active Tokens */}
        {activeTokens.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-10 text-center border border-outline-variant/40 flex flex-col items-center gap-3">
            <Icon name="hourglass_empty" className="w-10 h-10 text-outline" />
            <h2 className="font-bold text-base">No Active Queue Tokens</h2>
            <p className="text-xs text-on-surface-variant max-w-sm">
              You don&apos;t have any active tokens right now. Book one to see
              live position tracking here.
            </p>
            <Link
              href="/book-token"
              className="mt-1 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold"
            >
              Book Token Now
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {activeTokens.map((token) => {
              const branch = DEMO_BRANCHES.find((b) => b.id === token.branch_id);
              const org = branch
                ? DEMO_ORGS.find((o) => o.id === branch.org_id)
                : undefined;
              const service = DEMO_SERVICES.find(
                (s) => s.id === token.service_id
              );
              const counter = counters.find((c) => c.id === token.counter_id);
              const ahead = tokens.filter(
                (t) =>
                  t.branch_id === token.branch_id &&
                  t.status === 'waiting' &&
                  (t.priority > token.priority ||
                    (t.priority === token.priority &&
                      t.position_in_queue < token.position_in_queue))
              ).length;
              const currentlyServing = tokens.find(
                (t) =>
                  t.branch_id === token.branch_id &&
                  (t.status === 'serving' || t.status === 'called')
              );

              const isCalled =
                token.status === 'called' || token.status === 'serving';

              return (
                <div
                  key={token.id}
                  className={`rounded-2xl p-6 border shadow-sm flex flex-col gap-4 transition-all ${
                    isCalled
                      ? 'bg-tertiary-container text-on-tertiary-container border-tertiary'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                        {org?.name} • {branch?.name}
                      </span>
                      <h2 className="text-3xl font-extrabold mt-1">
                        Token #{token.token_number}
                      </h2>
                      <div className="text-xs opacity-85 mt-0.5">
                        {service?.name}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-full bg-surface-container text-primary text-xs font-bold uppercase">
                        {token.status.replace('_', ' ')}
                      </span>
                      {counter && (
                        <div className="text-xs font-bold mt-1.5">
                          Proceed to: {counter.name}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-surface-container-low text-on-surface">
                      <div className="text-[11px] text-on-surface-variant">
                        Now Serving
                      </div>
                      <div className="text-base font-bold text-primary">
                        {currentlyServing
                          ? `#${currentlyServing.token_number}`
                          : '—'}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-surface-container-low text-on-surface">
                      <div className="text-[11px] text-on-surface-variant">
                        Ahead of You
                      </div>
                      <div className="text-base font-bold text-secondary">
                        {token.status === 'waiting' ? ahead : 0}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-surface-container-low text-on-surface">
                      <div className="text-[11px] text-on-surface-variant">
                        Est. Wait
                      </div>
                      <div className="text-base font-bold">
                        {token.status === 'waiting'
                          ? `~${token.estimated_wait_minutes ?? 10}m`
                          : 'Now'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/token-pass/${token.id}`}
                      className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold"
                    >
                      View QR Pass
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setActionError(null);
                        try {
                          cancelToken(token.id);
                        } catch (err) {
                          setActionError(
                            err instanceof Error ? err.message : 'Unable to cancel token.'
                          );
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-error-container text-on-error-container text-xs font-semibold cursor-pointer"
                    >
                      Cancel Token
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Past Tokens */}
        {pastTokens.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Today&apos;s Completed / Cancelled Tokens
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pastTokens.map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-sm">#{t.token_number}</div>
                    <div className="text-xs text-on-surface-variant">
                      {t.service_name || t.service_id}
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-xs font-semibold capitalize">
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
