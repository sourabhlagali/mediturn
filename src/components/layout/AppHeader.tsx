'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { useAuthStore } from '@/lib/store/auth-store';
import { useI18nStore, TRANSLATIONS } from '@/lib/store/i18n-store';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';
import { LanguageSwitcher } from '@/components/theme/LanguageSwitcher';

function subscribeOnline(cb: () => void) {
  window.addEventListener('online', cb);
  window.addEventListener('offline', cb);
  return () => {
    window.removeEventListener('online', cb);
    window.removeEventListener('offline', cb);
  };
}

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isDemoMode } = useAuthStore();
  const lang = useI18nStore((s) => s.lang);
  const t = TRANSLATIONS[lang];

  const isOnline = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true
  );

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const navLinks = [
    { href: '/', label: t.navHome, icon: 'home' },
    { href: '/explore', label: t.navExplore, icon: 'domain' },
    { href: '/book-token', label: t.navBook, icon: 'confirmation_number' },
    { href: '/queue-tracking', label: t.navTrack, icon: 'sensors' },
    { href: '/staff/workspace', label: t.navStaff, icon: 'desktop_windows' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/40">
      {!isOnline && (
        <div className="bg-error text-on-error text-xs font-semibold px-4 py-1.5 text-center flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-[16px]">wifi_off</span>
          <span>{t.offlineBanner}</span>
        </div>
      )}
      {isDemoMode && (
        <div className="bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold px-4 py-1 text-center flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
          <span>
            LOCAL DEMO MODE — Synthetic sample data with live cross-tab sync
          </span>
          <Link href="/pwa-install" className="underline ml-2">
            Install PWA
          </Link>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[22px]">
              medical_services
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg tracking-tight text-primary">
              MediTurn
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
              {t.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-surface-container text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />
          <ThemeSwitcher />
          {user ? (
            <div className="flex items-center gap-1.5">
              <Link
                href={
                  user.role === 'staff'
                    ? '/staff/workspace'
                    : user.role === 'org_admin'
                      ? '/admin/dashboard'
                      : user.role === 'super_admin'
                        ? '/super-admin/dashboard'
                        : '/dashboard'
                }
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-surface-container text-xs font-semibold text-on-surface"
              >
                <span className="material-symbols-outlined text-[16px] text-primary">
                  account_circle
                </span>
                <span className="max-w-28 truncate">{user.full_name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-2.5 py-1.5 rounded-xl bg-surface-container-high hover:bg-error-container hover:text-on-error-container text-xs font-semibold text-on-surface transition-colors cursor-pointer"
              >
                {t.signOut}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-3.5 py-2 rounded-xl bg-primary text-on-primary text-xs sm:text-sm font-semibold hover:bg-primary-container transition-colors shadow-sm"
            >
              {t.signIn}
            </Link>
          )}
        </div>
      </div>

      {/* Mobile / Tablet nav strip */}
      <nav className="xl:hidden flex items-center gap-1 overflow-x-auto px-3 pb-2">
        {navLinks.map((link) => {
          const active =
            link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">
                {link.icon}
              </span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
