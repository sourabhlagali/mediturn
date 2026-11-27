'use client';

import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';
import type { Token, TokenStatus, Counter } from '@/types/queue';
import { isValidTransition } from '@/types/queue';
import {
  generateSeedTokens,
  DEMO_COUNTERS,
  DEMO_SERVICES,
  DEMO_BRANCHES,
  DEMO_ORGS,
} from '@/lib/demo-data';

interface QueueState {
  tokens: Token[];
  counters: Counter[];

  // Queries
  getWaitingQueue: (branchId: string, serviceId?: string) => Token[];
  getTokenById: (id: string) => Token | undefined;
  getCustomerTokens: (customerId: string) => Token[];
  getActiveCounterToken: (counterId: string) => Token | undefined;

  // Customer actions
  bookToken: (params: {
    branchId: string;
    serviceId: string;
    customerId: string;
    bookingType: 'online' | 'walkin';
    notes?: string;
  }) => Token;

  // Staff actions
  callNext: (counterId: string) => Token | null;
  recallToken: (tokenId: string) => Token | null;
  skipToken: (tokenId: string) => Token | null;
  completeService: (tokenId: string) => Token | null;
  cancelToken: (tokenId: string) => Token | null;
  startServing: (tokenId: string) => Token | null;
  toggleCounterStatus: (counterId: string) => void;
  resetDemoQueue: () => void;

  // State helpers
  getQueueStats: (branchId: string) => {
    waiting: number;
    serving: number;
    completed: number;
    avgWaitMinutes: number;
  };
}

function generateTokenNumber(
  branchId: string,
  serviceId: string,
  existingTokens: Token[]
): string {
  const prefix = serviceId.includes('emergency')
    ? 'E'
    : serviceId.includes('bank') || branchId.includes('bank')
      ? 'B'
      : serviceId.includes('govt') || branchId.includes('govt')
        ? 'G'
        : 'A';

  const today = new Date().toISOString().slice(0, 10);
  const todayTokens = existingTokens.filter(
    (t) =>
      t.branch_id === branchId &&
      t.date === today &&
      t.token_number.startsWith(prefix)
  );
  const maxNum = todayTokens.reduce((max, t) => {
    const num = parseInt(t.token_number.split('-')[1] || '0', 10);
    return num > max ? num : max;
  }, 0);
  return `${prefix}-${String(maxNum + 1).padStart(3, '0')}`;
}

function recalcPositions(tokens: Token[], branchId: string): Token[] {
  const waitingIds = tokens
    .filter((t) => t.branch_id === branchId && t.status === 'waiting')
    .sort(
      (a, b) =>
        b.priority - a.priority || a.position_in_queue - b.position_in_queue
    )
    .map((t) => t.id);

  return tokens.map((t) => {
    const idx = waitingIds.indexOf(t.id);
    if (idx !== -1) {
      const pos = idx + 1;
      return {
        ...t,
        position_in_queue: pos,
        estimated_wait_minutes: idx * 10,
      };
    }
    return t;
  });
}

function broadcastSync() {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    const ch = new BroadcastChannel('mediturn-queue-sync');
    ch.postMessage({ type: 'QUEUE_UPDATED', ts: Date.now() });
    ch.close();
  }
}

function ensureOnline() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('Offline: queue-changing operations are disabled until reconnected.');
  }
}

function makeTokenId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `tk-${crypto.randomUUID()}`;
  }
  return `tk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useQueueStore = create<QueueState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        tokens: generateSeedTokens(),
        counters: DEMO_COUNTERS.map((c) => ({ ...c })),

        getWaitingQueue: (branchId, serviceId) => {
          return get()
            .tokens.filter(
              (t) =>
                t.branch_id === branchId &&
                t.status === 'waiting' &&
                (serviceId ? t.service_id === serviceId : true)
            )
            .sort(
              (a, b) =>
                b.priority - a.priority ||
                a.position_in_queue - b.position_in_queue
            );
        },

        getTokenById: (id) => get().tokens.find((t) => t.id === id),

        getCustomerTokens: (customerId) => {
          const today = new Date().toISOString().slice(0, 10);
          return get().tokens.filter(
            (t) => t.customer_id === customerId && t.date === today
          );
        },

        getActiveCounterToken: (counterId) => {
          return get().tokens.find(
            (t) =>
              t.counter_id === counterId &&
              (t.status === 'called' || t.status === 'serving')
          );
        },

        bookToken: ({ branchId, serviceId, customerId, bookingType, notes }) => {
          ensureOnline();
          const { tokens } = get();
          const today = new Date().toISOString().slice(0, 10);

          const existing = tokens.find(
            (t) =>
              t.customer_id === customerId &&
              t.service_id === serviceId &&
              t.date === today &&
              !['completed', 'cancelled'].includes(t.status)
          );
          if (existing) {
            throw new Error(
              `You already have an active token (${existing.token_number}) for this service today.`
            );
          }

          const tokenNumber = generateTokenNumber(branchId, serviceId, tokens);
          const waitingInBranch = tokens.filter(
            (t) => t.branch_id === branchId && t.status === 'waiting'
          ).length;
          const service = DEMO_SERVICES.find((s) => s.id === serviceId);
          const branch = DEMO_BRANCHES.find((b) => b.id === branchId);
          const org = branch
            ? DEMO_ORGS.find((o) => o.id === branch.org_id)
            : undefined;
          const avgTime = service?.avg_service_time_minutes ?? 10;

          const newToken: Token = {
            id: makeTokenId(),
            token_number: tokenNumber,
            branch_id: branchId,
            service_id: serviceId,
            customer_id: customerId,
            booking_type: bookingType,
            status: 'waiting',
            priority: service?.is_emergency_priority ? 100 : 0,
            position_in_queue: waitingInBranch + 1,
            estimated_wait_minutes: waitingInBranch * avgTime,
            notes,
            date: today,
            created_at: new Date().toISOString(),
            service_name: service?.name,
            branch_name: branch?.name,
            org_name: org?.name,
          };

          set((state) => ({
            tokens: recalcPositions([...state.tokens, newToken], branchId),
          }));
          broadcastSync();
          return newToken;
        },

        callNext: (counterId) => {
          ensureOnline();
          const { tokens, counters } = get();
          const counter = counters.find((c) => c.id === counterId);
          if (!counter || counter.status !== 'open') return null;
          const alreadyActive = tokens.some(
            (t) =>
              t.counter_id === counterId &&
              (t.status === 'called' || t.status === 'serving')
          );
          if (alreadyActive) return null;

          const nextToken = tokens
            .filter(
              (t) =>
                t.branch_id === counter.branch_id &&
                t.status === 'waiting' &&
                counter.service_ids.includes(t.service_id)
            )
            .sort(
              (a, b) =>
                b.priority - a.priority ||
                a.position_in_queue - b.position_in_queue
            )[0];

          if (!nextToken) return null;

          const now = new Date().toISOString();
          const updated: Token = {
            ...nextToken,
            status: 'called',
            counter_id: counterId,
            counter_name: counter.name,
            called_at: now,
          };

          set((state) => ({
            tokens: recalcPositions(
              state.tokens.map((t) => (t.id === nextToken.id ? updated : t)),
              counter.branch_id
            ),
            counters: state.counters.map((c) =>
              c.id === counterId ? { ...c, current_token_id: nextToken.id } : c
            ),
          }));
          broadcastSync();
          return updated;
        },

        recallToken: (tokenId) => {
          ensureOnline();
          const { tokens } = get();
          const token = tokens.find((t) => t.id === tokenId);
          if (!token || !['skipped', 'no_show', 'called'].includes(token.status))
            return null;

          const now = new Date().toISOString();
          const updated: Token = {
            ...token,
            status: 'called',
            called_at: now,
          };
          set((state) => ({
            tokens: state.tokens.map((t) => (t.id === tokenId ? updated : t)),
            counters: token.counter_id
              ? state.counters.map((c) =>
                  c.id === token.counter_id
                    ? { ...c, current_token_id: tokenId }
                    : c
                )
              : state.counters,
          }));
          broadcastSync();
          return updated;
        },

        skipToken: (tokenId) => {
          ensureOnline();
          const { tokens } = get();
          const token = tokens.find((t) => t.id === tokenId);
          if (!token || !isValidTransition(token.status, 'skipped')) return null;

          const updated: Token = { ...token, status: 'skipped' };
          set((state) => ({
            tokens: recalcPositions(
              state.tokens.map((t) => (t.id === tokenId ? updated : t)),
              token.branch_id
            ),
            counters: state.counters.map((c) =>
              c.current_token_id === tokenId
                ? { ...c, current_token_id: undefined }
                : c
            ),
          }));
          broadcastSync();
          return updated;
        },

        startServing: (tokenId) => {
          ensureOnline();
          const { tokens } = get();
          const token = tokens.find((t) => t.id === tokenId);
          if (!token || !isValidTransition(token.status, 'serving')) return null;

          const now = new Date().toISOString();
          const updated: Token = {
            ...token,
            status: 'serving',
            serving_at: now,
          };
          set((state) => ({
            tokens: state.tokens.map((t) => (t.id === tokenId ? updated : t)),
          }));
          broadcastSync();
          return updated;
        },

        completeService: (tokenId) => {
          ensureOnline();
          const { tokens } = get();
          const token = tokens.find((t) => t.id === tokenId);
          if (!token || !['called', 'serving'].includes(token.status))
            return null;

          const now = new Date().toISOString();
          const updated: Token = {
            ...token,
            status: 'completed' as TokenStatus,
            completed_at: now,
          };
          set((state) => ({
            tokens: recalcPositions(
              state.tokens.map((t) => (t.id === tokenId ? updated : t)),
              token.branch_id
            ),
            counters: state.counters.map((c) =>
              c.current_token_id === tokenId
                ? { ...c, current_token_id: undefined }
                : c
            ),
          }));
          broadcastSync();
          return updated;
        },

        cancelToken: (tokenId) => {
          ensureOnline();
          const { tokens } = get();
          const token = tokens.find((t) => t.id === tokenId);
          if (!token || ['completed', 'cancelled'].includes(token.status))
            return null;

          const now = new Date().toISOString();
          const updated: Token = {
            ...token,
            status: 'cancelled',
            cancelled_at: now,
          };
          set((state) => ({
            tokens: recalcPositions(
              state.tokens.map((t) => (t.id === tokenId ? updated : t)),
              token.branch_id
            ),
            counters: state.counters.map((c) =>
              c.current_token_id === tokenId
                ? { ...c, current_token_id: undefined }
                : c
            ),
          }));
          broadcastSync();
          return updated;
        },

        toggleCounterStatus: (counterId) => {
          set((state) => ({
            counters: state.counters.map((c) =>
              c.id === counterId
                ? { ...c, status: c.status === 'open' ? 'paused' : 'open' }
                : c
            ),
          }));
          broadcastSync();
        },

        resetDemoQueue: () => {
          set({
            tokens: generateSeedTokens(),
            counters: DEMO_COUNTERS.map((c) => ({ ...c })),
          });
          broadcastSync();
        },

        getQueueStats: (branchId) => {
          const today = new Date().toISOString().slice(0, 10);
          const tokens = get().tokens.filter(
            (t) => t.branch_id === branchId && t.date === today
          );
          const waiting = tokens.filter((t) => t.status === 'waiting').length;
          const serving = tokens.filter((t) =>
            ['called', 'serving'].includes(t.status)
          ).length;
          const completed = tokens.filter((t) => t.status === 'completed').length;
          return {
            waiting,
            serving,
            completed,
            avgWaitMinutes: waiting * 10,
          };
        },
      }),
      {
        name: 'mediturn-queue-demo',
      }
    )
  )
);
