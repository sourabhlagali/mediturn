'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { Icon } from '@/components/ui/Icon';
import { useQueueStore } from '@/lib/store/queue-store';
import { DEMO_BRANCHES, DEMO_SERVICES } from '@/lib/demo-data';

function StaffWorkspaceContent() {
  const {
    tokens,
    counters,
    callNext,
    startServing,
    recallToken,
    skipToken,
    completeService,
    bookToken,
    toggleCounterStatus,
    resetDemoQueue,
  } = useQueueStore();

  const [selectedCounterId, setSelectedCounterId] = useState(counters[0]?.id || 'counter-1');
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  const counter = counters.find((c) => c.id === selectedCounterId) || counters[0];
  const branch = DEMO_BRANCHES.find((b) => b.id === counter?.branch_id);

  const activeToken = tokens.find(
    (t) =>
      t.counter_id === counter?.id &&
      (t.status === 'called' || t.status === 'serving')
  );

  const waitingQueue = tokens
    .filter(
      (t) =>
        t.branch_id === counter?.branch_id &&
        t.status === 'waiting' &&
        counter.service_ids.includes(t.service_id)
    )
    .sort(
      (a, b) =>
        b.priority - a.priority || a.position_in_queue - b.position_in_queue
    );

  const skippedQueue = tokens.filter(
    (t) =>
      t.branch_id === counter?.branch_id &&
      (t.status === 'skipped' || t.status === 'no_show') &&
      counter.service_ids.includes(t.service_id)
  );

  const completedCount = tokens.filter(
    (t) => t.branch_id === counter?.branch_id && t.status === 'completed'
  ).length;

  const notify = (msg: string) => {
    setBannerMsg(msg);
    setTimeout(() => setBannerMsg(null), 3500);
  };

  const runSafe = (fn: () => void) => {
    try {
      fn();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Action failed.');
    }
  };

  const handleCallNext = () => {
    if (activeToken) {
      notify(`Finish or skip #${activeToken.token_number} before calling next.`);
      return;
    }
    runSafe(() => {
      const called = callNext(counter.id);
      if (called) {
        notify(`Called Token #${called.token_number} to ${counter.name}`);
      } else {
        notify('No waiting tokens for this counter (or counter paused).');
      }
    });
  };

  const handleWalkIn = () => {
    const firstServiceId = counter.service_ids[0];
    if (!firstServiceId) return;
    runSafe(() => {
      const tk = bookToken({
        branchId: counter.branch_id,
        serviceId: firstServiceId,
        customerId: `walkin-${Date.now()}`,
        bookingType: 'walkin',
      });
      notify(`Issued Walk-in Token #${tk.token_number}`);
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {bannerMsg && (
          <div className="p-3.5 rounded-xl bg-primary text-on-primary text-xs font-bold flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2">
              <Icon name="volume_up" className="w-4.5 h-4.5" />
              <span>{bannerMsg}</span>
            </div>
            <span className="opacity-80">{counter?.name}</span>
          </div>
        )}

        {/* Top Counter Controls */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-secondary">
              Staff / Counter Operator Workspace
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-on-surface mt-0.5">
              {counter?.name} • {branch?.name}
            </h1>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Operator: {counter?.staff_name || 'Assigned Staff'} • Status:{' '}
              <strong className="uppercase">{counter?.status}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={counter?.id}
              onChange={(e) => setSelectedCounterId(e.target.value)}
              aria-label="Select Counter"
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs font-semibold text-on-surface"
            >
              {counters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => toggleCounterStatus(counter.id)}
              className="px-3.5 py-2 rounded-xl bg-surface-container text-xs font-bold text-primary hover:bg-surface-container-high cursor-pointer"
            >
              {counter?.status === 'open' ? 'Pause Break' : 'Resume Counter'}
            </button>

            <button
              type="button"
              onClick={handleWalkIn}
              className="px-3.5 py-2 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:opacity-90 cursor-pointer"
            >
              + Walk-In Token
            </button>

            <button
              type="button"
              onClick={() => {
                resetDemoQueue();
                notify('Demo queue reset to initial seed state.');
              }}
              className="px-3.5 py-2 rounded-xl bg-surface-container-high text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              Reset Demo
            </button>
          </div>
        </div>

        {/* Main Split: Active Console + Waiting Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Active Token Calling Console */}
          <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Current Token Console
              </span>
              <span className="text-xs font-semibold text-on-surface-variant">
                Completed today: <strong>{completedCount}</strong>
              </span>
            </div>

            {activeToken ? (
              <div className="p-6 rounded-2xl bg-surface-container-low border-l-4 border-primary flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-primary">
                    #{activeToken.token_number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-tertiary text-on-tertiary text-xs font-bold uppercase">
                    {activeToken.status}
                  </span>
                </div>
                <div className="text-xs text-on-surface-variant">
                  Service:{' '}
                  <strong className="text-on-surface">
                    {DEMO_SERVICES.find((s) => s.id === activeToken.service_id)
                      ?.name || activeToken.service_id}
                  </strong>{' '}
                  • Mode:{' '}
                  <strong className="uppercase">
                    {activeToken.booking_type}
                  </strong>
                </div>
                {activeToken.notes && (
                  <div className="text-xs bg-surface-container-lowest p-2.5 rounded-lg">
                    Notes: {activeToken.notes}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-surface-container-low text-center flex flex-col items-center gap-2">
                <Icon name="person_search" className="w-10 h-10 text-outline" />
                <div className="font-bold text-sm">Counter Idle</div>
                <div className="text-xs text-on-surface-variant">
                  Click &ldquo;Call Next&rdquo; to call the next waiting token.
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCallNext}
                className="col-span-2 py-3.5 rounded-xl bg-primary text-on-primary font-bold text-sm hover:bg-primary-container transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Icon name="campaign" className="w-4.5 h-4.5" />
                <span>Call Next ({waitingQueue.length} waiting)</span>
              </button>

              {activeToken && activeToken.status === 'called' && (
                <button
                  type="button"
                  onClick={() =>
                    runSafe(() => {
                      startServing(activeToken.id);
                      notify(`Now serving #${activeToken.token_number}`);
                    })
                  }
                  className="py-3 rounded-xl bg-secondary text-on-secondary font-bold text-xs cursor-pointer"
                >
                  Start Serving
                </button>
              )}

              {activeToken && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      runSafe(() => {
                        recallToken(activeToken.id);
                        notify(`Recalled #${activeToken.token_number}`);
                      })
                    }
                    className="py-3 rounded-xl bg-surface-container text-primary font-bold text-xs cursor-pointer"
                  >
                    Recall Token
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      runSafe(() => {
                        skipToken(activeToken.id);
                        notify(`Skipped #${activeToken.token_number}`);
                      })
                    }
                    className="py-3 rounded-xl bg-error-container text-on-error-container font-bold text-xs cursor-pointer"
                  >
                    Skip Token
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      runSafe(() => {
                        completeService(activeToken.id);
                        notify(`Completed #${activeToken.token_number}`);
                      })
                    }
                    className="col-span-2 py-3 rounded-xl bg-tertiary text-on-tertiary font-bold text-xs cursor-pointer"
                  >
                    Complete Service ✓
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Waiting Queue List */}
          <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
                Waiting Queue ({waitingQueue.length})
              </h2>
              <span className="text-[11px] text-secondary font-semibold">
                Emergency priority sorted first
              </span>
            </div>

            {waitingQueue.length === 0 ? (
              <div className="p-8 text-center text-xs text-on-surface-variant bg-surface-container-low rounded-xl">
                No tokens currently waiting for this counter.
              </div>
            ) : (
              <div className="flex flex-col gap-2.5 max-h-96 overflow-y-auto">
                {waitingQueue.map((tk, i) => (
                  <div
                    key={tk.id}
                    className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-surface-container text-primary text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <div className="font-bold text-sm text-on-surface">
                          #{tk.token_number}
                          {tk.priority >= 100 && (
                            <span className="ml-2 px-2 py-0.5 rounded-full bg-error text-on-error text-[10px]">
                              EMERGENCY
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-on-surface-variant">
                          {DEMO_SERVICES.find((s) => s.id === tk.service_id)
                            ?.name || tk.service_id}{' '}
                          • {tk.booking_type}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-secondary">
                      ~{tk.estimated_wait_minutes ?? i * 10}m
                    </span>
                  </div>
                ))}
              </div>
            )}

            {skippedQueue.length > 0 && (
              <div className="pt-2 border-t border-outline-variant/40 flex flex-col gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Skipped / No-Show ({skippedQueue.length})
                </h3>
                {skippedQueue.map((tk) => (
                  <div
                    key={tk.id}
                    className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between text-xs"
                  >
                    <span className="font-bold">#{tk.token_number}</span>
                    <button
                      type="button"
                      onClick={() =>
                        runSafe(() => {
                          recallToken(tk.id);
                          notify(`Recalled skipped token #${tk.token_number}`);
                        })
                      }
                      className="px-3 py-1 rounded-lg bg-primary text-on-primary font-semibold cursor-pointer"
                    >
                      Recall
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function StaffWorkspacePage() {
  return (
    <RoleGuard
      allowedRoles={['staff', 'org_admin', 'super_admin']}
      portalName="Staff Calling Terminal"
    >
      <StaffWorkspaceContent />
    </RoleGuard>
  );
}
