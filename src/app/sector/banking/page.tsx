'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';

export default function BankingSectorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
              <Icon name="account_balance" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                Banking Service Hub & Token Pass
              </h1>
              <p className="text-xs text-on-surface-variant">
                Skip branch queues for Account Services, KYC, Loans, and Forex.
              </p>
            </div>
          </div>
          <Link
            href="/book-token?orgId=org-bank-001&branchId=branch-bank-mg"
            className="px-5 py-3 rounded-xl bg-primary text-on-primary text-xs font-bold self-start sm:self-auto"
          >
            Book Bank Token →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'Account Services & KYC', wait: '~12 min' },
            { name: 'Loan & Credit Desk', wait: '~20 min' },
            { name: 'Foreign Exchange', wait: '~15 min' },
          ].map((svc) => (
            <div
              key={svc.name}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40"
            >
              <div className="font-bold text-sm">{svc.name}</div>
              <div className="text-xs text-secondary font-semibold mt-1">
                Est. turn: {svc.wait}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
