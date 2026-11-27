'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { useQueueStore } from '@/lib/store/queue-store';
import { Icon } from '@/components/ui/Icon';

export default function NotificationsPage() {
  const tokens = useQueueStore((s) => s.tokens);
  const myTokens = tokens.filter((t) => t.customer_id === 'demo-customer-001');

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center">
            <Icon name="notifications" className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Notifications & Queue Alerts</h1>
            <p className="text-xs text-on-surface-variant">
              In-app queue updates only (SMS/email delivery is not simulated as
              sent in demo mode).
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {myTokens.map((t) => (
            <Link
              key={t.id}
              href={`/token-pass/${t.id}`}
              className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-between gap-3 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3">
                <Icon
                  name="notifications_active"
                  className="w-5 h-5 text-secondary"
                />
                <div>
                  <div className="font-bold text-sm">
                    Token #{t.token_number} — Status: {t.status.toUpperCase()}
                  </div>
                  <div className="text-xs text-on-surface-variant">
                    {t.service_name || t.service_id} •{' '}
                    {t.counter_name
                      ? `Assigned to ${t.counter_name}`
                      : `Queue position #${t.position_in_queue}`}
                  </div>
                </div>
              </div>
              <span className="text-xs font-semibold text-primary">View →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
