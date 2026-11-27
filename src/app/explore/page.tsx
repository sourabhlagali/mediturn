'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { DEMO_ORGS, getBranchesForOrg, getServicesForBranch } from '@/lib/demo-data';
import { useQueueStore } from '@/lib/store/queue-store';
import type { OrgType } from '@/types/queue';

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get('type') as OrgType | 'all') || 'all';
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [query, setQuery] = useState('');
  const getQueueStats = useQueueStore((s) => s.getQueueStats);

  const filters = [
    { id: 'all', label: 'All Sectors', icon: 'apps' },
    { id: 'hospital', label: 'Hospitals', icon: 'local_hospital' },
    { id: 'bank', label: 'Banks', icon: 'account_balance' },
    { id: 'government', label: 'Government', icon: 'assured_workload' },
    { id: 'temple', label: 'Temples', icon: 'temple_hindu' },
  ];

  const filteredOrgs = DEMO_ORGS.filter((org) => {
    const matchesType = selectedType === 'all' || org.type === selectedType;
    const matchesQuery =
      !query.trim() ||
      org.name.toLowerCase().includes(query.toLowerCase()) ||
      (org.description ?? '').toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">
            Explore Organizations & Live Queues
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Browse active branches, check current wait estimates, and book your
            digital token.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hospital, bank, office..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Sector Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filters.map((f) => {
          const active = selectedType === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedType(f.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container border border-outline-variant/40'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {f.icon}
              </span>
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Organization Cards */}
      {filteredOrgs.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-10 text-center border border-outline-variant/40">
          <span className="material-symbols-outlined text-4xl text-outline mb-2">
            domain_disabled
          </span>
          <p className="font-semibold text-on-surface">
            No sample organizations match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedType('all');
              setQuery('');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold cursor-pointer"
          >
            Show All Organizations
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredOrgs.map((org) => {
            const branches = getBranchesForOrg(org.id);
            return (
              <div
                key={org.id}
                className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      {org.type}
                    </span>
                    <h2 className="text-lg font-bold text-on-surface">
                      {org.name}
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {org.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {branches.map((branch) => {
                    const stats = getQueueStats(branch.id);
                    const services = getServicesForBranch(branch.id);
                    return (
                      <div
                        key={branch.id}
                        className="p-4 rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-semibold text-sm text-on-surface">
                            {branch.name}
                          </div>
                          <div className="text-xs text-on-surface-variant mt-0.5">
                            {branch.address}, {branch.city} • {services.length}{' '}
                            services
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-[11px] font-semibold">
                            <span className="text-primary">
                              {stats.waiting} waiting
                            </span>
                            <span className="text-secondary">
                              {stats.serving} serving
                            </span>
                            <span className="text-on-surface-variant">
                              Est. wait: ~{stats.avgWaitMinutes} min
                            </span>
                          </div>
                        </div>
                        <Link
                          href={`/book-token?orgId=${org.id}&branchId=${branch.id}`}
                          className="shrink-0 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors text-center"
                        >
                          Book Token →
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default function ExplorePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <Suspense
        fallback={
          <div className="p-10 text-center text-sm text-on-surface-variant">
            Loading organizations...
          </div>
        }
      >
        <ExploreContent />
      </Suspense>
    </div>
  );
}
