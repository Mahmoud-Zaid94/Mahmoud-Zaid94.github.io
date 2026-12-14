import { useEffect, useRef, useState } from 'react';

import { SECTION_IDS } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLanguage } from '../../i18n/context';
import { Icon } from '../Icon/Icon';
import styles from './Header.module.scss';

export function Header() {
  const { t, language, toggleLanguage } = useLanguage();
  const other = language === 'en' ? 'ar' : 'en';
  const active = useActiveSection(SECTION_IDS);

  // Small screens: the links fold into a menu that opens below the header.
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    // Escape closes it and puts focus back on the button that opened it.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    // A tap anywhere outside the menu closes it.
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    // Turning a tablet to landscape shows the full nav: the menu is no longer needed.
    const wide = window.matchMedia('(min-width: 860px)');
    const onWide = () => wide.matches && setMenuOpen(false);

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      wide.removeEventListener('change', onWide);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          <span className={styles.monogram} aria-hidden="true">
            MZ
          </span>
          <span className={styles.brandName}>{t.hero.name}</span>
        </a>

        {/* One nav for all sizes: on small screens its list becomes the menu. */}
        <nav
          ref={navRef}
          aria-label={t.nav.label}
          className={menuOpen ? `${styles.nav} ${styles.open}` : styles.nav}
        >
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
            <span className="visually-hidden">{t.nav.menu}</span>
          </button>

          <ul id="site-menu" role="list" className={styles.links}>
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={styles.link}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* The label is written in the other language, so it is marked with that
            language for screen readers to pronounce it correctly. */}
        <button
          type="button"
          className={styles.language}
          onClick={toggleLanguage}
          aria-label={t.language.switchLabel}
        >
          <Icon name="globe" size={18} />
          <span lang={other}>{t.language.switchTo}</span>
        </button>
      </div>
    </header>
  );
}
