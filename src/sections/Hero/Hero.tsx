import { Icon } from '../../components/Icon/Icon';
import { PROFILE } from '../../data/profile';
import { useLanguage } from '../../i18n/context';
import styles from './Hero.module.scss';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {/* Decoration only: a faint grid and a glow behind the name. */}
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={styles.inner}>
        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {t.hero.status}
        </p>

        <h1 id="hero-title" className={styles.title}>
          {/* The spaces and comma keep screen readers from running the lines
              together ("Hi, I'mMahmoud..."). On screen, the grid hides them. */}
          <span className={styles.greeting}>{t.hero.greeting}</span>{' '}
          <span className={styles.name}>{t.hero.name}</span>
          <span className="visually-hidden">{t.hero.separator}</span>
          <span className={styles.role}>{t.hero.role}</span>
        </h1>

        <p className={styles.tagline}>{t.hero.tagline}</p>

        <p className={styles.location}>
          <Icon name="pin" size={18} />
          {t.hero.location}
        </p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.primary}>
            {t.hero.primaryCta}
            <Icon name="arrow" size={18} className={styles.arrow} />
          </a>
          <a href="#contact" className={styles.secondary}>
            {t.hero.secondaryCta}
          </a>
          <div className={styles.social}>
            <a
              href={PROFILE.github}
              className={styles.icon}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" size={20} />
              <span className="visually-hidden">GitHub {t.newTab}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              className={styles.icon}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="linkedin" size={20} />
              <span className="visually-hidden">LinkedIn {t.newTab}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
