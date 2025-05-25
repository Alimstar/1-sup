
import { fr } from './fr';
import { en } from './en';

export const locales = {
  fr,
  en
};

export type LocaleType = keyof typeof locales;
export type TranslationKey = keyof typeof fr | keyof typeof en;
