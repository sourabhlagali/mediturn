'use client';

import { useI18nStore, LANGUAGES, type SupportedLang } from '@/lib/store/i18n-store';
import { Icon } from '@/components/ui/Icon';

export function LanguageSwitcher() {
  const { lang, setLang } = useI18nStore();

  return (
    <div className="inline-flex items-center gap-1 rounded-xl bg-surface-container px-2 py-1">
      <Icon name="translate" className="w-4 h-4 text-primary" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as SupportedLang)}
        aria-label="Select Language"
        className="bg-transparent text-xs font-semibold text-on-surface focus:outline-none cursor-pointer"
      >
        {LANGUAGES.map((l) => (
          <option
            key={l.code}
            value={l.code}
            className="bg-surface-container-lowest text-on-surface"
          >
            {l.native}
          </option>
        ))}
      </select>
    </div>
  );
}
