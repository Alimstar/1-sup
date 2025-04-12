
import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalization } from '@/hooks/useLocalization';
import { LocaleType, TranslationKey } from '@/locales';

interface LocalizationContextType {
  locale: LocaleType;
  changeLocale: (locale: LocaleType) => void;
  t: (key: TranslationKey, replacements?: Record<string, string>) => string;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const LocalizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const localization = useLocalization();

  return (
    <LocalizationContext.Provider value={localization}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalizationContext = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalizationContext must be used within a LocalizationProvider');
  }
  return context;
};
