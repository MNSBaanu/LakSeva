'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, ReactNode } from 'react';

export type Language = 'en' | 'si' | 'ta';

const STORAGE_KEY = 'lakseva-lang';
const CHANGE_EVENT = 'lakseva-lang-change';
const LANGUAGES: Language[] = ['en', 'si', 'ta'];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
});

// Fallback for browsers where localStorage is blocked.
let memoryLanguage: Language = 'en';

function readStored(): Language {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(v as Language) ? (v as Language) : 'en';
  } catch {
    return memoryLanguage;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The server always renders English; the browser then switches to the
  // saved choice. Changes sync across tabs via the storage event.
  const language = useSyncExternalStore(subscribe, readStored, () => 'en' as Language);

  const setLanguage = useCallback((lang: Language) => {
    memoryLanguage = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage unavailable (e.g. some private modes): memoryLanguage keeps this tab working.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  // Keep <html lang> in step so screen readers and search engines read the right language.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
