'use client';

import { Suspense, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';
import { useQueueStore } from '@/lib/store/queue-store';
import { DEMO_BRANCHES, DEMO_ORGS, DEMO_SERVICES } from '@/lib/demo-data';

function TokenPassContent() {
  const params = useParams<{ id: string }>();
  const { tokens, counters, cancelToken } = useQueueStore();
  const [actionError, setActionError] = useState<string | null>(null);
  const token = tokens.find((t) => t.id === params.id);

  if (!token) {
    return (
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <AppHeader />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-3">
          <Icon name="confirmation_number" className="w-10 h-10 text-outline" />
          <h1 className="text-xl font-bold">Token Not Found</h1>
          <p className="text-sm text-on-surface-variant">
            This token may have expired or been cleared in demo mode.
          </p>
          <Link
            href="/book-token"
            className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold"
          >
            Book a New Token
          </Link>
        </main>
      </div>
    );
  }

  const branch = DEMO_BRANCHES.find((b) => b.id === token.branch_id);
  const org = branch
    ? DEMO_ORGS.find((o) => o.id === branch.org_id)
    : undefined;
  const service = DEMO_SERVICES.find((s) => s.id === token.service_id);
  const counter = counters.find((c) => c.id === token.counter_id);

  const isCalled = token.status === 'called' || token.status === 'serving';
  const qrPayload = JSON.stringify({
    tokenId: token.id,
    tokenNumber: token.token_number,
    branchId: token.branch_id,
    date: token.date,
  });

  const statusBadgeColors: Record<string, string> = {
    waiting: 'bg-surface-container text-primary',
    called: 'bg-tertiary-fixed text-on-tertiary-fixed animate-pulse',
    serving: 'bg-tertiary text-on-tertiary',
    completed: 'bg-secondary-fixed text-on-secondary-fixed',
    cancelled: 'bg-error-container text-on-error-container',
    skipped: 'bg-error-container text-on-error-container',
    no_show: 'bg-error-container text-on-error-container',
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-8 flex flex-col gap-5">
        {isCalled && (
          <div className="p-4 rounded-2xl bg-tertiary text-on-tertiary shadow-md flex items-center gap-3">
            <Icon name="notifications_active" className="w-8 h-8 animate-bounce" />
            <div>
              <div className="font-bold text-sm uppercase tracking-wide">
                It&apos;s Your Turn!
              </div>
              <div className="text-xs opacity-90">
                Please proceed to{' '}
                <strong>{counter?.name || token.counter_name || 'Assigned Counter'}</strong>
                .
              </div>
            </div>
          </div>
        )}

        <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-lg flex flex-col items-center gap-5">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              MediTurn Digital Pass
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                statusBadgeColors[token.status] || 'bg-surface-container'
              }`}
            >
              {token.status.replace('_', ' ')}
            </span>
          </div>

          <div className="w-full rounded-2xl bg-surface-container-low p-6 text-center relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
            <div className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
              Token Number
            </div>
            <div className="text-5xl font-extrabold text-primary my-2 tracking-tight">
              #{token.token_number}
            </div>
            <div className="text-sm font-semibold text-on-surface">
              {service?.name || token.service_name}
            </div>
            <div className="text-xs text-on-surface-variant mt-0.5">
              {org?.name || token.org_name} • {branch?.name || token.branch_name}
            </div>
          </div>

          {/* QR Code */}
          <div className="p-4 bg-white rounded-2xl shadow-inner border border-outline-variant/30">
            <QRCodeSVG value={qrPayload} size={160} level="M" />
          </div>
          <p className="text-[11px] text-on-surface-variant text-center">
            Show this QR pass at the check-in kiosk or counter when called.
          </p>

          <div className="w-full grid grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded-xl bg-surface-container-low">
              <div className="text-[11px] text-on-surface-variant">
                Queue Position
              </div>
              <div className="text-lg font-bold text-primary">
                {token.status === 'waiting' ? `#${token.position_in_queue}` : '—'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low">
              <div className="text-[11px] text-on-surface-variant">
                Estimated Wait
              </div>
              <div className="text-lg font-bold text-secondary">
                {token.status === 'waiting'
                  ? `~${token.estimated_wait_minutes ?? 10} min`
                  : token.status === 'called' || token.status === 'serving'
                    ? 'Now'
                    : '—'}
              </div>
            </div>
          </div>

          {actionError && (
            <div className="w-full p-3 rounded-xl bg-error-container text-on-error-container text-xs font-semibold">
              {actionError}
            </div>
          )}

          <div className="w-full flex flex-col sm:flex-row gap-2.5 pt-2">
            <Link
              href="/queue-tracking"
              className="flex-1 py-3 rounded-xl bg-primary text-on-primary text-xs font-bold text-center hover:bg-primary-container transition-colors"
            >
              Track Live Queue
            </Link>
            {!['completed', 'cancelled'].includes(token.status) && (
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
                className="flex-1 py-3 rounded-xl bg-error-container text-on-error-container text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Cancel Token
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function TokenPassPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-surface text-on-surface text-sm">
          Loading token pass...
        </div>
      }
    >
      <TokenPassContent />
    </Suspense>
  );
}
