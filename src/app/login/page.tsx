'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { useAuthStore } from '@/lib/store/auth-store';
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '@/lib/demo-data';
import type { UserRole } from '@/types/queue';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [roleTab, setRoleTab] = useState<'patient' | 'staff'>('patient');
  const [email, setEmail] = useState('patient@demo.mediturn.app');
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);

  const redirectForRole = (role: UserRole) => {
    switch (role) {
      case 'staff':
        return '/staff/workspace';
      case 'org_admin':
        return '/admin/dashboard';
      case 'super_admin':
        return '/admin/dashboard';
      default:
        return '/dashboard';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      const profile = await login(email, password);
      router.push(redirectForRole(profile.role));
    } catch {
      // Error is stored in auth store
    }
  };

  const handleQuickDemo = async (demoEmail: string) => {
    clearError();
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
    try {
      const profile = await login(demoEmail, DEMO_PASSWORD);
      router.push(redirectForRole(profile.role));
    } catch {
      // Handled by store
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md flex flex-col gap-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary text-[11px] font-semibold mb-2">
              <span className="material-symbols-outlined text-[14px]">
                verified_user
              </span>
              <span>MediTurn Universal Gateway</span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface tracking-tight">
              Welcome Back to MediTurn
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Access your live queue tokens, counter controls, or organization
              dashboard.
            </p>
          </div>

          {/* Role Switcher */}
          <div className="bg-surface-container-high p-1 rounded-xl flex items-center">
            <button
              type="button"
              onClick={() => {
                setRoleTab('patient');
                setEmail('patient@demo.mediturn.app');
                clearError();
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                roleTab === 'patient'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                personal_injury
              </span>
              <span>Citizen / Patient</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRoleTab('staff');
                setEmail('staff@demo.mediturn.app');
                clearError();
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                roleTab === 'staff'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                stethoscope
              </span>
              <span>Staff & Admin</span>
            </button>
          </div>

          {/* Login Card */}
          <form
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-outline-variant/40 flex flex-col gap-4"
          >
            {error && (
              <div className="p-3 rounded-xl bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">
                  error
                </span>
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-email"
                className="text-xs font-semibold text-on-surface"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
                placeholder="name@demo.mediturn.app"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-password"
                className="text-xs font-semibold text-on-surface"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:bg-primary-container transition-colors disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? 'Signing in...' : 'Sign In to MediTurn'}
            </button>
          </form>

          {/* One-Click Demo Accounts */}
          <div className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/40 flex flex-col gap-2.5">
            <div className="text-xs font-bold text-on-surface uppercase tracking-wider">
              One-Click Hackathon Demo Accounts (pw: {DEMO_PASSWORD})
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleQuickDemo(acc.email)}
                  className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors cursor-pointer"
                >
                  <div className="text-xs font-bold text-primary capitalize">
                    {acc.role.replace('_', ' ')}
                  </div>
                  <div className="text-[11px] text-on-surface-variant truncate">
                    {acc.full_name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-on-surface-variant">
            Want to browse without signing in?{' '}
            <Link href="/explore" className="text-primary font-semibold hover:underline">
              Explore live queues →
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
