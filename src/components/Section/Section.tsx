import type { ReactNode } from 'react';

import { SECTION_IDS, type SectionId } from '../../data/profile';
import styles from './Section.module.scss';

interface SectionProps {
  id: SectionId;
  title: string;
  intro?: string;
  children?: ReactNode;
}

/** One page section: a numbered heading, an optional intro line, then its content. */
export function Section({ id, title, intro, children }: SectionProps) {
  const headingId = `${id}-title`;
  // "01", "02"...: the number follows the order of SECTION_IDS, the same order as the nav.
  const number = String(SECTION_IDS.indexOf(id) + 1).padStart(2, '0');
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header} data-reveal>
          <span className={styles.index} aria-hidden="true">
            {number}
          </span>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
        </header>
        {intro ? (
          <p className={styles.intro} data-reveal>
            {intro}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
