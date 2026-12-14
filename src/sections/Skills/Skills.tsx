import { Section } from '../../components/Section/Section';
import { TagList } from '../../components/TagList/TagList';
import { SKILL_GROUPS } from '../../data/skills';
import { useLanguage } from '../../i18n/context';
import { revealDelay } from '../../hooks/useReveal';
import styles from './Skills.module.scss';

export function Skills() {
  const { t } = useLanguage();

  return (
    <Section id="skills" title={t.skills.title} intro={t.skills.intro}>
      <ul role="list" className={styles.grid}>
        {SKILL_GROUPS.map((group, index) => (
          <li
            key={group.id}
            className={styles.card}
            data-reveal
            style={revealDelay(index)}
          >
            <h3 className={styles.title}>{t.skills.groups[group.id]}</h3>
            <TagList items={group.items} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
