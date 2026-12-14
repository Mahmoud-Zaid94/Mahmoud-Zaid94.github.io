import { Section } from '../../components/Section/Section';
import { useLanguage } from '../../i18n/context';
import styles from './Experience.module.scss';

export function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience" title={t.experience.title} intro={t.experience.intro}>
      {/* Newest first. A line runs down the start side, with a dot for each job. */}
      <ol role="list" className={styles.timeline}>
        {/* Keyed by position: the role and dates change with the language, the order doesn't. */}
        {t.experience.items.map((job, index) => (
          <li key={index} className={styles.item} data-reveal>
            <span className={styles.dot} aria-hidden="true" />
            <p className={styles.period}>{job.period}</p>
            <h3 className={styles.role}>{job.role}</h3>
            <p className={styles.company}>{job.company}</p>
            <ul className={styles.points}>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
