import { useEffect, type CSSProperties } from 'react';

/** Staggers items in a group: each one starts a little after the one before. */
export function revealDelay(index: number): CSSProperties {
  return { '--reveal-delay': `${index * 80}ms` } as CSSProperties;
}

/**
 * Fades elements marked with data-reveal in as they scroll into view.
 *
 * The CSS hides them only when <html> has the "reveal" class, which this hook
 * adds. So if JavaScript or IntersectionObserver isn't there, nothing stays
 * hidden. Shown elements get data-revealed, an attribute React doesn't manage,
 * so a re-render never hides them again.
 *
 * Runs again when the language changes: elements whose text changed may be new
 * DOM nodes, and those need watching too.
 */
export function useReveal(dependency: unknown) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = '';
          observer.unobserve(entry.target);
        }
      },
      // Start a little before the element is fully on screen.
      { rootMargin: '0px 0px -8% 0px' },
    );

    document
      .querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])')
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [dependency]);
}
