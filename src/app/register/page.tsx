'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';

export default function RegisterPage() {
  const [accountType, setAccountType] = useState<'customer' | 'org'>('customer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [orgName, setOrgName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md flex flex-col gap-5">
          <div>
            <h1 className="text-2xl font-bold">Create a MediTurn Account</h1>
            <p className="text-xs text-on-surface-variant mt-1">
              Public sign-up creates a Customer account (or submits an Organization
              application for Super-Admin approval).
            </p>
          </div>

          <div className="bg-surface-container-high p-1 rounded-xl flex items-center">
            <button
              type="button"
              onClick={() => {
                setAccountType('customer');
                setSubmitted(false);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                accountType === 'customer'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Citizen / Customer
            </button>
            <button
              type="button"
              onClick={() => {
                setAccountType('org');
                setSubmitted(false);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                accountType === 'org'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Register Organization
            </button>
          </div>

          {submitted ? (
            <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 text-center flex flex-col items-center gap-3">
              <Icon name="check_circle" className="w-10 h-10 text-tertiary" />
              <h2 className="font-bold text-base">
                {accountType === 'customer'
                  ? 'Demo Registration Recorded'
                  : 'Organization Application Submitted (Pending Approval)'}
              </h2>
              <p className="text-xs text-on-surface-variant">
                In Local Demo Mode, use the one-click demo accounts on the Sign
                In page to test all features immediately.
              </p>
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold"
              >
                Go to Sign In →
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 shadow-sm flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm"
                />
              </div>
              {accountType === 'org' && (
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g., City Care Clinic"
                    className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm"
                  />
                </div>
              )}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold cursor-pointer"
              >
                {accountType === 'customer'
                  ? 'Create Customer Account'
                  : 'Submit Organization for Review'}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
