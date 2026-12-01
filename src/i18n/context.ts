import { createContext } from 'react';
import { DEFAULT_LANGUAGE, type Language } from './languages';
import { UI, type UIStrings } from './ui';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: UIStrings;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  t: UI[DEFAULT_LANGUAGE],
});
