'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';
import { LanguageSwitcher } from '@/components/theme/LanguageSwitcher';
import { Icon } from '@/components/ui/Icon';

export default function SettingsPage() {
  const [largeText, setLargeText] = useState(false);
  const [soundAlerts, setSoundAlerts] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center">
            <Icon name="settings" className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              Settings & Accessibility Preferences
            </h1>
            <p className="text-xs text-on-surface-variant">
              Customize theme, display language, and queue alert preferences.
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-sm">Appearance Theme</div>
              <div className="text-xs text-on-surface-variant">
                Switch between Light, Dark, or System mode
              </div>
            </div>
            <ThemeSwitcher />
          </div>

          <div className="border-t border-outline-variant/30 pt-4 flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-sm">Display Language</div>
              <div className="text-xs text-on-surface-variant">
                Supports English, Hindi, Kannada, Tamil, Telugu, Marathi & Bengali
              </div>
            </div>
            <LanguageSwitcher />
          </div>

          <div className="border-t border-outline-variant/30 pt-4 flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-sm">Large Token Readability</div>
              <div className="text-xs text-on-surface-variant">
                Prefer high-visibility numeric pass display
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                largeText
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              {largeText ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="border-t border-outline-variant/30 pt-4 flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-sm">In-App Turn Alerts</div>
              <div className="text-xs text-on-surface-variant">
                Show visual alerts when your token is called
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSoundAlerts((v) => !v)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                soundAlerts
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              {soundAlerts ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
