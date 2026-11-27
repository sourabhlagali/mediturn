'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';

export default function GovSectorPage() {
  const checklist = [
    'Original Aadhaar / Government Photo ID',
    'Application Reference Slip (if renewing)',
    'Address Proof (Utility Bill / Passport)',
    '2 Passport-size Photographs (RTO / Licensing)',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
              <Icon name="assured_workload" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                Gov & RTO Service Hub & Intake Checklist
              </h1>
              <p className="text-xs text-on-surface-variant">
                Verify required documents before booking your citizen window
                token.
              </p>
            </div>
          </div>
          <Link
            href="/book-token?orgId=org-govt-001&branchId=branch-govt-main"
            className="px-5 py-3 rounded-xl bg-primary text-on-primary text-xs font-bold self-start sm:self-auto"
          >
            Book Govt Token →
          </Link>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
            Pre-Visit Document Checklist
          </h2>
          {checklist.map((item) => (
            <div
              key={item}
              className="p-3.5 rounded-xl bg-surface-container-low flex items-center gap-2.5 text-sm"
            >
              <Icon name="check_circle" className="w-5 h-5 text-tertiary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
