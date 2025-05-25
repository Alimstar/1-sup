
import { useState, useEffect, useCallback } from 'react';
import { locales, LocaleType, TranslationKey } from '@/locales';

// Fonction pour obtenir la langue du navigateur
const getBrowserLanguage = (): LocaleType => {
  const language = navigator.language.split('-')[0];
  return (language === 'fr' ? 'fr' : 'en') as LocaleType;
};

// Fonction pour obtenir la langue sauvegardée ou par défaut
const getSavedLocale = (): LocaleType => {
  const savedLocale = localStorage.getItem('locale');
  return (savedLocale === 'fr' || savedLocale === 'en') 
    ? savedLocale 
    : getBrowserLanguage();
};

export const useLocalization = () => {
  const [locale, setLocale] = useState<LocaleType>(getSavedLocale());

  // Mettre à jour la langue
  const changeLocale = useCallback((newLocale: LocaleType) => {
    setLocale(newLocale);
    localStorage.setItem('locale', newLocale);
    document.documentElement.lang = newLocale;
  }, []);

  // Traduire une clé
  const t = useCallback((key: TranslationKey, replacements: Record<string, string> = {}) => {
    const translation = locales[locale][key] || key;
    
    // Gérer les remplacements de variables
    return Object.entries(replacements).reduce(
      (result, [placeholder, value]) => 
        result.replace(new RegExp(`{${placeholder}}`, 'g'), value),
      translation
    );
  }, [locale]);

  // Initialiser la langue au chargement du composant
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return { locale, changeLocale, t };
};
