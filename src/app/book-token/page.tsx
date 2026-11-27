'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppHeader } from '@/components/layout/AppHeader';
import {
  DEMO_ORGS,
  getBranchesForOrg,
  getServicesForBranch,
} from '@/lib/demo-data';
import { useQueueStore } from '@/lib/store/queue-store';
import { useAuthStore } from '@/lib/store/auth-store';

function BookTokenContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const user = useAuthStore((s) => s.user);
  const { bookToken, getWaitingQueue } = useQueueStore();

  const initialOrgId = searchParams.get('orgId') || DEMO_ORGS[0].id;
  const initialBranches = getBranchesForOrg(initialOrgId);
  const initialBranchId =
    searchParams.get('branchId') || initialBranches[0]?.id || '';

  const [orgId, setOrgId] = useState(initialOrgId);
  const [branchId, setBranchId] = useState(initialBranchId);
  const [serviceId, setServiceId] = useState(() => {
    const svcs = getServicesForBranch(initialBranchId);
    return svcs[0]?.id || '';
  });
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  const branches = getBranchesForOrg(orgId);
  const services = getServicesForBranch(branchId);
  const selectedService = services.find((s) => s.id === serviceId);
  const waitingCount = branchId ? getWaitingQueue(branchId, serviceId).length : 0;

  const handleOrgChange = (newOrgId: string) => {
    setOrgId(newOrgId);
    const nextBranches = getBranchesForOrg(newOrgId);
    const nextBranchId = nextBranches[0]?.id || '';
    setBranchId(nextBranchId);
    const nextServices = getServicesForBranch(nextBranchId);
    setServiceId(nextServices[0]?.id || '');
    setError(null);
  };

  const handleBranchChange = (newBranchId: string) => {
    setBranchId(newBranchId);
    const nextServices = getServicesForBranch(newBranchId);
    setServiceId(nextServices[0]?.id || '');
    setError(null);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!branchId || !serviceId) {
      setError('Please select a branch and service.');
      return;
    }
    try {
      const customerId = user?.id || 'demo-customer-001';
      const token = bookToken({
        branchId,
        serviceId,
        customerId,
        bookingType: 'online',
        notes: notes.trim() || undefined,
      });
      router.push(`/token-pass/${token.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to book token.');
    }
  };

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">
          Book a Digital Queue Token
        </h1>
        <p className="text-sm text-on-surface-variant mt-1">
          Select an organization, branch, and service. Waiting times are live
          estimates, not guarantees.
        </p>
      </div>

      <form
        onSubmit={handleBook}
        className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 shadow-sm flex flex-col gap-5"
      >
        {error && (
          <div className="p-3.5 rounded-xl bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* Organization */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            1. Organization
          </label>
          <select
            value={orgId}
            onChange={(e) => handleOrgChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            {DEMO_ORGS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name} ({o.type})
              </option>
            ))}
          </select>
        </div>

        {/* Branch */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            2. Branch / Location
          </label>
          <select
            value={branchId}
            onChange={(e) => handleBranchChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} — {b.city}
              </option>
            ))}
          </select>
        </div>

        {/* Service */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            3. Select Service
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {services.map((svc) => {
              const selected = svc.id === serviceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setServiceId(svc.id);
                    setError(null);
                  }}
                  className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                    selected
                      ? 'bg-primary-fixed border-primary text-on-primary-fixed shadow-sm'
                      : 'bg-surface-container-low border-outline-variant/40 text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm">{svc.name}</span>
                    {svc.is_emergency_priority && (
                      <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-[10px] font-bold uppercase">
                        Priority
                      </span>
                    )}
                  </div>
                  <div className="text-xs opacity-80 mt-1">
                    {svc.department} • ~{svc.avg_service_time_minutes} min/turn
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Telemetry Summary */}
        {selectedService && (
          <div className="p-4 rounded-xl bg-surface-container flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-on-surface-variant">
                Currently waiting for {selectedService.name}:
              </span>{' '}
              <span className="font-bold text-primary">
                {waitingCount} ahead
              </span>
            </div>
            <div>
              <span className="text-on-surface-variant">Estimated wait:</span>{' '}
              <span className="font-bold text-secondary">
                ~{waitingCount * selectedService.avg_service_time_minutes} mins
              </span>
            </div>
          </div>
        )}

        {/* Optional Notes */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            4. Visit Notes (Optional)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Follow-up consultation or senior citizen assistance"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-primary text-on-primary font-bold text-sm hover:bg-primary-container transition-colors shadow-md cursor-pointer flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">
            confirmation_number
          </span>
          <span>Confirm & Generate Digital Token</span>
        </button>
      </form>
    </main>
  );
}

export default function BookTokenPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <Suspense
        fallback={
          <div className="p-10 text-center text-sm text-on-surface-variant">
            Loading booking form...
          </div>
        }
      >
        <BookTokenContent />
      </Suspense>
    </div>
  );
}
