'use client';

import { useEffect, useState } from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { Icon } from '@/components/ui/Icon';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function PwaInstallPage() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedMsg, setInstalledMsg] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setInstalledMsg(
      choice.outcome === 'accepted'
        ? 'MediTurn has been added to your home screen!'
        : 'Installation dismissed.'
    );
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-10 flex flex-col gap-6">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-xs font-bold mb-2">
            Progressive Web App (PWA)
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Install MediTurn on Your Device
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            MediTurn works directly in your browser without downloading, or you
            can install it for instant home-screen access.
          </p>
        </div>

        {installedMsg && (
          <div className="p-4 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed text-sm font-semibold">
            {installedMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Android / Desktop Chrome */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Icon name="android" className="w-5 h-5" />
              <span>Android & Desktop (Chrome / Edge)</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Tap the Install button below when prompted by your browser, or use
              the browser menu → <strong>Install MediTurn</strong>.
            </p>
            {deferredPrompt ? (
              <button
                type="button"
                onClick={handleInstall}
                className="mt-auto py-3 rounded-xl bg-primary text-on-primary text-xs font-bold cursor-pointer"
              >
                Install MediTurn App
              </button>
            ) : (
              <div className="mt-auto p-3 rounded-xl bg-surface-container-low text-[11px] text-on-surface-variant">
                If the native install prompt isn&apos;t shown, open your browser
                menu (⋮) and tap <strong>Add to Home screen</strong> /{' '}
                <strong>Install app</strong>.
              </div>
            )}
          </div>

          {/* iOS Safari */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/40 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-secondary font-bold">
              <Icon name="phone_iphone" className="w-5 h-5" />
              <span>iPhone & iPad (Safari)</span>
            </div>
            <ol className="text-xs text-on-surface-variant space-y-2 list-decimal list-inside">
              <li>
                Open MediTurn in <strong>Safari</strong>.
              </li>
              <li>
                Tap the <strong>Share</strong> icon (square with upward arrow)
                at the bottom bar.
              </li>
              <li>
                Scroll down and tap <strong>Add to Home Screen</strong>.
              </li>
              <li>
                Tap <strong>Add</strong> in the top-right corner.
              </li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
