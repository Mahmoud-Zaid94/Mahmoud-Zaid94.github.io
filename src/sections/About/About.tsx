import { Section } from '../../components/Section/Section';
import { useLanguage } from '../../i18n/context';
import { revealDelay } from '../../hooks/useReveal';
import styles from './About.module.scss';

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" title={t.about.title}>
      <div className={styles.grid}>
        <div className={styles.text} data-reveal>
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside
          className={styles.facts}
          aria-labelledby="about-facts"
          data-reveal
          style={revealDelay(1)}
        >
          <h3 id="about-facts" className={styles.factsTitle}>
            {t.about.factsLabel}
          </h3>
          <dl className={styles.list}>
            {t.about.facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
