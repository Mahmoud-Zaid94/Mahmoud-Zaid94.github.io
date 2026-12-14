import { useLanguage } from '../../i18n/context';
import { Icon } from '../Icon/Icon';
import styles from './Footer.module.scss';

/** Read once when the page loads, not on every render. */
const YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          <span dir="ltr">© {YEAR}</span> {t.hero.name}. {t.footer.builtWith}
        </p>
        <a href="#top" className={styles.top}>
          {t.footer.backToTop}
          <Icon name="arrowUp" size={16} />
        </a>
      </div>
    </footer>
  );
}
