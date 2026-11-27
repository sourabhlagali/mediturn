'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { useQueueStore } from '@/lib/store/queue-store';
import { DEMO_ORGS } from '@/lib/demo-data';

export default function HomePage() {
  const tokens = useQueueStore((s) => s.tokens);
  const waitingCount = tokens.filter((t) => t.status === 'waiting').length;
  const servingToken = tokens.find(
    (t) => t.branch_id === 'branch-hosp-opd' && t.status === 'serving'
  );
  const sampleCustomerToken = tokens.find(
    (t) => t.id === 'tk-customer-current'
  );

  const industries = [
    {
      type: 'hospital',
      title: 'Hospitals & Clinics',
      desc: 'OPD, Cardiology, Lab Diagnostics & Priority Emergency Triage.',
      icon: 'local_hospital',
      badge: 'Priority Triage',
    },
    {
      type: 'bank',
      title: 'Banks & Financial',
      desc: 'Account Services, Loan Desks, KYC & Forex Token Queues.',
      icon: 'account_balance',
      badge: 'Desk Routing',
    },
    {
      type: 'government',
      title: 'Government Offices',
      desc: 'Certificates, RTO, Trade Licenses & Citizen Service Windows.',
      icon: 'assured_workload',
      badge: 'Intake Checklist',
    },
    {
      type: 'temple',
      title: 'Temples & Religious',
      desc: 'Darshan Slots, Aarti Crowd Passes & High-Volume Queue Flow.',
      icon: 'temple_hindu',
      badge: 'Crowd Pass',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-container text-primary text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
              <span>SMART QUEUE ECOSYSTEM • HACKATHON DEMO</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface leading-[1.1]">
              Your Time.{' '}
              <span className="text-primary">Your Turn Is.</span>
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Skip crowded waiting rooms. Book a verified digital queue token
              for hospitals, banks, government offices, and temples—and track
              your turn in real time from any device.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/book-token"
                className="px-6 py-3.5 rounded-xl bg-primary text-on-primary font-semibold text-sm shadow-md hover:bg-primary-container transition-all flex items-center gap-2"
              >
                <span>Get Your Token</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/explore"
                className="px-6 py-3.5 rounded-xl bg-surface-container-low text-primary font-semibold text-sm hover:bg-surface-container transition-all flex items-center gap-2 border border-outline-variant/50"
              >
                <span className="material-symbols-outlined text-[18px]">
                  domain
                </span>
                <span>Explore Organizations</span>
              </Link>
              <Link
                href="/staff/workspace"
                className="px-5 py-3.5 rounded-xl bg-surface-container-lowest text-on-surface font-semibold text-sm hover:bg-surface-container transition-all flex items-center gap-2 border border-outline-variant/50"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  desktop_windows
                </span>
                <span>Staff Terminal</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-on-surface-variant text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-tertiary">
                  verified_user
                </span>
                <span>Zero-PII Token Architecture</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  devices
                </span>
                <span>Desktop & Mobile PWA</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  sync
                </span>
                <span>Live Cross-Tab Queue Sync</span>
              </div>
            </div>
          </div>

          {/* Live Digital Queue Token Preview Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 bg-gradient-to-tr from-secondary-container/40 via-primary-fixed/30 to-tertiary-fixed/40 rounded-3xl blur-xl opacity-80" />
              <div className="relative bg-surface-container-lowest p-6 rounded-2xl shadow-xl border border-outline-variant/40 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[22px]">
                      confirmation_number
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      MediTurn Live Pass
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-[11px] text-secondary font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping" />
                    <span>LIVE</span>
                  </div>
                </div>

                <div className="bg-surface-container-low rounded-xl p-5 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-primary-container" />
                  <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
                    Sample Active Token
                  </span>
                  <span className="text-5xl font-extrabold text-primary tracking-tight my-1.5">
                    #{sampleCustomerToken?.token_number ?? 'A-024'}
                  </span>
                  <span className="text-xs text-secondary font-bold">
                    MediTurn City Hospital • OPD General Medicine
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-surface-container p-3 rounded-xl flex flex-col">
                    <span className="text-[11px] text-on-surface-variant font-medium">
                      Now Serving
                    </span>
                    <span className="text-xl font-bold text-primary">
                      #{servingToken?.token_number ?? 'A-023'}
                    </span>
                  </div>
                  <div className="bg-surface-container p-3 rounded-xl flex flex-col">
                    <span className="text-[11px] text-on-surface-variant font-medium">
                      Total Waiting
                    </span>
                    <span className="text-xl font-bold text-secondary">
                      {waitingCount} tokens
                    </span>
                  </div>
                </div>

                <Link
                  href="/queue-tracking"
                  className="w-full py-2.5 rounded-xl bg-primary-fixed text-on-primary-fixed text-xs font-bold text-center hover:opacity-90 transition-opacity"
                >
                  Open Live Queue Tracker →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-on-surface">
                Built for Every Essential Queue
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Select a sector to explore live branches and book a token.
              </p>
            </div>
            <Link
              href="/explore"
              className="text-sm font-semibold text-primary hover:underline"
            >
              View all ({DEMO_ORGS.length} demo orgs) →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((ind) => (
              <Link
                key={ind.type}
                href={`/explore?type=${ind.type}`}
                className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/40 hover:border-primary/50 hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-surface-container text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[24px]">
                      {ind.icon}
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-secondary text-[11px] font-semibold">
                    {ind.badge}
                  </span>
                </div>
                <h3 className="font-bold text-base text-on-surface">
                  {ind.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {ind.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Hackathon Quick Role Switcher */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-lg font-bold text-on-surface">
                  Try All 4 User Roles Instantly
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Open Customer in one browser tab and Staff Terminal in another
                  to see live synchronization.
                </p>
              </div>
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold self-start sm:self-auto"
              >
                Open Universal Login →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <Link
                href="/dashboard"
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <div className="font-bold text-primary">1. Customer / Patient</div>
                <div className="text-on-surface-variant mt-0.5">
                  Explore, book token, QR pass, live tracking
                </div>
              </Link>
              <Link
                href="/staff/workspace"
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <div className="font-bold text-secondary">
                  2. Staff / Counter Operator
                </div>
                <div className="text-on-surface-variant mt-0.5">
                  Call Next, Start Serving, Recall, Skip, Complete
                </div>
              </Link>
              <Link
                href="/admin/dashboard"
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <div className="font-bold text-tertiary">
                  3. Organization Admin
                </div>
                <div className="text-on-surface-variant mt-0.5">
                  Branches, services, counters, CCTV demo & BI
                </div>
              </Link>
              <Link
                href="/login"
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <div className="font-bold text-on-surface">
                  4. Platform Super Admin
                </div>
                <div className="text-on-surface-variant mt-0.5">
                  Sign in via demo role credentials
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant/40 bg-surface-container-lowest py-6 text-center text-xs text-on-surface-variant">
        MediTurn Smart Queue Platform • Local Demo Mode • Built for Hackathon
        Demonstration
      </footer>
    </div>
  );
}
