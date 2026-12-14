import { Icon } from '../../components/Icon/Icon';
import { useLanguage } from '../../i18n/context';
import styles from './Architecture.module.scss';

/**
 * TaskFlow's request path, drawn with HTML so it can be translated and read by
 * screen readers as an ordered list. The arrows are decoration.
 */
export function Architecture() {
  const { t } = useLanguage();
  const { title, nodes, ai } = t.projects.architecture;

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{title}</figcaption>
      <div className={styles.diagram}>
        <ol role="list" className={styles.flow}>
          {nodes.map((node, index) => (
            <li key={node.name} className={styles.step}>
              <Node name={node.name} note={node.note} />
              {index < nodes.length - 1 ? (
                <Icon name="arrow" size={20} className={styles.arrow} />
              ) : null}
            </li>
          ))}
        </ol>
        <div className={styles.branch}>
          <Icon name="arrowDown" size={20} className={styles.down} />
          <Node name={ai.name} note={ai.note} accent />
        </div>
      </div>
    </figure>
  );
}

function Node({ name, note, accent }: { name: string; note: string; accent?: boolean }) {
  return (
    <div className={accent ? `${styles.node} ${styles.accent}` : styles.node}>
      <span className={styles.name}>{name}</span>
      <span className={styles.note}>{note}</span>
    </div>
  );
}
