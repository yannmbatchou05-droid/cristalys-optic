import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'fr' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'cristalys_lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => undefined,
  toggleLang: () => undefined,
});

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'fr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage access issues
    }
  };

  const toggleLang = () => setLang(lang === 'fr' ? 'en' : 'fr');

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'en') {
      document.title = 'Cristalys Optic — Opticians in Cameroon | Douala & Yaoundé';
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute(
          'content',
          'Your vision, our priority. Opticians in Cameroon since 2003: Cristalys Optic welcomes you across 4 agencies in Douala & Yaoundé for eye exams, optical & sun frames, insurance support and WhatsApp booking.'
        );
    } else {
      document.title = 'Cristalys Optic — Opticiens au Cameroun | Douala & Yaoundé';
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute(
          'content',
          "Votre vue, notre priorité. Opticiens au Cameroun depuis 2003 : Cristalys Optic vous accueille dans 4 agences d'opticiens à Douala & Yaoundé pour examens de vue, montures optiques et solaires, assurances et prise de RDV WhatsApp."
        );
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
