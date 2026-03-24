'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import pageDataEn from '@/data/page-en.json';
import pageDataRu from '@/data/page-ru.json';

type Locale = 'en' | 'ru';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  pageData: typeof pageDataEn;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'en',
  setLocale: () => {},
  pageData: pageDataEn,
});

const dataMap = {
  en: pageDataEn,
  ru: pageDataRu,
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  return (
    <LanguageContext.Provider value={{
      locale,
      setLocale,
      pageData: dataMap[locale] as typeof pageDataEn,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
