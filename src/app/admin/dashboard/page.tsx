'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { useQueueStore } from '@/lib/store/queue-store';
import { useOrgStore } from '@/lib/store/org-store';

function OrgAdminDashboardContent() {
  const { tokens, counters, toggleCounterStatus } = useQueueStore();
  const { organizations, branches, services, addBranch, addService } =
    useOrgStore();

  const [branchName, setBranchName] = useState('');
  const [branchCity, setBranchCity] = useState('Bengaluru');
  const [svcName, setSvcName] = useState('');
  const [svcDept, setSvcDept] = useState('OPD');
  const [svcBranchId, setSvcBranchId] = useState(branches[0]?.id || '');

  const primaryOrg = organizations[0];
  const orgBranches = branches.filter((b) => b.org_id === primaryOrg?.id);
  const totalWaiting = tokens.filter((t) => t.status === 'waiting').length;
  const totalServing = tokens.filter((t) =>
    ['called', 'serving'].includes(t.status)
  ).length;
  const totalCompleted = tokens.filter((t) => t.status === 'completed').length;

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchName.trim() || !primaryOrg) return;
    addBranch({
      orgId: primaryOrg.id,
      name: branchName.trim(),
      address: 'Main Campus',
      city: branchCity.trim() || 'Bengaluru',
    });
    setBranchName('');
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!svcName.trim() || !svcBranchId) return;
    addService({
      branchId: svcBranchId,
      name: svcName.trim(),
      department: svcDept.trim() || 'General',
      avgMinutes: 10,
    });
    setSvcName('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[11px] font-bold uppercase tracking-wider mb-1">
              Organization Admin Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">
              {primaryOrg?.name}
            </h1>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Live queue telemetry, branch & service CRUD, counter controls, and
              simulated crowd analytics.
            </p>
          </div>
          <Link
            href="/staff/workspace"
            className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold self-start sm:self-auto"
          >
            Open Staff Calling Terminal →
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Total Waiting
            </div>
            <div className="text-3xl font-extrabold text-primary mt-1">
              {totalWaiting}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Active / Serving
            </div>
            <div className="text-3xl font-extrabold text-secondary mt-1">
              {totalServing}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Completed Today
            </div>
            <div className="text-3xl font-extrabold text-tertiary mt-1">
              {totalCompleted}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40">
            <div className="text-xs text-on-surface-variant font-semibold">
              Services / Branches
            </div>
            <div className="text-3xl font-extrabold text-on-surface mt-1">
              {services.length} / {branches.length}
            </div>
          </div>
        </div>

        {/* Branch & Service CRUD */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleAddBranch}
            className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-3"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Add Branch ({orgBranches.length} active)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={branchName}
                onChange={(e) => setBranchName(e.target.value)}
                placeholder="Branch name (e.g. Dental Wing)"
                className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs"
              />
              <input
                type="text"
                value={branchCity}
                onChange={(e) => setBranchCity(e.target.value)}
                placeholder="City"
                className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs"
              />
            </div>
            <button
              type="submit"
              className="self-start px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold cursor-pointer"
            >
              + Create Branch
            </button>
          </form>

          <form
            onSubmit={handleAddService}
            className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-3"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Add Service ({services.length} total)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <select
                value={svcBranchId}
                onChange={(e) => setSvcBranchId(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={svcName}
                onChange={(e) => setSvcName(e.target.value)}
                placeholder="Service name"
                className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs"
              />
              <input
                type="text"
                value={svcDept}
                onChange={(e) => setSvcDept(e.target.value)}
                placeholder="Department"
                className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs"
              />
            </div>
            <button
              type="submit"
              className="self-start px-4 py-2 rounded-xl bg-secondary text-on-secondary text-xs font-semibold cursor-pointer"
            >
              + Create Service
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Counters Management */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
              Active Counters ({counters.length})
            </h2>
            <div className="flex flex-col gap-2.5">
              {counters.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm">{c.name}</div>
                    <div className="text-xs text-on-surface-variant">
                      {c.staff_name} • {c.service_ids.length} service(s)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCounterStatus(c.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer ${
                      c.status === 'open'
                        ? 'bg-tertiary text-on-tertiary'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {c.status}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Anonymous CCTV Crowd Intelligence (Simulated Demo Feed) */}
          <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
                Anonymous Crowd Intelligence
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-[10px] font-bold uppercase">
                SIMULATED DEMO FEED
              </span>
            </div>
            <p className="text-xs text-on-surface-variant">
              Strict privacy mode: aggregate occupancy counts only. No facial
              recognition, biometrics, or individual identity tracking.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { zone: 'OPD Waiting Concourse A', occupancy: 72, status: 'Moderate' },
                { zone: 'Cardiology Wing', occupancy: 45, status: 'Normal' },
                { zone: 'Emergency Triage Bay', occupancy: 84, status: 'High Density' },
              ].map((z) => (
                <div key={z.zone} className="p-3.5 rounded-xl bg-surface-container-low">
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>{z.zone}</span>
                    <span className="text-primary">
                      {z.occupancy}% ({z.status})
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className="h-full bg-secondary rounded-full"
                      style={{ width: `${z.occupancy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function OrgAdminDashboardPage() {
  return (
    <RoleGuard
      allowedRoles={['org_admin', 'super_admin']}
      portalName="Organization Admin Dashboard"
    >
      <OrgAdminDashboardContent />
    </RoleGuard>
  );
}
