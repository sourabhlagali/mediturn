'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Organization, Branch, Service } from '@/types/queue';
import { DEMO_ORGS, DEMO_BRANCHES, DEMO_SERVICES } from '@/lib/demo-data';

export interface AuditEntry {
  id: string;
  action: string;
  actor: string;
  target: string;
  created_at: string;
}

interface OrgState {
  organizations: Organization[];
  branches: Branch[];
  services: Service[];
  auditLogs: AuditEntry[];

  addBranch: (params: { orgId: string; name: string; address: string; city: string }) => void;
  addService: (params: { branchId: string; name: string; department: string; avgMinutes: number; isEmergency?: boolean }) => void;
  toggleOrgStatus: (orgId: string) => void;
  recordAudit: (action: string, actor: string, target: string) => void;
}

export const useOrgStore = create<OrgState>()(
  persist(
    (set) => ({
      organizations: DEMO_ORGS,
      branches: DEMO_BRANCHES,
      services: DEMO_SERVICES,
      auditLogs: [
        {
          id: 'audit-1',
          action: 'ORG_APPROVED',
          actor: 'System Administrator',
          target: 'MediTurn City Hospital',
          created_at: new Date().toISOString(),
        },
        {
          id: 'audit-2',
          action: 'DEMO_SEED_INITIALIZED',
          actor: 'System',
          target: 'Local Demo Environment',
          created_at: new Date().toISOString(),
        },
      ],

      addBranch: ({ orgId, name, address, city }) => {
        const newBranch: Branch = {
          id: `branch-${Date.now()}`,
          org_id: orgId,
          name,
          address,
          city,
          state: 'Karnataka',
          is_active: true,
          created_at: new Date().toISOString(),
        };
        set((s) => ({
          branches: [...s.branches, newBranch],
          auditLogs: [
            {
              id: `audit-${Date.now()}`,
              action: 'BRANCH_CREATED',
              actor: 'Org Admin',
              target: name,
              created_at: new Date().toISOString(),
            },
            ...s.auditLogs,
          ],
        }));
      },

      addService: ({ branchId, name, department, avgMinutes, isEmergency }) => {
        const newSvc: Service = {
          id: `svc-${Date.now()}`,
          branch_id: branchId,
          name,
          department,
          avg_service_time_minutes: avgMinutes,
          is_active: true,
          is_emergency_priority: Boolean(isEmergency),
          sort_order: 10,
        };
        set((s) => ({
          services: [...s.services, newSvc],
          auditLogs: [
            {
              id: `audit-${Date.now()}`,
              action: 'SERVICE_CREATED',
              actor: 'Org Admin',
              target: name,
              created_at: new Date().toISOString(),
            },
            ...s.auditLogs,
          ],
        }));
      },

      toggleOrgStatus: (orgId) => {
        set((s) => {
          const target = s.organizations.find((o) => o.id === orgId);
          const nextStatus = target?.status === 'approved' ? 'suspended' : 'approved';
          return {
            organizations: s.organizations.map((o) =>
              o.id === orgId ? { ...o, status: nextStatus } : o
            ),
            auditLogs: [
              {
                id: `audit-${Date.now()}`,
                action: `ORG_${nextStatus.toUpperCase()}`,
                actor: 'Super Admin',
                target: target?.name || orgId,
                created_at: new Date().toISOString(),
              },
              ...s.auditLogs,
            ],
          };
        });
      },

      recordAudit: (action, actor, target) => {
        set((s) => ({
          auditLogs: [
            {
              id: `audit-${Date.now()}`,
              action,
              actor,
              target,
              created_at: new Date().toISOString(),
            },
            ...s.auditLogs,
          ],
        }));
      },
    }),
    { name: 'mediturn-org-demo' }
  )
);
