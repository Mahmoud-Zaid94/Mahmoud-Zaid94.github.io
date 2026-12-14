import styles from './TagList.module.scss';

interface TagListProps {
  items: string[];
  /** Names the list for screen readers, e.g. "Built with". */
  label?: string;
}

/** Small pills, for skills and a project's stack. Tool names stay left to right. */
export function TagList({ items, label }: TagListProps) {
  return (
    <ul role="list" className={styles.tags} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.tag} dir="ltr">
          {item}
        </li>
      ))}
    </ul>
  );
}
