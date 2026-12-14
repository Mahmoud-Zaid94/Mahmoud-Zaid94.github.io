import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import {
  directionOf,
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  MESSAGES,
  type Language,
} from './context';

/**
 * The script in index.html has already picked the language (from ?lang=,
 * then the saved choice, then English) and set <html lang dir>. React starts
 * from that, so the first render already matches what is on screen.
 */
function languageOnPage(): Language {
  return document.documentElement.lang === 'ar' ? 'ar' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(languageOnPage);
  const t = MESSAGES[language];
  const dir = directionOf(language);

  // Keep the page itself in step: direction, language, tab title, description.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description);
  }, [language, dir, t]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => {
      const next: Language = current === 'en' ? 'ar' : 'en';
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        /* private mode: the choice just isn't remembered */
      }
      // A shared link with ?lang= should not override the choice made here.
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next);
        window.history.replaceState(null, '', url);
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ language, dir, t, toggleLanguage }),
    [language, dir, t, toggleLanguage],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
