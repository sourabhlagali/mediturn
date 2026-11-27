'use client';

import Link from 'next/link';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';

export default function TempleSectorPage() {
  const slots = [
    { name: 'Morning Suprabhatam Darshan', time: '06:00 AM – 08:30 AM', density: 'Moderate' },
    { name: 'Mid-Day Archana Slot', time: '11:00 AM – 01:00 PM', density: 'Low' },
    { name: 'Evening Maha Aarti Pass', time: '06:30 PM – 08:00 PM', density: 'High' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
              <Icon name="temple_hindu" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                Temple Darshan & Aarti Crowd Pass
              </h1>
              <p className="text-xs text-on-surface-variant">
                Timed-entry darshan slots with anonymous crowd density estimates.
              </p>
            </div>
          </div>
          <Link
            href="/explore"
            className="px-5 py-3 rounded-xl bg-primary text-on-primary text-xs font-bold self-start sm:self-auto"
          >
            Explore All Queues →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {slots.map((slot) => (
            <div
              key={slot.name}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 flex flex-col gap-2"
            >
              <div className="font-bold text-sm">{slot.name}</div>
              <div className="text-xs text-on-surface-variant">{slot.time}</div>
              <span className="self-start px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-[11px] font-bold">
                Density: {slot.density}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
