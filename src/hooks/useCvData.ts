import { useCallback, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { LANG_STORAGE_KEY } from '../i18n';
import type { FullCvData, SupportedLanguage } from '../types/cv';

export function useCvData() {
  const { t, i18n } = useTranslation();

  const language: SupportedLanguage = i18n.resolvedLanguage === 'en' ? 'en' : 'es';

  const setLanguage = useCallback(
    (nextLang: SupportedLanguage) => {
      void i18n.changeLanguage(nextLang);
    },
    [i18n]
  );

  const toggleLanguage = useCallback(() => {
    const nextLang: SupportedLanguage = language === 'es' ? 'en' : 'es';
    setLanguage(nextLang);
  }, [language, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t('meta.title');
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', t('meta.description'));
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [language, t]);

  const cvData = useMemo(
    () => t('cv', { returnObjects: true }) as FullCvData,
    [t, language]
  );

  return {
    cvData,
    language,
    setLanguage,
    toggleLanguage,
    t
  };
}
