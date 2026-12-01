import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LanguageContext } from './context';
import { detectSystemLanguage, getSavedLanguage, saveLanguage, type Language } from './languages';
import { UI } from './ui';

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => getSavedLanguage() ?? detectSystemLanguage());

  // Follow system language changes, unless the visitor picked one explicitly.
  useEffect(() => {
    const onSystemChange = () => {
      if (!getSavedLanguage()) setLanguageState(detectSystemLanguage());
    };
    window.addEventListener('languagechange', onSystemChange);
    return () => window.removeEventListener('languagechange', onSystemChange);
  }, []);

  useEffect(() => {
    const t = UI[language];
    document.documentElement.lang = language;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    // Picking the system language again goes back to following the system.
    saveLanguage(next === detectSystemLanguage() ? null : next);
    setLanguageState(next);
  }, []);

  const value = useMemo(() => ({ language, setLanguage, t: UI[language] }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
