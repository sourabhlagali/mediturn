'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { useAuthStore } from '@/lib/store/auth-store';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';
import type { UserRole } from '@/types/queue';

const emptySubscribe = () => () => {};

interface RoleGuardProps {
  allowedRoles: UserRole[];
  portalName: string;
  children: React.ReactNode;
}

export function RoleGuard({
  allowedRoles,
  portalName,
  children,
}: RoleGuardProps) {
  const user = useAuthStore((s) => s.user);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center p-6 text-sm text-on-surface-variant">
          Verifying session access...
        </main>
      </div>
    );
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 shadow-md text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-error-container text-on-error-container flex items-center justify-center">
              <Icon name="verified_user" className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold">
              {user ? 'Insufficient Permissions' : 'Sign In Required'}
            </h1>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {user
                ? `Your current role (${user.role.replace('_', ' ')}) does not have access to ${portalName}.`
                : `You must sign in with an authorized account (${allowedRoles
                    .map((r) => r.replace('_', ' '))
                    .join(', ')}) to access ${portalName}.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 w-full pt-1">
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors"
              >
                Go to Sign In
              </Link>
              <Link
                href="/"
                className="px-4 py-2.5 rounded-xl bg-surface-container text-on-surface text-xs font-semibold"
              >
                Back Home
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return <>{children}</>;
}
