"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { type Lang, translations } from '@/lib/translations';

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Record<string, any>;
}

const LangContext = createContext<LangContextType>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage?.getItem?.('portfolio-lang') as Lang | null;
      if (saved && translations[saved]) {
        setLangState(saved);
      }
    } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage?.setItem?.('portfolio-lang', l); } catch {}
  }, []);

  const t = translations[lang] ?? translations.en;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
