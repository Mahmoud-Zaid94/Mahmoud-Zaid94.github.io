import { Icon } from '../../components/Icon/Icon';
import { Section } from '../../components/Section/Section';
import { TagList } from '../../components/TagList/TagList';
import { PROJECTS, type Project } from '../../data/projects';
import { useLanguage } from '../../i18n/context';
import { Architecture } from './Architecture';
import styles from './Projects.module.scss';

export function Projects() {
  const { t } = useLanguage();

  return (
    <Section id="projects" title={t.projects.title} intro={t.projects.intro}>
      <div className={styles.list}>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const text = t.projects.items[project.id];
  const headingId = `project-${project.id}`;

  return (
    <article className={styles.card} aria-labelledby={headingId} data-reveal>
      {/* A browser-window frame around the screenshot. The screenshots are of
          the English UI, so the frame keeps left-to-right in Arabic too. */}
      <div className={styles.frame} dir="ltr">
        <div className={styles.frameBar} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <img
          className={styles.image}
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          alt={text.imageAlt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={styles.body}>
        <p className={styles.tagline}>{text.tagline}</p>
        <h3 id={headingId} className={styles.name}>
          {text.name}
        </h3>
        <p className={styles.description}>{text.description}</p>

        <h4 className="visually-hidden">{t.projects.highlightsLabel}</h4>
        <ul role="list" className={styles.highlights}>
          {text.highlights.map((point) => (
            <li key={point}>
              <Icon name="check" size={18} className={styles.check} />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <TagList items={project.stack} label={t.projects.stackLabel} />

        <a href={project.repo} className={styles.repo} target="_blank" rel="noreferrer">
          <Icon name="github" size={18} />
          {t.projects.code}
          <span className="visually-hidden"> {t.newTab}</span>
        </a>
      </div>

      {project.hasArchitecture ? <Architecture /> : null}
    </article>
  );
}
