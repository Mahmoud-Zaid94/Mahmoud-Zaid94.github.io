import { createContext, useContext } from 'react';

import { ar } from './ar';
import { en, type Messages } from './en';

export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export const MESSAGES: Record<Language, Messages> = { en, ar };

/** Same key as the script in index.html, which reads it before the page draws. */
export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

export const directionOf = (language: Language): Direction =>
  language === 'ar' ? 'rtl' : 'ltr';

export interface LanguageContextValue {
  language: Language;
  dir: Direction;
  /** The text for the current language. */
  t: Messages;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside <LanguageProvider>.');
  return value;
}
