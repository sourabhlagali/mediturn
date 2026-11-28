'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { DEMO_ACCOUNTS } from '@/lib/demo-data';
import { useQueueStore } from '@/lib/store/queue-store';
import { useAuthStore } from '@/lib/store/auth-store';
import { useOrgStore } from '@/lib/store/org-store';

function SuperAdminDashboardContent() {
  const user = useAuthStore((s) => s.user);
  const tokens = useQueueStore((s) => s.tokens);
  const { organizations, auditLogs, toggleOrgStatus } = useOrgStore();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-bold uppercase tracking-wider mb-1">
              Platform Super-Admin • Global Overview
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold">
              MediTurn Cloud Control Plane
            </h1>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Signed in as: {user?.full_name || 'Demo Viewer'} • Public
              registration never grants super-admin access.
            </p>
          </div>
          <Link
            href="/admin/dashboard"
            className="px-4 py-2.5 rounded-xl bg-surface-container text-primary text-xs font-bold self-start sm:self-auto"
          >
            View Org Admin →
          </Link>
        </div>

        {/* Platform KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Organizations
            </div>
            <div className="text-3xl font-extrabold text-primary mt-1">
              {organizations.length}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Demo Accounts
            </div>
            <div className="text-3xl font-extrabold text-secondary mt-1">
              {DEMO_ACCOUNTS.length}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Total Tokens Today
            </div>
            <div className="text-3xl font-extrabold text-tertiary mt-1">
              {tokens.length}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              System Status
            </div>
            <div className="text-lg font-extrabold text-tertiary mt-2 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse" />
              <span>Operational (Demo)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Organization Approval & Management */}
          <section className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Organization Registry & Approvals
            </h2>
            <div className="flex flex-col gap-3">
              {organizations.map((org) => (
                <div
                  key={org.id}
                  className="p-4 rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm">{org.name}</div>
                    <div className="text-xs text-on-surface-variant">
                      Sector: <span className="uppercase">{org.type}</span> •{' '}
                      {org.contact_email}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        org.status === 'approved'
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {org.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleOrgStatus(org.id)}
                      className="px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-primary cursor-pointer"
                    >
                      {org.status === 'approved' ? 'Suspend' : 'Approve'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Audit Logs */}
          <section className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Platform Audit Log ({auditLogs.length})
            </h2>
            <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-surface-container-low text-xs"
                >
                  <div className="font-bold text-primary">{log.action}</div>
                  <div className="text-on-surface-variant mt-0.5">
                    {log.actor} → {log.target}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default function SuperAdminDashboardPage() {
  return (
    <RoleGuard
      allowedRoles={['super_admin']}
      portalName="Platform Super-Admin Console"
    >
      <SuperAdminDashboardContent />
    </RoleGuard>
  );
}
