import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import es from './locales/es.json';
import en from './locales/en.json';
import type { SupportedLanguage } from '../types/cv';

export const LANG_STORAGE_KEY = 'cv-lang';

function detectInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') {
    return 'es';
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') {
      return saved;
    }
    const browserLang = window.navigator.language.toLowerCase();
    if (browserLang.startsWith('en')) {
      return 'en';
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'es';
}

void i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en }
  },
  lng: detectInitialLanguage(),
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
