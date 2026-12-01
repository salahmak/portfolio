import { useContext } from 'react';
import { LanguageContext } from '../i18n/context';

export default function useLanguage() {
  return useContext(LanguageContext);
}
