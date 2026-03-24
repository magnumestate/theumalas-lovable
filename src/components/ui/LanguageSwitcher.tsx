'use client';

import { useLanguage } from '@/lib/LanguageContext';

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-full p-0.5">
      <button
        onClick={() => setLocale('en')}
        className={`px-3 py-1 text-xs rounded-full transition-all ${
          locale === 'en'
            ? 'bg-umalas-gold text-[#1a1924] font-semibold'
            : 'text-white/60 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLocale('ru')}
        className={`px-3 py-1 text-xs rounded-full transition-all ${
          locale === 'ru'
            ? 'bg-umalas-gold text-[#1a1924] font-semibold'
            : 'text-white/60 hover:text-white'
        }`}
      >
        RU
      </button>
    </div>
  );
}
